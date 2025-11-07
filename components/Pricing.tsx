export function Pricing() {
  const tiers = [
    {
      name: 'Launch',
      price: '3?900?',
      desc: 'MVP chatbot + int?grations essentielles. D?ploiement < 4 semaines.',
      features: ['Chatbot sur mesure', 'Base de connaissances', '1 int?gration (ex: HubSpot)', 'Analytics de base']
    },
    {
      name: 'Scale',
      price: '7?900?',
      desc: 'Automatisations avanc?es et int?grations multiples pour le scale.',
      features: ['RAG avanc?', '2?4 int?grations', 'Workflows automatis?s', 'Rapports & A/B test']
    },
    {
      name: 'Entreprise',
      price: 'Sur devis',
      desc: 'S?curit?, conformit? et SLA. D?ploiements multi??quipes.',
      features: ['SSO & RBAC', 'SLA & support prioritaire', 'Audit & monitoring', 'Environnements d?di?s']
    }
  ];

  return (
    <section id="pricing" className="section">
      <div className="container-base">
        <h2 className="text-3xl sm:text-4xl font-semibold">Tarification simple et transparente</h2>
        <div className="mt-10 grid lg:grid-cols-3 gap-4">
          {tiers.map((t) => (
            <div key={t.name} className="card p-6">
              <div className="flex items-baseline justify-between">
                <h3 className="font-semibold text-slate-900">{t.name}</h3>
                <span className="text-2xl font-semibold text-brand-700">{t.price}</span>
              </div>
              <p className="mt-2 text-slate-700 text-sm">{t.desc}</p>
              <ul className="mt-4 space-y-2 text-sm text-slate-700">
                {t.features.map((f) => (
                  <li key={f} className="flex gap-2"><span>?</span><span>{f}</span></li>
                ))}
              </ul>
              <a href="#contact" className="btn-primary mt-6 inline-block">Choisir {t.name}</a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
