interface ProductVideoProps {
  url: string;
  title: string;
}

function getYoutubeId(url: string): string {
  const match = url.match(/(?:youtu\.be\/|v=|shorts\/|embed\/)([\w-]{11})/);
  return match ? match[1] : '';
}

/** Video sản phẩm: nhận link YouTube hoặc tệp MP4. Chưa có link thì không hiện gì. */
export function ProductVideo({ url, title }: ProductVideoProps) {
  if (!url.trim()) return null;
  const youtubeId = getYoutubeId(url);

  return (
    <section aria-labelledby="video" className="mang mang-than nhip">
      <div className="khung">
        <h2 id="video">Xem video</h2>
        <div className="mt-10 aspect-video w-full overflow-hidden bg-[var(--nen-toi)]">
          {youtubeId ? (
            <iframe
              src={`https://www.youtube-nocookie.com/embed/${youtubeId}`}
              title={`Video ${title}`}
              loading="lazy"
              allow="encrypted-media; picture-in-picture; fullscreen"
              className="h-full w-full border-0"
            />
          ) : (
            <video src={url} controls playsInline preload="metadata" className="h-full w-full" />
          )}
        </div>
      </div>
    </section>
  );
}
