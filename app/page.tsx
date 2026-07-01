import Link from 'next/link';
import { ShieldCheck, Zap, DollarSign } from 'lucide-react';

export default function Home() {
  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-orange-50 pt-16 pb-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="animate-in fade-in slide-in-from-bottom-8 duration-700">
              <h1 className="text-5xl md:text-6xl font-extrabold text-gray-900 leading-tight mb-6 tracking-tight">
                Temukan Kendaraan <br />
                <span className="text-orange-500">Terbaik Anda</span>
              </h1>
              <p className="text-lg md:text-xl text-gray-600 mb-8 max-w-lg leading-relaxed">
                Platform rental kendaraan terpercaya, aman, dan mudah. Pesan sekarang dan nikmati perjalanan Anda dengan nyaman tanpa ribet.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link
                  href="/vehicles"
                  className="inline-flex justify-center items-center px-8 py-4 text-lg font-semibold rounded-full text-white bg-orange-500 hover:bg-orange-600 transition-all shadow-lg shadow-orange-300 hover:shadow-xl hover:shadow-orange-400 hover:-translate-y-1"
                >
                  Pesan Sekarang
                </Link>
                <Link
                  href="/login"
                  className="inline-flex justify-center items-center px-8 py-4 text-lg font-semibold rounded-full text-orange-600 bg-orange-100 hover:bg-orange-200 transition-all"
                >
                  Masuk Akun
                </Link>
              </div>
            </div>
            
            <div className="relative lg:h-96 flex items-center justify-center animate-in fade-in slide-in-from-right-8 duration-1000 delay-150">
              <div className="absolute inset-0 bg-gradient-to-tr from-orange-200 to-orange-50 rounded-full blur-3xl opacity-60 transform scale-110"></div>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/vehicles/car1.svg" alt="Premium Car Illustration" className="relative z-10 w-full max-w-lg object-contain drop-shadow-2xl hover:scale-105 transition-transform duration-700" />
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4 tracking-tight">Kenapa Memilih DriveNow?</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">Kami memberikan layanan terbaik dengan harga yang bersaing untuk setiap pelanggan kami.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-orange-50 p-8 rounded-2xl shadow-sm hover:shadow-md transition-shadow group flex flex-col items-center text-center">
              <div className="bg-orange-100 w-20 h-20 flex items-center justify-center rounded-full mb-6 group-hover:bg-orange-500 transition-colors">
                <ShieldCheck className="w-10 h-10 text-orange-500 group-hover:text-white transition-colors" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Aman</h3>
              <p className="text-gray-600">Semua kendaraan diasuransikan dan selalu diperiksa secara berkala untuk keamanan perjalanan Anda.</p>
            </div>
            
            <div className="bg-orange-50 p-8 rounded-2xl shadow-sm hover:shadow-md transition-shadow group flex flex-col items-center text-center">
              <div className="bg-orange-100 w-20 h-20 flex items-center justify-center rounded-full mb-6 group-hover:bg-orange-500 transition-colors">
                <Zap className="w-10 h-10 text-orange-500 group-hover:text-white transition-colors" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Cepat</h3>
              <p className="text-gray-600">Proses pemesanan sangat mudah dan cepat. Hanya butuh beberapa klik untuk mendapatkan kendaraan Anda.</p>
            </div>
            
            <div className="bg-orange-50 p-8 rounded-2xl shadow-sm hover:shadow-md transition-shadow group flex flex-col items-center text-center">
              <div className="bg-orange-100 w-20 h-20 flex items-center justify-center rounded-full mb-6 group-hover:bg-orange-500 transition-colors">
                <DollarSign className="w-10 h-10 text-orange-500 group-hover:text-white transition-colors" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Terjangkau</h3>
              <p className="text-gray-600">Dapatkan harga rental terbaik dan transparan tanpa ada biaya tersembunyi apapun.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
