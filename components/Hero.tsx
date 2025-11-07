import Link from 'next/link';

export function Hero() {
  return (
    <section className="section">
      <div className="container-base grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <div>
          <h1 className="h1-gradient">
            Chatbots sur mesure qui transforment vos visiteurs en clients
          </h1>
          <p className="mt-6 text-lg text-slate-700 max-w-xl">
            Intelliwave con?oit et int?gre des assistants IA align?s sur votre
            marque, connect?s ? vos donn?es et vos outils (CRM, Helpdesk, e?commerce)
            pour offrir des exp?riences 24/7 et scaler votre acquisition & support.
          </p>
          <div className="mt-8 flex flex-col sm:flex-row gap-3">
            <Link href="#contact" className="btn-primary">D?marrer un projet</Link>
            <Link href="#chat-demo" className="btn-secondary">Voir la d?mo</Link>
          </div>
          <div className="mt-8 grid grid-cols-3 gap-4 text-sm text-slate-600 max-w-lg">
            <div className="card p-4 text-center">
              <p className="font-semibold text-slate-900">-40% co?ts support</p>
              <p className="mt-1">Automatisation niveau 1 & 2</p>
            </div>
            <div className="card p-4 text-center">
              <p className="font-semibold text-slate-900">+25% conversions</p>
              <p className="mt-1">Qualification et relance</p>
            </div>
            <div className="card p-4 text-center">
              <p className="font-semibold text-slate-900">? 4 semaines</p>
              <p className="mt-1">MVP en production</p>
            </div>
          </div>
        </div>
        <div className="card p-4 lg:p-6">
          <div className="aspect-[4/3] rounded-xl bg-gradient-to-br from-brand-100 via-fuchsia-100 to-cyan-100 grid place-items-center">
            <span className="text-slate-700">Int?grations: HubSpot, Zendesk, Shopify, Notion, Slack?</span>
          </div>
        </div>
      </div>
    </section>
  );
}
