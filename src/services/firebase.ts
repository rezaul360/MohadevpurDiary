import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyAGW0_wEDevYvejoewLknqAFTr_8HCeU1E",
  authDomain: "mohadevpur-diary-1.firebaseapp.com",
  projectId: "mohadevpur-diary-1",
  storageBucket: "mohadevpur-diary-1.firebasestorage.app",
  messagingSenderId: "35547625197",
  appId: "1:35547625197:web:ff303b831dd04634563ee4",
};

const app = initializeApp(firebaseConfig);

export const db = getFirestore(app);
