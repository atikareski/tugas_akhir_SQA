'use client';

import { useState, useEffect } from 'react';
import { db } from '@/lib/db';
import { Vehicle } from '@/types';
import VehicleCard from '@/components/VehicleCard';
import { CardSkeleton } from '@/components/SkeletonLoader';
import { Search, Car, Bike, LayoutGrid } from 'lucide-react';

export default function Vehicles() {
  const [vehicles, setVehicles] = useState<Vehicle[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState<'Semua' | 'Mobil' | 'Motor'>('Semua');

  useEffect(() => {
    const fetchVehicles = async () => {
      try {
        const data = await db.getVehicles();
        setVehicles(data);
      } catch (error) {
        console.error('Error fetching vehicles:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchVehicles();
  }, []);

  const filteredVehicles = vehicles.filter(v => {
    const matchesSearch = v.name.toLowerCase().includes(search.toLowerCase());
    const matchesCategory = category === 'Semua' || v.category === category;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="text-center mb-12 animate-in fade-in slide-in-from-bottom-4">
        <h1 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-4 tracking-tight">Daftar Kendaraan</h1>
        <p className="text-gray-600 max-w-2xl mx-auto">Pilih kendaraan yang paling sesuai dengan kebutuhan perjalanan Anda.</p>
      </div>

      {/* Filters and Search */}
      <div className="flex flex-col md:flex-row gap-6 justify-between items-center mb-10 bg-white p-4 rounded-2xl shadow-sm border border-gray-100 animate-in fade-in slide-in-from-bottom-6">
        
        {/* Search */}
        <div className="relative w-full md:w-96">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <Search className="h-5 w-5 text-gray-400" />
          </div>
          <input
            type="text"
            className="block w-full pl-10 pr-3 py-3 border border-gray-200 rounded-xl leading-5 bg-gray-50 placeholder-gray-400 focus:outline-none focus:bg-white focus:ring-2 focus:ring-orange-500 focus:border-orange-500 transition-all sm:text-sm"
            placeholder="Cari nama kendaraan..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        {/* Category Tabs */}
        <div className="flex p-1 space-x-1 bg-gray-100/80 rounded-xl w-full md:w-auto overflow-x-auto">
          <button
            onClick={() => setCategory('Semua')}
            className={`flex items-center gap-2 px-6 py-2.5 text-sm font-medium rounded-lg whitespace-nowrap transition-all ${category === 'Semua' ? 'bg-white text-orange-600 shadow-sm' : 'text-gray-600 hover:text-gray-900 hover:bg-gray-200/50'}`}
          >
            <LayoutGrid className="w-4 h-4" /> Semua
          </button>
          <button
            onClick={() => setCategory('Mobil')}
            className={`flex items-center gap-2 px-6 py-2.5 text-sm font-medium rounded-lg whitespace-nowrap transition-all ${category === 'Mobil' ? 'bg-white text-orange-600 shadow-sm' : 'text-gray-600 hover:text-gray-900 hover:bg-gray-200/50'}`}
          >
            <Car className="w-4 h-4" /> Mobil
          </button>
          <button
            onClick={() => setCategory('Motor')}
            className={`flex items-center gap-2 px-6 py-2.5 text-sm font-medium rounded-lg whitespace-nowrap transition-all ${category === 'Motor' ? 'bg-white text-orange-600 shadow-sm' : 'text-gray-600 hover:text-gray-900 hover:bg-gray-200/50'}`}
          >
            <Bike className="w-4 h-4" /> Motor
          </button>
        </div>
      </div>

      {/* Grid */}
      {loading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {[...Array(8)].map((_, i) => (
            <CardSkeleton key={i} />
          ))}
        </div>
      ) : filteredVehicles.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {filteredVehicles.map(vehicle => (
            <VehicleCard key={vehicle.id} vehicle={vehicle} />
          ))}
        </div>
      ) : (
        <div className="text-center py-24 bg-gray-50 rounded-2xl border border-gray-100">
          <Car className="w-16 h-16 text-gray-300 mx-auto mb-4" />
          <h3 className="text-xl font-bold text-gray-900 mb-2">Kendaraan Tidak Ditemukan</h3>
          <p className="text-gray-500">Silakan coba dengan kata kunci pencarian atau kategori yang berbeda.</p>
        </div>
      )}
    </div>
  );
}
