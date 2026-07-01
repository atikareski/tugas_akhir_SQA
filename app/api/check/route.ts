import { NextResponse } from 'next/server';
import { collection, getDocs, updateDoc, doc } from 'firebase/firestore';
import { db as firestoreDb } from '../../../firebase/config';

export async function GET() {
  if (!firestoreDb) return NextResponse.json({ error: 'No DB' });
  
  try {
    const usersRef = collection(firestoreDb, 'users');
    const snapshot = await getDocs(usersRef);
    
    const users = [];
    for (const docSnapshot of snapshot.docs) {
      const data = docSnapshot.data();
      users.push(data);
      
      // Force admin if username or email contains admin
      if (
        (data.username && data.username.toLowerCase().includes('admin')) || 
        (data.email && data.email.toLowerCase().includes('admin'))
      ) {
        if (data.role !== 'admin') {
          await updateDoc(doc(firestoreDb, 'users', data.uid), {
            role: 'admin'
          });
          data.role = 'admin'; // update local variable for output
        }
      }
    }
    
    return NextResponse.json({ users });
  } catch (err: any) {
    return NextResponse.json({ error: err.message });
  }
}
