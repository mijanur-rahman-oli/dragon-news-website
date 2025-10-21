// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyDl_o31giIsjevp97U6IdBov3nf2MqrXxA",
  authDomain: "dragon-news-website-878f2.firebaseapp.com",
  projectId: "dragon-news-website-878f2",
  storageBucket: "dragon-news-website-878f2.firebasestorage.app",
  messagingSenderId: "477402794129",
  appId: "1:477402794129:web:2e1a6b54695cecef485730"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

export default app;