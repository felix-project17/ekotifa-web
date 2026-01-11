// components/ImpactGallery.tsx

const PHOTOS = [
  { url: 'https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?q=80', caption: 'Penanaman Mangrove' },
  { url: 'https://images.unsplash.com/photo-1501785888041-af3ef285b470?q=80', caption: 'Edukasi Lokal' },
  { url: 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?q=80', caption: 'Hutan Tropis' },
  { url: 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?q=80', caption: 'Restorasi Karang' },
];

export default function ImpactGallery() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-8">
        <h2 className="text-3xl font-serif text-emerald-900 mb-12 text-center underline underline-offset-8 decoration-emerald-200">
          Moments of Impact
        </h2>
        
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {PHOTOS.map((photo, index) => (
            <div key={index} className="group relative h-64 overflow-hidden rounded-2xl bg-gray-100">
              <img 
                src={photo.url} 
                alt={photo.caption}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-emerald-900/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                <p className="text-white font-medium text-sm tracking-widest uppercase">{photo.caption}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}