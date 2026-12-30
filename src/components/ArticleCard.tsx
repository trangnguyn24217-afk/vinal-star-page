import { ChevronRight } from 'lucide-react';
import type { Article } from '../data/articles';
import { Anh } from './Anh';

interface ArticleCardProps {
  article: Article;
  onNavigate: (path: string) => void;
  headingLevel?: 'h2' | 'h3';
  compact?: boolean;
}

export function ArticleCard({
  article,
  onNavigate,
  headingLevel = 'h3',
  compact = false,
}: ArticleCardProps) {
  const Heading = headingLevel;
  const path = `/kien-thuc/${article.slug}`;
  return (
    <a
      href={path}
      onClick={(e) => {
        e.preventDefault();
        onNavigate(path);
      }}
      className="the-anh group block"
    >
      <span className="block overflow-hidden bg-[var(--nen-nga)]">
        <Anh
          image={article.anh}
          decorative
          sizes="(max-width: 768px) 100vw, 420px"
          className="media-zoom-hover aspect-[16/10] w-full object-cover"
        />
      </span>
      <Heading className="mt-3 text-[17px] leading-[1.4] md:text-[18px]">
        {article.tieu_de}
        <ChevronRight
          className="mui-ten ml-1 inline-block h-[1.05em] w-[1.05em] align-[-0.18em]"
          strokeWidth={2}
          aria-hidden="true"
        />
      </Heading>
      {!compact && (
        <span className="mt-1.5 block text-[15px] leading-[1.55] text-[var(--xam-chu)]">
          {article.tom_tat}
        </span>
      )}
    </a>
  );
}
