export function Process() {
  const steps = [
    {
      n: '01',
      title: 'Cadrage & objectifs',
      desc: 'Audit, cas d\'usage, KPIs et p?rim?tre. D?finition des sources de donn?es.'
    },
    {
      n: '02',
      title: 'MVP en 2?4 semaines',
      desc: 'Prototype fonctionnel avec jeu de donn?es r?el et int?grations critiques.'
    },
    {
      n: '03',
      title: 'Int?gration & s?curit?',
      desc: 'Connexion ? vos outils, r?gles de garde?fous, anonymisation & monitoring.'
    },
    {
      n: '04',
      title: 'It?rations & scale',
      desc: 'Optimisation continue, analytics, A/B testing et mont?e en charge.'
    }
  ];

  return (
    <section id="process" className="section">
      <div className="container-base">
        <h2 className="text-3xl sm:text-4xl font-semibold">Notre m?thode</h2>
        <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {steps.map((s) => (
            <div key={s.n} className="card p-5">
              <div className="text-brand-600 font-semibold">{s.n}</div>
              <h3 className="mt-1 font-semibold text-slate-900">{s.title}</h3>
              <p className="mt-2 text-slate-700 text-sm">{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
