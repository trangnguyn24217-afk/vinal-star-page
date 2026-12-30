import type { ProductSteps } from '../data/products';
import { Anh } from './Anh';
import { RevealItem, RevealStagger } from './MotionPrimitives';

/** Các bước sử dụng có ảnh minh họa cho từng bước. */
export function StepList({ steps, dark = false }: { steps: ProductSteps; dark?: boolean }) {
  return (
    <RevealStagger className={`grid grid-cols-1 gap-x-6 gap-y-10 ${
        steps.danh_sach.length === 3 ? 'sm:grid-cols-3' : 'sm:grid-cols-2 lg:grid-cols-4'
      }`}>
      {steps.danh_sach.map((step, i) => (
        <RevealItem key={step.tieu_de}>
          <div className="aspect-[16/9] overflow-hidden bg-[var(--trang)]">
            <Anh image={step.anh} className="h-full w-full object-cover" />
          </div>
          <h3 className="mt-5 text-[18px]">
            {i + 1}. {step.tieu_de}
          </h3>
          <p
            className={`mt-2 text-[15px] leading-[1.65] ${dark ? 'text-[#c5cdd2]' : 'text-[var(--xam-chu)]'}`}
          >
            {step.mo_ta}
          </p>
        </RevealItem>
      ))}
    </RevealStagger>
  );
}
