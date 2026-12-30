import { ArrowRight } from 'lucide-react';

interface NotFoundPageProps {
  onNavigate: (path: string) => void;
}

export function NotFoundPage({ onNavigate }: NotFoundPageProps) {
  const handleLink = (e: React.MouseEvent, path: string) => {
    e.preventDefault();
    onNavigate(path);
  };

  return (
    <div className="bg-[var(--trang)] py-20 md:py-28">
      <div className="khung">
        <h1 className="mt-2 text-[var(--den)]">Không tìm thấy trang</h1>
        <p className="mt-4 max-w-[60ch] text-[16px] leading-[1.7] text-[var(--xam-chu)]">
          Đường dẫn bạn truy cập không tồn tại hoặc đã thay đổi. Vui lòng quay về trang chủ hoặc
          chọn mục bên dưới để tiếp tục xem thông tin về VINAL AUTO và sản phẩm VINALSTAR.
        </p>

        <div className="mt-8 flex flex-wrap gap-3">
          <a
            href="/"
            onClick={(e) => handleLink(e, '/')}
            className="btn-primary min-h-[46px] px-6 text-[15px]"
          >
            <span>Về trang chủ</span>
          </a>
          <a
            href="/gioi-thieu"
            onClick={(e) => handleLink(e, '/gioi-thieu')}
            className="btn-outline min-h-[46px] px-6 text-[15px]"
          >
            <span>Giới thiệu công ty</span>
          </a>
          <a
            href="/san-pham"
            onClick={(e) => handleLink(e, '/san-pham')}
            className="btn-outline min-h-[46px] px-6 text-[15px]"
          >
            <span>Xem sản phẩm</span>
            <ArrowRight className="btn-arrow h-4 w-4" strokeWidth={2} aria-hidden="true" />
          </a>
        </div>
      </div>
    </div>
  );
}
