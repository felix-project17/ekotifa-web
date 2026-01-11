// components/Partners.tsx

const PARTNERS = [
  { name: "Cikal", logo: "https://upload.wikimedia.org/wikipedia/commons/a/a0/Logo_Cikal.png" },
  { name: "SGIA", logo: "https://www.sgia.sch.id/wp-content/uploads/2021/01/logo-sgia.png" },
  { name: "Binus University", logo: "https://upload.wikimedia.org/wikipedia/id/thumb/a/a2/Binus_University_logo.svg/1200px-Binus_University_logo.svg.png" },
  { name: "Pertamina Foundation", logo: "https://pertaminafoundation.org/assets/img/logo.png" },
  { name: "MRT Jakarta", logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/0/01/Logo_MRT_Jakarta.svg/1200px-Logo_MRT_Jakarta.svg.png" },
  { name: "Eiger", logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/8/8e/Eiger_logo.svg/1200px-Eiger_logo.svg.png" },
  { name: "SEA Today", logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/b/b3/SEA_Today_logo.svg/1200px-SEA_Today_logo.svg.png" },
  { name: "Tiket.com", logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/3/30/Tiket.com_logo.svg/1200px-Tiket.com_logo.svg.png" },
  { name: "Cathay Pacific", logo: "https://upload.wikimedia.org/wikipedia/en/thumb/1/17/Cathay_Pacific_logo.svg/1200px-Cathay_Pacific_logo.svg.png" },
  { name: "Citilink", logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/0/04/Citilink_logo.svg/1200px-Citilink_logo.svg.png" },
  { name: "DBS", logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/3/3b/DBS_Bank_logo.svg/1200px-DBS_Bank_logo.svg.png" },
];

export default function Partners() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-8">
        <h2 className="text-3xl font-serif text-emerald-900 mb-16 text-center italic">
          Our Partners
        </h2>
        
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-x-12 gap-y-16 items-center justify-items-center">
          {PARTNERS.map((partner, index) => (
            <div key={index} className="w-full flex justify-center group">
              <img 
                src={partner.logo} 
                alt={partner.name}
                className="h-10 md:h-12 w-auto object-contain grayscale opacity-50 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-500 transform group-hover:scale-110"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}