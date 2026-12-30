import crypto from 'node:crypto';
import express, { type NextFunction, type Request, type Response } from 'express';
import { config } from '../config.js';
import {
  getDb,
  getEnvAdminPasscode,
  hashPassword,
  issueAdminToken,
  needsFirstRunAdminSetup,
  persistDb,
  revokeAdminToken,
  verifyAdminToken,
  verifyPassword,
  type CustomerInquiryRecord,
  type InquiryStatus,
  type InquiryType,
  type SessionPayload,
} from './brandHubDb';
import {
  canAccessResource,
  isSafePublicUrl,
  ROLE_DEFINITIONS,
  type AdminAction,
  type AdminResource,
  type AdminRole,
} from '../utils/rbacLogic';

interface AuthedRequest extends Request {
  adminSession?: SessionPayload;
  rawBearerToken?: string;
}

const FORM_RATE_WINDOW_MS = 10 * 60 * 1000;
const FORM_RATE_MAX = 10;
const formRateStore = new Map<string, number[]>();

const AUTH_RATE_WINDOW_MS = 10 * 60 * 1000;
const AUTH_RATE_MAX = 15;
const authRateStore = new Map<string, number[]>();

function checkRateLimit(
  store: Map<string, number[]>,
  ip: string,
  windowMs: number,
  maxReq: number
): boolean {
  const now = Date.now();
  const timestamps = (store.get(ip) || []).filter((ts) => now - ts < windowMs);
  if (timestamps.length >= maxReq) {
    store.set(ip, timestamps);
    return true;
  }
  timestamps.push(now);
  if (store.size > 2000) store.clear();
  store.set(ip, timestamps);
  return false;
}

function isVietnamPhone(raw: string): boolean {
  const cleaned = raw.replace(/[\s.\-()]/g, '');
  return /^(0|\+84)(3|5|7|8|9)\d{8}$/.test(cleaned) || /^(0|\+84)2\d{9}$/.test(cleaned);
}

function isSafeWebhookUrl(rawUrl: string): boolean {
  try {
    const parsed = new URL(rawUrl);
    if (parsed.protocol !== 'https:') return false;
    const host = parsed.hostname.toLowerCase();
    if (
      host === 'localhost' ||
      host === '127.0.0.1' ||
      host === '::1' ||
      host === '0.0.0.0' ||
      host.startsWith('10.') ||
      host.startsWith('192.168.') ||
      host.startsWith('169.254.') ||
      /^172\.(1[6-9]|2\d|3[0-1])\./.test(host) ||
      host.endsWith('.local') ||
      host.endsWith('.internal')
    ) {
      return false;
    }
    return true;
  } catch {
    return false;
  }
}

function sanitizeText(value: unknown, maxLen = 500): string {
  if (typeof value !== 'string') return '';
  return value.trim().slice(0, maxLen);
}

function slugify(input: string): string {
  return input
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/g, 'd')
    .replace(/Đ/g, 'd')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 80);
}

function requireAdmin(resource: AdminResource, action: AdminAction) {
  return (req: AuthedRequest, res: Response, next: NextFunction) => {
    const authHeader = req.headers.authorization || '';
    const match = /^Bearer\s+(.+)$/i.exec(authHeader.trim());
    if (!match) {
      res.status(401).json({ ok: false, message: 'Vui lòng đăng nhập quản trị.' });
      return;
    }
    const token = match[1].trim();
    const session = verifyAdminToken(token);
    if (!session) {
      res.status(401).json({ ok: false, message: 'Phiên đăng nhập đã hết hạn hoặc không hợp lệ.' });
      return;
    }
    if (!canAccessResource(session.role, resource, action)) {
      res.status(403).json({
        ok: false,
        message: 'Tài khoản của bạn không có quyền thực hiện thao tác này.',
      });
      return;
    }
    req.adminSession = session;
    req.rawBearerToken = token;
    next();
  };
}

export function createApiRouter() {
  const router = express.Router();

  /* ==========================================================================
   * 1. PUBLIC READ APIs
   * ========================================================================== */

  router.get('/public/bootstrap', (_req: Request, res: Response) => {
    const db = getDb();
    res.json({
      ok: true,
      products: db.products,
      categories: db.categories,
      technologies: db.technologies,
      vehicleFitments: db.vehicleFitments,
      articles: db.articles,
      news: db.news,
      dealers: db.dealers,
      mediaAssets: db.mediaAssets,
      campaigns: db.campaigns.filter((c) => c.active),
      seoOverrides: db.seoOverrides,
    });
  });

  router.get('/public/products', (_req: Request, res: Response) => {
    res.json({ ok: true, data: getDb().products });
  });

  router.get('/public/compatibility', (req: Request, res: Response) => {
    const make = sanitizeText(req.query.make, 60).toLowerCase();
    const model = sanitizeText(req.query.model, 60).toLowerCase();
    const year = sanitizeText(req.query.year, 40).toLowerCase();
    const list = getDb().vehicleFitments.filter((r) => {
      if (make && r.make.toLowerCase() !== make) return false;
      if (model && r.model.toLowerCase() !== model) return false;
      if (year && r.yearRange.toLowerCase() !== year) return false;
      return true;
    });
    res.json({ ok: true, data: list });
  });

  router.get('/public/dealers', (req: Request, res: Response) => {
    const province = sanitizeText(req.query.province, 80).toLowerCase();
    const list = getDb().dealers.filter((d) => {
      if (province && province !== 'all' && d.province.toLowerCase() !== province) return false;
      return true;
    });
    res.json({ ok: true, data: list });
  });

  /* ==========================================================================
   * 2. PUBLIC FORMS & CONVERSION TRACKING
   * ========================================================================== */

  router.post('/forms/submit', async (req: Request, res: Response) => {
    const clientIp = req.ip || 'unknown';
    if (checkRateLimit(formRateStore, clientIp, FORM_RATE_WINDOW_MS, FORM_RATE_MAX)) {
      res.status(429).json({
        ok: false,
        code: 'RATE_LIMITED',
        message: `Bạn vừa gửi nhiều yêu cầu liên tiếp. Vui lòng thử lại sau ít phút hoặc gọi Hotline ${config.HOTLINE_DISPLAY}.`,
      });
      return;
    }

    const body = req.body && typeof req.body === 'object' ? req.body : {};
    const rawFormType = sanitizeText(body.formType, 24);
    const allowedTypes: InquiryType[] = ['contact', 'technical', 'warranty', 'dealer'];
    const formType: InquiryType | '' = allowedTypes.includes(rawFormType as InquiryType)
      ? (rawFormType as InquiryType)
      : '';

    const fullName = sanitizeText(body.fullName, 100);
    const phone = sanitizeText(body.phone, 30);
    const province = sanitizeText(body.province, 80);
    const message = sanitizeText(body.message, 2000);
    const companyName = sanitizeText(body.companyName, 140);
    const businessType = sanitizeText(body.businessType, 100);
    const expectedVolume = sanitizeText(body.expectedVolume, 100);
    const consent = body.consent === true;
    const honeypot = sanitizeText(body.website, 100);
    const renderedAt = typeof body.formRenderedAt === 'number' ? body.formRenderedAt : 0;

    if (honeypot.length > 0) {
      res.status(400).json({
        ok: false,
        code: 'SPAM_DETECTED',
        message: `Yêu cầu không hợp lệ. Vui lòng thử lại hoặc gọi Hotline ${config.HOTLINE_DISPLAY}.`,
      });
      return;
    }

    if (renderedAt > 0 && Date.now() - renderedAt < 1000) {
      res.status(400).json({
        ok: false,
        code: 'TOO_FAST',
        message: 'Vui lòng kiểm tra lại thông tin trước khi gửi.',
      });
      return;
    }

    const fieldErrors: Record<string, string> = {};
    if (!formType) fieldErrors.formType = 'Loại biểu mẫu không hợp lệ.';
    if (fullName.length < 2 || fullName.length > 100) {
      fieldErrors.fullName = 'Họ và tên cần từ 2 đến 100 ký tự.';
    }
    if (!isVietnamPhone(phone)) {
      fieldErrors.phone = 'Số điện thoại chưa đúng định dạng Việt Nam (ví dụ: 0964277628).';
    }
    if (province.length < 2 || province.length > 80) {
      fieldErrors.province = 'Vui lòng chọn tỉnh / thành phố.';
    }
    if (message.length < 10 || message.length > 2000) {
      fieldErrors.message = 'Nội dung cần từ 10 đến 2.000 ký tự.';
    }
    if (!consent) {
      fieldErrors.consent = 'Vui lòng đánh dấu đồng ý để VINAL AUTO liên hệ với bạn.';
    }

    if (Object.keys(fieldErrors).length > 0) {
      res.status(400).json({
        ok: false,
        code: 'VALIDATION_ERROR',
        message: 'Vui lòng kiểm tra lại các trường thông tin bị báo lỗi bên dưới.',
        fieldErrors,
      });
      return;
    }

    const now = new Date().toISOString();
    const record: CustomerInquiryRecord = {
      id: `INQ-${Date.now().toString(36).toUpperCase()}-${crypto.randomBytes(2).toString('hex').toUpperCase()}`,
      formType: formType as InquiryType,
      fullName,
      phone,
      province,
      ...(companyName ? { companyName } : {}),
      ...(businessType ? { businessType } : {}),
      ...(expectedVolume ? { expectedVolume } : {}),
      message,
      status: 'new',
      internalNotes: '',
      consentGivenAt: now,
      createdAt: now,
      updatedAt: now,
    };

    const db = getDb();
    db.inquiries.unshift(record);
    if (db.inquiries.length > 1000) db.inquiries.length = 1000;
    db.analyticsEvents.unshift({
      id: crypto.randomUUID(),
      eventName: formType === 'dealer' ? 'submit_dealer_application' : 'submit_inquiry',
      path: formType === 'dealer' ? '/dai-ly' : '/lien-he',
      label: `${formType}:${province}`,
      timestamp: now,
    });
    if (db.analyticsEvents.length > 2000) db.analyticsEvents.length = 2000;
    persistDb(db);

    // Optional external webhook forwarding (SSRF-guarded, best-effort)
    const webhookUrl = (config.SHEET_WEBHOOK_URL || process.env.FORM_WEBHOOK_URL || '').trim();
    const webhookSecret = (process.env.FORM_WEBHOOK_SECRET || '').trim();
    if (webhookUrl && isSafeWebhookUrl(webhookUrl)) {
      try {
        const controller = new AbortController();
        const timeout = setTimeout(() => controller.abort(), 5000);
        const headers: Record<string, string> = { 'Content-Type': 'application/json' };
        if (webhookSecret) headers['X-Vinal-Secret'] = webhookSecret;
        await fetch(webhookUrl, {
          method: 'POST',
          headers,
          signal: controller.signal,
          body: JSON.stringify({
            source: 'vinalstar-brand-hub',
            referenceId: record.id,
            formType: record.formType,
            fullName: record.fullName,
            phone: record.phone,
            province: record.province,
            companyName: record.companyName || '',
            businessType: record.businessType || '',
            expectedVolume: record.expectedVolume || '',
            message: record.message,
            consentGivenAt: record.consentGivenAt,
            ...(webhookSecret ? { secret: webhookSecret } : {}),
          }),
        }).catch(() => undefined);
        clearTimeout(timeout);
      } catch {
        // Already safely stored in Brand Hub database
      }
    }

    res.status(200).json({
      ok: true,
      code: 'SENT',
      referenceId: record.id,
      message:
        formType === 'dealer'
          ? `Đã tiếp nhận hồ sơ hợp tác đại lý (Mã: ${record.id}). Bộ phận kinh doanh VINAL AUTO sẽ liên hệ lại sớm nhất.`
          : `Đã tiếp nhận yêu cầu hỗ trợ (Mã: ${record.id}). Bộ phận kỹ thuật VINAL AUTO sẽ liên hệ qua số điện thoại bạn đã cung cấp.`,
    });
  });

  router.post('/analytics/event', (req: Request, res: Response) => {
    const body = req.body && typeof req.body === 'object' ? req.body : {};
    const eventName = sanitizeText(body.eventName, 60);
    const eventPath = sanitizeText(body.path, 160) || '/';
    const label = sanitizeText(body.label, 120);
    if (!eventName) {
      res.status(400).json({ ok: false });
      return;
    }
    const db = getDb();
    db.analyticsEvents.unshift({
      id: crypto.randomUUID(),
      eventName,
      path: eventPath,
      label,
      timestamp: new Date().toISOString(),
    });
    if (db.analyticsEvents.length > 2000) db.analyticsEvents.length = 2000;
    persistDb(db);
    res.json({ ok: true });
  });

  /* ==========================================================================
   * 3. ADMIN AUTHENTICATION (FIRST-RUN SETUP CLAIM + SCRYPT + BEARER)
   * ========================================================================== */

  router.get('/admin/auth/status', (_req: Request, res: Response) => {
    res.json({
      ok: true,
      needsSetup: needsFirstRunAdminSetup(),
      envPasscodeConfigured: getEnvAdminPasscode().length > 0,
      roles: Object.values(ROLE_DEFINITIONS),
    });
  });

  router.post('/admin/auth/setup', (req: Request, res: Response) => {
    if (!needsFirstRunAdminSetup()) {
      res.status(409).json({
        ok: false,
        message: 'Mật khẩu quản trị đã được thiết lập trước đó.',
      });
      return;
    }

    const body = req.body && typeof req.body === 'object' ? req.body : {};
    const email = sanitizeText(body.email, 120).toLowerCase() || 'admin@vinalauto.vn';
    const fullName = sanitizeText(body.fullName, 100) || 'Quản trị viên VINALSTAR';
    const password = typeof body.password === 'string' ? body.password : '';

    if (password.length < 8 || password.length > 128) {
      res.status(400).json({
        ok: false,
        message: 'Mật khẩu quản trị cần có ít nhất 8 ký tự.',
      });
      return;
    }

    const db = getDb();
    const primary = db.users.find((u) => u.role === 'super_admin') || db.users[0];
    if (primary) {
      primary.email = email;
      primary.fullName = fullName;
      primary.passwordHash = hashPassword(password);
      primary.active = true;
    } else {
      db.users.push({
        id: 'usr-primary-admin',
        email,
        fullName,
        role: 'super_admin',
        passwordHash: hashPassword(password),
        active: true,
        createdAt: new Date().toISOString(),
      });
    }
    db.setupClaimed = true;
    persistDb(db);

    const activeUser = db.users.find((u) => u.email === email)!;
    const token = issueAdminToken(activeUser);
    res.json({
      ok: true,
      token,
      user: {
        id: activeUser.id,
        email: activeUser.email,
        fullName: activeUser.fullName,
        role: activeUser.role,
      },
    });
  });

  router.post('/admin/auth/login', (req: Request, res: Response) => {
    const clientIp = req.ip || 'unknown';
    if (checkRateLimit(authRateStore, clientIp, AUTH_RATE_WINDOW_MS, AUTH_RATE_MAX)) {
      res.status(429).json({
        ok: false,
        message: 'Quá nhiều lần đăng nhập thất bại. Vui lòng thử lại sau ít phút.',
      });
      return;
    }

    const body = req.body && typeof req.body === 'object' ? req.body : {};
    const email = sanitizeText(body.email, 120).toLowerCase();
    const password = typeof body.password === 'string' ? body.password : '';

    if (!password) {
      res.status(400).json({ ok: false, message: 'Vui lòng nhập mật khẩu quản trị.' });
      return;
    }

    const db = getDb();
    const envPasscode = getEnvAdminPasscode();

    // Configured ADMIN_PASSCODE overrides primary super_admin login
    if (envPasscode.length > 0) {
      const providedBuf = Buffer.from(password, 'utf-8');
      const expectedBuf = Buffer.from(envPasscode, 'utf-8');
      const matchesEnv =
        providedBuf.length === expectedBuf.length &&
        crypto.timingSafeEqual(providedBuf, expectedBuf);
      if (matchesEnv) {
        const primary =
          db.users.find((u) => u.role === 'super_admin' && u.active) || db.users[0];
        if (!email || email === primary.email.toLowerCase()) {
          const token = issueAdminToken(primary);
          res.json({
            ok: true,
            token,
            user: {
              id: primary.id,
              email: primary.email,
              fullName: primary.fullName,
              role: primary.role,
            },
          });
          return;
        }
      }
    }

    const targetUser = email
      ? db.users.find((u) => u.active && u.email.toLowerCase() === email)
      : db.users.find((u) => u.active && u.role === 'super_admin');

    if (!targetUser || !verifyPassword(password, targetUser.passwordHash)) {
      res.status(401).json({
        ok: false,
        message: 'Email hoặc mật khẩu quản trị không chính xác.',
      });
      return;
    }

    const token = issueAdminToken(targetUser);
    res.json({
      ok: true,
      token,
      user: {
        id: targetUser.id,
        email: targetUser.email,
        fullName: targetUser.fullName,
        role: targetUser.role,
      },
    });
  });

  router.post('/admin/auth/logout', requireAdmin('overview', 'read'), (req: AuthedRequest, res: Response) => {
    if (req.rawBearerToken) revokeAdminToken(req.rawBearerToken);
    res.json({ ok: true });
  });

  router.get('/admin/auth/me', requireAdmin('overview', 'read'), (req: AuthedRequest, res: Response) => {
    res.json({ ok: true, user: req.adminSession });
  });

  /* ==========================================================================
   * 4. PROTECTED ADMIN MANAGEMENT APIs (RBAC ENFORCED)
   * ========================================================================== */

  router.get('/admin/overview', requireAdmin('overview', 'read'), (_req: AuthedRequest, res: Response) => {
    const db = getDb();
    const eventCounts: Record<string, number> = {};
    for (const ev of db.analyticsEvents) {
      eventCounts[ev.eventName] = (eventCounts[ev.eventName] || 0) + 1;
    }
    res.json({
      ok: true,
      stats: {
        products: db.products.length,
        categories: db.categories.length,
        technologies: db.technologies.length,
        vehicleFitments: db.vehicleFitments.length,
        articles: db.articles.length + db.news.length,
        dealers: db.dealers.length,
        inquiriesTotal: db.inquiries.length,
        inquiriesNew: db.inquiries.filter((i) => i.status === 'new').length,
        dealerApplications: db.inquiries.filter((i) => i.formType === 'dealer').length,
        mediaAssets: db.mediaAssets.length,
        campaignsActive: db.campaigns.filter((c) => c.active).length,
        usersActive: db.users.filter((u) => u.active).length,
      },
      eventCounts,
      recentEvents: db.analyticsEvents.slice(0, 25),
      recentInquiries: db.inquiries.slice(0, 8),
    });
  });

  // --- PRODUCTS CRUD ---
  router.get('/admin/products', requireAdmin('products', 'read'), (_req, res) => {
    res.json({ ok: true, data: getDb().products });
  });

  router.post('/admin/products', requireAdmin('products', 'write'), (req, res) => {
    const body = req.body && typeof req.body === 'object' ? req.body : {};
    const tenNhom = sanitizeText(body.ten_nhom, 120);
    const tenDong = sanitizeText(body.ten_dong, 180) || tenNhom;
    const slug = slugify(sanitizeText(body.slug, 100) || tenNhom);
    if (!tenNhom || !slug) {
      res.status(400).json({ ok: false, message: 'Cần nhập tên sản phẩm hợp lệ.' });
      return;
    }
    const db = getDb();
    const existingIdx = db.products.findIndex((p) => p.slug === slug);
    const baseTemplate = db.products[0];
    const nextProduct = {
      ...(existingIdx >= 0 ? db.products[existingIdx] : baseTemplate),
      slug,
      ten_nhom: tenNhom,
      ten_dong: tenDong,
      ten_noi_bat: sanitizeText(body.ten_noi_bat, 80) || tenNhom,
      ma: sanitizeText(body.ma, 60) || '[CẦN ĐIỀN]',
      danh_muc_slug: sanitizeText(body.danh_muc_slug, 80) || 'he-thong-gat-mua',
      danh_muc_ten: sanitizeText(body.danh_muc_ten, 100) || 'Hệ thống gạt mưa',
      cau_ngan: sanitizeText(body.cau_ngan, 240) || 'Sản phẩm chính hãng VINALSTAR.',
      mo_ta_ngan: sanitizeText(body.mo_ta_ngan, 800) || sanitizeText(body.cau_ngan, 240),
      cong_nghe_tom_tat: sanitizeText(body.cong_nghe_tom_tat, 800),
      tuong_thich_ghi_chu: sanitizeText(body.tuong_thich_ghi_chu, 600),
      san_pham_moi: Boolean(body.san_pham_moi),
    };
    if (existingIdx >= 0) {
      db.products[existingIdx] = nextProduct;
    } else {
      db.products.push(nextProduct);
    }
    persistDb(db);
    res.json({ ok: true, data: nextProduct });
  });

  router.delete('/admin/products/:slug', requireAdmin('products', 'delete'), (req, res) => {
    const slug = sanitizeText(req.params.slug, 100);
    const db = getDb();
    const before = db.products.length;
    db.products = db.products.filter((p) => p.slug !== slug);
    if (db.products.length === before) {
      res.status(404).json({ ok: false, message: 'Không tìm thấy sản phẩm.' });
      return;
    }
    persistDb(db);
    res.json({ ok: true });
  });

  // --- CATEGORIES CRUD ---
  router.get('/admin/categories', requireAdmin('categories', 'read'), (_req, res) => {
    res.json({ ok: true, data: getDb().categories });
  });

  router.post('/admin/categories', requireAdmin('categories', 'write'), (req, res) => {
    const body = req.body && typeof req.body === 'object' ? req.body : {};
    const name = sanitizeText(body.name, 100);
    const slug = slugify(sanitizeText(body.slug, 80) || name);
    if (!name || !slug) {
      res.status(400).json({ ok: false, message: 'Vui lòng nhập tên danh mục.' });
      return;
    }
    const db = getDb();
    const idx = db.categories.findIndex((c) => c.slug === slug);
    const item = {
      id: idx >= 0 ? db.categories[idx].id : Math.max(0, ...db.categories.map((c) => c.id)) + 1,
      slug,
      name,
      englishName: sanitizeText(body.englishName, 100) || name,
      shortDescription: sanitizeText(body.shortDescription, 400),
      heroImageUrl: isSafePublicUrl(sanitizeText(body.heroImageUrl, 240))
        ? sanitizeText(body.heroImageUrl, 240)
        : idx >= 0
          ? db.categories[idx].heroImageUrl
          : '',
      iconName: sanitizeText(body.iconName, 40) || 'wrench',
      sortOrder: Number.isFinite(Number(body.sortOrder))
        ? Number(body.sortOrder)
        : db.categories.length + 1,
      productCount: db.products.filter((p) => p.danh_muc_slug === slug).length,
    };
    if (idx >= 0) db.categories[idx] = item;
    else db.categories.push(item);
    persistDb(db);
    res.json({ ok: true, data: item });
  });

  // --- TECHNICAL INFO & COMPATIBILITY ---
  router.get('/admin/technology', requireAdmin('technology', 'read'), (_req, res) => {
    const db = getDb();
    res.json({ ok: true, technologies: db.technologies, vehicleFitments: db.vehicleFitments });
  });

  router.post('/admin/technology/fitment', requireAdmin('technology', 'write'), (req, res) => {
    const body = req.body && typeof req.body === 'object' ? req.body : {};
    const make = sanitizeText(body.make, 60);
    const model = sanitizeText(body.model, 60);
    const yearRange = sanitizeText(body.yearRange, 40);
    const version = sanitizeText(body.version, 100);
    if (!make || !model || !yearRange) {
      res.status(400).json({ ok: false, message: 'Cần nhập hãng xe, dòng xe và đời xe.' });
      return;
    }
    const db = getDb();
    const id = sanitizeText(body.id, 100) || slugify(`${make}-${model}-${yearRange}-${Date.now()}`);
    const record = {
      id,
      make,
      model,
      yearRange,
      version: version || 'Tiêu chuẩn',
      wiperDriverInch: Number(body.wiperDriverInch) || 24,
      wiperDriverMm: Number(body.wiperDriverMm) || 600,
      wiperPassengerInch: Number(body.wiperPassengerInch) || 16,
      wiperPassengerMm: Number(body.wiperPassengerMm) || 400,
      wiperConnector: sanitizeText(body.wiperConnector, 100) || 'Móc chữ U (U-Hook)',
      recommendedWiperSlugs: Array.isArray(body.recommendedWiperSlugs)
        ? body.recommendedWiperSlugs.map((s: unknown) => sanitizeText(s, 60)).filter(Boolean)
        : ['gat-mua-aeroglide', 'gat-mua-three-glide'],
      cabinFilterCode: (body.cabinFilterCode === 'VN-LGDH-V' ? 'VN-LGDH-V' : 'VN-LGDH') as
        | 'VN-LGDH'
        | 'VN-LGDH-V',
      cabinFilterDimensionMm: sanitizeText(body.cabinFilterDimensionMm, 120) || 'Theo mã dòng xe VN-LGDH',
      recommendedFilterSlug:
        body.cabinFilterCode === 'VN-LGDH-V' ? 'loc-gio-dieu-hoa-cao-cap' : 'loc-gio-dieu-hoa',
      verificationStatus: (body.verificationStatus === 'measure_connector'
        ? 'measure_connector'
        : 'verified') as 'verified' | 'measure_connector',
      verificationNote:
        sanitizeText(body.verificationNote, 400) ||
        'Đã xác minh kích thước trong dải quy cách chính hãng VINALSTAR.',
    };
    const idx = db.vehicleFitments.findIndex((f) => f.id === id);
    if (idx >= 0) db.vehicleFitments[idx] = record;
    else db.vehicleFitments.unshift(record);
    persistDb(db);
    res.json({ ok: true, data: record });
  });

  // --- ARTICLES & NEWS CRUD ---
  router.get('/admin/articles', requireAdmin('articles', 'read'), (_req, res) => {
    const db = getDb();
    res.json({ ok: true, articles: db.articles, news: db.news });
  });

  router.post('/admin/articles', requireAdmin('articles', 'write'), (req, res) => {
    const body = req.body && typeof req.body === 'object' ? req.body : {};
    const title = sanitizeText(body.tieu_de, 180);
    const summary = sanitizeText(body.tom_tat, 400);
    const contentText = sanitizeText(body.contentText, 5000);
    const loaiBai = body.loai_bai === 'news' ? 'news' : 'knowledge';
    const slug = slugify(sanitizeText(body.slug, 100) || title);
    if (!title || !summary || !slug) {
      res.status(400).json({ ok: false, message: 'Cần nhập tiêu đề và tóm tắt bài viết.' });
      return;
    }
    const db = getDb();
    const list = loaiBai === 'news' ? db.news : db.articles;
    const idx = list.findIndex((a) => a.slug === slug);
    const paragraphs = contentText
      .split(/\n{2,}/)
      .map((p) => p.trim())
      .filter(Boolean)
      .map((chu) => ({ loai: 'p' as const, chu }));

    const nextArticle = {
      ...(idx >= 0 ? list[idx] : db.articles[0]),
      slug,
      tieu_de: title,
      tom_tat: summary,
      ngay: sanitizeText(body.ngay, 20) || new Date().toISOString().slice(0, 10),
      san_pham: sanitizeText(body.san_pham, 60) || 'gat-mua',
      chuyen_muc:
        sanitizeText(body.chuyen_muc, 60) ||
        (loaiBai === 'news' ? 'Tin thương hiệu' : 'bao-duong-dinh-ky'),
      loai_bai: loaiBai as 'knowledge' | 'news',
      noi_dung: paragraphs.length > 0 ? paragraphs : [{ loai: 'p' as const, chu: summary }],
    };

    if (idx >= 0) list[idx] = nextArticle;
    else list.unshift(nextArticle);
    persistDb(db);
    res.json({ ok: true, data: nextArticle });
  });

  router.delete('/admin/articles/:slug', requireAdmin('articles', 'delete'), (req, res) => {
    const slug = sanitizeText(req.params.slug, 100);
    const db = getDb();
    db.articles = db.articles.filter((a) => a.slug !== slug);
    db.news = db.news.filter((n) => n.slug !== slug);
    persistDb(db);
    res.json({ ok: true });
  });

  // --- MEDIA ASSETS ---
  router.get('/admin/media', requireAdmin('media', 'read'), (_req, res) => {
    res.json({ ok: true, data: getDb().mediaAssets });
  });

  router.post('/admin/media', requireAdmin('media', 'write'), (req, res) => {
    const body = req.body && typeof req.body === 'object' ? req.body : {};
    const title = sanitizeText(body.title, 140);
    const url = sanitizeText(body.url, 300);
    if (!title || !isSafePublicUrl(url)) {
      res.status(400).json({ ok: false, message: 'Vui lòng nhập tiêu đề và đường dẫn tệp hợp lệ.' });
      return;
    }
    const db = getDb();
    const asset = {
      id: `media-${Date.now().toString(36)}`,
      title,
      category: (['Logo & Nhận diện', 'Tài liệu kỹ thuật', 'Ảnh studio sản phẩm'].includes(
        body.category
      )
        ? body.category
        : 'Ảnh studio sản phẩm') as
        | 'Logo & Nhận diện'
        | 'Tài liệu kỹ thuật'
        | 'Ảnh studio sản phẩm',
      format: sanitizeText(body.format, 20).toUpperCase() || 'WEBP',
      dimensions: sanitizeText(body.dimensions, 80) || 'Chính hãng',
      url,
      downloadable: body.downloadable !== false,
      description: sanitizeText(body.description, 300),
    };
    db.mediaAssets.unshift(asset);
    persistDb(db);
    res.json({ ok: true, data: asset });
  });

  // --- DEALERS CRUD ---
  router.get('/admin/dealers', requireAdmin('dealers', 'read'), (_req, res) => {
    res.json({ ok: true, data: getDb().dealers });
  });

  router.post('/admin/dealers', requireAdmin('dealers', 'write'), (req, res) => {
    const body = req.body && typeof req.body === 'object' ? req.body : {};
    const name = sanitizeText(body.name, 140);
    const province = sanitizeText(body.province, 80);
    const address = sanitizeText(body.address, 260);
    const phone = sanitizeText(body.phone, 30);
    if (!name || !province || !address) {
      res.status(400).json({ ok: false, message: 'Vui lòng nhập tên đại lý, tỉnh/thành và địa chỉ.' });
      return;
    }
    const db = getDb();
    const slug = slugify(sanitizeText(body.slug, 100) || name);
    const idx = db.dealers.findIndex((d) => d.slug === slug || d.id === Number(body.id));
    const mapsRaw = sanitizeText(body.googleMapsUrl, 300);
    const dealer = {
      id: idx >= 0 ? db.dealers[idx].id : Math.max(0, ...db.dealers.map((d) => d.id)) + 1,
      slug,
      name,
      dealerType: sanitizeText(body.dealerType, 80) || 'Đại lý ủy quyền chính hãng',
      province,
      district: sanitizeText(body.district, 100),
      address,
      phone: phone || config.HOTLINE_DISPLAY,
      businessHours: sanitizeText(body.businessHours, 120) || '08:00 – 18:00 (Thứ 2 – Thứ 7)',
      latitude: body.latitude !== '' && Number.isFinite(Number(body.latitude)) ? Number(body.latitude) : null,
      longitude: body.longitude !== '' && Number.isFinite(Number(body.longitude)) ? Number(body.longitude) : null,
      googleMapsUrl: isSafePublicUrl(mapsRaw) ? mapsRaw : config.GOOGLE_MAPS_URL,
      servicesOffered: sanitizeText(body.servicesOffered, 300) || 'Phân phối & Lắp đặt sản phẩm VINALSTAR',
      isAuthorized: body.isAuthorized !== false,
    };
    if (idx >= 0) db.dealers[idx] = dealer;
    else db.dealers.push(dealer);
    persistDb(db);
    res.json({ ok: true, data: dealer });
  });

  router.delete('/admin/dealers/:id', requireAdmin('dealers', 'delete'), (req, res) => {
    const id = Number(req.params.id);
    const db = getDb();
    db.dealers = db.dealers.filter((d) => d.id !== id);
    persistDb(db);
    res.json({ ok: true });
  });

  // --- CUSTOMER INQUIRIES & PARTNER LEADS ---
  router.get('/admin/inquiries', requireAdmin('inquiries', 'read'), (_req, res) => {
    res.json({ ok: true, data: getDb().inquiries });
  });

  router.patch('/admin/inquiries/:id', requireAdmin('inquiries', 'write'), (req, res) => {
    const id = sanitizeText(req.params.id, 80);
    const body = req.body && typeof req.body === 'object' ? req.body : {};
    const db = getDb();
    const record = db.inquiries.find((i) => i.id === id);
    if (!record) {
      res.status(404).json({ ok: false, message: 'Không tìm thấy yêu cầu khách hàng.' });
      return;
    }
    const allowedStatuses: InquiryStatus[] = ['new', 'in_review', 'contacted', 'resolved'];
    if (allowedStatuses.includes(body.status as InquiryStatus)) {
      record.status = body.status as InquiryStatus;
    }
    if (typeof body.internalNotes === 'string') {
      record.internalNotes = sanitizeText(body.internalNotes, 1000);
    }
    record.updatedAt = new Date().toISOString();
    persistDb(db);
    res.json({ ok: true, data: record });
  });

  // --- SEO & CAMPAIGNS ---
  router.get('/admin/seo', requireAdmin('seo', 'read'), (_req, res) => {
    const db = getDb();
    res.json({ ok: true, seoOverrides: db.seoOverrides, campaigns: db.campaigns });
  });

  router.post('/admin/seo', requireAdmin('seo', 'write'), (req, res) => {
    const body = req.body && typeof req.body === 'object' ? req.body : {};
    const routePath = sanitizeText(body.routePath, 160);
    const title = sanitizeText(body.title, 180);
    const description = sanitizeText(body.description, 320);
    if (!routePath.startsWith('/') || !title) {
      res.status(400).json({ ok: false, message: 'Cần nhập đường dẫn bắt đầu bằng / và tiêu đề SEO.' });
      return;
    }
    const db = getDb();
    const entry = {
      routePath,
      title,
      description,
      robots: sanitizeText(body.robots, 40) || 'index, follow',
      updatedAt: new Date().toISOString(),
    };
    const idx = db.seoOverrides.findIndex((s) => s.routePath === routePath);
    if (idx >= 0) db.seoOverrides[idx] = entry;
    else db.seoOverrides.push(entry);
    persistDb(db);
    res.json({ ok: true, data: entry });
  });

  router.patch('/admin/campaigns/:slug', requireAdmin('seo', 'write'), (req, res) => {
    const slug = sanitizeText(req.params.slug, 100);
    const body = req.body && typeof req.body === 'object' ? req.body : {};
    const db = getDb();
    const campaign = db.campaigns.find((c) => c.slug === slug);
    if (!campaign) {
      res.status(404).json({ ok: false, message: 'Không tìm thấy chiến dịch.' });
      return;
    }
    if (typeof body.active === 'boolean') campaign.active = body.active;
    if (typeof body.title === 'string' && body.title.trim()) {
      campaign.title = sanitizeText(body.title, 180);
    }
    persistDb(db);
    res.json({ ok: true, data: campaign });
  });

  // --- USER ROLES & PERMISSIONS (RBAC) ---
  router.get('/admin/users', requireAdmin('users', 'read'), (_req, res) => {
    const safeUsers = getDb().users.map(({ passwordHash: _hash, ...rest }) => rest);
    res.json({ ok: true, data: safeUsers, roles: Object.values(ROLE_DEFINITIONS) });
  });

  router.post('/admin/users', requireAdmin('users', 'write'), (req, res) => {
    const body = req.body && typeof req.body === 'object' ? req.body : {};
    const email = sanitizeText(body.email, 120).toLowerCase();
    const fullName = sanitizeText(body.fullName, 100);
    const password = typeof body.password === 'string' ? body.password : '';
    const role = body.role as AdminRole;
    if (!email || !email.includes('@') || !fullName || !ROLE_DEFINITIONS[role]) {
      res.status(400).json({ ok: false, message: 'Vui lòng nhập email, họ tên và vai trò hợp lệ.' });
      return;
    }
    if (password.length < 8) {
      res.status(400).json({ ok: false, message: 'Mật khẩu tài khoản mới cần tối thiểu 8 ký tự.' });
      return;
    }
    const db = getDb();
    if (db.users.some((u) => u.email.toLowerCase() === email)) {
      res.status(409).json({ ok: false, message: 'Email quản trị này đã tồn tại.' });
      return;
    }
    const newUser = {
      id: `usr-${Date.now().toString(36)}`,
      email,
      fullName,
      role,
      passwordHash: hashPassword(password),
      active: true,
      createdAt: new Date().toISOString(),
    };
    db.users.push(newUser);
    persistDb(db);
    const { passwordHash: _ignored, ...safeUser } = newUser;
    res.json({ ok: true, data: safeUser });
  });

  router.patch('/admin/users/:id', requireAdmin('users', 'write'), (req, res) => {
    const id = sanitizeText(req.params.id, 80);
    const body = req.body && typeof req.body === 'object' ? req.body : {};
    const db = getDb();
    const target = db.users.find((u) => u.id === id);
    if (!target) {
      res.status(404).json({ ok: false, message: 'Không tìm thấy tài khoản.' });
      return;
    }
    if (body.role && ROLE_DEFINITIONS[body.role as AdminRole]) {
      target.role = body.role as AdminRole;
    }
    if (typeof body.active === 'boolean') {
      target.active = body.active;
    }
    persistDb(db);
    const { passwordHash: _ignored, ...safeUser } = target;
    res.json({ ok: true, data: safeUser });
  });

  return router;
}
