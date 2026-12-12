import { initializeApp } from "firebase/app";
import { getDatabase } from "firebase/database";

const firebaseConfig = {
  apiKey: "AIzaSyAD0jdJd1ge2kVLaBo4boW92csfN4ZKcO0",
  authDomain: "paisavasool-df44a.firebaseapp.com",
  databaseURL: "https://paisavasool-df44a-default-rtdb.firebaseio.com",
  projectId: "paisavasool-df44a",
  storageBucket: "paisavasool-df44a.firebasestorage.app",
  messagingSenderId: "152491499046",
  appId: "1:152491499046:web:9ff88d0182c1ef61e7d0e7"
};

const app = initializeApp(firebaseConfig);
export const db = getDatabase(app);
export default app;