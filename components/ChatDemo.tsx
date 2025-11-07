"use client";

import { useState } from 'react';

interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
}

function generateAssistantReply(input: string): string {
  const lc = input.toLowerCase();
  if (/(prix|tarif|co?t|budget)/.test(lc)) {
    return "Nos offres commencent ? 3?900? pour un MVP, puis s'adaptent ? votre p?rim?tre. Voyons votre besoin pour chiffrer.";
  }
  if (/(int?grations|hubspot|zendesk|salesforce|shopify)/.test(lc)) {
    return "Nous int?grons CRM/Helpdesk et e?commerce (HubSpot, Salesforce, Zendesk, Shopify) ainsi que vos bases de connaissances.";
  }
  if (/(d?ploiement|d?lai|temps|semaine|mois)/.test(lc)) {
    return "Un MVP est livr? en 2 ? 4 semaines, avec it?rations rapides ensuite selon KPIs.";
  }
  if (/(s?curit?|rgpd|conformit?|pii)/.test(lc)) {
    return "Nous appliquons masquage PII, garde?fous, audit trail et contr?les d'acc?s. H?bergement conforme ? vos exigences.";
  }
  return "Je peux vous aider ? cadrer votre cas d'usage, les int?grations cl?s et un estimatif. Dites?moi votre contexte.";
}

export function ChatDemo() {
  const [messages, setMessages] = useState<Message[]>([
    { id: 'm1', role: 'assistant', content: "Bonjour ?? Je suis l'assistant Intelliwave. Posez votre question (tarifs, int?grations, d?lais?)." }
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);

  async function onSend(e?: React.FormEvent) {
    e?.preventDefault();
    const text = input.trim();
    if (!text) return;
    setInput('');
    const user: Message = { id: crypto.randomUUID(), role: 'user', content: text };
    setMessages((prev) => [...prev, user]);
    setLoading(true);
    await new Promise((r) => setTimeout(r, 400));
    const assistant: Message = { id: crypto.randomUUID(), role: 'assistant', content: generateAssistantReply(text) };
    setMessages((prev) => [...prev, assistant]);
    setLoading(false);
  }

  return (
    <section id="chat-demo" className="section">
      <div className="container-base">
        <h2 className="text-3xl sm:text-4xl font-semibold">D?mo Chatbot</h2>
        <p className="mt-2 text-slate-700">Un aper?u du type d'exp?rience conversationnelle que nous cr?ons.</p>

        <div className="mt-6 card p-4 sm:p-6">
          <div className="h-72 overflow-y-auto space-y-3">
            {messages.map((m) => (
              <div key={m.id} className={m.role === 'assistant' ? 'text-slate-800' : 'text-slate-900'}>
                <div className={`inline-block max-w-[85%] rounded-2xl px-4 py-2 ${m.role === 'assistant' ? 'bg-slate-100' : 'bg-brand-600 text-white'}`}>
                  {m.content}
                </div>
              </div>
            ))}
            {loading && (
              <div className="text-slate-800">
                <div className="inline-block rounded-2xl px-4 py-2 bg-slate-100">?</div>
              </div>
            )}
          </div>

          <form onSubmit={onSend} className="mt-4 flex gap-2">
            <input
              className="flex-1 rounded-xl border border-slate-300 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-brand-400"
              placeholder="Posez votre question"
              value={input}
              onChange={(e) => setInput(e.target.value)}
            />
            <button type="submit" className="btn-primary">Envoyer</button>
          </form>
        </div>
      </div>
    </section>
  );
}
