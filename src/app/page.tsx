import Image from 'next/image';

export default function Home() {
  return (
    <main className="pt-32 pb-20 px-4 flex flex-col items-center">
      <p className="text-2xl mb-8 text-center font-serif">بِسْمِ اللهِ الرَّحْمٰنِ الرَّحِيْمِ</p>
      
      <section className="max-w-6xl w-full text-center">
        <h2 className="text-5xl md:text-7xl font-extrabold mb-6 tracking-tight">
          Engineering the <span className="text-cyan-400 underline decoration-purple-500">Future of Life</span>
        </h2>
        <p className="text-gray-300 text-lg md:text-xl max-w-2xl mx-auto mb-10">
          Biogenetic engineering is the ultimate bridge between biology and technology, 
          enabling us to solve global hunger, cure genetic diseases, and preserve biodiversity.
        </p>

        {/* Multi-colored Separated Buttons */}
        <div className="flex flex-wrap justify-center gap-4 mb-16">
          <button className="px-8 py-3 rounded-full bg-blue-600 hover:bg-blue-500 shadow-lg shadow-blue-500/20 transition-all active:scale-95">YouTube</button>
          <button className="px-8 py-3 rounded-full bg-green-600 hover:bg-green-500 shadow-lg shadow-green-500/20 transition-all active:scale-95">WhatsApp</button>
          <button className="px-8 py-3 rounded-full bg-purple-600 hover:bg-purple-500 shadow-lg shadow-purple-500/20 transition-all active:scale-95">GitHub</button>
          <button className="px-8 py-3 rounded-full bg-blue-400 hover:bg-blue-300 shadow-lg shadow-blue-400/20 transition-all active:scale-95">Twitter</button>
        </div>

        {/* Feature Cards with Glassmorphism */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[ 
            { img: '/n1.jpeg', title: "DNA Synthesis", desc: "Crafting custom genetic codes." },
            { img: '/n2.jpeg', title: "CRISPR Tech", desc: "The precision of gene editing." },
            { img: '/n3.jpeg', title: "Bio-Ethics", desc: "Navigating the moral landscape." }
          ].map((item, i) => (
            <div key={i} className="glass p-6 rounded-2xl hover:scale-105 transition-transform duration-300 cursor-pointer">
              <div className="h-48 w-full bg-gray-800 rounded-lg mb-4 overflow-hidden relative">
                 <div className="absolute inset-0 flex items-center justify-center text-xs italic">Image: {item.img}</div>
              </div>
              <h3 className="text-xl font-bold text-cyan-300 mb-2">{item.title}</h3>
              <p className="text-sm text-gray-400">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}