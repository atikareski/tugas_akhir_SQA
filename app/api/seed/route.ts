import { NextResponse } from 'next/server';
import { collection, setDoc, doc } from 'firebase/firestore';
import { db as firestoreDb } from '../../../firebase/config';
import { Vehicle } from '../../../types';

const sampleVehicles: Vehicle[] = [
  { id: 'v1', name: 'Toyota Avanza', category: 'Mobil', pricePerDay: 350000, image: 'https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?auto=format&fit=crop&w=600&q=80', available: true },
  { id: 'v2', name: 'Honda Brio', category: 'Mobil', pricePerDay: 300000, image: 'https://images.unsplash.com/photo-1590362891991-f76159530431?auto=format&fit=crop&w=600&q=80', available: true },
  { id: 'v3', name: 'Mitsubishi Xpander', category: 'Mobil', pricePerDay: 450000, image: 'https://images.unsplash.com/photo-1605559424843-9e4c228bf1c2?auto=format&fit=crop&w=600&q=80', available: true },
  { id: 'v4', name: 'Yamaha NMAX', category: 'Motor', pricePerDay: 120000, image: 'https://images.unsplash.com/photo-1558981285-6f0c94958bb6?auto=format&fit=crop&w=600&q=80', available: true },
  { id: 'v5', name: 'Honda Vario 160', category: 'Motor', pricePerDay: 90000, image: 'https://images.unsplash.com/photo-1568772585407-9361f9bf3a87?auto=format&fit=crop&w=600&q=80', available: true },
  { id: 'v6', name: 'Toyota Innova Reborn', category: 'Mobil', pricePerDay: 600000, image: 'https://images.unsplash.com/photo-1550355291-bbee04a92027?auto=format&fit=crop&w=600&q=80', available: true },
  { id: 'v7', name: 'Honda CR-V', category: 'Mobil', pricePerDay: 750000, image: 'https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?auto=format&fit=crop&w=600&q=80', available: false },
  { id: 'v8', name: 'Yamaha Aerox', category: 'Motor', pricePerDay: 110000, image: 'https://images.unsplash.com/photo-1449426468159-d96dbf08f19f?auto=format&fit=crop&w=600&q=80', available: true },
  { id: 'v9', name: 'Honda PCX', category: 'Motor', pricePerDay: 130000, image: 'https://images.unsplash.com/photo-1599819811279-d5ad9cccf838?auto=format&fit=crop&w=600&q=80', available: true },
  { id: 'v10', name: 'Suzuki Ertiga', category: 'Mobil', pricePerDay: 350000, image: 'https://images.unsplash.com/photo-1511919884226-fd3cad34687c?auto=format&fit=crop&w=600&q=80', available: true },
];

export async function GET() {
  if (!firestoreDb) return NextResponse.json({ error: 'No DB' });
  
  try {
    for (const vehicle of sampleVehicles) {
      await setDoc(doc(firestoreDb, 'vehicles', vehicle.id), vehicle);
    }
    
    return NextResponse.json({ success: true, count: sampleVehicles.length });
  } catch (err: any) {
    return NextResponse.json({ error: err.message });
  }
}
