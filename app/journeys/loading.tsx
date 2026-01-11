// app/journeys/loading.tsx
export default function Loading() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-[#FDFCF8]">
      <div className="w-12 h-12 border-4 border-emerald-200 border-t-emerald-800 rounded-full animate-spin"></div>
      <p className="mt-4 text-emerald-900 font-serif italic tracking-widest">Mempersiapkan petualanganmu...</p>
    </div>
  );
}