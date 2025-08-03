/*
 * Configuration Firebase
 *
 * Remplacez les valeurs ci-dessous par les vôtres. Vous trouverez
 * vos paramètres dans la console Firebase de votre projet sous
 * Paramètres du projet > Général > Vos applications. Conservez ce
 * fichier hors de vos dépôts publics si vous souhaitez cacher ces
 * informations. Les clés API Firebase peuvent être exposées car
 * elles ne permettent pas à elles seules de compromettre votre
 * projet, mais gardez vos règles de sécurité Firestore strictes.
 */

// Configuration fournie par l'utilisateur
window.firebaseConfig = {
  apiKey: "AIzaSyAKW6to7vHn6C0snY2l53t0cTw5dTbDQ90",
  authDomain: "dacapoapp-918ad.firebaseapp.com",
  projectId: "dacapoapp-918ad",
  storageBucket: "dacapoapp-918ad.firebasestorage.app",
  messagingSenderId: "856805139575",
  appId: "1:856805139575:web:30ef342b4ab4646e391272",
  measurementId: "G-GSBSC06X6S"
};

// Initialisation Firebase (compat)
firebase.initializeApp(window.firebaseConfig);
// Activation d'Analytics si disponible
if (firebase.analytics) {
  try {
    firebase.analytics();
  } catch (e) {
    console.warn('Firebase Analytics non initialisé:', e);
  }
}