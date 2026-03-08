export default function Features() {
  const features = [
    {
      title: "Natural Language to SQL",
      description: "Ask questions in plain English, get answers from real data without writing a single line of SQL.",
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
          <path strokeLinecap="round" strokeLinejoin="round" d="M20.25 8.511c.884.284 1.5 1.128 1.5 2.097v4.286c0 1.136-.847 2.1-1.98 2.193-.34.027-.68.052-1.02.072v3.091l-3-3c-1.354 0-2.694-.055-4.02-.163a2.115 2.115 0 0 1-1.94-2.153v-2.31c0-1.135.847-2.1 1.98-2.193.34-.027.68-.052 1.02-.072V5.25A2.25 2.25 0 0 1 15 3h.5a2.25 2.25 0 0 1 2.25 2.25v2.812c.34.053.67.114 1 .182Z">
            <animate attributeName="stroke-dasharray" from="0, 100" to="100, 0" dur="2s" fill="freeze" />
          </path>
        </svg>
      )
    },
    {
      title: "SQL Safety Layer",
      description: "Only SELECT queries allowed. We block all DDL/DML, dangerous functions, and injection attempts automatically.",
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
          <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75 11.25 15 15 9.75m-3-7.036A11.959 11.959 0 0 1 3.598 6 11.99 11.99 0 0 0 3 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.333 9-6.031 9-11.623 0-1.254-.228-2.457-.646-3.574M12 2.25V15">
             <animateTransform attributeName="transform" type="translate" values="0 0; 0 -2; 0 0" dur="3s" repeatCount="indefinite" />
          </path>
        </svg>
      )
    },
    {
      title: "Embeddable Widget",
      description: "Lightweight (~15KB) vanilla JS widget with Shadow DOM isolation. Deploy on any platform in seconds.",
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
          <rect width="18" height="14" x="3" y="5" rx="2" className="opacity-20" />
          <path strokeLinecap="round" strokeLinejoin="round" d="M17.25 6.75 22.5 12l-5.25 5.25m-10.5 0L1.5 12l5.25-5.25m7.5-3-4.5 16.5">
             <animate attributeName="opacity" values="1;0.5;1" dur="2s" repeatCount="indefinite" />
          </path>
        </svg>
      )
    },
    {
      title: "Schema Introspection",
      description: "Automatically reads your database schema for accurate query generation without manual mapping.",
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
          <circle cx="11" cy="11" r="8" />
          <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-4.35-4.35">
             <animateTransform attributeName="transform" type="scale" values="1;1.1;1" dur="2s" repeatCount="indefinite" additive="sum" />
          </path>
        </svg>
      )
    },
    {
      title: "Markdown Responses",
      description: "Beautifully formatted tables, charts suggestions, and numbers that make data easy to digest.",
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
          <path strokeLinecap="round" strokeLinejoin="round" d="M3 3v1.5M3 21v-6m0 0 2.77-.693a9 9 0 0 1 6.208.682l.108.054a9 9 0 0 0 6.086.71l3.114-.732V11c-1.29.134-2.592.103-3.87-.092a11.956 11.956 0 0 1-8.221-5.555A4.819 4.819 0 0 1 5.432 4H3z">
             <animate attributeName="stroke-dasharray" values="0,50;50,0" dur="4s" repeatCount="indefinite" />
          </path>
        </svg>
      )
    },
    {
      title: "Structured Logging",
      description: "Production-ready JSON logs for deep observability into user queries and database performance.",
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
          <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 12h16.5m-16.5 3.75h16.5M3.75 19.5h16.5">
             <animate attributeName="stroke-dashoffset" from="20" to="0" dur="1s" repeatCount="indefinite" />
          </path>
        </svg>
      )
    }
  ];

  return (
    <section id="features" className="py-24 relative">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold mb-4">Powerful Features for Data Teams</h2>
          <p className="text-gray-400 max-w-2xl mx-auto">Everything you need to build a world-class AI data assistant inside your own application.</p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, idx) => (
            <div key={idx} className="glass-card p-8 rounded-2xl group">
              <div className="w-12 h-12 rounded-xl bg-indigo-500/10 flex items-center justify-center text-indigo-400 mb-6 group-hover:bg-indigo-500/20 transition-all">
                {feature.icon}
              </div>
              <h3 className="text-xl font-bold mb-3">{feature.title}</h3>
              <p className="text-gray-400 leading-relaxed">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
