
import { initializeApp } from "firebase/app";
import {createUserWithEmailAndPassword, getAuth, signInWithEmailAndPassword, signOut} from 'firebase/auth';
import { addDoc, collection, getFirestore } from "firebase/firestore";
import { toast } from "react-toastify";


const firebaseConfig = {
  apiKey: "AIzaSyBo3QBcuVXV8vSntQ9sLiiSwsaxuMiNpXU",
  authDomain: "netflix-clone-5dd8a.firebaseapp.com",
  projectId: "netflix-clone-5dd8a",
  storageBucket: "netflix-clone-5dd8a.firebasestorage.app",
  messagingSenderId: "738876016161",
  appId: "1:738876016161:web:5610ae014f9d9051314560"
};

const app = initializeApp(firebaseConfig);
const auth=getAuth(app);
const db=getFirestore(app);

const signup=async (name,email,password)=>{
    try {
    const res=await createUserWithEmailAndPassword(auth,email,password);
    const user=res.user;
    await addDoc(collection(db,"user"),{
        uid:user.uid,
        name,
        authProvider:'local',
        email,
    })
    } catch (error) {
        console.log(error)
        toast.error(error.code.split('/')[1].split('-').join(' '));
    }
}

const Logiin= async(email,password)=>{
    try {
     await signInWithEmailAndPassword(auth,email,password);  
    } catch (error) {
        console.log(error)
        toast.error(error.code.split('/')[1].split('-').join(' '))
    }
}

const logout=()=>{
    signOut(auth);
}

export {auth,db,Logiin,signup,logout};