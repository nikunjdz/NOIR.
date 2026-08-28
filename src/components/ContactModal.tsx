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
      <div className="relative w-full max-w-lg bg-white text-black p-6 sm:p-10 rounded-sm shadow-2xl border border-black/15 z-10 animate-in zoom-in-95 duration-200 my-auto">
        {/* Corner Brackets */}
        <div className="absolute top-0 left-0 text-black">
          <CornerTopLeft style={{ width: '14px', height: '14px' }} />
        </div>
        <div className="absolute top-0 right-0 text-black">
          <CornerTopRight style={{ width: '14px', height: '14px' }} />
        </div>
        <div className="absolute bottom-0 left-0 text-black">
          <CornerBottomLeft style={{ width: '14px', height: '14px' }} />
        </div>
        <div className="absolute bottom-0 right-0 text-black">
          <CornerBottomRight style={{ width: '14px', height: '14px' }} />
        </div>

        {/* Header */}
        <div className="flex items-center justify-between pb-4 border-b border-black/10">
          <div>
            <span className="font-mono text-[0.65rem] text-zinc-500 uppercase tracking-widest font-bold">
              PROTOCOL // INTAKE
            </span>
            <h3 className="font-orbitron font-extrabold text-xl sm:text-2xl text-black uppercase tracking-wide mt-0.5">
              INITIALIZE NOIR
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-sm hover:bg-black/5 text-zinc-500 hover:text-black transition-colors cursor-pointer"
            aria-label="Close Modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="mt-5 space-y-4 font-jakarta">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            <div>
              <label className="block font-mono text-[0.7rem] uppercase tracking-wider text-zinc-600 mb-1">
                YOUR NAME *
              </label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Alex Vance"
                className="w-full px-3.5 py-2.5 bg-zinc-50 border border-zinc-300 rounded-sm text-sm text-black focus:outline-none focus:border-black transition-colors"
              />
            </div>

            <div>
              <label className="block font-mono text-[0.7rem] uppercase tracking-wider text-zinc-600 mb-1">
                BUSINESS EMAIL *
              </label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="alex@company.com"
                className="w-full px-3.5 py-2.5 bg-zinc-50 border border-zinc-300 rounded-sm text-sm text-black focus:outline-none focus:border-black transition-colors"
              />
            </div>
          </div>

          <div>
            <label className="block font-mono text-[0.7rem] uppercase tracking-wider text-zinc-600 mb-1">
              TARGET SYSTEM ARCHITECTURE
            </label>
            <select
              value={service}
              onChange={(e) => setService(e.target.value)}
              className="w-full px-3.5 py-2.5 bg-zinc-50 border border-zinc-300 rounded-sm text-sm text-black focus:outline-none focus:border-black transition-colors cursor-pointer font-jakarta"
            >
              <option value="N8N Workflow Automations">n8n Autonomous Workflows (CRM, Bots, Ops)</option>
              <option value="AI Ad Generation & Scaling">Programmatic AI Ads & High-ROAS Hooks</option>
              <option value="3D Websites & Conversion Architecture">3D Websites & Interactive Funnels</option>
              <option value="Complete Enterprise Suite">Complete Enterprise Suite (Automations + Ads + Web)</option>
            </select>
          </div>

          <div>
            <label className="block font-mono text-[0.7rem] uppercase tracking-wider text-zinc-600 mb-1">
              ESTIMATED BUDGET
            </label>
            <div className="grid grid-cols-2 gap-2 font-mono text-xs">
              {['$2,500 - $5,000', '$5,000 - $10,000', '$10,000 - $25,000', '$25,000+'].map((b) => (
                <button
                  key={b}
                  type="button"
                  onClick={() => setBudget(b)}
                  className={`py-2 px-3 rounded-sm border text-left cursor-pointer transition-colors ${
                    budget === b
                      ? 'bg-black text-white font-bold border-black'
                      : 'bg-zinc-50 border-zinc-300 text-zinc-700 hover:border-black'
                  }`}
                >
                  {b}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="block font-mono text-[0.7rem] uppercase tracking-wider text-zinc-600 mb-1">
              OPERATIONAL BOTTLENECKS / GOALS
            </label>
            <textarea
              rows={3}
              value={note}
              onChange={(e) => setNote(e.target.value)}
              placeholder="Tell us what workflows you want automated or what your conversion goals are..."
              className="w-full px-3.5 py-2.5 bg-zinc-50 border border-zinc-300 rounded-sm text-sm text-black focus:outline-none focus:border-black transition-colors resize-none"
            />
          </div>

          <button
            type="submit"
            disabled={sent}
            className="w-full mt-2 py-3.5 bg-black hover:bg-zinc-800 disabled:bg-zinc-400 text-white font-orbitron font-bold text-xs uppercase tracking-[0.2em] rounded-sm transition-all duration-200 shadow-md flex items-center justify-center gap-2 cursor-pointer"
          >
            {sent ? (
              <>
                <Check className="w-4 h-4 text-emerald-400" />
                <span>TELEMETRY TRANSMITTED</span>
              </>
            ) : (
              <>
                <Send className="w-4 h-4" />
                <span>TRANSMIT SYSTEM REQUEST</span>
              </>
            )}
          </button>
        </form>

        <div className="mt-4 pt-3 border-t border-black/10 flex items-center justify-between font-mono text-[0.65rem] text-zinc-500">
          <span>RESPONSE GUARANTEED: &lt; 24H</span>
          <span>PRESS ESC TO CLOSE</span>
        </div>
      </div>
    </div>
  );
}
