import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyB0A6uRdjEaz1LaC64XHCLMIGLhGgc6AF4",
  authDomain: "cleancityai-a6176.firebaseapp.com",
  projectId: "cleancityai-a6176",
  storageBucket: "cleancityai-a6176.firebasestorage.app",
  messagingSenderId: "226738251067",
  appId: "1:226738251067:web:877231010daf079641c31e",
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);