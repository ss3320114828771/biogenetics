import Image from 'next/image';

export default function AboutPage() {
  const team = [
    { name: "Dr. Aris Thorne", role: "Chief Geneticist", bio: "Specializing in CRISPR-Cas9 sequence optimization." },
    { name: "Sarah Jenkins", role: "Bio-Ethicist", bio: "Ensuring responsible innovation in synthetic biology." },
    { name: "Leo Vance", role: "Lead Engineer", bio: "Architect of our automated bio-synthesis pipelines." }
  ];

  return (
    <main className="pt-32 pb-20 px-4 min-h-screen">
      <div className="max-w-6xl mx-auto">
        
        {/* Header Section */}
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-6xl font-extrabold mb-6 bg-clip-text text-transparent bg-gradient-to-r from-green-400 to-cyan-500">
            Our Mission & Vision
          </h1>
          <p className="text-gray-300 text-lg max-w-3xl mx-auto leading-relaxed">
            Founded in 2024, our lab bridges the gap between molecular biology and computational power. 
            We believe that the code of life should be accessible, repairable, and sustainable.
          </p>
        </div>

        {/* The "Why" - Glassmorphism Card */}
        <section className="glass rounded-3xl p-8 md:p-12 mb-16 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-cyan-500/10 blur-3xl -z-10 rounded-full"></div>
          <div className="grid md:grid-cols-2 gap-10 items-center">
            <div>
              <h2 className="text-3xl font-bold mb-4 text-white">Innovation at the Cellular Level</h2>
              <p className="text-gray-400 mb-6">
                Biogenetic engineering is more than just science; it’s the ultimate toolkit for 
                humanity. By understanding the building blocks of life (DNA), we can:
              </p>
              <ul className="space-y-3">
                <li className="flex items-center gap-3">
                  <span className="w-2 h-2 bg-cyan-400 rounded-full"></span>
                  <span>Eradicate hereditary genetic disorders.</span>
                </li>
                <li className="flex items-center gap-3">
                  <span className="w-2 h-2 bg-purple-400 rounded-full"></span>
                  <span>Develop carbon-negative synthetic organisms.</span>
                </li>
                <li className="flex items-center gap-3">
                  <span className="w-2 h-2 bg-blue-400 rounded-full"></span>
                  <span>Enhance agricultural resilience against climate change.</span>
                </li>
              </ul>
            </div>
            <div className="relative h-64 md:h-80 w-full rounded-2xl overflow-hidden border border-white/20">
              {/* Reference to your requested image */}
              <div className="absolute inset-0 bg-gradient-to-br from-cyan-900/40 to-black/60 flex items-center justify-center text-gray-500 italic">
                 [Displaying n1.jpeg]
              </div>
            </div>
          </div>
        </section>

        {/* Team Section */}
        <h2 className="text-3xl font-bold text-center mb-10">The Minds Behind the Tech</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
          {team.map((member, idx) => (
            <div key={idx} className="glass p-6 rounded-2xl text-center border-t border-l border-white/10 group hover:border-cyan-500/50 transition-all duration-500">
              <div className="w-24 h-24 mx-auto bg-gradient-to-tr from-cyan-600 to-purple-600 rounded-full mb-4 flex items-center justify-center text-2xl font-bold">
                {member.name.charAt(0)}
              </div>
              <h3 className="text-xl font-semibold text-white group-hover:text-cyan-400 transition-colors">
                {member.name}
              </h3>
              <p className="text-cyan-500 text-sm mb-3 uppercase tracking-widest">{member.role}</p>
              <p className="text-gray-400 text-sm leading-relaxed">{member.bio}</p>
            </div>
          ))}
        </div>

        {/* Call to Action Buttons */}
        <div className="mt-20 flex flex-col md:flex-row items-center justify-center gap-6">
            <h3 className="text-xl font-medium">Join our journey:</h3>
            <div className="flex gap-4">
                <button className="px-6 py-2 glass rounded-lg hover:bg-white hover:text-black transition-all">Careers</button>
                <button className="px-6 py-2 bg-gradient-to-r from-cyan-600 to-blue-700 rounded-lg hover:opacity-80 transition-all shadow-lg shadow-cyan-900/20">Our Papers</button>
            </div>
        </div>

      </div>
    </main>
  );
}