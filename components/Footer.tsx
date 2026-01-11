// components/Footer.tsx
import Link from 'next/link';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-emerald-950 text-white pt-20 pb-10 px-8">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          
          {/* KOLOM 1: BRAND STORY */}
          <div className="md:col-span-1">
            <Link href="/" className="font-serif font-bold text-2xl tracking-tighter block mb-6">
              EKOTIFA
            </Link>
            <p className="text-emerald-100/70 text-sm leading-relaxed">
              Menghubungkan kembali manusia dengan alam melalui perjalanan edukasi dan konservasi yang berdampak nyata bagi biodiversitas Indonesia.
            </p>
          </div>

          {/* KOLOM 2: QUICK LINKS */}
          <div>
            <h4 className="font-bold text-emerald-400 uppercase tracking-widest text-xs mb-6">Explore</h4>
            <ul className="space-y-4 text-sm text-emerald-100/80">
              <li><Link href="/" className="hover:text-white transition-colors">Home</Link></li>
              <li><Link href="/journeys" className="hover:text-white transition-colors">All Journeys</Link></li>
              <li><Link href="/about" className="hover:text-white transition-colors">Our Vision</Link></li>
              <li><Link href="#" className="hover:text-white transition-colors">Impact Report</Link></li>
            </ul>
          </div>

          {/* KOLOM 3: CONTACT */}
          <div>
            <h4 className="font-bold text-emerald-400 uppercase tracking-widest text-xs mb-6">Get in Touch</h4>
            <ul className="space-y-4 text-sm text-emerald-100/80">
              <li>Indonesia</li>
              <li>halo@ekotifa.com</li>
              <li>+62 812-3456-7890</li>
            </ul>
          </div>

          {/* KOLOM 4: SOCIALS */}
          <div>
            <h4 className="font-bold text-emerald-400 uppercase tracking-widest text-xs mb-6">Follow Our Journey</h4>
            <div className="flex gap-4">
              {['Instagram', 'Twitter', 'LinkedIn'].map((social) => (
                <Link 
                  key={social} 
                  href="#" 
                  className="w-10 h-10 rounded-full border border-emerald-800 flex items-center justify-center text-[10px] hover:bg-emerald-800 transition-all"
                >
                  {social[0]}
                </Link>
              ))}
            </div>
            <p className="mt-6 text-[10px] italic text-emerald-100/50">
              #TravelForImpact #Conservatour
            </p>
          </div>
        </div>

        {/* BOTTOM BAR */}
        <div className="pt-8 border-t border-emerald-900 flex flex-col md:row justify-between items-center gap-4 text-[10px] text-emerald-100/40 uppercase tracking-[0.2em]">
          <p>© {currentYear} EKOTIFA. All Rights Reserved.</p>
          <div className="flex gap-8">
            <Link href="#" className="hover:text-white">Privacy Policy</Link>
            <Link href="#" className="hover:text-white">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}