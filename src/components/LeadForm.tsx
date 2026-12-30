import { useState, type FormEvent } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { AlertCircle, ArrowRight, Check, CheckCircle2, Phone } from 'lucide-react';
import { config } from '../config';
import { VIETNAM_PROVINCES } from '../data/site-data';
import { EASE_CURVE, MOTION_DURATION } from '../utils/motionLogic';
import { validateLeadForm, type LeadFormErrors } from '../utils/siteLogic';
import { trackEvent } from '../utils/tracking';

interface LeadFormProps {
  formType: 'dealer' | 'contact' | 'technical' | 'warranty';
  submitLabel: string;
  messageLabel: string;
  messagePlaceholder: string;
  onNavigate: (path: string) => void;
}

interface ServerStatus {
  kind: 'idle' | 'submitting' | 'success' | 'unconfigured' | 'error';
  message: string;
}

type FocusField =
  | 'fullName'
  | 'phone'
  | 'province'
  | 'message'
  | 'companyName'
  | 'businessType'
  | 'expectedVolume'
  | null;

const BUSINESS_TYPES = [
  'Gara sửa chữa & bảo dưỡng ô tô',
  'Cửa hàng phụ tùng / đồ chơi xe hơi',
  'Trung tâm chăm sóc xe (Detailing)',
  'Nhà phân phối khu vực / tỉnh',
  'Đội xe doanh nghiệp / Vận tải',
];

/**
 * Biểu mẫu liên hệ, hỗ trợ kỹ thuật, bảo hành & đăng ký hợp tác đại lý.
 */
export function LeadForm({
  formType,
  submitLabel,
  messageLabel,
  messagePlaceholder,
  onNavigate,
}: LeadFormProps) {
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [province, setProvince] = useState('');
  const [companyName, setCompanyName] = useState('');
  const [businessType, setBusinessType] = useState('');
  const [expectedVolume, setExpectedVolume] = useState('');
  const [message, setMessage] = useState('');
  const [consent, setConsent] = useState(false);
  const [website, setWebsite] = useState('');
  const [focusedField, setFocusedField] = useState<FocusField>(null);
  const [formRenderedAt] = useState(() => Date.now());
  const [errors, setErrors] = useState<LeadFormErrors>({});
  const [status, setStatus] = useState<ServerStatus>({ kind: 'idle', message: '' });
  const prefersReduced = useReducedMotion();

  const idPrefix = `${formType}-form`;

  const isFloating = (field: Exclude<FocusField, null>, value: string) =>
    focusedField === field || value.trim().length > 0;

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const clientErrors = validateLeadForm({
      fullName,
      phone,
      province,
      message,
      consent,
      website,
    });
    setErrors(clientErrors);

    if (Object.keys(clientErrors).length > 0) {
      setStatus({ kind: 'idle', message: '' });
      return;
    }

    setStatus({ kind: 'submitting', message: '' });

    try {
      const response = await fetch('/api/forms/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          formType,
          fullName: fullName.trim(),
          phone: phone.trim(),
          province: province.trim(),
          ...(formType === 'dealer'
            ? {
                companyName: companyName.trim(),
                businessType: businessType.trim(),
                expectedVolume: expectedVolume.trim(),
              }
            : {}),
          message: message.trim(),
          consent,
          website,
          formRenderedAt,
        }),
      });

      const payload = (await response.json().catch(() => ({}))) as {
        ok?: boolean;
        code?: string;
        message?: string;
        fieldErrors?: LeadFormErrors;
      };

      if (response.ok && payload.ok) {
        trackEvent('gui_form', {
          loai_form: formType,
          tinh_thanh: province.trim(),
        });
        setStatus({
          kind: 'success',
          message:
            payload.message ||
            'Gửi thành công. VINAL AUTO đã tiếp nhận thông tin của bạn và sẽ liên hệ lại sớm nhất.',
        });
        setFullName('');
        setPhone('');
        setProvince('');
        setCompanyName('');
        setBusinessType('');
        setExpectedVolume('');
        setMessage('');
        setConsent(false);
        return;
      }

      if (payload.fieldErrors) {
        setErrors(payload.fieldErrors);
      }

      if (
        response.status === 503 ||
        payload.code === 'NOT_CONFIGURED' ||
        payload.code === 'INVALID_DESTINATION'
      ) {
        setStatus({
          kind: 'unconfigured',
          message:
            payload.message ||
            `Biểu mẫu trực tuyến chưa cấu hình địa chỉ nhận. Quý khách vui lòng gọi trực tiếp Hotline ${config.HOTLINE_DISPLAY}.`,
        });
        return;
      }

      setStatus({
        kind: 'error',
        message:
          payload.message ||
          `Gửi thông tin thất bại. Quý khách vui lòng gọi Hotline ${config.HOTLINE_DISPLAY}.`,
      });
    } catch {
      setStatus({
        kind: 'error',
        message: `Không thể kết nối tới máy chủ. Quý khách vui lòng gọi trực tiếp Hotline ${config.HOTLINE_DISPLAY}.`,
      });
    }
  };

  const labelTransitionStyle = {
    transitionTimingFunction: 'cubic-bezier(0.22, 1, 0.36, 1)',
  };

  return (
    <form onSubmit={handleSubmit} noValidate className="giay max-w-[880px] space-y-6 p-5 sm:p-7 md:p-9">
      <div className="sr-only" aria-hidden="true">
        <label htmlFor={`${idPrefix}-website`}>Không điền vào ô này</label>
        <input
          id={`${idPrefix}-website`}
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={website}
          onChange={(e) => setWebsite(e.target.value)}
        />
      </div>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
        {/* Họ và tên */}
        <div>
          <div className="relative">
            <input
              id={`${idPrefix}-fullname`}
              name="fullName"
              type="text"
              autoComplete="name"
              required
              value={fullName}
              onFocus={() => setFocusedField('fullName')}
              onBlur={() => setFocusedField(null)}
              onChange={(e) => {
                setFullName(e.target.value);
                if (errors.fullName) setErrors((prev) => ({ ...prev, fullName: undefined }));
              }}
              aria-invalid={Boolean(errors.fullName)}
              aria-describedby={errors.fullName ? `${idPrefix}-fullname-error` : undefined}
              placeholder=" "
              className={`min-h-[56px] w-full border bg-[var(--trang)] px-4 pb-2 pt-6 text-[16px] text-[var(--den)] outline-none transition-colors duration-[180ms] ${
                errors.fullName || focusedField === 'fullName'
                  ? 'border-[var(--do)]'
                  : 'border-[var(--xam-nhat)] hover:border-[var(--xam-chu)]'
              }`}
            />
            <label
              htmlFor={`${idPrefix}-fullname`}
              style={labelTransitionStyle}
              className={`pointer-events-none absolute left-4 top-4 origin-left font-semibold transition-[transform,color] duration-[180ms] ${
                isFloating('fullName', fullName)
                  ? '-translate-y-2.5 scale-[0.76] text-[14px]'
                  : 'translate-y-0 scale-100 text-[15px]'
              } ${
                focusedField === 'fullName' || errors.fullName
                  ? 'text-[var(--do)]'
                  : 'text-[var(--xam-chu)]'
              }`}
            >
              Họ và tên <span className="text-[var(--do)]">*</span>
            </label>
          </div>
          {errors.fullName && (
            <p
              id={`${idPrefix}-fullname-error`}
              role="alert"
              className="mt-2 flex items-start gap-1.5 text-[14px] font-medium text-[var(--do)]"
            >
              <AlertCircle
                className="mt-0.5 h-4 w-4 shrink-0"
                strokeWidth={1.75}
                aria-hidden="true"
              />
              <span>{errors.fullName}</span>
            </p>
          )}
        </div>

        {/* Số điện thoại */}
        <div>
          <div className="relative">
            <input
              id={`${idPrefix}-phone`}
              name="phone"
              type="tel"
              inputMode="tel"
              autoComplete="tel"
              required
              value={phone}
              onFocus={() => setFocusedField('phone')}
              onBlur={() => setFocusedField(null)}
              onChange={(e) => {
                setPhone(e.target.value);
                if (errors.phone) setErrors((prev) => ({ ...prev, phone: undefined }));
              }}
              aria-invalid={Boolean(errors.phone)}
              aria-describedby={errors.phone ? `${idPrefix}-phone-error` : undefined}
              placeholder=" "
              className={`min-h-[56px] w-full border bg-[var(--trang)] px-4 pb-2 pt-6 text-[16px] tabular-nums text-[var(--den)] outline-none transition-colors duration-[180ms] ${
                errors.phone || focusedField === 'phone'
                  ? 'border-[var(--do)]'
                  : 'border-[var(--xam-nhat)] hover:border-[var(--xam-chu)]'
              }`}
            />
            <label
              htmlFor={`${idPrefix}-phone`}
              style={labelTransitionStyle}
              className={`pointer-events-none absolute left-4 top-4 origin-left font-semibold transition-[transform,color] duration-[180ms] ${
                isFloating('phone', phone)
                  ? '-translate-y-2.5 scale-[0.76] text-[14px]'
                  : 'translate-y-0 scale-100 text-[15px]'
              } ${
                focusedField === 'phone' || errors.phone
                  ? 'text-[var(--do)]'
                  : 'text-[var(--xam-chu)]'
              }`}
            >
              Số điện thoại <span className="text-[var(--do)]">*</span>
            </label>
          </div>
          {errors.phone && (
            <p
              id={`${idPrefix}-phone-error`}
              role="alert"
              className="mt-2 flex items-start gap-1.5 text-[14px] font-medium text-[var(--do)]"
            >
              <AlertCircle
                className="mt-0.5 h-4 w-4 shrink-0"
                strokeWidth={1.75}
                aria-hidden="true"
              />
              <span>{errors.phone}</span>
            </p>
          )}
        </div>
      </div>

      {/* Tỉnh / thành phố */}
      <div>
        <div className="relative">
          <select
            id={`${idPrefix}-province`}
            name="province"
            required
            value={province}
            onFocus={() => setFocusedField('province')}
            onBlur={() => setFocusedField(null)}
            onChange={(e) => {
              setProvince(e.target.value);
              if (errors.province) setErrors((prev) => ({ ...prev, province: undefined }));
            }}
            aria-invalid={Boolean(errors.province)}
            aria-describedby={errors.province ? `${idPrefix}-province-error` : undefined}
            className={`min-h-[56px] w-full border bg-[var(--trang)] px-4 pb-2 pt-6 text-[16px] text-[var(--den)] outline-none transition-colors duration-[180ms] ${
              errors.province || focusedField === 'province'
                ? 'border-[var(--do)]'
                : 'border-[var(--xam-nhat)] hover:border-[var(--xam-chu)]'
            }`}
          >
            <option value="">Chọn tỉnh / thành phố</option>
            {VIETNAM_PROVINCES.map((prov) => (
              <option key={prov} value={prov}>
                {prov}
              </option>
            ))}
          </select>
          <label
            htmlFor={`${idPrefix}-province`}
            style={labelTransitionStyle}
            className={`pointer-events-none absolute left-4 top-4 origin-left -translate-y-2.5 scale-[0.76] text-[14px] font-semibold transition-colors duration-[180ms] ${
              focusedField === 'province' || errors.province
                ? 'text-[var(--do)]'
                : 'text-[var(--xam-chu)]'
            }`}
          >
            Tỉnh / thành phố <span className="text-[var(--do)]">*</span>
          </label>
        </div>
        {errors.province && (
          <p
            id={`${idPrefix}-province-error`}
            role="alert"
            className="mt-2 flex items-start gap-1.5 text-[14px] font-medium text-[var(--do)]"
          >
            <AlertCircle
              className="mt-0.5 h-4 w-4 shrink-0"
              strokeWidth={1.75}
              aria-hidden="true"
            />
            <span>{errors.province}</span>
          </p>
        )}
      </div>

      {/* Thông tin doanh nghiệp / gara khi đăng ký hợp tác đại lý */}
      {formType === 'dealer' && (
        <div className="space-y-6 border-y border-[var(--xam-nhat)] py-6">
          <p className="text-[15px] font-bold text-[var(--do)]">Thông tin đơn vị kinh doanh</p>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
            <div className="relative">
              <input
                id={`${idPrefix}-company`}
                name="companyName"
                type="text"
                value={companyName}
                onFocus={() => setFocusedField('companyName')}
                onBlur={() => setFocusedField(null)}
                onChange={(e) => setCompanyName(e.target.value)}
                placeholder=" "
                className={`min-h-[56px] w-full border bg-[var(--trang)] px-4 pb-2 pt-6 text-[16px] text-[var(--den)] outline-none transition-colors duration-[180ms] ${
                  focusedField === 'companyName'
                    ? 'border-[var(--do)]'
                    : 'border-[var(--xam-nhat)] hover:border-[var(--xam-chu)]'
                }`}
              />
              <label
                htmlFor={`${idPrefix}-company`}
                style={labelTransitionStyle}
                className={`pointer-events-none absolute left-4 top-4 origin-left font-semibold transition-[transform,color] duration-[180ms] ${
                  isFloating('companyName', companyName)
                    ? '-translate-y-2.5 scale-[0.76] text-[14px]'
                    : 'translate-y-0 scale-100 text-[15px]'
                } ${focusedField === 'companyName' ? 'text-[var(--do)]' : 'text-[var(--xam-chu)]'}`}
              >
                Tên cửa hàng / Gara / Công ty
              </label>
            </div>

            <div className="relative">
              <select
                id={`${idPrefix}-business-type`}
                name="businessType"
                value={businessType}
                onFocus={() => setFocusedField('businessType')}
                onBlur={() => setFocusedField(null)}
                onChange={(e) => setBusinessType(e.target.value)}
                className={`min-h-[56px] w-full border bg-[var(--trang)] px-4 pb-2 pt-6 text-[16px] text-[var(--den)] outline-none transition-colors duration-[180ms] ${
                  focusedField === 'businessType'
                    ? 'border-[var(--do)]'
                    : 'border-[var(--xam-nhat)] hover:border-[var(--xam-chu)]'
                }`}
              >
                <option value="">Chọn mô hình kinh doanh</option>
                {BUSINESS_TYPES.map((bt) => (
                  <option key={bt} value={bt}>
                    {bt}
                  </option>
                ))}
              </select>
              <label
                htmlFor={`${idPrefix}-business-type`}
                style={labelTransitionStyle}
                className={`pointer-events-none absolute left-4 top-4 origin-left -translate-y-2.5 scale-[0.76] text-[14px] font-semibold transition-colors duration-[180ms] ${
                  focusedField === 'businessType' ? 'text-[var(--do)]' : 'text-[var(--xam-chu)]'
                }`}
              >
                Mô hình kinh doanh
              </label>
            </div>
          </div>

          <div className="relative">
            <input
              id={`${idPrefix}-expected-volume`}
              name="expectedVolume"
              type="text"
              value={expectedVolume}
              onFocus={() => setFocusedField('expectedVolume')}
              onBlur={() => setFocusedField(null)}
              onChange={(e) => setExpectedVolume(e.target.value)}
              placeholder=" "
              className={`min-h-[56px] w-full border bg-[var(--trang)] px-4 pb-2 pt-6 text-[16px] text-[var(--den)] outline-none transition-colors duration-[180ms] ${
                focusedField === 'expectedVolume'
                  ? 'border-[var(--do)]'
                  : 'border-[var(--xam-nhat)] hover:border-[var(--xam-chu)]'
              }`}
            />
            <label
              htmlFor={`${idPrefix}-expected-volume`}
              style={labelTransitionStyle}
              className={`pointer-events-none absolute left-4 top-4 origin-left font-semibold transition-[transform,color] duration-[180ms] ${
                isFloating('expectedVolume', expectedVolume)
                  ? '-translate-y-2.5 scale-[0.76] text-[14px]'
                  : 'translate-y-0 scale-100 text-[15px]'
              } ${focusedField === 'expectedVolume' ? 'text-[var(--do)]' : 'text-[var(--xam-chu)]'}`}
            >
              Quy mô nhập dự kiến mỗi tháng
            </label>
          </div>
        </div>
      )}

      {/* Nội dung */}
      <div>
        <div className="relative">
          <textarea
            id={`${idPrefix}-message`}
            name="message"
            rows={4}
            required
            value={message}
            onFocus={() => setFocusedField('message')}
            onBlur={() => setFocusedField(null)}
            onChange={(e) => {
              setMessage(e.target.value);
              if (errors.message) setErrors((prev) => ({ ...prev, message: undefined }));
            }}
            aria-invalid={Boolean(errors.message)}
            aria-describedby={errors.message ? `${idPrefix}-message-error` : undefined}
            placeholder={focusedField === 'message' ? messagePlaceholder : ' '}
            className={`w-full border bg-[var(--trang)] px-4 pb-3 pt-7 text-[16px] leading-[1.6] text-[var(--den)] outline-none placeholder:text-[var(--xam)]/70 transition-colors duration-[180ms] ${
              errors.message || focusedField === 'message'
                ? 'border-[var(--do)]'
                : 'border-[var(--xam-nhat)] hover:border-[var(--xam-chu)]'
            }`}
          />
          <label
            htmlFor={`${idPrefix}-message`}
            style={labelTransitionStyle}
            className={`pointer-events-none absolute left-4 top-4 origin-left font-semibold transition-[transform,color] duration-[180ms] ${
              isFloating('message', message)
                ? '-translate-y-2.5 scale-[0.76] text-[14px]'
                : 'translate-y-0 scale-100 text-[15px]'
            } ${
              focusedField === 'message' || errors.message
                ? 'text-[var(--do)]'
                : 'text-[var(--xam-chu)]'
            }`}
          >
            {messageLabel} <span className="text-[var(--do)]">*</span>
          </label>
        </div>
        {errors.message && (
          <p
            id={`${idPrefix}-message-error`}
            role="alert"
            className="mt-2 flex items-start gap-1.5 text-[14px] font-medium text-[var(--do)]"
          >
            <AlertCircle
              className="mt-0.5 h-4 w-4 shrink-0"
              strokeWidth={1.75}
              aria-hidden="true"
            />
            <span>{errors.message}</span>
          </p>
        )}
      </div>

      {/* Đồng ý bảo mật */}
      <div>
        <label className="flex min-h-[44px] cursor-pointer items-start gap-3 py-1">
          <input
            id={`${idPrefix}-consent`}
            name="consent"
            type="checkbox"
            checked={consent}
            onChange={(e) => {
              setConsent(e.target.checked);
              if (errors.consent) setErrors((prev) => ({ ...prev, consent: undefined }));
            }}
            aria-invalid={Boolean(errors.consent)}
            aria-describedby={errors.consent ? `${idPrefix}-consent-error` : undefined}
            className="mt-0.5 h-5 w-5 shrink-0 border-[var(--xam-chu)] accent-[var(--do)]"
          />
          <span className="text-[14px] leading-[1.55] text-[var(--xam-chu)]">
            Tôi đồng ý để {config.DOANH_NGHIEP.ten_thuong_mai} sử dụng thông tin trên nhằm mục đích
            liên hệ theo{' '}
            <a
              href="/bao-mat"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/bao-mat');
              }}
              className="font-semibold text-[var(--den)] underline transition-colors duration-[180ms] hover:text-[var(--do)]"
            >
              Chính sách bảo mật
            </a>
            .
          </span>
        </label>
        {errors.consent && (
          <p
            id={`${idPrefix}-consent-error`}
            role="alert"
            className="mt-2 flex items-start gap-1.5 text-[14px] font-medium text-[var(--do)]"
          >
            <AlertCircle
              className="mt-0.5 h-4 w-4 shrink-0"
              strokeWidth={1.75}
              aria-hidden="true"
            />
            <span>{errors.consent}</span>
          </p>
        )}
      </div>

      {/* Thông báo trạng thái */}
      <AnimatePresence mode="wait">
        {status.kind === 'success' && (
          <motion.div
            key="status-success"
            role="status"
            initial={{ opacity: 0, y: prefersReduced ? 0 : 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: MOTION_DURATION.hover, ease: EASE_CURVE }}
            className="border border-[var(--thanh-cong)] bg-[var(--trang)] p-5 text-[15px] text-[var(--thanh-cong)]"
          >
            <div className="flex items-start gap-3">
              <CheckCircle2
                className="mt-0.5 h-5 w-5 shrink-0"
                strokeWidth={1.75}
                aria-hidden="true"
              />
              <p className="font-medium">{status.message}</p>
            </div>
          </motion.div>
        )}

        {(status.kind === 'unconfigured' || status.kind === 'error') && (
          <motion.div
            key="status-error"
            role="alert"
            initial={{ opacity: 0, y: prefersReduced ? 0 : 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: MOTION_DURATION.hover, ease: EASE_CURVE }}
            className="border border-[var(--do)] bg-[var(--nen-nga)] p-5 text-[15px] text-[var(--den)]"
          >
            <div className="flex items-start gap-3">
              <AlertCircle
                className="mt-0.5 h-5 w-5 shrink-0 text-[var(--do)]"
                strokeWidth={1.75}
                aria-hidden="true"
              />
              <div className="space-y-4">
                <p className="font-medium">{status.message}</p>
                <a
                  href={`tel:${config.HOTLINE_RAW}`}
                  onClick={() => trackEvent('click_goi', { vi_tri: `${formType}_form_fallback` })}
                  className="btn-primary px-5 text-[15px]"
                >
                  <Phone className="h-[18px] w-[18px]" strokeWidth={1.75} aria-hidden="true" />
                  <span className="tabular-nums">Gọi ngay Hotline {config.HOTLINE_DISPLAY}</span>
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Nút gửi với trạng thái đang gửi (thanh chạy mượt, không spin) và dấu tick xác nhận */}
      <div>
        <button
          type="submit"
          disabled={status.kind === 'submitting'}
          className={`btn-primary relative min-h-[50px] w-full overflow-hidden px-8 text-[15px] sm:w-auto ${
            status.kind === 'success' ? '!bg-[var(--den)] hover:!bg-[var(--den)]' : ''
          }`}
        >
          <AnimatePresence mode="wait" initial={false}>
            {status.kind === 'submitting' ? (
              <motion.span
                key="btn-submitting"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.16, ease: EASE_CURVE }}
                className="inline-flex items-center gap-2.5"
              >
                <span>Đang gửi thông tin...</span>
              </motion.span>
            ) : status.kind === 'success' ? (
              <motion.span
                key="btn-success"
                initial={{ opacity: 0, scale: prefersReduced ? 1 : 0.92 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.2, ease: EASE_CURVE }}
                className="inline-flex items-center gap-2"
              >
                <Check className="h-5 w-5" strokeWidth={2.5} aria-hidden="true" />
                <span>Đã gửi thành công</span>
              </motion.span>
            ) : (
              <motion.span
                key="btn-idle"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.16, ease: EASE_CURVE }}
                className="inline-flex items-center gap-2"
              >
                <span>{submitLabel}</span>
                <ArrowRight className="btn-arrow h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
              </motion.span>
            )}
          </AnimatePresence>
        </button>
      </div>
    </form>
  );
}
