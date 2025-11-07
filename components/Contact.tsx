"use client";

import { useState } from 'react';

export function Contact() {
  const [status, setStatus] = useState<'idle'|'loading'|'success'|'error'>('idle');
  const [error, setError] = useState<string | null>(null);

  async function onSubmit(formData: FormData) {
    setStatus('loading');
    setError(null);
    const payload = Object.fromEntries(formData.entries());
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
      if (!res.ok) throw new Error('Request failed');
      setStatus('success');
    } catch (e) {
      setStatus('error');
      setError('Une erreur est survenue. R?essayez.');
    }
  }

  return (
    <section id="contact" className="section">
      <div className="container-base">
        <h2 className="text-3xl sm:text-4xl font-semibold">Parlez?nous de votre projet</h2>
        <p className="mt-2 text-slate-700 max-w-2xl">D?crivez vos objectifs et contraintes, nous revenons sous 24h avec un plan d\'action.</p>

        <div className="mt-8 grid lg:grid-cols-2 gap-6">
          <form action={onSubmit} className="card p-6 space-y-4">
            <div>
              <label className="block text-sm font-medium">Nom</label>
              <input name="name" required className="mt-1 w-full rounded-xl border border-slate-300 px-4 py-3" />
            </div>
            <div>
              <label className="block text-sm font-medium">Email</label>
              <input type="email" name="email" required className="mt-1 w-full rounded-xl border border-slate-300 px-4 py-3" />
            </div>
            <div>
              <label className="block text-sm font-medium">Soci?t?</label>
              <input name="company" className="mt-1 w-full rounded-xl border border-slate-300 px-4 py-3" />
            </div>
            <div>
              <label className="block text-sm font-medium">Message</label>
              <textarea name="message" required rows={4} className="mt-1 w-full rounded-xl border border-slate-300 px-4 py-3" />
            </div>
            <button type="submit" disabled={status==='loading'} className="btn-primary">
              {status === 'loading' ? 'Envoi?' : 'Envoyer'}
            </button>
            {status === 'success' && (
              <p className="text-green-600 text-sm">Bien re?u ! Nous revenons vers vous tr?s vite.</p>
            )}
            {status === 'error' && (
              <p className="text-red-600 text-sm">{error}</p>
            )}
          </form>

          <div className="card p-6 text-sm text-slate-700">
            <p>
              Nous travaillons avec des PME et des ?quipes Entreprise pour d?ployer des assistants IA
              robustes, coh?rents et mesurables. Confiez?nous vos objectifs, nous vous aidons ? cadrer
              un MVP pragmatique puis ? scaler en continu.
            </p>
            <ul className="mt-4 space-y-2">
              <li>? Industries: SaaS, e?commerce, ?ducation, services B2B</li>
              <li>? Outils: HubSpot, Salesforce, Zendesk, Shopify, Notion, Slack</li>
              <li>? KPIs: CSAT, taux de r?solution, conversion, panier, d?lai de r?ponse</li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
