// app/journeys/[id]/page.tsx
import BookingForm from '@/components/BookingForm';
import Link from 'next/link';
import { Metadata } from 'next';

// FUNGSI SEO OTOMATIS
export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const { id } = await params;
  const title = id.replace(/-/g, ' ');
  
  return {
    title: `${title.toUpperCase()} | EKOTIFA Impact Journey`,
    description: `Ikuti perjalanan edukasi dan konservasi di ${title}. Gabung bersama EKOTIFA untuk memberikan impact nyata bagi bumi.`,
    openGraph: {
      images: ['https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?q=80'],
    },
  }
}

export default async function JourneyDetail({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const title = id.replace(/-/g, ' ');

  // KONTEN STORY YANG SEO FRIENDLY (Pake Keyword Alami)
  const stories: Record<string, { subtitle: string, story: string, impact: string }> = {
    'hutan-kalimantan': {
      subtitle: "Menjaga Paru-Paru Dunia Bersama Komunitas Lokal",
      story: "Hutan Kalimantan bukan sekadar barisan pohon, melainkan jantung kehidupan. Di sini, lo bakal belajar gimana cara kerja ekosistem hutan hujan tropis yang sebenernya. Menembus jalur yang jarang dijamah, lo bakal ngerti kenapa setiap jengkal tanah di sini layak diperjuangkan.",
      impact: "Mendukung reboisasi 10 pohon endemik dan memberikan penghasilan alternatif bagi mantan penebang kayu lokal."
    },
    'terumbu-karang-bali': {
      subtitle: "Restorasi Biru di Bawah Laut Bali",
      story: "Laut Bali menyimpan rahasia keindahan yang perlahan pudar. Lewat program ini, lo nggak cuma snorkeling, tapi ikut terjun langsung masang struktur restorasi karang. Liat sendiri gimana kehidupan bawah laut mulai kembali setelah kita beri rumah baru.",
      impact: "Adopsi 1 struktur karang atas nama lo dan edukasi pengolahan sampah pesisir untuk masyarakat lokal."
    }
  };

  const currentStory = stories[id] || { 
    subtitle: "Petualangan Berkelanjutan", 
    story: "Jelajahi keindahan alam Indonesia yang tersembunyi.",
    impact: "Kontribusi nyata bagi pelestarian alam."
  };

  return (
    <div className="min-h-screen bg-[#FDFCF8] py-20 px-8">
      <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-16">
        
        {/* SISI KIRI: Story (SEO Optimized Heading) */}
        <div className="md:col-span-2">
          <Link href="/journeys" className="text-emerald-700 text-sm hover:underline">← Back to Journeys</Link>
          <h1 className="text-5xl font-serif text-emerald-900 mt-6 mb-2 capitalize leading-tight">
            {title}
          </h1>
          <p className="text-xl text-emerald-700 font-medium mb-8 italic">{currentStory.subtitle}</p>
          
          <div className="aspect-video mb-12 rounded-3xl overflow-hidden shadow-2xl">
             <img src="https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&q=80" alt={title} className="w-full h-full object-cover" />
          </div>

          <article className="prose lg:prose-xl text-gray-700 space-y-8">
            <h2 className="text-3xl font-serif text-emerald-800">The Value Story</h2>
            <p className="leading-relaxed">{currentStory.story}</p>
            
            <div className="bg-emerald-900 text-white p-8 rounded-2xl shadow-inner">
              <h3 className="text-xl font-bold mb-4 text-emerald-400 uppercase tracking-widest">Our Shared Impact</h3>
              <p className="text-lg font-light italic">"{currentStory.impact}"</p>
            </div>
          </article>
        </div>

        {/* SISI KANAN: Sticky Form */}
        <div className="relative">
          <div className="sticky top-24">
            <BookingForm journeyTitle={title} />
          </div>
        </div>
      </div>
    </div>
  );
}