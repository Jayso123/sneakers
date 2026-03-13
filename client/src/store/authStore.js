import { create } from 'zustand';
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  onAuthStateChanged,
  updateProfile,
} from 'firebase/auth';
import { auth } from '../lib/firebase';

const useAuthStore = create((set) => ({
  user: null,
  loading: true, // true until Firebase resolves session on first load

  // Listen to Firebase auth state changes (call once at app start)
  initAuth: () => {
    const unsubscribe = onAuthStateChanged(auth, (firebaseUser) => {
      if (firebaseUser) {
        set({
          user: {
            uid: firebaseUser.uid,
            name: firebaseUser.displayName,
            email: firebaseUser.email,
            avatar: firebaseUser.photoURL,
          },
          loading: false,
        });
      } else {
        set({ user: null, loading: false });
      }
    });
    return unsubscribe; // call to stop listening
  },

  // Register new user
  register: async (name, email, password) => {
    const userCredential = await createUserWithEmailAndPassword(auth, email, password);
    await updateProfile(userCredential.user, { displayName: name });
    set({
      user: {
        uid: userCredential.user.uid,
        name,
        email: userCredential.user.email,
        avatar: null,
      },
    });
  },

  // Login existing user
  login: async (email, password) => {
    const userCredential = await signInWithEmailAndPassword(auth, email, password);
    const { user } = userCredential;
    set({
      user: {
        uid: user.uid,
        name: user.displayName,
        email: user.email,
        avatar: user.photoURL,
      },
    });
  },

  // Logout
  logout: async () => {
    await signOut(auth);
    set({ user: null });
  },
}));

export default useAuthStore;
