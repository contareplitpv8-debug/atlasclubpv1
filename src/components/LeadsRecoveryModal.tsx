import { useState, useEffect } from 'react';
import {
  X,
  Phone,
  Download,
  CheckCircle2,
  Clock,
  Trash2,
  MessageSquare,
} from 'lucide-react';
import {
  type CheckoutLead,
  getCheckoutLeads,
  toggleLeadStatus,
  removeCheckoutLead,
  exportLeadsToCsv,
} from '../lib/checkoutLeads';

interface LeadsRecoveryModalProps {
  open: boolean;
  onClose: () => void;
}

export default function LeadsRecoveryModal({ open, onClose }: LeadsRecoveryModalProps) {
  const [leads, setLeads] = useState<CheckoutLead[]>([]);

  useEffect(() => {
    if (!open) return;
    setLeads(getCheckoutLeads());
  }, [open]);

  if (!open) return null;

  const pendingCount = leads.filter((l) => l.status === 'pending').length;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="recovery-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl max-h-[85vh] flex flex-col rounded-3xl bg-[#0D0D10] border border-slate-800 shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="p-5 sm:p-6 border-b border-slate-800 flex items-center justify-between gap-4">
          <div>
            <h3 id="recovery-modal-title" className="text-lg sm:text-xl font-bold text-white">
              Recuperação de Vendas
            </h3>
            <p className="text-xs sm:text-sm text-slate-400">
              {leads.length} lead{leads.length === 1 ? '' : 's'} capturado
              {leads.length === 1 ? '' : 's'} ({pendingCount} pendente
              {pendingCount === 1 ? '' : 's'})
            </p>
          </div>
          <div className="flex items-center gap-2">
            {leads.length > 0 && (
              <button
                type="button"
                onClick={() => exportLeadsToCsv(leads)}
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-yellow-400 text-zinc-950 font-bold text-xs hover:bg-yellow-300 transition-colors cursor-pointer"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Exportar CSV</span>
              </button>
            )}
            <button
              type="button"
              onClick={onClose}
              aria-label="Fechar painel"
              className="p-2 rounded-lg text-slate-400 hover:text-white hover:bg-white/5 transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        <div className="p-5 sm:p-6 overflow-y-auto space-y-3">
          {leads.length === 0 ? (
            <div className="py-12 text-center">
              <p className="text-slate-400 text-sm">
                Nenhum lead capturado neste navegador ainda.
              </p>
              <p className="text-slate-500 text-xs mt-1">
                Assim que alguém preencher nome e WhatsApp para receber os 7 dias grátis, o contato
                aparecerá aqui.
              </p>
            </div>
          ) : (
            leads.map((lead) => (
              <div
                key={lead.id}
                className="p-4 rounded-2xl bg-[#151519] border border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
              >
                <div className="min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="font-bold text-white text-sm sm:text-base truncate">
                      {lead.name}
                    </span>
                    <button
                      type="button"
                      onClick={() => setLeads(toggleLeadStatus(lead.id))}
                      className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-semibold cursor-pointer transition-colors ${
                        lead.status === 'recovered'
                          ? 'bg-emerald-500/15 text-emerald-400 border border-emerald-500/30'
                          : 'bg-yellow-400/15 text-yellow-400 border border-yellow-400/30'
                      }`}
                    >
                      {lead.status === 'recovered' ? (
                        <>
                          <CheckCircle2 className="w-3 h-3" /> Recuperado
                        </>
                      ) : (
                        <>
                          <Clock className="w-3 h-3" /> Pendente
                        </>
                      )}
                    </button>
                  </div>
                  <div className="text-xs sm:text-sm text-slate-300 mt-1">{lead.phone}</div>
                  <div className="text-[11px] text-slate-500 mt-0.5">
                    {new Date(lead.createdAt).toLocaleString('pt-BR')}
                  </div>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <a
                    href={`tel:+55${lead.phoneDigits}`}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/5 hover:bg-white/10 text-slate-200 text-xs font-semibold transition-colors"
                  >
                    <Phone className="w-3.5 h-3.5 text-yellow-400" />
                    <span>Ligar</span>
                  </a>
                  <a
                    href={`https://wa.me/55${lead.phoneDigits}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-emerald-500/15 hover:bg-emerald-500/25 text-emerald-300 text-xs font-semibold transition-colors"
                  >
                    <MessageSquare className="w-3.5 h-3.5" />
                    <span>WhatsApp</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => setLeads(removeCheckoutLead(lead.id))}
                    aria-label={`Remover ${lead.name}`}
                    className="p-1.5 rounded-lg text-slate-500 hover:text-red-400 hover:bg-red-500/10 transition-colors cursor-pointer"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
