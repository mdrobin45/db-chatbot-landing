export default function HowItWorks() {
  const steps = [
    {
      step: "01",
      title: "Secure Connection",
      description: "Connect your PostgreSQL database securely. We only require SELECT permissions to stay within the SQL Safety Layer."
    },
    {
      step: "02",
      title: "Schema Analysis",
      description: "Our agent automatically introspects your tables, columns, and relationships to build a semantic map of your data."
    },
    {
      step: "03",
      title: "Custom AI Tuning",
      description: "Tell the AI about your business terms and logic so it speaks your language when generating queries."
    },
    {
      step: "04",
      title: "Embed & Go",
      description: "Copy-paste one line of JavaScript to add the data chatbot to your customer dashboard or internal tools."
    }
  ];

  return (
    <section id="how-it-works" className="py-24 bg-white/5 border-y border-white/5">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold mb-4">How it Works</h2>
          <p className="text-gray-400 max-w-2xl mx-auto">Get up and running with your own AI data assistant in minutes.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, idx) => (
            <div key={idx} className="relative p-6">
              <div className="text-6xl font-black text-white/5 absolute top-0 left-0 -z-10 translate-y-[-10%] translate-x-[-10%]">
                {step.step}
              </div>
              <div className="w-10 h-10 rounded-lg bg-indigo-500/20 flex items-center justify-center text-indigo-400 font-bold mb-6">
                {step.step}
              </div>
              <h3 className="text-xl font-bold mb-3">{step.title}</h3>
              <p className="text-gray-400 text-sm leading-relaxed">{step.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
