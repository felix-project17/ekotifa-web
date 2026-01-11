// app/about/page.tsx
export default function AboutPage() {
  return (
    <div className="min-h-screen bg-[#FDFCF8] pt-32 pb-20 px-8">
      <div className="max-w-4xl mx-auto text-center">
        <h1 className="text-5xl font-serif text-emerald-900 mb-8 italic">Our Vision</h1>
        <p className="text-xl text-gray-700 leading-relaxed mb-12">
          EKOTIFA lahir dari kegelisahan akan rusaknya ekosistem pariwisata. Kami ingin membuktikan bahwa jalan-jalan bisa menjadi sarana konservasi, bukan eksploitasi.
        </p>
        <div className="grid md:grid-cols-2 gap-8 text-left">
          <div className="bg-white p-8 rounded-3xl shadow-sm border border-emerald-50">
            <h3 className="text-emerald-900 font-bold mb-4">Edukasi Lokal</h3>
            <p className="text-gray-600">Memberdayakan masyarakat lokal sebagai penjaga utama kelestarian alam mereka sendiri.</p>
          </div>
          <div className="bg-white p-8 rounded-3xl shadow-sm border border-emerald-50">
            <h3 className="text-emerald-900 font-bold mb-4">Dampak Terukur</h3>
            <p className="text-gray-600">Setiap rupiah yang lo keluarkan memiliki kontribusi nyata untuk pohon, karang, dan satwa.</p>
          </div>
        </div>
      </div>
    </div>
  );
}