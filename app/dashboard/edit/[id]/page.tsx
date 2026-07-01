'use client';

import { useState, useEffect, use } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/hooks/useAuth';
import { useToast } from '@/hooks/useToast';
import { db } from '@/lib/db';
import { Vehicle } from '@/types';
import Link from 'next/link';
import { ArrowLeft, Loader2, Save } from 'lucide-react';

export default function EditOrder({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  
  const { user, loading: authLoading } = useAuth();
  const router = useRouter();
  const { showToast } = useToast();

  const [vehicles, setVehicles] = useState<Vehicle[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const [customerName, setCustomerName] = useState('');
  const [phone, setPhone] = useState('');
  const [vehicleId, setVehicleId] = useState('');
  const [rentalDays, setRentalDays] = useState('1');

  useEffect(() => {
    if (!authLoading && !user) {
      router.push('/login');
    }
  }, [user, authLoading, router]);

  useEffect(() => {
    const init = async () => {
      try {
        const [vehiclesData, orderData] = await Promise.all([
          db.getVehicles(),
          db.getOrderById(id)
        ]);

        if (!orderData) {
          showToast('Pesanan tidak ditemukan', 'error');
          router.push('/dashboard');
          return;
        }

        setVehicles(vehiclesData);
        setCustomerName(orderData.customerName);
        setPhone(orderData.phone);
        setVehicleId(orderData.vehicleId);
        setRentalDays(orderData.rentalDays.toString());
        
      } catch {
        showToast('Gagal memuat data', 'error');
      } finally {
        setLoading(false);
      }
    };
    if (user) init();
  }, [id, router, user, showToast]);

  if (authLoading || loading) {
    return (
      <div className="min-h-[calc(100vh-64px)] flex items-center justify-center">
        <Loader2 className="w-10 h-10 animate-spin text-orange-500" />
      </div>
    );
  }

  if (!user) return null;

  const selectedVehicle = vehicles.find(v => v.id === vehicleId);
  const pricePerDay = selectedVehicle?.pricePerDay || 0;
  const days = parseInt(rentalDays) || 0;
  const totalPrice = pricePerDay * days;

  const validateForm = () => {
    if (!customerName.trim()) {
      showToast('Nama pelanggan tidak boleh kosong', 'error');
      return false;
    }
    
    const phoneRegex = /^[\d-]+$/;
    if (!phoneRegex.test(phone)) {
      showToast('Nomor telepon hanya boleh berisi angka dan "-"', 'error');
      return false;
    }
    const rawPhoneLength = phone.replace(/-/g, '').length;
    if (rawPhoneLength < 10 || rawPhoneLength > 13) {
      showToast('Nomor telepon harus antara 10 - 13 digit angka', 'error');
      return false;
    }

    if (!vehicleId) {
      showToast('Silakan pilih kendaraan', 'error');
      return false;
    }

    if (days < 1 || days > 30) {
      showToast('Durasi rental harus antara 1 - 30 hari', 'error');
      return false;
    }

    return true;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm() || !selectedVehicle) return;

    try {
      setSaving(true);
      await db.updateOrder(id, {
        customerName: customerName.trim(),
        phone,
        vehicleId: selectedVehicle.id,
        vehicleName: selectedVehicle.name,
        pricePerDay: selectedVehicle.pricePerDay,
        rentalDays: days,
        totalPrice,
      });

      showToast('Pesanan berhasil diperbarui!', 'success');
      router.push('/dashboard');
    } catch {
      showToast('Gagal memperbarui pesanan', 'error');
      setSaving(false);
    }
  };

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-10 animate-in fade-in">
      <div className="mb-6 flex items-center">
        <Link href="/dashboard" className="text-gray-500 hover:text-orange-500 transition-colors flex items-center">
          <ArrowLeft className="w-5 h-5 mr-1" />
          Kembali ke Dashboard
        </Link>
      </div>
      
      <div className="bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden">
        <div className="bg-gradient-to-r from-orange-500 to-orange-400 p-6 sm:px-8 text-white">
          <h2 className="text-2xl font-bold tracking-tight">Edit Pesanan</h2>
          <p className="text-orange-100 mt-1">Perbarui detail pesanan rental kendaraan.</p>
        </div>
        
        <form onSubmit={handleSubmit} className="p-6 sm:p-8 space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label htmlFor="customerName" className="block text-sm font-semibold text-gray-700 mb-2">Nama Pelanggan <span className="text-red-500">*</span></label>
              <input
                id="customerName"
                type="text"
                required
                value={customerName}
                onChange={e => setCustomerName(e.target.value)}
                className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-orange-500 focus:border-orange-500 transition-all bg-gray-50 focus:bg-white"
              />
            </div>
            <div>
              <label htmlFor="phone" className="block text-sm font-semibold text-gray-700 mb-2">Nomor Telepon <span className="text-red-500">*</span></label>
              <input
                id="phone"
                type="text"
                required
                value={phone}
                onChange={e => setPhone(e.target.value)}
                className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-orange-500 focus:border-orange-500 transition-all bg-gray-50 focus:bg-white"
              />
            </div>
          </div>
          
          <div>
            <label htmlFor="vehicle" className="block text-sm font-semibold text-gray-700 mb-2">Pilih Kendaraan <span className="text-red-500">*</span></label>
            <select
              id="vehicle"
              required
              value={vehicleId}
              onChange={e => setVehicleId(e.target.value)}
              className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-orange-500 focus:border-orange-500 transition-all bg-gray-50 focus:bg-white appearance-none"
            >
              <option value="" disabled>-- Pilih Kendaraan --</option>
              {vehicles.map(v => (
                <option key={v.id} value={v.id}>{v.name} - Rp {v.pricePerDay.toLocaleString('id-ID')} / hari</option>
              ))}
            </select>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="md:col-span-1">
              <label htmlFor="rentalDays" className="block text-sm font-semibold text-gray-700 mb-2">Durasi (Hari) <span className="text-red-500">*</span></label>
              <input
                id="rentalDays"
                type="number"
                min="1"
                max="30"
                required
                value={rentalDays}
                onChange={e => setRentalDays(e.target.value)}
                className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-orange-500 focus:border-orange-500 transition-all bg-gray-50 focus:bg-white"
              />
            </div>
            
            <div className="md:col-span-2">
              <label className="block text-sm font-semibold text-gray-700 mb-2">Total Harga</label>
              <div className="w-full px-4 py-3 rounded-xl border border-orange-200 bg-orange-50 text-orange-800 font-bold text-xl flex items-center">
                Rp {totalPrice.toLocaleString('id-ID')}
              </div>
            </div>
          </div>

          <div className="pt-6 border-t border-gray-100 flex justify-end gap-4">
            <Link
              href="/dashboard"
              className="px-6 py-3 rounded-xl text-gray-700 font-medium hover:bg-gray-100 transition-colors"
            >
              Batal
            </Link>
            <button
              type="submit"
              disabled={saving}
              className="px-6 py-3 rounded-xl bg-orange-500 text-white font-medium hover:bg-orange-600 focus:ring-2 focus:ring-offset-2 focus:ring-orange-500 disabled:bg-orange-300 transition-all shadow-md flex items-center"
            >
              {saving ? (
                <Loader2 className="w-5 h-5 animate-spin mr-2" />
              ) : (
                <Save className="w-5 h-5 mr-2" />
              )}
              Perbarui Pesanan
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
