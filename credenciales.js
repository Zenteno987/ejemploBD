// credenciales.js
import { initializeApp } from "firebase/app";

const firebaseConfig = {
  apiKey: "AIzaSyAqAF2hw4Zsy7id_X0VshHzH5DwQcNhWzY",
  authDomain: "prueva1-11b07.firebaseapp.com",
  projectId: "prueva1-11b07",
  storageBucket: "prueva1-11b07.firebasestorage.app",
  messagingSenderId: "1041490225791",
  appId: "1:1041490225791:web:6dc831d89219e5d3af2d4a"
};

const appFirebase = initializeApp(firebaseConfig);
export default appFirebase;