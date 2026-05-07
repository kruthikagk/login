const firebaseConfig = {

  apiKey: "AIzaSyBi7V5aQFLNii2g-MGflTA80cxiU4R7M_w",

  authDomain: "navigation-4a130.firebaseapp.com",

  projectId: "navigation-4a130",

  storageBucket: "navigation-4a130.firebasestorage.app",

  messagingSenderId: "672693736094",

  appId: "1:672693736094:web:c49297e4264503bb6fa18f",

  measurementId: "G-PRKT6B9GKS"
};

firebase.initializeApp(firebaseConfig);

const auth = firebase.auth();

function signup(){

  const email = document.getElementById("email").value;

  const password = document.getElementById("password").value;

  auth.createUserWithEmailAndPassword(email,password)

  .then(() => {

    alert("Signup Successful");

    window.location.href = "dashboard.html";

  })

  .catch((error) => {

    alert(error.message);

  });
}

function login(){

  const email = document.getElementById("email").value;

  const password = document.getElementById("password").value;

  auth.signInWithEmailAndPassword(email,password)

  .then(() => {

    alert("Login Successful");

    window.location.href = "dashboard.html";

  })

  .catch((error) => {

    alert(error.message);

  });
}

function googleLogin(){

  const provider = new firebase.auth.GoogleAuthProvider();

  auth.signInWithPopup(provider)

  .then((result) => {

    alert("Welcome " + result.user.displayName);

    window.location.href = "dashboard.html";

  })

  .catch((error) => {

    alert(error.message);

  });
}