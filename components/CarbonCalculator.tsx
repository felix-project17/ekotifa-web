"use client";

import { useState } from 'react';

export default function CarbonCalculator() {
  const [distance, setDistance] = useState<number>(0);
  
  // Asumsi: Rata-rata emisi pesawat/mobil per km adalah 0.15 kg CO2
  // Rata-rata satu pohon menyerap sekitar 20 kg CO2 per tahun
  const co2Emitted = distance * 0.15;
  const treesNeeded = Math.ceil(co2Emitted / 20);

  return (
    <section className="py-24 bg-white px-8">
      <div className="max-w-4xl mx-auto bg-emerald-50 rounded-[3rem] p-12 shadow-inner border border-emerald-100">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-serif text-emerald-900 mb-4 italic">Kalkulator Jejak Karbon</h2>
          <p className="text-gray-600 max-w-lg mx-auto text-sm">
            Hitung perkiraan emisi karbon dari perjalananmu dan lihat bagaimana EKOTIFA membantumu menebusnya.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* INPUT SISI KIRI */}
          <div className="space-y-6">
            <div>
              <label className="block text-xs font-bold uppercase tracking-widest text-emerald-800 mb-3">
                Estimasi Jarak Tempuh (KM)
              </label>
              <input 
                type="number" 
                placeholder="Contoh: 1200"
                onChange={(e) => setDistance(Number(e.target.value))}
                className="w-full p-4 bg-white border border-emerald-200 rounded-2xl outline-none focus:ring-2 focus:ring-emerald-500 transition-all text-emerald-900"
              />
            </div>
            <p className="text-[11px] text-gray-400 italic">
              *Jarak tempuh dihitung dari lokasi asalmu menuju destinasi (pulang-pergi).
            </p>
          </div>

          {/* HASIL SISI KANAN */}
          <div className="bg-emerald-900 rounded-3xl p-8 text-white text-center">
            <div className="mb-6">
              <p className="text-xs uppercase tracking-widest opacity-60 mb-1">Estimasi Emisi</p>
              <h3 className="text-4xl font-serif">{co2Emitted.toFixed(1)} <span className="text-lg">kg CO₂</span></h3>
            </div>
            
            <div className="pt-6 border-t border-white/10">
              <p className="text-xs uppercase tracking-widest opacity-60 mb-2">Tebus Dengan Menanam</p>
              <div className="flex justify-center items-center gap-2">
                <span className="text-5xl font-serif text-emerald-400">{distance > 0 ? treesNeeded : 0}</span>
                <span className="text-lg font-light italic">Pohon Endemik</span>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 text-center">
          <p className="text-sm text-emerald-800 font-medium">
            Kabar baiknya: Semua journey EKOTIFA sudah termasuk penanaman pohon untuk meng-offset perjalananmu!
          </p>
        </div>
      </div>
    </section>
  );
}