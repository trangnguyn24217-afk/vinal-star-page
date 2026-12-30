import cascadeLayers from '@csstools/postcss-cascade-layers';
import { transform } from 'lightningcss';
import postcss, { type AtRule, type ChildNode, type Container, type Rule } from 'postcss';
import type { Plugin } from 'vite';

/**
 * HỖ TRỢ ĐIỆN THOẠI ĐỜI CŨ (iPhone từ iOS 12, Android từ Chrome 79)
 *
 * Tailwind 4 viết CSS cho trình duyệt từ 2023 trở lại. Máy cũ hơn không hiểu @layer nên bỏ qua
 * toàn bộ kiểu dáng. Plugin này chạy sau khi build xong và viết lại CSS cho máy cũ hiểu được;
 * trên máy mới giao diện không đổi.
 */
const MAY_CU = { ios_saf: 12 << 16, safari: 12 << 16, chrome: 79 << 16, android: 79 << 16, samsung: 11 << 16 };

/** Bỏ :where( ... ) nhưng giữ phần bên trong, vì máy cũ không hiểu :where. */
function unwrapWhere(selector: string): string {
  let out = selector;
  let at = out.indexOf(':where(');
  while (at >= 0) {
    let depth = 0;
    let end = at + 6;
    for (; end < out.length; end += 1) {
      if (out[end] === '(') depth += 1;
      if (out[end] === ')') {
        depth -= 1;
        if (depth === 0) break;
      }
    }
    const inner = out.slice(at + 7, end);
    const before = out.slice(0, at);
    out = /[\w\])]$/.test(before) && /^\*/.test(inner) ? before + out.slice(end + 1) : before + inner + out.slice(end + 1);
    at = out.indexOf(':where(');
  }
  return out;
}

/** Đặt quy tắc mới vào đúng @media của quy tắc gốc. */
function withParents(rule: Rule, fresh: Rule): ChildNode {
  let node: ChildNode = fresh;
  let parent = rule.parent as Container | undefined;
  while (parent && parent.type === 'atrule') {
    const copy = (parent as AtRule).clone({ nodes: [] });
    copy.append(node);
    node = copy;
    parent = parent.parent as Container | undefined;
  }
  return node;
}

/** Thêm hậu tố cho phần tử cuối của từng selector. */
const each = (selectors: string[], fn: (s: string) => string) => selectors.map(fn).join(',');

export function rewriteForOldPhones(css: string): string {
  const root = postcss.parse(css);
  // Tailwind chỉ đặt giá trị ban đầu cho biến ở vài trình duyệt; ở đây đặt cho mọi máy.
  root.walkAtRules('supports', (rule) => {
    if (rule.params.includes('-webkit-hyphens')) rule.replaceWith(rule.nodes ?? []);
  });

  // Lề kiểu mới (padding-inline, margin-block...) đổi về trái/phải/trên/dưới. Web chỉ viết từ trái sang phải.
  root.walkDecls(/^(padding|margin|inset|border)-(inline|block)/, (decl) => {
    const [, box, axis, side = '', rest = ''] =
      /^(padding|margin|inset|border)-(inline|block)(-start|-end)?(-.+)?$/.exec(decl.prop) ?? [];
    if (!box) return;
    const parts = postcss.list.space(decl.value);
    if (!side && parts.length > 1 && box !== 'border') return;
    const names = axis === 'inline' ? ['left', 'right'] : ['top', 'bottom'];
    const picked = side === '-start' ? [names[0]] : side === '-end' ? [names[1]] : names;
    const props = picked.map((n) => (box === 'inset' ? n : `${box}-${n}${rest}`));
    decl.replaceWith(props.map((prop) => decl.clone({ prop })));
  });

  root.walkDecls('inset', (decl) => {
    const v = postcss.list.space(decl.value);
    const sides = { top: v[0], right: v[1] ?? v[0], bottom: v[2] ?? v[0], left: v[3] ?? v[1] ?? v[0] };
    decl.replaceWith(Object.entries(sides).map(([prop, value]) => decl.clone({ prop, value })));
  });

  const flat = postcss([cascadeLayers()]).process(root, { from: undefined }).css;
  const lowered = transform({
    filename: 'may-cu.css',
    code: Buffer.from(flat),
    targets: MAY_CU,
    minify: true,
  }).code.toString();

  const main = postcss.parse(lowered);
  const noRatio = postcss.atRule({ name: 'supports', params: 'not (aspect-ratio:1/1)', nodes: [] });
  const noMove = postcss.atRule({ name: 'supports', params: 'not (translate:none)', nodes: [] });
  const noGap = postcss.root();
  const make = (from: Rule, selector: string, decls: Record<string, string>) =>
    withParents(
      from,
      postcss.rule({ selector, nodes: Object.entries(decls).map(([prop, value]) => postcss.decl({ prop, value })) })
    );

  main.walkRules((rule) => {
    if ((rule.parent as AtRule)?.name?.includes('keyframes')) return;
    const { selectors } = rule;
    if (rule.selector.includes(':where(')) {
      noRatio.append(withParents(rule, rule.clone({ selector: each(selectors, unwrapWhere) })));
    }
    rule.each((decl) => {
      if (decl.type !== 'decl') return;
      const plain = !/::|:(before|after)/.test(rule.selector);

      if (decl.prop === 'aspect-ratio' && plain) {
        const [a, b = '1'] = decl.value.split('/');
        const percent = `${(Number(b) / Number(a)) * 100}%`;
        if (Number.isFinite(Number(b) / Number(a))) {
          noRatio.append(
            make(rule, each(selectors, (s) => `${s}::before`), { content: '""', float: 'left', width: '0', 'padding-top': percent }),
            make(rule, each(selectors, (s) => `${s}::after`), { content: '""', display: 'table', clear: 'both' }),
            // Ảnh lấp kín khung: neo tuyệt đối vì máy cũ không tính được chiều cao 100%
            make(rule, each(selectors, (s) => `${s}:not(img):not(.absolute)`), { position: 'relative' }),
            make(rule, each(selectors, (s) => `${s}>img.h-full`), { position: 'absolute', top: '0', left: '0', height: '100%' }),
            // Ảnh tự có tỷ lệ: tính theo bề ngang điện thoại
            make(rule, each(selectors, (s) => `img${s}`), { height: `calc((100vw - 40px)*${Number(b) / Number(a)})` })
          );
        }
      }

      if (decl.prop === 'translate' && plain) {
        noMove.append(make(rule, rule.selector, { transform: 'translate(var(--tw-translate-x,0),var(--tw-translate-y,0))' }));
      }
      if (decl.prop === 'rotate' && plain) {
        noMove.append(make(rule, rule.selector, { transform: `rotate(${decl.value})` }));
      }

      if (['gap', 'column-gap', 'row-gap'].includes(decl.prop) && plain) {
        const own = rule.nodes.some((n) => n.type === 'decl' && n.prop === 'display' && /flex/.test(n.value));
        const grid = rule.nodes.some((n) => n.type === 'decl' && n.prop === 'display' && /grid/.test(n.value));
        if (grid) return;
        if (decl.prop !== 'row-gap') {
          const tail = own ? [''] : ['.flex:not(.flex-col)', '.inline-flex'];
          noGap.append(
            make(rule, tail.map((t) => each(selectors, (s) => `.thieu-gap ${s}${t}>:not(:last-child)`)).join(','), { 'margin-right': decl.value })
          );
        }
        if (decl.prop !== 'column-gap' && !own) {
          noGap.append(make(rule, each(selectors, (s) => `.thieu-gap ${s}.flex-col>:not(:last-child)`), { 'margin-bottom': decl.value }));
        }
      }
    });
  });

  main.append(noRatio, noMove, ...noGap.nodes);
  return transform({ filename: 'may-cu.css', code: Buffer.from(main.toString()), targets: MAY_CU, minify: true }).code.toString();
}

export function oldPhonesCss(): Plugin {
  return {
    name: 'ho-tro-may-cu',
    apply: 'build',
    enforce: 'post',
    generateBundle: {
      order: 'post',
      handler(_options, bundle) {
        for (const file of Object.values(bundle)) {
          if (file.type === 'asset' && file.fileName.endsWith('.css')) {
            file.source = rewriteForOldPhones(String(file.source));
          }
        }
      },
    },
  };
}
