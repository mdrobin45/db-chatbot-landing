"use client";

export default function Hero() {
  return (
    <section className="relative pt-32 pb-20 overflow-hidden">
      {/* Decorative Animated SVG Pattern */}
      <div className="absolute top-0 right-0 -z-10 opacity-20 pointer-events-none">
        <svg width="400" height="400" viewBox="0 0 400 400" fill="none" xmlns="http://www.w3.org/2000/svg">
          <circle cx="200" cy="200" r="150" stroke="url(#hero_grad)" strokeWidth="0.5">
            <animate attributeName="r" values="150;180;150" dur="10s" repeatCount="indefinite" />
          </circle>
          <circle cx="200" cy="200" r="100" stroke="url(#hero_grad)" strokeWidth="1" strokeDasharray="5 10">
            <animateTransform attributeName="transform" type="rotate" from="0 200 200" to="360 200 200" dur="20s" repeatCount="indefinite" />
          </circle>
          <defs>
            <linearGradient id="hero_grad" x1="0" y1="0" x2="400" y2="400" gradientUnits="userSpaceOnUse">
              <stop stopColor="#6366f1" />
              <stop offset="1" stopColor="#0ea5e9" />
            </linearGradient>
          </defs>
        </svg>
      </div>

      {/* Background ambient glows */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-indigo-600/20 rounded-full blur-[128px] -z-10"></div>
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-cyan-600/10 rounded-full blur-[128px] -z-10"></div>

      <div className="container mx-auto px-6 text-center">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-white/10 bg-white/5 text-xs font-semibold text-indigo-300 mb-8 animate-fade-in">
          <span className="flex h-2 w-2 rounded-full bg-indigo-500"></span>
          Trusted by 500+ data teams
        </div>

        <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight mb-6 leading-tight max-w-4xl mx-auto">
          Talk to your <span className="text-indigo-400">PostgreSQL</span> data in plain English.
        </h1>

        <p className="text-base md:text-lg text-gray-400 mb-10 max-w-2xl mx-auto leading-relaxed">
          The secure, multi-tenant AI chatbot that converts natural language into safe SQL queries. 
          Get instant insights directly from your real database.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-20">
          <button className="btn-primary w-full sm:w-auto px-8 py-4 text-lg">
            Start Free Trial
          </button>
          <button className="w-full sm:w-auto px-8 py-4 text-lg font-semibold glass rounded-full hover:bg-white/10 transition-all">
            Watch Demo
          </button>
        </div>

        {/* Hero Mockup */}
        <div className="relative max-w-5xl mx-auto">
          <div className="absolute -inset-1 bg-gradient-to-r from-indigo-500 to-cyan-500 rounded-2xl blur opacity-20 group-hover:opacity-100 transition duration-1000 group-hover:duration-200"></div>
          <div className="relative glass rounded-2xl p-2 md:p-4 shadow-2xl overflow-hidden animate-float">
            <div className="bg-gray-900 rounded-xl overflow-hidden border border-white/5">
              {/* Mockup UI */}
              <div className="flex items-center gap-2 px-4 py-3 border-b border-white/5 bg-white/5">
                <div className="flex gap-1.5">
                  <div className="w-3 h-3 rounded-full bg-red-500/50"></div>
                  <div className="w-3 h-3 rounded-full bg-yellow-500/50"></div>
                  <div className="w-3 h-3 rounded-full bg-green-500/50"></div>
                </div>
                <div className="mx-auto w-48 h-5 bg-white/5 rounded-full"></div>
              </div>
              <div className="p-6 md:p-10 text-left">
                <div className="flex items-start gap-4 mb-8">
                  <div className="w-8 h-8 rounded-full bg-indigo-500 flex-shrink-0 flex items-center justify-center text-xs font-bold text-white">AI</div>
                  <div className="glass-card p-4 rounded-2xl text-sm leading-relaxed max-w-lg">
                    How many new customers did we gain in the last 30 days grouped by country?
                  </div>
                </div>
                <div className="flex flex-col items-center gap-4">
                  <div className="w-full h-px bg-white/5"></div>
                  <div className="text-[10px] font-mono text-gray-500 px-3 py-1 border border-white/5 rounded bg-black/30">
                    SELECT country, count(*) FROM users WHERE created_at &gt; NOW() - INTERVAL &apos;30 days&apos; GROUP BY country;
                  </div>
                </div>
                <div className="mt-8 overflow-x-auto">
                   <table className="w-full text-sm text-left border-collapse">
                     <thead>
                       <tr className="border-b border-white/10">
                         <th className="py-3 px-4 font-semibold text-gray-300">Country</th>
                         <th className="py-3 px-4 font-semibold text-gray-300">Customers</th>
                       </tr>
                     </thead>
                     <tbody className="text-gray-400">
                       <tr className="border-b border-white/5">
                         <td className="py-3 px-4">United States</td>
                         <td className="py-3 px-4">1,240</td>
                       </tr>
                       <tr>
                         <td className="py-3 px-4">United Kingdom</td>
                         <td className="py-3 px-4">850</td>
                       </tr>
                     </tbody>
                   </table>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
