import { auth } from "./firebase.js";

import {
signInWithEmailAndPassword
}
from "https://www.gstatic.com/firebasejs/12.6.0/firebase-auth.js";

const form=document.getElementById("loginForm");

form.addEventListener("submit",(e)=>{

e.preventDefault();

const email=document.getElementById("email").value;

const password=document.getElementById("password").value;

signInWithEmailAndPassword(auth,email,password)

.then(()=>{

window.location.href="welcome.html";

})

.catch((error)=>{

alert(error.message);

});

});