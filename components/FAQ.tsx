export function FAQ() {
  const faqs = [
    {
      q: 'Quel mod?le IA utilisez?vous ?',
      a: 'Nous s?lectionnons les meilleurs mod?les (OpenAI, Anthropic, Mistral) selon votre cas d\'usage, co?t et confidentialit?.'
    },
    {
      q: 'Pouvez?vous connecter nos outils m?tiers ?',
      a: 'Oui. Nous int?grons vos CRM/Helpdesk (HubSpot, Salesforce, Zendesk), CMS (Notion, Confluence), e?commerce (Shopify), et BI.'
    },
    {
      q: 'Quid de la s?curit? et conformit? ?',
      a: 'Masquage PII, garde?fous, logs, isolation des donn?es. H?bergement et flux conformes ? vos exigences.'
    },
    {
      q: 'Quels r?sultats attendre ?',
      a: 'Nos clients observent en moyenne -40% de co?ts support et +25% de conversions gr?ce aux automatisations et ? la qualification.'
    }
  ];

  return (
    <section id="faq" className="section">
      <div className="container-base">
        <h2 className="text-3xl sm:text-4xl font-semibold">Questions fr?quentes</h2>
        <div className="mt-8 grid sm:grid-cols-2 gap-6">
          {faqs.map((f) => (
            <div key={f.q} className="card p-5">
              <h3 className="font-semibold text-slate-900">{f.q}</h3>
              <p className="mt-2 text-slate-700 text-sm">{f.a}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
