
import { auth, db } from "./firebase.js";

import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  updateProfile,
  onAuthStateChanged
} from "https://www.gstatic.com/firebasejs/10.14.1/firebase-auth.js";

import {
  doc,
  setDoc,
  serverTimestamp
} from "https://www.gstatic.com/firebasejs/10.14.1/firebase-firestore.js";

// REGISTER USER
export async function registerUser(formData) {
  const {
    fullName,
    websiteUsername,
    lagosUsername,
    phone,
    email,
    password,
    confirmPassword
  } = formData;

  if (password !== confirmPassword) {
    throw new Error("Passwords do not match.");
  }

  if (password.length < 8) {
    throw new Error("Password must contain at least 8 characters.");
  }

  if (!phone.trim()) {
    throw new Error("Phone number is required.");
  }

  const userCredential =
    await createUserWithEmailAndPassword(
      auth,
      email,
      password
    );

  const user = userCredential.user;

  try {
    await updateProfile(user, {
      displayName: fullName
    });

    await setDoc(doc(db, "users", user.uid), {
      fullName,
      websiteUsername,
      lagosUsername,
      phone,
      email,
      role: "player",
      accountStatus: "active",
      createdAt: serverTimestamp()
    });

    return user;

  } catch (error) {
    // Prevent an incomplete registration from remaining signed in.
    await signOut(auth);
    throw error;
  }
}

// LOGIN USER
export async function loginUser(email, password) {
  const result = await signInWithEmailAndPassword(
    auth,
    email,
    password
  );

  return result.user;
}

// LOGOUT USER
export async function logoutUser() {
  await signOut(auth);
}

// CHECK LOGIN STATUS
export function watchAuthState(callback) {
  return onAuthStateChanged(auth, callback);
  }
  
