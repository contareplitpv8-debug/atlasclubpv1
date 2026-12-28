import { useState, useEffect, type FormEvent } from 'react';
import { X, User, Phone, ArrowRight, ShieldCheck, CheckCircle2 } from 'lucide-react';
import { AtlasLogo } from './AtlasLogo';
import {
  formatPhoneBR,
  normalizePhoneDigits,
  saveCheckoutLead,
  buildCheckoutUrl,
} from '../lib/checkoutLeads';

interface CheckoutLeadModalProps {
  open: boolean;
  onClose: () => void;
}

export default function CheckoutLeadModal({ open, onClose }: CheckoutLeadModalProps) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [error, setError] = useState('');
  const [submittedLead, setSubmittedLead] = useState<{ name: string; phone: string } | null>(null);

  useEffect(() => {
    if (!open) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  const handleClose = () => {
    setError('');
    setSubmittedLead(null);
    onClose();
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const cleanName = name.trim();
    const digits = normalizePhoneDigits(phone);

    if (cleanName.length < 2) {
      setError('Informe seu nome completo para continuar.');
      return;
    }
    if (digits.length < 10) {
      setError('Informe um telefone/WhatsApp válido com DDD.');
      return;
    }

    setError('');
    const saved = saveCheckoutLead(cleanName, digits);
    const checkoutUrl = buildCheckoutUrl(saved.name, saved.phoneDigits);

    if (checkoutUrl) {
      window.location.assign(checkoutUrl);
      return;
    }

    setSubmittedLead({ name: saved.name, phone: saved.phone });
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="checkout-modal-title"
      onClick={handleClose}
    >
      <div
        className="relative w-full max-w-md rounded-3xl p-[1.5px] bg-gradient-to-br from-yellow-400/80 via-amber-500/40 to-zinc-800 shadow-[0_24px_80px_rgba(0,0,0,0.85)]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="bg-[#0D0D10] rounded-[22px] p-6 sm:p-8 text-left">
          <div className="flex items-center justify-between gap-3 mb-5">
            <div className="flex items-center gap-2.5">
              <AtlasLogo size="sm" />
              <span className="text-[11px] sm:text-xs font-bold uppercase tracking-[0.16em] text-yellow-400">
                Teste Grátis · 7 Dias
              </span>
            </div>
            <button
              type="button"
              onClick={handleClose}
              aria-label="Fechar"
              className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-white/5 transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {!submittedLead ? (
            <>
              <h3
                id="checkout-modal-title"
                className="text-xl sm:text-2xl font-bold text-white leading-snug mb-2"
              >
                Receba seu acesso grátis no WhatsApp
              </h3>
              <p className="text-slate-400 text-xs sm:text-sm leading-relaxed mb-6">
                Preencha seu nome e WhatsApp para liberar 7 dias grátis do Atlas Club — sem cartão e
                sem cobrança automática.
              </p>

              <form onSubmit={handleSubmit} className="space-y-4" noValidate>
                <div>
                  <label
                    htmlFor="lead-name"
                    className="block text-xs font-semibold text-slate-300 mb-1.5"
                  >
                    Nome completo
                  </label>
                  <div className="relative">
                    <User className="w-4 h-4 text-slate-500 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <input
                      id="lead-name"
                      type="text"
                      autoComplete="name"
                      required
                      autoFocus
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Seu nome completo"
                      className="w-full pl-10 pr-4 py-3 rounded-xl bg-[#151519] border border-slate-800 focus:border-yellow-400 focus:outline-none text-sm text-white placeholder:text-slate-500 transition-colors"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="lead-phone"
                    className="block text-xs font-semibold text-slate-300 mb-1.5"
                  >
                    WhatsApp / Telefone
                  </label>
                  <div className="relative">
                    <Phone className="w-4 h-4 text-slate-500 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <input
                      id="lead-phone"
                      type="tel"
                      inputMode="tel"
                      autoComplete="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(formatPhoneBR(e.target.value))}
                      placeholder="(11) 99999-9999"
                      className="w-full pl-10 pr-4 py-3 rounded-xl bg-[#151519] border border-slate-800 focus:border-yellow-400 focus:outline-none text-sm text-white placeholder:text-slate-500 transition-colors"
                    />
                  </div>
                </div>

                {error && (
                  <p className="text-xs text-red-400 font-medium" role="alert">
                    {error}
                  </p>
                )}

                <button
                  type="submit"
                  className="w-full mt-2 py-3.5 px-5 bg-yellow-400 text-zinc-950 rounded-xl font-bold text-sm sm:text-base hover:bg-yellow-300 transition-colors shadow-lg shadow-yellow-500/25 flex items-center justify-center gap-2 group cursor-pointer"
                >
                  <span>Receber Acesso no WhatsApp</span>
                  <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5 group-hover:translate-x-1 transition-transform" />
                </button>
              </form>

              <div className="mt-5 pt-4 border-t border-slate-800/80 flex items-center justify-center gap-2 text-[11px] sm:text-xs text-slate-400">
                <ShieldCheck className="w-3.5 h-3.5 text-yellow-400 shrink-0" />
                <span>Sem cartão · Sem compromisso · Liberação pelo WhatsApp</span>
              </div>
            </>
          ) : (
            <div className="text-center py-3">
              <div className="w-12 h-12 rounded-full bg-yellow-400/15 border border-yellow-400/30 flex items-center justify-center mx-auto mb-4">
                <CheckCircle2 className="w-6 h-6 text-yellow-400" />
              </div>
              <h3
                id="checkout-modal-title"
                className="text-xl font-bold text-white mb-2"
              >
                Acesso solicitado!
              </h3>
              <p className="text-slate-400 text-sm mb-5 leading-relaxed">
                Olá, <strong className="text-white">{submittedLead.name}</strong> ({submittedLead.phone}
                ). Em instantes enviaremos seu acesso aos 7 dias grátis direto no seu WhatsApp — sem
                cartão e sem cobrança automática.
              </p>
              <button
                type="button"
                onClick={handleClose}
                className="w-full py-3 px-4 rounded-xl bg-yellow-400 text-zinc-950 font-bold text-sm hover:bg-yellow-300 transition-colors cursor-pointer"
              >
                Fechar
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
