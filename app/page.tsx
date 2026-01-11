import Link from 'next/link';
import ImpactGallery from '@/components/ImpactGallery';
import Testimonials from '@/components/Testimonials';
import Partners from '@/components/Partners';
import CarbonCalculator from '@/components/CarbonCalculator'; // Tambahkan import ini

export default function Home() {
  return (
    <main className="min-h-screen bg-[#FDFCF8]">
      
      {/* SECTION 1: HERO */}
      <section className="relative h-[90vh] flex items-center justify-center text-white overflow-hidden">
        <img 
          src="https://media.giphy.com/media/xUA7b4arnbo3THfzi0/giphy.gif" 
          alt="Nature Background"
          className="absolute inset-0 w-full h-full object-cover z-0"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/30 to-transparent z-10"></div>
        <div className="relative z-20 text-center px-4">
          <span className="uppercase tracking-[0.4em] text-xs mb-5 block opacity-90 text-white">
            Edukasi & Konservasi
          </span>
          <h1 className="text-6xl md:text-8xl font-serif mb-6 italic tracking-tight drop-shadow-2xl text-white">
            EKOTIFA
          </h1>
          <p className="text-lg md:text-xl max-w-2xl mx-auto font-light leading-relaxed drop-shadow-lg opacity-90 text-white">
            Menghubungkan kembali manusia dengan alam melalui perjalanan yang berkelanjutan dan berdampak nyata bagi bumi.
          </p>
          <div className="mt-12">
            <Link 
              href="/journeys" 
              className="px-10 py-4 bg-white text-emerald-950 font-bold rounded-full hover:bg-emerald-50 transition-all shadow-2xl hover:scale-105 active:scale-95 transform inline-block tracking-wider text-sm"
            >
              JELAJAHI PERJALANAN
            </Link>
          </div>
        </div>
      </section>

      {/* SECTION 2: IMPACT & STORY */}
      <section className="py-24 px-8 max-w-7xl mx-auto">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-3xl font-serif text-emerald-900 mb-6">Lebih Dari Sekedar Perjalanan</h2>
            <div className="space-y-6 text-gray-700 leading-relaxed">
              <p>
                Di <strong>EKOTIFA</strong>, kami percaya bahwa setiap langkah kaki di hutan harus meninggalkan jejak kebaikan. Kami bekerja sama dengan komunitas lokal untuk melindungi biodiversitas Indonesia.
              </p>
              <div className="border-l-4 border-emerald-600 pl-6 py-2">
                <p className="italic text-xl">"Kami telah merehabilitasi 1.000+ hektar lahan bersama para pelancong kami."</p>
              </div>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="h-64 bg-gray-200 rounded-2xl bg-[url('https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&q=80')] bg-cover"></div>
            <div className="h-64 bg-gray-200 rounded-2xl mt-8 bg-[url('https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&q=80')] bg-cover"></div>
          </div>
        </div>
      </section>

      {/* SECTION 3: CARBON CALCULATOR (Dengan ID untuk scroll) */}
      <section id="calculator" className="scroll-mt-20">
        <CarbonCalculator />
      </section>

      {/* SECTION 4: FEATURED IMPACT (Stats) */}
      <section className="bg-emerald-50 py-20 px-8">
        <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          <div>
            <div className="text-4xl font-serif text-emerald-800 mb-2">50+</div>
            <div className="text-sm text-gray-600 uppercase tracking-widest">Local Partners</div>
          </div>
          <div>
            <div className="text-4xl font-serif text-emerald-800 mb-2">12k</div>
            <div className="text-sm text-gray-600 uppercase tracking-widest">Trees Planted</div>
          </div>
          <div>
            <div className="text-4xl font-serif text-emerald-800 mb-2">25</div>
            <div className="text-sm text-gray-600 uppercase tracking-widest">Ecosystems</div>
          </div>
          <div>
            <div className="text-4xl font-serif text-emerald-800 mb-2">100%</div>
            <div className="text-sm text-gray-600 uppercase tracking-widest">Sustainable</div>
          </div>
        </div>
      </section>

      {/* SECTION 5: PARTNERS */}
      <Partners />

      {/* SECTION 6: GALLERY */}
      <ImpactGallery />

      {/* SECTION 7: TESTIMONIALS */}
      <Testimonials />

      {/* SECTION 8: CTA */}
      <section className="py-24 text-center">
        <div className="max-w-3xl mx-auto px-8">
          <h2 className="text-4xl font-serif text-emerald-900 mb-6 italic text-emerald-900">Siap Menjadi Bagian dari Perubahan?</h2>
          <p className="text-gray-600 mb-10">
            Setiap perjalanan dimulai dengan satu langkah kecil. Mari melangkah bersama EKOTIFA untuk bumi yang lebih baik.
          </p>
          <Link href="/journeys" className="inline-block bg-emerald-800 text-white px-10 py-4 rounded-full font-bold hover:bg-emerald-900 transition-all shadow-xl shadow-emerald-100">
            Mulai Sekarang
          </Link>
        </div>
      </section>

    </main>
  );
}