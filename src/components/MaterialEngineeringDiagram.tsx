import type { MaterialDiagramType } from '../data/platformData';

interface MaterialEngineeringDiagramProps {
  type: MaterialDiagramType;
  title?: string;
}

/**
 * Sơ đồ kỹ thuật CAD tối giản (SVG vector sắc nét) cho 6 nền tảng vật liệu VINALSTAR.
 * Phong cách kỹ thuật ô tô châu Âu: nền Graphite tối / giấy kỹ thuật, nét mảnh, điểm nhấn Đỏ VINALSTAR.
 */
export function MaterialEngineeringDiagram({ type, title }: MaterialEngineeringDiagramProps) {
  return (
    <figure className="border border-[var(--xam-nhat)] bg-[#191B1E] p-5 text-[#F4F4F2] md:p-6">
      <div className="mb-3 flex items-center justify-between border-b border-white/10 pb-2.5">
        <span className="font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-[#A8AAAD]">
          SƠ ĐỒ NGUYÊN LÝ KỸ THUẬT
        </span>
        <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.1em] text-[#ef5362]">
          {type.toUpperCase()}
        </span>
      </div>

      <div className="w-full overflow-hidden">
        {type === 'graphite-nano' && <GraphiteNanoSvg />}
        {type === 'spring-steel-14mm' && <SpringSteel14mmSvg />}
        {type === 'sk5-steel' && <Sk5SteelSvg />}
        {type === 'f6-composite' && <F6CompositeSvg />}
        {type === 'activated-carbon' && <ActivatedCarbonSvg />}
        {type === 'cerium-dioxide' && <CeriumDioxideSvg />}
      </div>

      {title && (
        <figcaption className="mt-3 border-t border-white/10 pt-2.5 font-mono text-[11.5px] leading-[1.5] text-[#A8AAAD]">
          {title}
        </figcaption>
      )}
    </figure>
  );
}

function GridDefs({ id }: { id: string }) {
  return (
    <defs>
      <pattern id={id} width="24" height="24" patternUnits="userSpaceOnUse">
        <path
          d="M 24 0 L 0 0 0 24"
          fill="none"
          stroke="rgba(255,255,255,0.06)"
          strokeWidth="0.75"
        />
      </pattern>
    </defs>
  );
}

function GraphiteNanoSvg() {
  return (
    <svg viewBox="0 0 560 220" className="h-auto w-full" role="img" aria-label="Sơ đồ lớp phủ Graphite Nano giảm ma sát trên kính lái">
      <GridDefs id="grid-gn" />
      <rect width="560" height="220" fill="url(#grid-gn)" />

      {/* Windshield glass cross-section */}
      <rect x="24" y="168" width="512" height="28" fill="#2A323A" stroke="#6E7884" strokeWidth="1.2" />
      <line x1="24" y1="168" x2="536" y2="168" stroke="#D5DCE4" strokeWidth="1.8" />
      <text x="36" y="186" fill="#C4CBD4" fontSize="11" fontFamily="monospace">
        MẶT KÍNH LÁI (WINDSHIELD GLASS)
      </text>

      {/* Thin water film */}
      <rect x="44" y="163" width="230" height="4" fill="#5CA4D6" fillOpacity="0.65" />
      <text x="44" y="156" fill="#89C4EE" fontSize="10.5" fontFamily="monospace">
        MÀNG NƯỚC BỊ GẠT SẠCH
      </text>

      {/* Rubber wiper lip cross-section */}
      <path
        d="M 260 34 L 300 34 L 300 72 L 288 86 L 288 122 L 296 156 L 280 166 L 264 156 L 272 122 L 272 86 L 260 72 Z"
        fill="#32353A"
        stroke="#A8AAAD"
        strokeWidth="1.5"
      />
      {/* Graphite Nano coating highlight along contact lip */}
      <path
        d="M 263 148 L 280 166 L 297 148"
        fill="none"
        stroke="#C8202F"
        strokeWidth="4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Direction arrow */}
      <line x1="330" y1="112" x2="430" y2="112" stroke="#F4F4F2" strokeWidth="1.5" />
      <polygon points="430,107 442,112 430,117" fill="#F4F4F2" />
      <text x="330" y="102" fill="#F4F4F2" fontSize="11" fontFamily="monospace">
        CHIỀU GẠT ÊM (LOW FRICTION)
      </text>

      {/* Callouts */}
      <line x1="296" y1="56" x2="365" y2="44" stroke="#A8AAAD" strokeWidth="1" strokeDasharray="3 3" />
      <text x="372" y="48" fill="#E4E6E8" fontSize="11.5" fontFamily="monospace">
        CAO SU THIÊN NHIÊN
      </text>

      <line x1="292" y1="158" x2="355" y2="148" stroke="#ef5362" strokeWidth="1.2" />
      <circle cx="292" cy="158" r="3" fill="#C8202F" />
      <text x="362" y="145" fill="#ef5362" fontSize="11.5" fontWeight="bold" fontFamily="monospace">
        LỚP PHỦ GRAPHITE NANO
      </text>
      <text x="362" y="160" fill="#A8AAAD" fontSize="10.5" fontFamily="monospace">
        Giảm ma sát lật lưỡi & hạn chế kêu rít
      </text>
    </svg>
  );
}

function SpringSteel14mmSvg() {
  return (
    <svg viewBox="0 0 560 220" className="h-auto w-full" role="img" aria-label="Sơ đồ thanh thép đàn hồi bản 14mm định hình nhiệt trên AeroGlide">
      <GridDefs id="grid-ss14" />
      <rect width="560" height="220" fill="url(#grid-ss14)" />

      {/* Aerodynamic wind arrows */}
      <path d="M 55 48 C 120 48, 175 64, 235 80" fill="none" stroke="#89C4EE" strokeWidth="1.4" strokeDasharray="5 4" />
      <polygon points="232,75 243,82 230,84" fill="#89C4EE" />
      <text x="42" y="38" fill="#89C4EE" fontSize="10.5" fontFamily="monospace">
        LUỒNG GIÓ ÉP CÁNH TPE XUỐNG KÍNH
      </text>

      {/* Curved windshield arc */}
      <path d="M 40 182 Q 280 144 520 182" fill="none" stroke="#7A8490" strokeWidth="3" />
      <text x="348" y="202" fill="#A8AAAD" fontSize="10.5" fontFamily="monospace">
        BỀ MẶT KÍNH CONG Ô TÔ
      </text>

      {/* Flat beam curved spring steel 14mm */}
      <path d="M 60 156 Q 280 118 500 156" fill="none" stroke="#C8202F" strokeWidth="5.5" />
      {/* TPE spoiler housing above */}
      <path d="M 68 148 Q 280 105 492 148" fill="none" stroke="#E4E6E8" strokeWidth="2" />

      {/* Center connector hub */}
      <rect x="252" y="106" width="56" height="20" fill="#2A2D31" stroke="#F4F4F2" strokeWidth="1.4" />
      <text x="262" y="120" fill="#FFFFFF" fontSize="9.5" fontFamily="monospace">
        NÚT BẤM
      </text>

      {/* Continuous force distribution arrows */}
      {[100, 145, 190, 235, 280, 325, 370, 415, 460].map((x) => {
        const dy = Math.pow((x - 280) / 220, 2) * 26;
        const yTop = 136 + dy;
        const yBot = 156 + dy;
        return (
          <g key={x}>
            <line x1={x} y1={yTop} x2={x} y2={yBot} stroke="#ef5362" strokeWidth="1.3" />
            <polygon points={`${x - 3},${yBot - 2} ${x + 3},${yBot - 2} ${x},${yBot + 3}`} fill="#ef5362" />
          </g>
        );
      })}

      {/* 14mm Dimension callout */}
      <rect x="372" y="28" width="156" height="54" fill="#22252A" stroke="#C8202F" strokeWidth="1.2" />
      <text x="384" y="49" fill="#ef5362" fontSize="12" fontWeight="bold" fontFamily="monospace">
        BẢN THÉP 14 mm
      </text>
      <text x="384" y="67" fill="#D0D3D6" fontSize="10.5" fontFamily="monospace">
        Lực ép liền mạch 14"–26"
      </text>
    </svg>
  );
}

function Sk5SteelSvg() {
  return (
    <svg viewBox="0 0 560 220" className="h-auto w-full" role="img" aria-label="Sơ đồ khung thép nhớ cao carbon SK5 phân bổ 8 điểm lực ép">
      <GridDefs id="grid-sk5" />
      <rect width="560" height="220" fill="url(#grid-sk5)" />

      {/* 3-section outer aerodynamic shells */}
      <path d="M 52 114 L 184 94 L 184 114 L 52 126 Z" fill="#2C3036" stroke="#A8AAAD" strokeWidth="1.3" />
      <path d="M 192 92 L 368 92 L 368 112 L 192 112 Z" fill="#32363D" stroke="#F4F4F2" strokeWidth="1.5" />
      <path d="M 376 94 L 508 114 L 508 126 L 376 114 Z" fill="#2C3036" stroke="#A8AAAD" strokeWidth="1.3" />
      <text x="208" y="82" fill="#E4E6E8" fontSize="11" fontFamily="monospace">
        VỎ 3 KHÚC KHÍ ĐỘNG HỌC (THREE-GLIDE)
      </text>

      {/* SK5 memory steel spine */}
      <path d="M 56 142 Q 280 120 504 142" fill="none" stroke="#C8202F" strokeWidth="3.5" />

      {/* Glass curve */}
      <path d="M 36 184 Q 280 154 524 184" fill="none" stroke="#7A8490" strokeWidth="2.5" />

      {/* 8 distinct contact pressure nodes */}
      {[78, 134, 192, 250, 310, 368, 426, 482].map((x, idx) => {
        const dy = Math.pow((x - 280) / 230, 2) * 18;
        const yNode = 140 + dy;
        const yGlass = 166 + dy;
        return (
          <g key={x}>
            <line x1={x} y1={yNode} x2={x} y2={yGlass} stroke="#ef5362" strokeWidth="1.4" />
            <circle cx={x} cy={yNode} r="4" fill="#C8202F" stroke="#FFFFFF" strokeWidth="1" />
            <text x={x - 3} y={yGlass + 13} fill="#D0D3D6" fontSize="9.5" fontFamily="monospace">
              {idx + 1}
            </text>
          </g>
        );
      })}

      {/* Label */}
      <text x="42" y="42" fill="#ef5362" fontSize="12" fontWeight="bold" fontFamily="monospace">
        THÉP NHỚ CAO CARBON SK5 — 8 ĐIỂM PHÂN BỔ LỰC ÉP
      </text>
      <text x="42" y="59" fill="#A8AAAD" fontSize="10.5" fontFamily="monospace">
        Ôm sát kính cong sâu, ổn định khi vận hành mưa lớn & đường trường
      </text>
    </svg>
  );
}

function F6CompositeSvg() {
  return (
    <svg viewBox="0 0 560 220" className="h-auto w-full" role="img" aria-label="Sơ đồ cấu trúc giấy lọc sợi composite cấp F6 gấp nếp">
      <GridDefs id="grid-f6" />
      <rect width="560" height="220" fill="url(#grid-f6)" />

      {/* Airflow input */}
      <text x="28" y="44" fill="#E4E6E8" fontSize="11" fontFamily="monospace">
        KHÍ NẠP ĐÔ THỊ
      </text>
      <text x="28" y="60" fill="#A8AAAD" fontSize="10" fontFamily="monospace">
        Bụi mịn, phấn hoa
      </text>
      {[84, 114, 144].map((y) => (
        <g key={y}>
          <line x1="34" y1={y} x2="128" y2={y} stroke="#A8AAAD" strokeWidth="1.5" strokeDasharray="4 3" />
          <polygon points={`128,${y - 4} 138,${y} 128,${y + 4}`} fill="#A8AAAD" />
          <circle cx={68 + (y % 20)} cy={y - 6} r="2.5" fill="#ef5362" />
          <circle cx={96} cy={y + 7} r="2" fill="#ef5362" />
        </g>
      ))}

      {/* Pleated F6 Composite Filter zigzag */}
      <rect x="150" y="44" width="210" height="136" fill="#23272D" stroke="#6E7884" strokeWidth="1.4" />
      <polyline
        points="162,168 182,58 202,168 222,58 242,168 262,58 282,168 302,58 322,168 342,58"
        fill="none"
        stroke="#C8202F"
        strokeWidth="3"
        strokeLinejoin="miter"
      />
      {/* Foam seal edges top and bottom */}
      <rect x="150" y="34" width="210" height="10" fill="#464B52" />
      <rect x="150" y="180" width="210" height="10" fill="#464B52" />

      <text x="166" y="26" fill="#D0D3D6" fontSize="10.5" fontFamily="monospace">
        ĐỆM MÚT KÍN THÀNH HỘC LỌC
      </text>
      <text x="172" y="206" fill="#ef5362" fontSize="11.5" fontWeight="bold" fontFamily="monospace">
        GIẤY SỢI COMPOSITE CẤP F6 GẤP NẾP
      </text>

      {/* Clean airflow output */}
      <text x="404" y="44" fill="#89C4EE" fontSize="11" fontWeight="bold" fontFamily="monospace">
        KHÍ SẠCH VÀO CABIN
      </text>
      <text x="404" y="60" fill="#A8AAAD" fontSize="10" fontFamily="monospace">
        Lưu lượng gió thông thoáng
      </text>
      {[84, 114, 144].map((y) => (
        <g key={y}>
          <line x1="382" y1={y} x2="508" y2={y} stroke="#89C4EE" strokeWidth="1.8" />
          <polygon points={`508,${y - 4} 518,${y} 508,${y + 4}`} fill="#89C4EE" />
        </g>
      ))}
    </svg>
  );
}

function ActivatedCarbonSvg() {
  return (
    <svg viewBox="0 0 560 220" className="h-auto w-full" role="img" aria-label="Sơ đồ lớp than hoạt tính tổ ong chỉ số Iodine 800 mg/g">
      <GridDefs id="grid-ac" />
      <rect width="560" height="220" fill="url(#grid-ac)" />

      {/* Dual layer cross section */}
      <rect x="148" y="48" width="90" height="128" fill="#2A2E35" stroke="#A8AAAD" strokeWidth="1.4" />
      <text x="164" y="108" fill="#E4E6E8" fontSize="11" fontWeight="bold" fontFamily="monospace">
        TẦNG 1
      </text>
      <text x="158" y="126" fill="#A8AAAD" fontSize="10" fontFamily="monospace">
        Sợi F6
      </text>

      <rect x="238" y="48" width="128" height="128" fill="#1F2227" stroke="#C8202F" strokeWidth="1.8" />
      {/* Carbon pore cells */}
      {[260, 290, 320, 346].map((cx) =>
        [72, 100, 128, 154].map((cy) => (
          <circle
            key={`${cx}-${cy}`}
            cx={cx}
            cy={cy}
            r="8"
            fill="#2B2F36"
            stroke="#ef5362"
            strokeWidth="1"
            strokeOpacity="0.85"
          />
        ))
      )}

      {/* Odor molecules entering */}
      <text x="26" y="54" fill="#ef5362" fontSize="10.5" fontFamily="monospace">
        MÙI ẨM MỐC / KHÓI XE
      </text>
      {[82, 114, 146].map((y) => (
        <g key={y}>
          <path d={`M 36 ${y} Q 68 ${y - 8} 96 ${y} T 138 ${y}`} fill="none" stroke="#ef5362" strokeWidth="1.5" />
          <polygon points={`136,${y - 4} 145,${y} 136,${y + 4}`} fill="#ef5362" />
        </g>
      ))}

      {/* Clean air exiting */}
      <text x="394" y="54" fill="#89C4EE" fontSize="10.5" fontWeight="bold" fontFamily="monospace">
        KHÍ DỄ CHỊU TRONG XE
      </text>
      {[82, 114, 146].map((y) => (
        <g key={y}>
          <line x1="382" y1={y} x2="510" y2={y} stroke="#89C4EE" strokeWidth="1.7" />
          <polygon points={`510,${y - 4} 520,${y} 510,${y + 4}`} fill="#89C4EE" />
        </g>
      ))}

      {/* Bottom technical callout */}
      <text x="150" y="200" fill="#FFFFFF" fontSize="11.5" fontWeight="bold" fontFamily="monospace">
        THAN HOẠT TÍNH TỔ ONG — CHỈ SỐ IODINE 800 mg/g (VN-LGDH-V)
      </text>
    </svg>
  );
}

function CeriumDioxideSvg() {
  return (
    <svg viewBox="0 0 560 220" className="h-auto w-full" role="img" aria-label="Sơ đồ cơ chế làm sạch màng dầu và ố nước bằng Cerium Dioxide CeO2">
      <GridDefs id="grid-ceo2" />
      <rect width="560" height="220" fill="url(#grid-ceo2)" />

      {/* Left: Before (Oil film + mineral spots) */}
      <rect x="28" y="148" width="218" height="32" fill="#2A323A" stroke="#6E7884" strokeWidth="1.2" />
      <path d="M 32 146 Q 68 134 106 144 T 182 142 T 242 146" fill="none" stroke="#D9A441" strokeWidth="5" />
      <text x="28" y="50" fill="#D9A441" fontSize="11.5" fontWeight="bold" fontFamily="monospace">
        TRƯỚC XỬ LÝ: MÀNG DẦU & CẶN CANXI
      </text>
      <text x="28" y="68" fill="#A8AAAD" fontSize="10" fontFamily="monospace">
        Gây lóa đèn đêm, gạt mưa để lại vệt mờ
      </text>
      {/* Scattered glare light rays */}
      <line x1="90" y1="84" x2="128" y2="136" stroke="#D9A441" strokeWidth="1.4" />
      <line x1="128" y1="136" x2="176" y2="94" stroke="#D9A441" strokeWidth="1.2" strokeDasharray="3 3" />
      <line x1="128" y1="136" x2="152" y2="86" stroke="#D9A441" strokeWidth="1.2" strokeDasharray="3 3" />

      {/* Center CeO2 action */}
      <circle cx="280" cy="126" r="24" fill="#24191B" stroke="#C8202F" strokeWidth="2" />
      <text x="263" y="124" fill="#FFFFFF" fontSize="11.5" fontWeight="bold" fontFamily="monospace">
        CeO₂
      </text>
      <text x="257" y="138" fill="#ef5362" fontSize="9" fontFamily="monospace">
        VN-TOK
      </text>

      {/* Right: After (Clear optical glass) */}
      <rect x="314" y="148" width="218" height="32" fill="#2A323A" stroke="#89C4EE" strokeWidth="1.5" />
      <line x1="314" y1="148" x2="532" y2="148" stroke="#89C4EE" strokeWidth="2" />
      <text x="314" y="50" fill="#89C4EE" fontSize="11.5" fontWeight="bold" fontFamily="monospace">
        SAU XỬ LÝ: KÍNH NGOÀI TRONG SUỐT
      </text>
      <text x="314" y="68" fill="#A8AAAD" fontSize="10" fontFamily="monospace">
        Tiêu chuẩn công bố: Q/LDKj76-2024
      </text>
      {/* Clean straight light beam */}
      <line x1="395" y1="84" x2="430" y2="146" stroke="#89C4EE" strokeWidth="1.8" />
      <line x1="430" y1="146" x2="458" y2="178" stroke="#89C4EE" strokeWidth="1.8" />

      {/* Safety boundary note */}
      <text x="28" y="204" fill="#ef5362" fontSize="10.5" fontFamily="monospace">
        LƯU Ý AN TOÀN: CHỈ ÁP DỤNG MẶT KÍNH NGOÀI — TRÁNH KÍNH CÓ PHIM CÁCH NHIỆT HOẶC PHỦ GƯƠNG
      </text>
    </svg>
  );
}
