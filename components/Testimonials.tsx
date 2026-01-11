// components/Testimonials.tsx

const REVIEWS = [
  {
    name: "Andini Putri",
    role: "Travel Enthusiast",
    text: "Pengalaman ke Kalimantan bareng EKOTIFA bener-bener ngerubah perspektif gue tentang traveling. Nggak cuma jalan-jalan, tapi berasa punya kontribusi nyata buat alam.",
    avatar: "https://i.pravatar.cc/150?u=andini"
  },
  {
    name: "Raka Pratama",
    role: "Photography Lover",
    text: "Restorasi terumbu karang di Bali adalah momen terbaik. Timnya edukatif banget dan transparan soal impact yang kita berikan.",
    avatar: "https://i.pravatar.cc/150?u=raka"
  },
  {
    name: "Siti Sarah",
    role: "Volunteer",
    text: "Suka banget sama konsepnya yang mindful. Buat lo yang mau healing tapi tetep mau jaga bumi, wajib coba ikut journey mereka!",
    avatar: "https://i.pravatar.cc/150?u=siti"
  }
];

export default function Testimonials() {
  return (
    <section className="py-24 bg-[#FDFCF8]">
      <div className="max-w-7xl mx-auto px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-serif text-emerald-900 italic mb-4">Voice of the Guardians</h2>
          <p className="text-gray-600 font-light">Cerita dari mereka yang telah melangkah bersama kami.</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {REVIEWS.map((review, index) => (
            <div 
              key={index} 
              className="bg-white p-10 rounded-3xl border border-emerald-50 shadow-sm hover:shadow-md transition-shadow"
            >
              <div className="flex items-center gap-4 mb-6">
                <img 
                  src={review.avatar} 
                  alt={review.name} 
                  className="w-12 h-12 rounded-full grayscale hover:grayscale-0 transition-all"
                />
                <div>
                  <h4 className="font-bold text-emerald-900 text-sm">{review.name}</h4>
                  <p className="text-xs text-emerald-600">{review.role}</p>
                </div>
              </div>
              <p className="text-gray-700 leading-relaxed italic text-sm">
                "{review.text}"
              </p>
              <div className="mt-6 flex text-emerald-200">
                {"★★★★★".split("").map((s, i) => (
                  <span key={i} className="text-xs">★</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}