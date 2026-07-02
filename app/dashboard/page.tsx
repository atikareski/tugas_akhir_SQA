'use client';

import { useState, useEffect, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { useAuth } from '@/hooks/useAuth';
import { useToast } from '@/hooks/useToast';
import { db } from '@/lib/db';
import { Order, Vehicle } from '@/types';
import DeleteModal from '@/components/DeleteModal';
import { TableSkeleton } from '@/components/SkeletonLoader';
import { Search, Plus, Edit2, Trash2, ShieldAlert, CheckCircle, XCircle, Clock, Car, TrendingUp } from 'lucide-react';

export default function Dashboard() {
  const { user, loading: authLoading } = useAuth();
  const router = useRouter();
  const { showToast } = useToast();
  
  const [orders, setOrders] = useState<Order[]>([]);
  const [vehicles, setVehicles] = useState<Vehicle[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [orderToDelete, setOrderToDelete] = useState<string | null>(null);

  useEffect(() => {
    if (!authLoading && !user) {
      router.push('/login');
    }
  }, [user, authLoading, router]);

  const fetchDashboardData = useCallback(async () => {
    if (!user) return;
    try {
      setLoading(true);
      const data = await db.getOrders(user.uid, user.role);
      // Sort by newest first
      const sorted = data.sort((a, b) => Number(b.createdAt) - Number(a.createdAt));
      setOrders(sorted);

      if (user.role === 'admin') {
        const vehiclesData = await db.getVehicles();
        setVehicles(vehiclesData);
      }
    } catch {
      showToast('Gagal memuat data dashboard', 'error');
    } finally {
      setLoading(false);
    }
  }, [user, showToast]);

  useEffect(() => {
    if (user) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      fetchDashboardData();
    }
  }, [user, fetchDashboardData]);

  const handleDeleteClick = (id: string) => {
    setOrderToDelete(id);
    setIsDeleteModalOpen(true);
  };

  const handleConfirmDelete = async () => {
    if (!orderToDelete) return;
    
    try {
      await db.deleteOrder(orderToDelete);
      showToast('Pesanan berhasil dihapus', 'success');
      fetchDashboardData();
    } catch {
      showToast('Gagal menghapus pesanan', 'error');
    } finally {
      setIsDeleteModalOpen(false);
    }
  };

  const handleUpdateStatus = async (order: Order, newStatus: Order['status']) => {
    try {
      await db.updateOrder(order.id, { status: newStatus });
      
      if (newStatus === 'In Progress') {
        await db.updateVehicle(order.vehicleId, { available: false });
      } else if (newStatus === 'Done' || newStatus === 'Accepted') {
        await db.updateVehicle(order.vehicleId, { available: true });
      }
      
      showToast(`Status pesanan diubah menjadi ${newStatus}`, 'success');
      fetchDashboardData();
    } catch {
      showToast('Gagal mengubah status pesanan', 'error');
    }
  };

  const renderStatusBadge = (status: Order['status']) => {
    switch (status) {
      case 'Accepted':
        return <span className="px-2.5 py-1 inline-flex items-center text-xs font-semibold rounded-full bg-green-100 text-green-800"><CheckCircle className="w-3 h-3 mr-1" /> Diterima</span>;
      case 'Done':
        return <span className="px-2.5 py-1 inline-flex items-center text-xs font-semibold rounded-full bg-indigo-100 text-indigo-800"><CheckCircle className="w-3 h-3 mr-1" /> Selesai</span>;
      case 'In Progress':
        return <span className="px-2.5 py-1 inline-flex items-center text-xs font-semibold rounded-full bg-blue-100 text-blue-800"><Clock className="w-3 h-3 mr-1" /> Diproses</span>;
      default:
        return <span className="px-2.5 py-1 inline-flex items-center text-xs font-semibold rounded-full bg-yellow-100 text-yellow-800"><Clock className="w-3 h-3 mr-1" /> Menunggu</span>;
    }
  };

  if (authLoading || (!user && loading)) {
    return (
      <div className="min-h-[calc(100vh-64px)] flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-orange-500"></div>
      </div>
    );
  }

  if (!user) return null;

  const filteredOrders = orders.filter(o => 
    o.customerName.toLowerCase().includes(search.toLowerCase()) ||
    o.vehicleName.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row md:items-center justify-between mb-8 gap-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 tracking-tight">Halo, {user.name}</h1>
          <p className="text-gray-600 mt-1">
            {user.role === 'admin' ? 'Kelola semua pesanan pelanggan di sini.' : 'Kelola semua pesanan rental kendaraan Anda di sini.'}
          </p>
        </div>
        {user.role !== 'admin' && (
          <Link
            href="/dashboard/create"
            className="inline-flex items-center justify-center px-6 py-3 bg-orange-500 text-white font-medium rounded-xl hover:bg-orange-600 transition-all shadow-md shadow-orange-200 hover:shadow-lg hover:-translate-y-0.5"
          >
            <Plus className="w-5 h-5 mr-2" />
            Tambahkan Pesanan
          </Link>
        )}
      </div>

      {user.role === 'admin' && !loading && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
          <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 flex items-center gap-4 transition-transform hover:-translate-y-1 hover:shadow-md">
            <div className="p-4 bg-orange-50 text-orange-500 rounded-xl">
              <Car className="w-8 h-8" />
            </div>
            <div>
              <p className="text-sm font-medium text-gray-500">Total Kendaraan</p>
              <h3 className="text-2xl font-bold text-gray-900">{vehicles.length}</h3>
            </div>
          </div>
          <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 flex items-center gap-4 transition-transform hover:-translate-y-1 hover:shadow-md">
            <div className="p-4 bg-green-50 text-green-500 rounded-xl">
              <CheckCircle className="w-8 h-8" />
            </div>
            <div>
              <p className="text-sm font-medium text-gray-500">Kendaraan Tersedia</p>
              <h3 className="text-2xl font-bold text-gray-900">{vehicles.filter(v => v.available).length}</h3>
            </div>
          </div>
          <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 flex items-center gap-4 transition-transform hover:-translate-y-1 hover:shadow-md">
            <div className="p-4 bg-blue-50 text-blue-500 rounded-xl">
              <Clock className="w-8 h-8" />
            </div>
            <div>
              <p className="text-sm font-medium text-gray-500">Pesanan Diproses</p>
              <h3 className="text-2xl font-bold text-gray-900">{orders.filter(o => o.status === 'In Progress').length}</h3>
            </div>
          </div>
          <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 flex items-center gap-4 transition-transform hover:-translate-y-1 hover:shadow-md">
            <div className="p-4 bg-indigo-50 text-indigo-500 rounded-xl">
              <TrendingUp className="w-8 h-8" />
            </div>
            <div>
              <p className="text-sm font-medium text-gray-500">Pesanan Selesai</p>
              <h3 className="text-2xl font-bold text-gray-900">{orders.filter(o => o.status === 'Done').length}</h3>
            </div>
          </div>
        </div>
      )}

      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="p-6 border-b border-gray-100 bg-gray-50/50">
          <div className="relative max-w-md">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <Search className="h-5 w-5 text-gray-400" />
            </div>
            <input
              type="text"
              className="block w-full pl-10 pr-3 py-2.5 border border-gray-200 rounded-xl leading-5 bg-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-orange-500 sm:text-sm transition-all shadow-sm"
              placeholder="Cari nama pelanggan atau kendaraan..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
        </div>

        {loading ? (
          <div className="p-6">
            <TableSkeleton />
          </div>
        ) : filteredOrders.length > 0 ? (
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th scope="col" className="px-6 py-4 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">Pelanggan</th>
                  <th scope="col" className="px-6 py-4 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">Kendaraan</th>
                  <th scope="col" className="px-6 py-4 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">Total Harga</th>
                  <th scope="col" className="px-6 py-4 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">Status</th>
                  <th scope="col" className="px-6 py-4 text-right text-xs font-semibold text-gray-500 uppercase tracking-wider">Aksi</th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-100">
                {filteredOrders.map((order) => (
                  <tr key={order.id} className="hover:bg-gray-50 transition-colors">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm font-medium text-gray-900">{order.customerName}</div>
                      <div className="text-xs text-gray-500">{order.phone}</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm text-gray-900">{order.vehicleName}</div>
                      <div className="text-xs text-gray-500">{order.rentalDays} Hari</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-semibold text-gray-900">
                      Rp {order.totalPrice.toLocaleString('id-ID')}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      {renderStatusBadge(order.status)}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium space-x-2">
                      {user.role === 'admin' ? (
                        <>
                          <button
                            onClick={() => handleUpdateStatus(order, 'Accepted')}
                            className="px-3 py-1.5 text-xs font-medium text-white bg-green-500 hover:bg-green-600 rounded-lg transition-colors"
                          >
                            Terima
                          </button>
                          <button
                            onClick={() => handleUpdateStatus(order, 'In Progress')}
                            className="px-3 py-1.5 text-xs font-medium text-white bg-blue-500 hover:bg-blue-600 rounded-lg transition-colors"
                          >
                            Proses
                          </button>
                          <button
                            onClick={() => handleUpdateStatus(order, 'Done')}
                            className="px-3 py-1.5 text-xs font-medium text-white bg-indigo-500 hover:bg-indigo-600 rounded-lg transition-colors"
                          >
                            Selesai
                          </button>
                        </>
                      ) : (
                        <>
                          {order.status === 'Pending' ? (
                            <>
                              <button
                                onClick={() => router.push(`/dashboard/edit/${order.id}`)}
                                className="p-2 text-orange-500 bg-orange-50 hover:bg-orange-100 rounded-lg transition-colors"
                                title="Edit"
                              >
                                <Edit2 className="w-4 h-4" />
                              </button>
                              <button
                                onClick={() => handleDeleteClick(order.id)}
                                className="p-2 text-red-600 bg-red-50 hover:bg-red-100 rounded-lg transition-colors"
                                title="Hapus"
                              >
                                <Trash2 className="w-4 h-4" />
                              </button>
                            </>
                          ) : (
                            <span className="text-xs text-gray-400 italic">Tidak dapat diubah</span>
                          )}
                        </>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="text-center py-16 px-4">
            <ShieldAlert className="w-12 h-12 text-gray-300 mx-auto mb-3" />
            <p className="text-gray-500 text-lg">Belum ada data pesanan yang ditemukan.</p>
          </div>
        )}
      </div>

      <DeleteModal
        isOpen={isDeleteModalOpen}
        onClose={() => setIsDeleteModalOpen(false)}
        onConfirm={handleConfirmDelete}
      />
    </div>
  );
}
