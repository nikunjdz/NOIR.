import { useState, useEffect, FormEvent } from 'react';
import { X, Send, Check, Loader2 } from 'lucide-react';

const DEFAULT_WORKFLOW_WEBHOOK_URL =
  'https://hook.eu1.make.com/28cm7e4g83ukpook4r02aqb5duikaz7u';

interface ContactModalProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenPrivacy: () => void;
}

export function ContactModal({
  isOpen,
  onClose,
  onOpenPrivacy,
}: ContactModalProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [company, setCompany] = useState('');
  const [workflowNote, setWorkflowNote] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  // Escape key listener
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleClose = () => {
    setSubmitted(false);
    setSubmitError(null);
    onClose();
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setSubmitError(null);
    const webhookUrl =
      import.meta.env.VITE_WORKFLOW_WEBHOOK_URL?.trim() ||
      DEFAULT_WORKFLOW_WEBHOOK_URL;

    setSubmitting(true);
    try {
      const res = await fetch(webhookUrl, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json, text/plain, */*',
        },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          company: company.trim(),
          workflow: workflowNote.trim(),
          submittedAt: new Date().toISOString(),
          source: window.location.origin,
        }),
      });
      if (!res.ok) {
        throw new Error(`Submission failed (${res.status})`);
      }
    } catch {
      setSubmitting(false);
      setSubmitError(
        'Could not send your workflow request right now. Please try again in a moment.'
      );
      return;
    }
    setSubmitting(false);

    setSubmitted(true);
    setName('');
    setEmail('');
    setCompany('');
    setWorkflowNote('');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 overflow-y-auto">
      {/* Backdrop */}
      <div
        onClick={handleClose}
        className="fixed inset-0 bg-black/70 backdrop-blur-md"
      />

      {/* Modal Card */}
      <div className="relative w-full max-w-lg bg-white text-[#14161c] p-6 sm:p-10 shadow-2xl border border-[#e6e7ea] z-10 my-auto max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="flex items-start justify-between gap-4 pb-4 border-b border-[#e6e7ea]">
          <div>
            <span className="font-sans-tight text-[11px] text-[#2b8bf2] uppercase tracking-[0.14em] font-medium">
              NOIR &middot; WORKFLOW ENQUIRY
            </span>
            <h3 className="font-serif-editorial text-2xl sm:text-3xl text-[#14161c] tracking-[-0.03em] mt-1 mb-0">
              Discuss your workflow
            </h3>
          </div>
          <button
            type="button"
            onClick={handleClose}
            className="p-1.5 hover:bg-[#f5f6f8] text-[#7b7f8a] hover:text-[#14161c] transition-colors cursor-pointer bg-transparent border-0"
            aria-label="Close Modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {submitted ? (
          <div className="mt-6 space-y-5 font-sans-tight">
            <div className="flex items-start gap-3 p-4 bg-[#f6f8fb] border border-[#e6e7ea]">
              <div className="w-6 h-6 rounded-full bg-[#2b8bf2] text-white flex items-center justify-center shrink-0 mt-0.5">
                <Check className="w-3.5 h-3.5" strokeWidth={2.5} />
              </div>
              <p className="m-0 text-[15px] text-[#14161c] leading-[1.55]">
                Thanks—your workflow request has been received. I’ll review the
                details and reply by email with the next step. Please do not send
                account credentials or customer records by email.
              </p>
            </div>

            <button
              type="button"
              onClick={handleClose}
              className="w-full py-3 bg-[#14161c] hover:bg-[#2b8bf2] text-white font-sans-tight font-medium text-sm border-0 cursor-pointer transition-colors"
            >
              Close
            </button>
          </div>
        ) : (
          <>
            <p className="mt-4 mb-0 font-sans-tight text-[14.5px] text-[#7b7f8a] leading-[1.5]">
              Share a short description of the task and the tools you use. I’ll review
              it and reply by email with questions or a suggested next step. No
              payment is taken through this form.
            </p>

            <form onSubmit={handleSubmit} className="mt-5 space-y-4 font-sans-tight">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label
                    htmlFor="wf-name"
                    className="block text-[12px] font-medium text-[#14161c] mb-1"
                  >
                    Name *
                  </label>
                  <input
                    id="wf-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your name"
                    className="w-full px-3.5 py-2.5 bg-white border border-[#e6e7ea] text-sm text-[#14161c] focus:outline-none focus:border-[#2b8bf2] transition-colors"
                  />
                </div>

                <div>
                  <label
                    htmlFor="wf-email"
                    className="block text-[12px] font-medium text-[#14161c] mb-1"
                  >
                    Work email *
                  </label>
                  <input
                    id="wf-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="name@company.com"
                    className="w-full px-3.5 py-2.5 bg-white border border-[#e6e7ea] text-sm text-[#14161c] focus:outline-none focus:border-[#2b8bf2] transition-colors"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="wf-company"
                  className="block text-[12px] font-medium text-[#14161c] mb-1"
                >
                  Business name or website
                </label>
                <input
                  id="wf-company"
                  type="text"
                  value={company}
                  onChange={(e) => setCompany(e.target.value)}
                  placeholder="Optional"
                  className="w-full px-3.5 py-2.5 bg-white border border-[#e6e7ea] text-sm text-[#14161c] focus:outline-none focus:border-[#2b8bf2] transition-colors"
                />
              </div>

              <div>
                <label
                  htmlFor="wf-task"
                  className="block text-[12px] font-medium text-[#14161c] mb-1"
                >
                  What repetitive task would you like to automate? *
                </label>
                <textarea
                  id="wf-task"
                  rows={4}
                  required
                  value={workflowNote}
                  onChange={(e) => setWorkflowNote(e.target.value)}
                  placeholder="For example: enquiries arrive through our website, then we copy them into a spreadsheet and send a follow-up email manually. We use Google Sheets and Gmail."
                  className="w-full px-3.5 py-2.5 bg-white border border-[#e6e7ea] text-sm text-[#14161c] focus:outline-none focus:border-[#2b8bf2] transition-colors resize-none"
                />
              </div>

              <p className="m-0 text-[12px] text-[#7b7f8a] leading-[1.45]">
                Please do not include passwords, API keys, confidential business
                information or personal customer records. Use sample details for now.
              </p>

              {submitError && (
                <p className="m-0 text-[12.5px] text-red-600 font-medium">
                  {submitError}
                </p>
              )}

              <button
                type="submit"
                disabled={submitting}
                className="w-full py-3.5 bg-[#2b8bf2] hover:bg-[#1f78dc] disabled:opacity-60 text-white font-sans-tight font-medium text-sm tracking-[-0.01em] border-0 transition-colors duration-200 flex items-center justify-center gap-2 cursor-pointer"
              >
                {submitting ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>Sending...</span>
                  </>
                ) : (
                  <>
                    <Send className="w-4 h-4" />
                    <span>Send my workflow</span>
                  </>
                )}
              </button>
            </form>

            <div className="mt-4 pt-3 border-t border-[#e6e7ea] text-[12px] text-[#7b7f8a]">
              Read the{' '}
              <button
                type="button"
                onClick={() => {
                  handleClose();
                  onOpenPrivacy();
                }}
                className="bg-transparent border-0 p-0 text-[#14161c] hover:text-[#2b8bf2] underline underline-offset-2 cursor-pointer font-sans-tight text-[12px]"
              >
                Privacy notice
              </button>{' '}
              to understand how your enquiry information is handled.
            </div>
          </>
        )}
      </div>
    </div>
  );
}
