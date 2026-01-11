"use client";

import { useState } from 'react';

export default function BookingForm({ journeyTitle }: { journeyTitle: string }) {
  const [formData, setFormData] = useState({
    name: '',
    email: ''
  });
  const [submitted, setSubmitted] = useState(false);

  // Ganti dengan nomor WhatsApp lo (awali dengan kode negara tanpa +, misal 62)
  const WHATSAPP_NUMBER = "6281234567890"; 

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // 1. Susun Pesan WhatsApp
    const message = `Halo EKOTIFA! %0A%0ASaya tertarik untuk booking perjalanan:%0A*Destinasi:* ${journeyTitle}%0A*Nama:* ${formData.name}%0A*Email:* ${formData.email}%0A%0AMohon info detail selanjutnya ya. Terima kasih!`;
    
    // 2. Buat URL WhatsApp
    const waUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${message}`;
    
    // 3. Buka WhatsApp di tab baru
    window.open(waUrl, '_blank');
    
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="bg-emerald-50 p-6 rounded-2xl text-center border border-emerald-200">
        <h3 className="text-emerald-900 font-bold">Membuka WhatsApp...</h3>
        <p className="text-sm text-emerald-700 mt-2">
          Jika tidak terbuka otomatis, silakan hubungi kami via WhatsApp untuk detail {journeyTitle}.
        </p>
        <button 
          onClick={() => setSubmitted(false)}
          className="mt-4 text-xs text-emerald-900 underline underline-offset-4"
        >
          Isi form kembali
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="bg-white p-8 rounded-2xl shadow-sm border border-emerald-100">
      <h3 className="text-xl font-serif text-emerald-900 mb-6 text-center">Mulai Perjalananmu</h3>
      <div className="space-y-4">
        <input 
          required
          type="text" 
          placeholder="Nama Lengkap" 
          value={formData.name}
          onChange={(e) => setFormData({...formData, name: e.target.value})}
          className="w-full p-3 bg-gray-50 border border-gray-200 rounded-xl outline-none focus:ring-2 focus:ring-emerald-500"
        />
        <input 
          required
          type="email" 
          placeholder="Email" 
          value={formData.email}
          onChange={(e) => setFormData({...formData, email: e.target.value})}
          className="w-full p-3 bg-gray-50 border border-gray-200 rounded-xl outline-none focus:ring-2 focus:ring-emerald-500"
        />
        <button 
          type="submit"
          className="w-full bg-emerald-800 text-white py-4 rounded-xl font-bold hover:bg-emerald-900 transition-all shadow-lg shadow-emerald-200"
        >
          Booking via WhatsApp
        </button>
      </div>
      <p className="text-[10px] text-gray-400 mt-4 text-center italic">
        *Lo akan diarahkan langsung ke chat WhatsApp admin kami.
      </p>
    </form>
  );
}