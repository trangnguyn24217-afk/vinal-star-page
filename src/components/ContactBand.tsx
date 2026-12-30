import { config } from '../config';
import { trackEvent } from '../utils/tracking';
import { ColorTile } from './ColorTile';

interface ContactBandProps {
  title: string;
  description: string;
  position: string;
  onNavigate: (path: string) => void;
}

/** Hai ô màu cuối trang: gọi ngay hoặc gửi câu hỏi. */
export function ContactBand({ title, description, position, onNavigate }: ContactBandProps) {
  return (
    <section aria-label="Liên hệ" className="nhip">
      <div className="khung grid grid-cols-1 gap-6 md:grid-cols-2 md:gap-8">
        <ColorTile
          mang="do"
          title={title}
          description={description}
          label={<span className="tabular-nums">Gọi {config.HOTLINE_DISPLAY}</span>}
          href={`tel:${config.HOTLINE_RAW}`}
          onClick={() => trackEvent('click_goi', { vi_tri: position })}
        />
        <ColorTile
          mang="than"
          title="Không tiện gọi? Viết cho bên mình."
          label="Mở biểu mẫu"
          href="/lien-he"
          onNavigate={onNavigate}
        />
      </div>
    </section>
  );
}
