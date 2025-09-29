import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

//Keep It Secret 
const firebaseConfig = {
  apiKey: "AIzaSyCN0DVYAYsafGFeLZujuWlrhxLexlGJjMM",
  authDomain: "fir-project-1-703b1.firebaseapp.com",
  projectId: "fir-project-1-703b1",
  storageBucket: "fir-project-1-703b1.firebasestorage.app",
  messagingSenderId: "29321668647",
  appId: "1:29321668647:web:f5b0a0af9b3cca3f740602"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);


// Initialize Firebase Authentication and get a reference to the service
export const auth = getAuth(app);