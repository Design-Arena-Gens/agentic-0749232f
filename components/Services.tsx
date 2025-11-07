export function Services() {
  const items = [
    {
      title: 'Chatbots sur mesure',
      desc: 'Conception, ton & personnalit? align?s ? votre marque, multilingue, fine?tuning.',
    },
    {
      title: 'Int?grations m?tiers',
      desc: 'Connexion CRM/Helpdesk (HubSpot, Salesforce, Zendesk), bases de connaissances, e?commerce.',
    },
    {
      title: 'Automatisations',
      desc: 'Workflows d\'onboarding, qualification, ticketing, lead routing, alerting & analytics.',
    },
    {
      title: 'S?curit? & conformit?',
      desc: 'Rubriques priv?es, masquage PII, garde?fous, monitoring & audit trail.',
    },
  ];

  return (
    <section id="services" className="section">
      <div className="container-base">
        <h2 className="text-3xl sm:text-4xl font-semibold">Solutions cl? en main</h2>
        <p className="mt-3 text-slate-700 max-w-2xl">De la strat?gie ? la mise en production, nous couvrons l\'ensemble du cycle pour acc?l?rer votre ROI.</p>
        <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {items.map((it) => (
            <div key={it.title} className="card p-5">
              <h3 className="font-semibold text-slate-900">{it.title}</h3>
              <p className="mt-2 text-slate-700 text-sm">{it.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
