const firebaseConfig = {
  apiKey: "AIzaSyCMTrHHwwe-ZXjrOxMg5InagVdDs4DTEcQ",
  authDomain: "foodculator-8c2b2.firebaseapp.com",
  databaseURL: "https://foodculator-8c2b2-default-rtdb.europe-west1.firebasedatabase.app",
  projectId: "foodculator-8c2b2",
  storageBucket: "foodculator-8c2b2.firebasestorage.app",
  messagingSenderId: "690564779224",
  appId: "1:690564779224:web:7eec25269b60f796565bad"
};

if (!firebase.apps.length) {
    firebase.initializeApp(firebaseConfig);
}

// Referencias globales
const auth = firebase.auth();
const db = firebase.database();