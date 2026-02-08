import React from 'react';

export default function IntroductionPage() {
  const highlights = [
    { title: "Precision", color: "text-blue-400", desc: "Targeting single nucleotides with 99.9% accuracy." },
    { title: "Scalability", color: "text-green-400", desc: "From laboratory test tubes to industrial bio-reactors." },
    { title: "Ethics", color: "text-purple-400", desc: "Built-in safety protocols and regulatory compliance." }
  ];

  return (
    <main className="pt-32 pb-20 px-4 min-h-screen">
      <div className="max-w-5xl mx-auto">
        
        {/* Hero Introduction */}
        <div className="text-center mb-16">
          <span className="px-4 py-1 rounded-full border border-cyan-500/30 bg-cyan-500/10 text-cyan-400 text-xs font-mono uppercase tracking-widest">
            The Science of Life
          </span>
          <h1 className="text-4xl md:text-6xl font-extrabold mt-6 mb-8 bg-clip-text text-transparent bg-gradient-to-b from-white to-gray-500">
            What is Biogenetic Engineering?
          </h1>
          <p className="text-gray-400 text-lg leading-relaxed max-w-3xl mx-auto">
            At its core, biogenetic engineering is the direct manipulation of an organism's genes using biotechnology. 
            It is the process of altering the genetic makeup of cells, including the transfer of genes within and across 
            species boundaries to produce improved or novel organisms.
          </p>
        </div>

        {/* Feature Grid: Explaining the Importance */}
        <div className="grid md:grid-cols-3 gap-6 mb-20">
          {highlights.map((item, i) => (
            <div key={i} className="glass p-8 rounded-3xl border-b-4 border-white/5 hover:border-cyan-500/50 transition-all duration-300">
              <h3 className={`text-2xl font-bold mb-4 ${item.color}`}>{item.title}</h3>
              <p className="text-sm text-gray-400 leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>

        {/* Deep Dive Section with Image Placeholder */}
        <section className="glass rounded-[2rem] overflow-hidden border border-white/10 mb-20">
          <div className="grid lg:grid-cols-2">
            <div className="p-8 md:p-12 flex flex-col justify-center">
              <h2 className="text-3xl font-bold mb-6 text-white italic">"Editing the Software of Life"</h2>
              <div className="space-y-6 text-gray-300">
                <p>
                  Think of DNA as the operating system for a living being. Biogenetic engineering allows us to 
                  "debug" the code—removing sequences that cause disease and adding sequences that improve resilience.
                </p>
                <div className="bg-white/5 p-4 rounded-xl border-l-4 border-cyan-500">
                  <p className="text-sm font-mono text-cyan-200">
                    // Example Sequence Modification <br/>
                    GATTACA → [GENE_EDIT] → GATTAGA
                  </p>
                </div>
                <p>
                  This technology is the backbone of modern medicine, from insulin production to the latest 
                  mRNA vaccine breakthroughs.
                </p>
              </div>
            </div>
            <div className="relative min-h-[300px] bg-gradient-to-bl from-blue-900/20 to-purple-900/20 flex items-center justify-center p-8">
               {/* Reference to your requested image n1.jpeg */}
               <div className="w-full h-full border-2 border-dashed border-white/10 rounded-2xl flex flex-col items-center justify-center text-gray-500">
                  <span className="text-4xl mb-2">🧬</span>
                  <p className="text-xs uppercase tracking-tighter">[ Reference: n1.jpeg ]</p>
                  <p className="text-[10px] mt-2">Molecular Visualization</p>
               </div>
            </div>
          </div>
        </section>

        {/* Closing Call to Action */}
        <div className="glass p-10 rounded-3xl text-center border border-white/10">
          <h2 className="text-2xl font-bold mb-4">Ready to explore more?</h2>
          <p className="text-gray-400 mb-8">View our detailed research papers or visit our laboratory directions.</p>
          <div className="flex flex-wrap justify-center gap-4">
             <button className="px-10 py-4 bg-white text-black font-bold rounded-2xl hover:bg-cyan-400 hover:text-white transition-all">
               Download Whitepaper
             </button>
             <button className="px-10 py-4 glass text-white font-bold rounded-2xl hover:bg-white/10 transition-all">
               View Case Studies
             </button>
          </div>
        </div>

      </div>
    </main>
  );
}