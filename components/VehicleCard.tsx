'use client';

import { Vehicle } from '../types';
import { useRouter } from 'next/navigation';
import { useAuth } from '../hooks/useAuth';

export default function VehicleCard({ vehicle }: { vehicle: Vehicle }) {
  const router = useRouter();
  const { user } = useAuth();

  const handleSelect = () => {
    if (user) {
      router.push(`/dashboard/create?vehicleId=${vehicle.id}`);
    } else {
      router.push('/login');
    }
  };

  return (
    <div className="bg-orange-50 rounded-xl shadow-md hover:shadow-xl hover:shadow-orange-200 transition-all duration-300 transform hover:-translate-y-1 overflow-hidden flex flex-col h-full border border-orange-100">
      <div className="h-48 w-full bg-white relative p-4 flex items-center justify-center border-b border-orange-100">
        <div className="absolute top-3 right-3 z-10">
          <span className="bg-orange-100 text-orange-700 text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wide">
            {vehicle.category}
          </span>
        </div>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={vehicle.image} alt={vehicle.name} className="max-h-full max-w-full object-contain transition-transform duration-500 hover:scale-110" />
      </div>
      
      <div className="p-5 flex flex-col flex-grow">
        <h3 className="text-xl font-bold text-gray-900 mb-1">{vehicle.name}</h3>
        <p className="text-orange-600 font-semibold text-lg mb-4">
          Rp {vehicle.pricePerDay.toLocaleString('id-ID')} <span className="text-sm font-normal text-gray-500">/ hari</span>
        </p>
        
        <div className="mt-auto flex items-center justify-between">
          <span className={`text-sm font-medium flex items-center gap-1 ${vehicle.available ? 'text-green-600' : 'text-red-500'}`}>
            <span className={`w-2 h-2 rounded-full ${vehicle.available ? 'bg-green-500' : 'bg-red-500'}`}></span>
            {vehicle.available ? 'Tersedia' : 'Tidak Tersedia'}
          </span>
          
          <button
            onClick={handleSelect}
            disabled={!vehicle.available}
            className={`px-5 py-2 rounded-full font-medium transition-all ${
              vehicle.available 
                ? 'bg-orange-500 hover:bg-orange-600 text-white hover:shadow-lg hover:shadow-orange-200' 
                : 'bg-gray-300 text-gray-500 cursor-not-allowed'
            }`}
          >
            Pesan
          </button>
        </div>
      </div>
    </div>
  );
}
