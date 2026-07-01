export interface User {
  uid: string;
  name: string;
  username: string;
  email: string;
  role?: 'admin' | 'user';
  createdAt: number | string;
}

export interface Vehicle {
  id: string;
  name: string;
  category: 'Mobil' | 'Motor';
  pricePerDay: number;
  image: string;
  available: boolean;
}

export interface Order {
  id: string;
  userId: string;
  customerName: string;
  phone: string;
  vehicleId: string;
  vehicleName: string;
  pricePerDay: number;
  rentalDays: number;
  totalPrice: number;
  status: 'Pending' | 'In Progress' | 'Accepted' | 'Done';
  createdAt: number | string;
}
