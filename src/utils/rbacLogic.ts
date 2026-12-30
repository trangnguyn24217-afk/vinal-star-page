export type AdminRole = 'super_admin' | 'content_editor' | 'dealer_manager' | 'analyst';

export type AdminResource =
  | 'overview'
  | 'products'
  | 'categories'
  | 'technology'
  | 'articles'
  | 'media'
  | 'dealers'
  | 'inquiries'
  | 'seo'
  | 'users';

export type AdminAction = 'read' | 'write' | 'delete';

export interface RoleDefinition {
  role: AdminRole;
  label: string;
  description: string;
  permissions: Record<AdminResource, AdminAction[]>;
}

export const ROLE_DEFINITIONS: Record<AdminRole, RoleDefinition> = {
  super_admin: {
    role: 'super_admin',
    label: 'Quản trị cấp cao (Super Admin)',
    description: 'Toàn quyền quản trị hệ thống, dữ liệu sản phẩm, đại lý, SEO và phân quyền nhân sự.',
    permissions: {
      overview: ['read'],
      products: ['read', 'write', 'delete'],
      categories: ['read', 'write', 'delete'],
      technology: ['read', 'write', 'delete'],
      articles: ['read', 'write', 'delete'],
      media: ['read', 'write', 'delete'],
      dealers: ['read', 'write', 'delete'],
      inquiries: ['read', 'write', 'delete'],
      seo: ['read', 'write', 'delete'],
      users: ['read', 'write', 'delete'],
    },
  },
  content_editor: {
    role: 'content_editor',
    label: 'Biên tập Nội dung & Kỹ thuật',
    description: 'Quản trị sản phẩm, danh mục, thông tin kỹ thuật, bài viết kiến thức, media và SEO.',
    permissions: {
      overview: ['read'],
      products: ['read', 'write'],
      categories: ['read', 'write'],
      technology: ['read', 'write'],
      articles: ['read', 'write', 'delete'],
      media: ['read', 'write'],
      dealers: ['read'],
      inquiries: ['read'],
      seo: ['read', 'write'],
      users: [],
    },
  },
  dealer_manager: {
    role: 'dealer_manager',
    label: 'Quản lý Đại lý & CSKH',
    description: 'Quản lý hệ thống đại lý, phê duyệt hồ sơ hợp tác B2B và xử lý yêu cầu khách hàng.',
    permissions: {
      overview: ['read'],
      products: ['read'],
      categories: ['read'],
      technology: ['read'],
      articles: ['read'],
      media: ['read'],
      dealers: ['read', 'write', 'delete'],
      inquiries: ['read', 'write'],
      seo: ['read'],
      users: [],
    },
  },
  analyst: {
    role: 'analyst',
    label: 'Chuyên viên Phân tích (Chỉ đọc)',
    description: 'Xem thống kê chuyển đổi, tổng quan danh mục, đại lý và báo cáo yêu cầu khách hàng.',
    permissions: {
      overview: ['read'],
      products: ['read'],
      categories: ['read'],
      technology: ['read'],
      articles: ['read'],
      media: ['read'],
      dealers: ['read'],
      inquiries: ['read'],
      seo: ['read'],
      users: [],
    },
  },
};

export function canAccessResource(
  role: AdminRole,
  resource: AdminResource,
  action: AdminAction
): boolean {
  const def = ROLE_DEFINITIONS[role];
  if (!def) return false;
  const allowed = def.permissions[resource];
  return Array.isArray(allowed) && allowed.includes(action);
}

export function isSafePublicUrl(rawUrl: string): boolean {
  const trimmed = rawUrl.trim();
  if (!trimmed) return false;
  if (trimmed.startsWith('/')) {
    return !trimmed.startsWith('//');
  }
  try {
    const parsed = new URL(trimmed);
    return parsed.protocol === 'https:' || parsed.protocol === 'http:';
  } catch {
    return false;
  }
}
