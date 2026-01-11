// app/journeys/page.tsx
import Link from 'next/link';

const JOURNEYS = [
  {
    id: 'hutan-kalimantan',
    title: 'Guardian of the Forest',
    location: 'Kalimantan Tengah',
    price: 'Rp 4.500.000',
    impact: 'Menanam 10 bibit pohon Ulin',
    image: 'https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&q=80&w=1000'
  },
  {
    id: 'terumbu-karang-bali',
    title: 'Coral Restoration Project',
    location: 'Pemuteran, Bali',
    price: 'Rp 3.200.000',
    impact: 'Adopsi 1 struktur terumbu karang',
    image: 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?auto=format&fit=crop&q=80&w=1000'
  },
];

export default function JourneysPage() {
  return (
    <div className="bg-[#FDFCF8] min-h-screen p-10 pt-24">
      <header className="max-w-7xl mx-auto mb-16 text-center">
        <h1 className="text-4xl md:text-5xl font-serif text-emerald-900 mb-4 tracking-tight">Our Journeys</h1>
        <p className="text-gray-600 italic font-light">Pilih perjalanan yang paling beresonansi dengan jiwa petualangmu.</p>
      </header>

      <div className="grid md:grid-cols-2 gap-12 max-w-7xl mx-auto">
        {JOURNEYS.map((item) => (
          /* Menggunakan Link untuk navigasi ke folder [id] */
          <Link 
            href={`/journeys/${item.id}`} 
            key={item.id} 
            className="group cursor-pointer block"
          >
            <div className="relative h-[450px] overflow-hidden rounded-3xl mb-6 shadow-sm">
              <img 
                src={item.image} 
                alt={item.title}
                className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
              />
              {/* Overlay gelap tipis agar text lokasi lebih terbaca */}
              <div className="absolute inset-0 bg-black/5 group-hover:bg-black/0 transition-colors" />
              
              <div className="absolute top-6 left-6 bg-white/90 backdrop-blur-md px-5 py-1.5 rounded-full text-[10px] font-bold tracking-[0.2em] text-emerald-900 uppercase">
                {item.location}
              </div>
            </div>

            <div className="px-2">
              <h2 className="text-2xl font-serif text-emerald-900 mb-2 group-hover:text-emerald-700 transition-colors">
                {item.title}
              </h2>
              <p className="text-emerald-600 font-medium text-sm mb-2 flex items-center gap-2">
                <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse" />
                Impact: {item.impact}
              </p>
              <div className="flex justify-between items-center mt-4">
                <p className="text-gray-400 text-xs tracking-widest uppercase font-semibold">
                  Starts from <span className="text-emerald-900 text-sm ml-1">{item.price}</span>
                </p>
                <span className="text-emerald-900 font-bold text-sm group-hover:translate-x-2 transition-transform duration-300">
                  Explore Story →
                </span>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}