export type LeadRecoveryStatus = 'pending' | 'recovered';

export interface CheckoutLead {
  id: string;
  name: string;
  phone: string;
  phoneDigits: string;
  createdAt: string;
  status: LeadRecoveryStatus;
}

const STORAGE_KEY = 'atlas_checkout_leads_v1';

export function normalizePhoneDigits(value: string): string {
  return value.replace(/\D/g, '').slice(0, 11);
}

export function formatPhoneBR(value: string): string {
  const digits = normalizePhoneDigits(value);
  if (digits.length === 0) return '';
  if (digits.length <= 2) return `(${digits}`;
  if (digits.length <= 6) return `(${digits.slice(0, 2)}) ${digits.slice(2)}`;
  if (digits.length <= 10) {
    return `(${digits.slice(0, 2)}) ${digits.slice(2, 6)}-${digits.slice(6)}`;
  }
  return `(${digits.slice(0, 2)}) ${digits.slice(2, 7)}-${digits.slice(7, 11)}`;
}

export function getCheckoutLeads(): CheckoutLead[] {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function persistLeads(leads: CheckoutLead[]): void {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(leads));
  } catch {
    // Ignore storage quota or private-mode errors
  }
}

export function saveCheckoutLead(name: string, phone: string): CheckoutLead {
  const cleanName = name.trim();
  const phoneDigits = normalizePhoneDigits(phone);
  const formattedPhone = formatPhoneBR(phoneDigits);

  const lead: CheckoutLead = {
    id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    name: cleanName,
    phone: formattedPhone,
    phoneDigits,
    createdAt: new Date().toISOString(),
    status: 'pending',
  };

  const existing = getCheckoutLeads().filter((item) => item.phoneDigits !== phoneDigits);
  persistLeads([lead, ...existing]);

  const webhookUrl = import.meta.env.VITE_LEAD_WEBHOOK_URL?.trim();
  if (webhookUrl) {
    const payload = JSON.stringify({
      name: lead.name,
      phone: lead.phone,
      phoneDigits: lead.phoneDigits,
      createdAt: lead.createdAt,
      source: 'atlas-club-checkout-modal',
    });

    try {
      if (typeof navigator.sendBeacon === 'function') {
        const blob = new Blob([payload], { type: 'application/json' });
        navigator.sendBeacon(webhookUrl, blob);
      } else {
        void fetch(webhookUrl, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: payload,
          keepalive: true,
        });
      }
    } catch {
      // Do not block checkout navigation if webhook fails
    }
  }

  return lead;
}

export function toggleLeadStatus(id: string): CheckoutLead[] {
  const updated = getCheckoutLeads().map((lead) =>
    lead.id === id
      ? {
          ...lead,
          status: (lead.status === 'pending' ? 'recovered' : 'pending') as LeadRecoveryStatus,
        }
      : lead,
  );
  persistLeads(updated);
  return updated;
}

export function removeCheckoutLead(id: string): CheckoutLead[] {
  const updated = getCheckoutLeads().filter((lead) => lead.id !== id);
  persistLeads(updated);
  return updated;
}

export function buildCheckoutUrl(name: string, phoneDigits: string): string | null {
  const baseUrl = import.meta.env.VITE_CHECKOUT_URL?.trim();
  if (!baseUrl) return null;

  try {
    const url = new URL(baseUrl);
    url.searchParams.set('name', name.trim());
    url.searchParams.set('phonenumber', phoneDigits);
    return url.toString();
  } catch {
    return baseUrl;
  }
}

export function exportLeadsToCsv(leads: CheckoutLead[]): void {
  const headers = ['Nome', 'Telefone', 'Status', 'Data'];
  const rows = leads.map((lead) => [
    `"${lead.name.replace(/"/g, '""')}"`,
    `"${lead.phone}"`,
    lead.status === 'recovered' ? 'Recuperado' : 'Pendente',
    `"${new Date(lead.createdAt).toLocaleString('pt-BR')}"`,
  ]);

  const csvContent = [headers.join(','), ...rows.map((r) => r.join(','))].join('\n');
  const blob = new Blob(['\uFEFF' + csvContent], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `atlas-club-leads-${new Date().toISOString().slice(0, 10)}.csv`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
