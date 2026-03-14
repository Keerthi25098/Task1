document.addEventListener("DOMContentLoaded", function(){

    // ============================
    // TAB SWITCHING
    // ============================
    
    const personalBtn = document.getElementById("personalBtn");
    const passwordBtn = document.getElementById("passwordBtn");
    const personalForm = document.getElementById("personalForm");
    const passwordForm = document.getElementById("passwordForm");
    
    personalBtn.addEventListener("click", () => {
    
        personalBtn.classList.add("active");
        passwordBtn.classList.remove("active");
    
        personalForm.classList.add("active");
        passwordForm.classList.remove("active");
    
    });
    
    passwordBtn.addEventListener("click", () => {
    
        passwordBtn.classList.add("active");
        personalBtn.classList.remove("active");
    
        passwordForm.classList.add("active");
        personalForm.classList.remove("active");
    
    });
    
    
    // ============================
    // IMAGE PREVIEW
    // ============================
    
    const uploadInput = document.getElementById("upload");
    const profileImage = document.getElementById("profileImage");
    
    uploadInput.addEventListener("change", function(e){
    
        const file = e.target.files[0];
    
        if(file){
            const reader = new FileReader();
    
            reader.onload = function(){
                profileImage.src = reader.result;
                localStorage.setItem("profileImage", reader.result);
            };
    
            reader.readAsDataURL(file);
        }
    
    });
    
    
    // ============================
    // SAVE PERSONAL DETAILS
    // ============================
    
    personalForm.addEventListener("submit", function(e){
    
        e.preventDefault();
    
        const name = document.getElementById("name").value.trim();
        const phone = document.getElementById("phone").value.trim();
        const email = document.getElementById("email").value.trim();
    
        localStorage.setItem("profileName", name);
        localStorage.setItem("profilePhone", phone);
        localStorage.setItem("profileEmail", email);
    
        alert("Profile details saved successfully!");
    
    });
    
    
    // ============================
    // LOAD SAVED DATA
    // ============================
    
    window.addEventListener("load", function(){
    
        const savedName = localStorage.getItem("profileName");
        const savedPhone = localStorage.getItem("profilePhone");
        const savedEmail = localStorage.getItem("profileEmail");
        const savedImage = localStorage.getItem("profileImage");
    
        if(savedName)
            document.getElementById("name").value = savedName;
    
        if(savedPhone)
            document.getElementById("phone").value = savedPhone;
    
        if(savedEmail)
            document.getElementById("email").value = savedEmail;
    
        if(savedImage)
            profileImage.src = savedImage;
    
    });
    
    
    // ============================
    // CHANGE PASSWORD
    // ============================
    
    passwordForm.addEventListener("submit", function(e){
    
        e.preventDefault();
    
        const oldPass = document.getElementById("oldPassword").value.trim();
        const newPass = document.getElementById("newPassword").value.trim();
        const confirmPass = document.getElementById("confirmPassword").value.trim();
    
        const storedPass = localStorage.getItem("password");
    
        // First time password setup
        if(!storedPass){
    
            if(newPass !== confirmPass){
                alert("New password and confirm password do not match!");
                return;
            }
    
            localStorage.setItem("password", newPass);
            alert("Password set successfully!");
            passwordForm.reset();
            return;
        }
    
        // Check old password
        if(oldPass !== storedPass){
            alert("Old password does not match!");
            return;
        }
    
        if(newPass !== confirmPass){
            alert("New password and confirm password do not match!");
            return;
        }
    
        localStorage.setItem("password", newPass);
    
        showPasswordToast();
    
        passwordForm.reset();
    
    });
    
    });
    
    
    // ============================
    // SHOW / HIDE PASSWORD
    // ============================
    
    function togglePassword(fieldId, icon){
    
        const input = document.getElementById(fieldId);
    
        if(input.type === "password"){
            input.type = "text";
            icon.src = "images/eye-open.png";
        }
        else{
            input.type = "password";
            icon.src = "images/eye-close.png";
        }
    
    }
    function showPasswordToast(){

        const toast = document.getElementById("passwordSuccessToast");
    
        toast.style.display = "flex";
    
        setTimeout(()=>{
            toast.style.display = "none";
        },3000);
    
    }