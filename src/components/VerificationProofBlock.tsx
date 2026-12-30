import type { ProductVerificationProof } from '../data/products';
import { shouldShowVerificationBlock } from '../utils/catalogueLogic';
import { RevealBlock, SectionHeading } from './MotionPrimitives';

interface VerificationProofBlockProps {
  proof: ProductVerificationProof;
}

/**
 * KHỐI KIỂM CHỨNG:
 * 1 tiêu đề nêu kết quả thử nghiệm thực tế + 2 đoạn ngắn giải thích cách thử.
 * Chỉ hiển thị khi đã cung cấp số liệu thật (ẩn hoàn toàn khi còn "[CẦN ĐIỀN]").
 */
export function VerificationProofBlock({ proof }: VerificationProofBlockProps) {
  if (!shouldShowVerificationBlock(proof)) {
    return null;
  }

  return (
    <section
      aria-labelledby="verification-proof-heading"
      className="surface-dark bg-[var(--nen-toi)] py-[72px] text-[var(--trang)] md:py-[120px]"
    >
      <div className="khung">
        <SectionHeading
          id="verification-proof-heading"
          title={proof.tieu_de}
          dark
        />

        <RevealBlock delay={0.1} className="mt-12 max-w-[980px]">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 md:gap-12">
            <p  className="text-[15px] leading-[1.75] text-[#D1D5DB]">
              {proof.doan_1}
            </p>
            <p  className="text-[15px] leading-[1.75] text-[#D1D5DB]">
              {proof.doan_2}
            </p>
          </div>
        </RevealBlock>
      </div>
    </section>
  );
}
