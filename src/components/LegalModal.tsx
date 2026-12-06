import { useEffect } from 'react';
import { X } from 'lucide-react';
import { useLocalizedPrice } from '../hooks/useLocalizedPrice';
import { TornPriceTag } from './TornPriceTag';

export type LegalDocType = 'privacy' | 'terms' | null;

interface LegalModalProps {
  docType: LegalDocType;
  onClose: () => void;
}

export function LegalModal({ docType, onClose }: LegalModalProps) {
  const { formattedPrice } = useLocalizedPrice();

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && docType) onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [docType, onClose]);

  if (!docType) return null;

  const isPrivacy = docType === 'privacy';

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 overflow-y-auto">
      <div
        onClick={onClose}
        className="fixed inset-0 bg-black/70 backdrop-blur-sm"
      />
      <div className="relative w-full max-w-xl bg-white text-[#14161c] p-6 sm:p-10 shadow-2xl border border-[#e6e7ea] z-10 my-auto max-h-[85vh] overflow-y-auto">
        <div className="flex items-center justify-between pb-4 border-b border-[#e6e7ea]">
          <div>
            <span className="font-sans-tight text-[11px] text-[#2b8bf2] uppercase tracking-[0.14em] font-medium">
              NOIR &middot; UDAIPUR, INDIA
            </span>
            <h3 className="font-serif-editorial text-2xl sm:text-3xl text-[#14161c] tracking-[-0.03em] mt-0.5 mb-0">
              {isPrivacy ? 'Privacy notice' : 'Service terms'}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 hover:bg-[#f5f6f8] text-[#7b7f8a] hover:text-[#14161c] transition-colors cursor-pointer bg-transparent border-0"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {isPrivacy ? (
          <div className="mt-5 space-y-4 font-sans-tight text-[14.5px] text-[#7b7f8a] leading-[1.6]">
            <p className="m-0 text-[#14161c] font-medium">
              How enquiry information is handled on Noir (getnoir.space)
            </p>
            <p className="m-0">
              <strong className="text-[#14161c] font-medium">Who handles your enquiry:</strong>{' '}
              Enquiries submitted through this website are reviewed directly by Nikunj
              Tanwar, founder of Noir, based in Udaipur, India.
            </p>
            <p className="m-0">
              <strong className="text-[#14161c] font-medium">What is collected:</strong>{' '}
              Your name, work email address, optional business name or website, and the
              workflow description you choose to share. Please use sample or fictional
              data for the initial discussion—do not include passwords, API keys,
              confidential business records or personal customer data.
            </p>
            <p className="m-0">
              <strong className="text-[#14161c] font-medium">How it is used:</strong>{' '}
              Your details are used solely to review your workflow request, reply by
              email with clarifying questions or a proposed scope, and prepare a written
              quote if we proceed. Submitting an enquiry does not subscribe you to
              marketing lists or newsletters.
            </p>
            <p className="m-0">
              <strong className="text-[#14161c] font-medium">Live project access:</strong>{' '}
              Before any live workflow build accesses business accounts or customer
              records, the specific data involved, access permissions, third-party
              service providers and retention rules are agreed with you in writing.
            </p>
          </div>
        ) : (
          <div className="mt-5 space-y-4 font-sans-tight text-[14.5px] text-[#7b7f8a] leading-[1.6]">
            <p className="m-0 text-[#14161c] font-medium">
              Starter workflow terms — Nikunj Tanwar (Noir, Udaipur, India)
            </p>
            <p className="m-0">
              <strong className="text-[#14161c] font-medium">1. Scope &amp; written quote:</strong>{' '}
              The starter setup covers one agreed enquiry or admin workflow (one trigger,
              up to two connected tools and one destination) with a recommended starter
              fee of <TornPriceTag price={formattedPrice} size="sm" />. Final scope,
              applicable taxes and total amount payable are
              confirmed in a written quote before work begins. No payment is collected on
              this website.
            </p>
            <p className="m-0">
              <strong className="text-[#14161c] font-medium">2. Delivery timing:</strong>{' '}
              Target delivery is five working days after the written scope is approved
              and all required account access, credentials and content are ready. If a
              third-party dependency affects the schedule, a revised date is agreed
              before continuing.
            </p>
            <p className="m-0">
              <strong className="text-[#14161c] font-medium">3. Separate third-party costs:</strong>{' '}
              Software subscriptions, API usage, WhatsApp messaging fees and calling
              charges are separate and billed by the respective providers. Expected
              third-party charges are listed before you agree.
            </p>
            <p className="m-0">
              <strong className="text-[#14161c] font-medium">4. Acceptance &amp; post-handover fixes:</strong>{' '}
              Readiness is checked against agreed test cases: accurate field routing,
              approved message templates, scoped failure alerts and team handover notes.
              Seven calendar days of fixes for defects against the agreed scope are
              included after handover. Ongoing monitoring, extra workflows or new
              features require a separate written quote.
            </p>
            <p className="m-0">
              <strong className="text-[#14161c] font-medium">5. No guaranteed metrics:</strong>{' '}
              Noir does not guarantee revenue, booking uplift or hours saved. Self-built
              demos shown on this site illustrate technical workflows, not client case
              studies.
            </p>
          </div>
        )}

        <div className="mt-6 pt-4 border-t border-[#e6e7ea] flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="h-[40px] px-5 bg-[#14161c] hover:bg-[#2b8bf2] text-white font-sans-tight text-[13.5px] font-medium border-0 cursor-pointer transition-colors"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
