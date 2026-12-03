import { useState, useEffect, FormEvent } from 'react';
import { X, Send, Check, Cpu, Zap, Globe } from 'lucide-react';
import {
  CornerTopLeft,
  CornerTopRight,
  CornerBottomLeft,
  CornerBottomRight,
} from './Svgs';

interface ContactModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (data: { name: string; email: string; service: string; budget: string; note: string }) => void;
  preselectedService?: string;
}

export function ContactModal({
  isOpen,
  onClose,
  onSubmit,
  preselectedService,
}: ContactModalProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [service, setService] = useState('N8N Workflow Automations');
  const [budget, setBudget] = useState('$5,000 - $10,000');
  const [note, setNote] = useState('');
  const [sent, setSent] = useState(false);

  useEffect(() => {
    if (preselectedService) {
      setService(preselectedService);
    }
  }, [preselectedService]);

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

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setSent(true);
    setTimeout(() => {
      onSubmit({ name, email, service, budget, note });
      onClose();
      setSent(false);
      setName('');
      setEmail('');
      setNote('');
    }, 800);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 overflow-y-auto">
      {/* Backdrop */}
      <div
        onClick={onClose}
        className="fixed inset-0 bg-black/70 backdrop-blur-md animate-in fade-in duration-200"
      />

      {/* Modal Card */}
      <div className="relative w-full max-w-lg bg-white text-[#14161c] p-6 sm:p-10 shadow-2xl border border-[#e6e7ea] z-10 animate-in zoom-in-95 duration-200 my-auto">
        {/* Header */}
        <div className="flex items-center justify-between pb-4 border-b border-[#e6e7ea]">
          <div>
            <span className="font-sans-tight text-[11px] text-[#2b8bf2] uppercase tracking-[0.14em] font-medium">
              PROTOCOL // INTAKE
            </span>
            <h3 className="font-serif-editorial text-2xl sm:text-3xl text-[#14161c] tracking-[-0.03em] mt-0.5">
              Initialize NOIR
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 hover:bg-[#f5f6f8] text-[#7b7f8a] hover:text-[#14161c] transition-colors cursor-pointer bg-transparent border-0"
            aria-label="Close Modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="mt-5 space-y-4 font-sans-tight">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            <div>
              <label className="block text-[11px] uppercase tracking-wider text-[#7b7f8a] mb-1">
                YOUR NAME *
              </label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Alex Vance"
                className="w-full px-3.5 py-2.5 bg-white border border-[#e6e7ea] text-sm text-[#14161c] focus:outline-none focus:border-[#2b8bf2] transition-colors"
              />
            </div>

            <div>
              <label className="block text-[11px] uppercase tracking-wider text-[#7b7f8a] mb-1">
                BUSINESS EMAIL *
              </label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="alex@company.com"
                className="w-full px-3.5 py-2.5 bg-white border border-[#e6e7ea] text-sm text-[#14161c] focus:outline-none focus:border-[#2b8bf2] transition-colors"
              />
            </div>
          </div>

          <div>
            <label className="block text-[11px] uppercase tracking-wider text-[#7b7f8a] mb-1">
              TARGET SYSTEM ARCHITECTURE
            </label>
            <select
              value={service}
              onChange={(e) => setService(e.target.value)}
              className="w-full px-3.5 py-2.5 bg-white border border-[#e6e7ea] text-sm text-[#14161c] focus:outline-none focus:border-[#2b8bf2] transition-colors cursor-pointer"
            >
              <option value="N8N Workflow Automations">n8n Autonomous Workflows (CRM, Bots, Ops)</option>
              <option value="AI Ad Generation & Scaling">Programmatic AI Ads & High-ROAS Hooks</option>
              <option value="3D Websites & Conversion Architecture">3D Websites & Interactive Funnels</option>
              <option value="Complete Enterprise Suite">Complete Enterprise Suite (Automations + Ads + Web)</option>
            </select>
          </div>

          <div>
            <label className="block text-[11px] uppercase tracking-wider text-[#7b7f8a] mb-1">
              ESTIMATED BUDGET
            </label>
            <div className="grid grid-cols-2 gap-2 text-xs">
              {['$2,500 - $5,000', '$5,000 - $10,000', '$10,000 - $25,000', '$25,000+'].map((b) => (
                <button
                  key={b}
                  type="button"
                  onClick={() => setBudget(b)}
                  className={`py-2 px-3 border text-left cursor-pointer transition-colors ${
                    budget === b
                      ? 'bg-[#2b8bf2] text-white font-medium border-[#2b8bf2]'
                      : 'bg-white border-[#e6e7ea] text-[#7b7f8a] hover:border-[#14161c] hover:text-[#14161c]'
                  }`}
                >
                  {b}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-[11px] uppercase tracking-wider text-[#7b7f8a] mb-1">
              OPERATIONAL BOTTLENECKS / GOALS
            </label>
            <textarea
              rows={3}
              value={note}
              onChange={(e) => setNote(e.target.value)}
              placeholder="Tell us what workflows you want automated or what your conversion goals are..."
              className="w-full px-3.5 py-2.5 bg-white border border-[#e6e7ea] text-sm text-[#14161c] focus:outline-none focus:border-[#2b8bf2] transition-colors resize-none"
            />
          </div>

          <button
            type="submit"
            disabled={sent}
            className="w-full mt-2 py-3.5 bg-[#2b8bf2] hover:bg-[#1f78dc] disabled:bg-[#7b7f8a] text-white font-sans-tight font-medium text-sm tracking-[-0.01em] border-0 transition-colors duration-200 flex items-center justify-center gap-2 cursor-pointer"
          >
            {sent ? (
              <>
                <Check className="w-4 h-4 text-white" />
                <span>Telemetry Transmitted</span>
              </>
            ) : (
              <>
                <Send className="w-4 h-4" />
                <span>Transmit System Request</span>
              </>
            )}
          </button>
        </form>

        <div className="mt-4 pt-3 border-t border-[#e6e7ea] flex items-center justify-between text-[11px] text-[#7b7f8a]">
          <span>RESPONSE GUARANTEED: &lt; 24H</span>
          <span>PRESS ESC TO CLOSE</span>
        </div>
      </div>
    </div>
  );
}
