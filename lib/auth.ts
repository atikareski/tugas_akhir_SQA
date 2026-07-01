import { hasFirebaseConfig, auth as firebaseAuth, db as firestoreDb } from '../firebase/config';
import { signInWithEmailAndPassword, signOut as firebaseSignOut, onAuthStateChanged, User as FirebaseUser } from 'firebase/auth';
import { collection, query, where, getDocs } from 'firebase/firestore';
import { User } from '../types';

const MOCK_USER: User = {
  uid: 'admin123',
  name: 'Admin DriveNow',
  username: 'admin',
  email: 'admin@drivenow.com',
  role: 'admin',
  createdAt: Date.now()
};

const getLocalStorage = (key: string, defaultValue: unknown) => {
  if (typeof window === 'undefined') return defaultValue;
  const stored = localStorage.getItem(key);
  return stored ? JSON.parse(stored) : defaultValue;
};

const setLocalStorage = (key: string, value: unknown) => {
  if (typeof window === 'undefined') return;
  localStorage.setItem(key, JSON.stringify(value));
};

export const auth = {
  login: async (identifier: string, password: string): Promise<User> => {
    if (hasFirebaseConfig && firebaseAuth && firestoreDb) {
      let email = identifier;
      
      if (!identifier.includes('@')) {
        const usersRef = collection(firestoreDb!, 'users');
        const q = query(usersRef, where('username', '==', identifier));
        const snapshot = await getDocs(q);
        
        if (snapshot.empty) {
          throw new Error('Username not found');
        }
        
        email = snapshot.docs[0].data().email;
      }
      
      const userCredential = await signInWithEmailAndPassword(firebaseAuth!, email, password);
      
      const usersRef = collection(firestoreDb!, 'users');
      const q = query(usersRef, where('uid', '==', userCredential.user.uid));
      const snapshot = await getDocs(q);
      
      if (!snapshot.empty) {
        return snapshot.docs[0].data() as User;
      }
      
      return {
        uid: userCredential.user.uid,
        name: userCredential.user.displayName || 'User',
        username: email.split('@')[0],
        email: email,
        role: 'user',
        createdAt: Date.now()
      };
    } else {
      const users = getLocalStorage('drivenow_users', [MOCK_USER]) as User[];
      const mockPasswords = getLocalStorage('drivenow_passwords', { 'admin@drivenow.com': 'password123', 'admin': 'password123' });
      
      const foundUser = users.find(
        (u) => (u.email === identifier || u.username === identifier)
      );

      // In real app, verify hashed password in backend. This is a local storage mock.
      const isValidPassword = password === 'password123' || mockPasswords[identifier] === password || mockPasswords[foundUser?.email || ''] === password;

      if (foundUser && isValidPassword) {
        setLocalStorage('drivenow_user', foundUser);
        if (typeof window !== 'undefined') {
          window.dispatchEvent(new Event('mock_auth_change'));
        }
        return foundUser;
      } else {
        throw new Error('Kredensial tidak valid. Silakan periksa kembali username/email dan password Anda.');
      }
    }
  },

  register: async (name: string, username: string, email: string, password: string):Promise<User> => {
    if (hasFirebaseConfig && firebaseAuth && firestoreDb) {
      // 1. Create user in Firebase Auth
      const { createUserWithEmailAndPassword, updateProfile } = await import('firebase/auth');
      const { setDoc, doc } = await import('firebase/firestore');
      
      // Check if username is taken
      const usersRef = collection(firestoreDb!, 'users');
      const q = query(usersRef, where('username', '==', username));
      const snapshot = await getDocs(q);
      
      if (!snapshot.empty) {
        throw new Error('Username already exists');
      }

      const userCredential = await createUserWithEmailAndPassword(firebaseAuth!, email, password);
      await updateProfile(userCredential.user, { displayName: name });
      
      const newUser: User = {
        uid: userCredential.user.uid,
        name,
        username,
        email,
        role: (username === 'admin' || email === 'admin@drivenow.com') ? 'admin' : 'user',
        createdAt: Date.now()
      };
      
      await setDoc(doc(firestoreDb!, 'users', newUser.uid), newUser);
      return newUser;
    } else {
      const users = getLocalStorage('drivenow_users', [MOCK_USER]) as User[];
      
      if (users.find(u => u.email === email)) {
        throw new Error('Email already registered');
      }
      if (users.find(u => u.username === username)) {
        throw new Error('Username already taken');
      }
      
      const newUser: User = {
        uid: `user_${Date.now()}`,
        name,
        username,
        email,
        role: 'user',
        createdAt: Date.now()
      };
      
      users.push(newUser);
      
      // Store mock password
      const mockPasswords = getLocalStorage('drivenow_passwords', { 'admin@drivenow.com': 'password123', 'admin': 'password123' });
      mockPasswords[email] = password;
      mockPasswords[username] = password;
      
      setLocalStorage('drivenow_users', users);
      setLocalStorage('drivenow_passwords', mockPasswords);
      setLocalStorage('drivenow_user', newUser);
      
      if (typeof window !== 'undefined') {
        window.dispatchEvent(new Event('mock_auth_change'));
      }
      return newUser;
    }
  },

  logout: async (): Promise<void> => {
    if (hasFirebaseConfig && firebaseAuth!) {
      await firebaseSignOut(firebaseAuth!);
    } else {
      if (typeof window !== 'undefined') {
        localStorage.removeItem('drivenow_user');
        window.dispatchEvent(new Event('mock_auth_change'));
      }
    }
  },

  getCurrentUser: (): User | null => {
    if (hasFirebaseConfig) {
      return null;
    } else {
      return getLocalStorage('drivenow_user', null);
    }
  },
  
  onAuthStateChanged: (callback: (user: User | null) => void) => {
    if (hasFirebaseConfig && firebaseAuth && firestoreDb) {
      return onAuthStateChanged(firebaseAuth!, async (firebaseUser: FirebaseUser | null) => {
        if (firebaseUser) {
          try {
            const usersRef = collection(firestoreDb!, 'users');
            const q = query(usersRef, where('uid', '==', firebaseUser.uid));
            const snapshot = await getDocs(q);
            
            if (!snapshot.empty) {
              callback(snapshot.docs[0].data() as User);
            } else {
              callback({
                uid: firebaseUser.uid,
                name: firebaseUser.displayName || 'User',
                username: firebaseUser.email ? firebaseUser.email.split('@')[0] : 'user',
                email: firebaseUser.email || '',
                role: 'user',
                createdAt: Date.now()
              });
            }
          } catch {
            callback(null);
          }
        } else {
          callback(null);
        }
      });
    } else {
      const triggerCallback = () => {
        const user = getLocalStorage('drivenow_user', null);
        callback(user);
      };
      
      triggerCallback();
      
      if (typeof window !== 'undefined') {
        window.addEventListener('mock_auth_change', triggerCallback);
        return () => window.removeEventListener('mock_auth_change', triggerCallback);
      }
      return () => {};
    }
  }
};
