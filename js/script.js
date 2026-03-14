// ==========================
// DEFAULT LOGIN SETUP
// ==========================

// If no user exists, create default user
if(!localStorage.getItem("profileEmail")){
    localStorage.setItem("profileEmail", "keerthikeerthi32155@gmail.com");
}

if(!localStorage.getItem("password")){
    localStorage.setItem("password", "1234");
}


// ==========================
// LOGIN FORM SUBMIT
// ==========================

document.getElementById("loginForm").addEventListener("submit", loginUser);

function loginUser(event){

    event.preventDefault();

    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value.trim();

    const savedEmail = localStorage.getItem("profileEmail");
    const savedPassword = localStorage.getItem("password");


    // EMPTY FIELD ERROR
    if(email === "" || password === ""){
        showToast("emptyToast");
        return;
    }

    // INVALID LOGIN
    if(email !== savedEmail || password !== savedPassword){
        showToast("invalidToast");
        return;
    }

    // SUCCESS LOGIN
    showToast("successToast");

    setTimeout(() => {
        window.location.href = "dashboard.html";
    }, 1500);

}


// ==========================
// TOAST FUNCTION
// ==========================

function showToast(toastId){

    const toast = document.getElementById(toastId);

    toast.style.display = "flex";

    setTimeout(() => {
        toast.style.display = "none";
    }, 3000);

}


// ==========================
// SHOW / HIDE PASSWORD
// ==========================

function togglePassword(){

    const passwordField = document.getElementById("password");
    const toggleIcon = document.getElementById("toggleIcon");

    if(passwordField.type === "password"){
        passwordField.type = "text";
        toggleIcon.src = "images/eye-open.png";
    }
    else{
        passwordField.type = "password";
        toggleIcon.src = "images/eye-close.png";
    }

}