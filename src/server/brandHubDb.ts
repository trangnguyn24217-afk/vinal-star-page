import crypto from 'node:crypto';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { ARTICLES, type Article } from '../data/articles';
import {
  INITIAL_BRAND_PRODUCTS,
  INITIAL_CATEGORIES,
  INITIAL_NEWS,
  type DealerRecord,
  type ProductCategory,
} from '../data/brandHubStore';
import {
  CORE_TECHNOLOGIES,
  INITIAL_CAMPAIGNS,
  INITIAL_DEALERS,
  INITIAL_MEDIA_ASSETS,
  VERIFIED_VEHICLE_FITMENTS,
  type BrandMediaAsset,
  type CampaignLandingPage,
  type MaterialTechnology,
  type VehicleFitmentRecord,
} from '../data/platformData';
import type { Product } from '../data/products';
import type { AdminRole } from '../utils/rbacLogic';

function resolveWritableDbPath(): string {
  const candidates = [
    path.resolve(process.cwd(), 'data'),
    path.resolve(os.tmpdir(), 'vinalstar-brand-hub'),
  ];
  for (const dir of candidates) {
    try {
      if (!fs.existsSync(dir)) {
        fs.mkdirSync(dir, { recursive: true });
      }
      fs.accessSync(dir, fs.constants.W_OK);
      return path.resolve(dir, 'brand-hub-db.json');
    } catch {
      // Try next writable directory (e.g., os.tmpdir() on read-only containers)
    }
  }
  return path.resolve(os.tmpdir(), 'vinalstar-brand-hub-db.json');
}

const DB_PATH = resolveWritableDbPath();

export type InquiryType = 'contact' | 'technical' | 'warranty' | 'dealer';
export type InquiryStatus = 'new' | 'in_review' | 'contacted' | 'resolved';

export interface CustomerInquiryRecord {
  id: string;
  formType: InquiryType;
  fullName: string;
  phone: string;
  province: string;
  companyName?: string;
  businessType?: string;
  expectedVolume?: string;
  message: string;
  status: InquiryStatus;
  internalNotes: string;
  consentGivenAt: string;
  createdAt: string;
  updatedAt: string;
}

export interface SeoOverrideRecord {
  routePath: string;
  title: string;
  description: string;
  ogImage?: string;
  robots?: string;
  updatedAt: string;
}

export interface AdminUserRecord {
  id: string;
  email: string;
  fullName: string;
  role: AdminRole;
  passwordHash: string; // format: salt:scryptHex (empty until setup if primary)
  active: boolean;
  createdAt: string;
}

export interface AnalyticsEventRecord {
  id: string;
  eventName: string;
  path: string;
  label?: string;
  timestamp: string;
}

export interface BrandHubDatabase {
  version: number;
  products: Product[];
  categories: ProductCategory[];
  technologies: MaterialTechnology[];
  vehicleFitments: VehicleFitmentRecord[];
  articles: Article[];
  news: Article[];
  dealers: DealerRecord[];
  mediaAssets: BrandMediaAsset[];
  campaigns: CampaignLandingPage[];
  inquiries: CustomerInquiryRecord[];
  seoOverrides: SeoOverrideRecord[];
  users: AdminUserRecord[];
  analyticsEvents: AnalyticsEventRecord[];
  setupClaimed: boolean;
}

export function hashPassword(plain: string): string {
  const salt = crypto.randomBytes(16).toString('hex');
  const derived = crypto.scryptSync(plain, salt, 64).toString('hex');
  return `${salt}:${derived}`;
}

export function verifyPassword(plain: string, storedHash: string): boolean {
  if (!storedHash || !storedHash.includes(':')) return false;
  const [salt, expectedHex] = storedHash.split(':');
  if (!salt || !expectedHex) return false;
  const derived = crypto.scryptSync(plain, salt, 64);
  const expected = Buffer.from(expectedHex, 'hex');
  if (derived.length !== expected.length) return false;
  return crypto.timingSafeEqual(derived, expected);
}

function createInitialDatabase(): BrandHubDatabase {
  const now = new Date().toISOString();
  return {
    version: 1,
    products: structuredClone(INITIAL_BRAND_PRODUCTS),
    categories: structuredClone(INITIAL_CATEGORIES),
    technologies: structuredClone(CORE_TECHNOLOGIES),
    vehicleFitments: structuredClone(VERIFIED_VEHICLE_FITMENTS),
    articles: structuredClone(ARTICLES),
    news: structuredClone(INITIAL_NEWS),
    dealers: structuredClone(INITIAL_DEALERS),
    mediaAssets: structuredClone(INITIAL_MEDIA_ASSETS),
    campaigns: structuredClone(INITIAL_CAMPAIGNS),
    inquiries: [],
    seoOverrides: [
      {
        routePath: '/',
        title: 'VINALSTAR — Hệ Sinh Thái Phụ Kiện & Chăm Sóc Ô Tô Chính Hãng | VINAL AUTO',
        description:
          'Nền tảng thương hiệu chính thức của VINALSTAR (Công ty TNHH VINAL): gạt mưa AeroGlide & THREE-GLIDE, lọc gió điều hòa F6 + than hoạt tính, tẩy ố kính VN-TOK và viên sủi rửa kính.',
        robots: 'index, follow',
        updatedAt: now,
      },
      {
        routePath: '/cong-nghe',
        title: 'Trung Tâm Công Nghệ & Kỹ Thuật Vật Liệu | VINALSTAR',
        description:
          'Khám phá 6 nền tảng vật liệu VINALSTAR: Graphite Nano, Thép 14 mm, Thép SK5, Giấy lọc F6, Than hoạt tính Iodine 800 và Cerium Dioxide.',
        robots: 'index, follow',
        updatedAt: now,
      },
      {
        routePath: '/tra-cuu-xe',
        title: 'Tra Cứu Tương Thích Theo Xe — Gạt Mưa & Lọc Gió | VINALSTAR',
        description:
          'Chọn hãng xe, dòng xe, đời xe và phiên bản để tra cứu kích thước gạt mưa và lọc gió điều hòa VINALSTAR đã xác minh.',
        robots: 'index, follow',
        updatedAt: now,
      },
    ],
    users: [
      {
        id: 'usr-primary-admin',
        email: 'admin@vinalauto.vn',
        fullName: 'Quản trị viên hệ thống VINALSTAR',
        role: 'super_admin',
        passwordHash: '',
        active: true,
        createdAt: now,
      },
    ],
    analyticsEvents: [],
    setupClaimed: false,
  };
}

let cachedDb: BrandHubDatabase | null = null;

function ensureDataDir(): void {
  try {
    const dir = path.dirname(DB_PATH);
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
    }
  } catch {
    // Non-fatal on ephemeral/read-only filesystems; in-memory cache still serves requests
  }
}

export function getDb(): BrandHubDatabase {
  if (cachedDb) return cachedDb;
  ensureDataDir();
  if (fs.existsSync(DB_PATH)) {
    try {
      const raw = fs.readFileSync(DB_PATH, 'utf-8');
      const parsed = JSON.parse(raw) as Partial<BrandHubDatabase>;
      const fallback = createInitialDatabase();
      cachedDb = {
        ...fallback,
        ...parsed,
        products: Array.isArray(parsed.products) && parsed.products.length > 0 ? parsed.products : fallback.products,
        categories: Array.isArray(parsed.categories) && parsed.categories.length > 0 ? parsed.categories : fallback.categories,
        technologies: Array.isArray(parsed.technologies) && parsed.technologies.length > 0 ? parsed.technologies : fallback.technologies,
        vehicleFitments: Array.isArray(parsed.vehicleFitments) && parsed.vehicleFitments.length > 0 ? parsed.vehicleFitments : fallback.vehicleFitments,
        articles: Array.isArray(parsed.articles) && parsed.articles.length > 0 ? parsed.articles : fallback.articles,
        news: Array.isArray(parsed.news) && parsed.news.length > 0 ? parsed.news : fallback.news,
        dealers: Array.isArray(parsed.dealers) && parsed.dealers.length > 0 ? parsed.dealers : fallback.dealers,
        mediaAssets: Array.isArray(parsed.mediaAssets) && parsed.mediaAssets.length > 0 ? parsed.mediaAssets : fallback.mediaAssets,
        campaigns: Array.isArray(parsed.campaigns) && parsed.campaigns.length > 0 ? parsed.campaigns : fallback.campaigns,
        inquiries: Array.isArray(parsed.inquiries) ? parsed.inquiries : [],
        seoOverrides: Array.isArray(parsed.seoOverrides) ? parsed.seoOverrides : fallback.seoOverrides,
        users: Array.isArray(parsed.users) && parsed.users.length > 0 ? parsed.users : fallback.users,
        analyticsEvents: Array.isArray(parsed.analyticsEvents) ? parsed.analyticsEvents : [],
        setupClaimed: Boolean(parsed.setupClaimed),
      };
      return cachedDb;
    } catch {
      cachedDb = createInitialDatabase();
      persistDb(cachedDb);
      return cachedDb;
    }
  }
  cachedDb = createInitialDatabase();
  persistDb(cachedDb);
  return cachedDb;
}

export function persistDb(db: BrandHubDatabase): void {
  cachedDb = db;
  try {
    ensureDataDir();
    const tmpPath = `${DB_PATH}.${process.pid}.tmp`;
    fs.writeFileSync(tmpPath, JSON.stringify(db, null, 2), 'utf-8');
    fs.renameSync(tmpPath, DB_PATH);
  } catch (err) {
    console.warn('BrandHub DB disk persistence skipped (in-memory active):', err);
  }
}

/* ============================================================================
 * SERVER-VERIFIED SESSION TOKENS (HMAC-SHA256 BEARER, HELD IN MEMORY ONLY)
 * ============================================================================ */

const SESSION_SECRET =
  (process.env.SESSION_SECRET || '').trim() || crypto.randomBytes(32).toString('hex');
const SESSION_TTL_MS = 8 * 60 * 60 * 1000;
const revokedTokens = new Set<string>();

export interface SessionPayload {
  userId: string;
  email: string;
  fullName: string;
  role: AdminRole;
  exp: number;
  jti: string;
}

export function issueAdminToken(user: Pick<AdminUserRecord, 'id' | 'email' | 'fullName' | 'role'>): string {
  const payload: SessionPayload = {
    userId: user.id,
    email: user.email,
    fullName: user.fullName,
    role: user.role,
    exp: Date.now() + SESSION_TTL_MS,
    jti: crypto.randomBytes(12).toString('hex'),
  };
  const encoded = Buffer.from(JSON.stringify(payload), 'utf-8').toString('base64url');
  const sig = crypto.createHmac('sha256', SESSION_SECRET).update(encoded).digest('base64url');
  return `${encoded}.${sig}`;
}

export function verifyAdminToken(token: string): SessionPayload | null {
  if (!token || !token.includes('.')) return null;
  if (revokedTokens.has(token)) return null;
  const [encoded, sig] = token.split('.');
  if (!encoded || !sig) return null;
  const expectedSig = crypto
    .createHmac('sha256', SESSION_SECRET)
    .update(encoded)
    .digest('base64url');
  const sigBuf = Buffer.from(sig);
  const expectedBuf = Buffer.from(expectedSig);
  if (sigBuf.length !== expectedBuf.length || !crypto.timingSafeEqual(sigBuf, expectedBuf)) {
    return null;
  }
  try {
    const parsed = JSON.parse(Buffer.from(encoded, 'base64url').toString('utf-8')) as SessionPayload;
    if (!parsed.exp || Date.now() > parsed.exp) return null;
    return parsed;
  } catch {
    return null;
  }
}

export function revokeAdminToken(token: string): void {
  if (token) {
    revokedTokens.add(token);
    if (revokedTokens.size > 2000) {
      revokedTokens.clear();
    }
  }
}

export function getEnvAdminPasscode(): string {
  return (process.env.ADMIN_PASSCODE || '').trim();
}

export function needsFirstRunAdminSetup(): boolean {
  if (getEnvAdminPasscode().length > 0) return false;
  const db = getDb();
  const hasAnyPassword = db.users.some((u) => u.active && u.passwordHash.includes(':'));
  return !db.setupClaimed && !hasAnyPassword;
}
