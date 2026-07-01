import { hasFirebaseConfig, db as firestoreDb } from '../firebase/config';
import { collection, getDocs, doc, setDoc, deleteDoc, query, where, Query } from 'firebase/firestore';
import { Vehicle, Order } from '../types';

const MOCK_VEHICLES: Vehicle[] = [
  { id: 'v1', name: 'Toyota Avanza', category: 'Mobil', pricePerDay: 400000, image: '/vehicles/car1.svg', available: true },
  { id: 'v2', name: 'Honda Brio', category: 'Mobil', pricePerDay: 350000, image: '/vehicles/car2.svg', available: true },
  { id: 'v3', name: 'Mitsubishi Xpander', category: 'Mobil', pricePerDay: 450000, image: '/vehicles/car3.svg', available: true },
  { id: 'v4', name: 'Honda Vario 160', category: 'Motor', pricePerDay: 120000, image: '/vehicles/motor1.svg', available: true },
  { id: 'v5', name: 'Yamaha NMAX', category: 'Motor', pricePerDay: 150000, image: '/vehicles/motor2.svg', available: true },
];

const getLocalStorage = (key: string, defaultValue: unknown) => {
  if (typeof window === 'undefined') return defaultValue;
  const stored = localStorage.getItem(key);
  return stored ? JSON.parse(stored) : defaultValue;
};

const setLocalStorage = (key: string, value: unknown) => {
  if (typeof window === 'undefined') return;
  localStorage.setItem(key, JSON.stringify(value));
};

export const db = {
  getVehicles: async (): Promise<Vehicle[]> => {
    if (hasFirebaseConfig && firestoreDb) {
      const q = collection(firestoreDb!, 'vehicles');
      const snapshot = await getDocs(q);
      return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Vehicle));
    } else {
      let vehicles = getLocalStorage('drivenow_vehicles', null);
      if (!vehicles) {
        setLocalStorage('drivenow_vehicles', MOCK_VEHICLES);
        vehicles = MOCK_VEHICLES;
      }
      return vehicles;
    }
  },

  createVehicle: async (vehicle: Vehicle): Promise<void> => {
    if (hasFirebaseConfig && firestoreDb) {
      const vRef = doc(firestoreDb!, 'vehicles', vehicle.id);
      await setDoc(vRef, vehicle);
    } else {
      const vehicles = await db.getVehicles();
      vehicles.push(vehicle);
      setLocalStorage('drivenow_vehicles', vehicles);
    }
  },

  updateVehicle: async (id: string, updatedVehicle: Partial<Vehicle>): Promise<void> => {
    if (hasFirebaseConfig && firestoreDb) {
      const vRef = doc(firestoreDb!, 'vehicles', id);
      await setDoc(vRef, updatedVehicle, { merge: true });
    } else {
      const vehicles = await db.getVehicles();
      const idx = vehicles.findIndex(v => v.id === id);
      if (idx !== -1) {
        vehicles[idx] = { ...vehicles[idx], ...updatedVehicle };
        setLocalStorage('drivenow_vehicles', vehicles);
      }
    }
  },

  deleteVehicle: async (id: string): Promise<void> => {
    if (hasFirebaseConfig && firestoreDb) {
      const vRef = doc(firestoreDb!, 'vehicles', id);
      await deleteDoc(vRef);
    } else {
      const vehicles = await db.getVehicles();
      const filtered = vehicles.filter(v => v.id !== id);
      setLocalStorage('drivenow_vehicles', filtered);
    }
  },

  getOrders: async (userId?: string, role?: string): Promise<Order[]> => {
    if (hasFirebaseConfig && firestoreDb) {
      let q: Query = collection(firestoreDb!, 'orders');
      if (role !== 'admin' && userId) {
        q = query(q, where('userId', '==', userId));
      }
      const snapshot = await getDocs(q);
      return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Order));
    } else {
      const orders = getLocalStorage('drivenow_orders', []) as Order[];
      if (role === 'admin') {
        return orders;
      }
      if (userId) {
        return orders.filter(o => o.userId === userId);
      }
      return orders;
    }
  },

  getOrderById: async (id: string): Promise<Order | null> => {
    const orders = await db.getOrders();
    return orders.find(o => o.id === id) || null;
  },

  createOrder: async (order: Order): Promise<void> => {
    if (hasFirebaseConfig && firestoreDb) {
      const orderRef = doc(firestoreDb!, 'orders', order.id);
      await setDoc(orderRef, order);
    } else {
      const orders = getLocalStorage('drivenow_orders', []);
      orders.push(order);
      setLocalStorage('drivenow_orders', orders);
    }
  },

  updateOrder: async (id: string, updatedOrder: Partial<Order>): Promise<void> => {
    if (hasFirebaseConfig && firestoreDb) {
      const orderRef = doc(firestoreDb!, 'orders', id);
      await setDoc(orderRef, updatedOrder, { merge: true });
    } else {
      const orders = getLocalStorage('drivenow_orders', []) as Order[];
      const idx = orders.findIndex(o => o.id === id);
      if (idx !== -1) {
        orders[idx] = { ...orders[idx], ...updatedOrder };
        setLocalStorage('drivenow_orders', orders);
      }
    }
  },

  deleteOrder: async (id: string): Promise<void> => {
    if (hasFirebaseConfig && firestoreDb) {
      const orderRef = doc(firestoreDb!, 'orders', id);
      await deleteDoc(orderRef);
    } else {
      const orders = getLocalStorage('drivenow_orders', []) as Order[];
      const filtered = orders.filter(o => o.id !== id);
      setLocalStorage('drivenow_orders', filtered);
    }
  }
};
