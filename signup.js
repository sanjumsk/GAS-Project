const API_URL = "https://script.google.com/macros/s/AKfycbzjvB8qXhwQCub3aCOBJSxOBJyxsrtHvcHIiX44Wg_rZ-KXeuBRsH1y2i932ddNBhcL/exec"

const sher = 'https://www.googletagmanager.com/gtag/js?id=G-RT36RYDNZL'

async function sheryians(){
    let response = await fetch(sher);
    console.log(response.body);
}

var Londing =document.querySelector('#Loding')
Londing.style.display = "none"

const msg = document.getElementById("msg");
const photoInput = document.getElementById("photo");
const preview = document.getElementById("preview");
const signupBtn = document.getElementById("signupBtn");


// ================= PHOTO PREVIEW =================
photoInput.addEventListener("change", function () {

  const file = this.files[0];
  if (!file) return;
  
  const reader = new FileReader();
  
  reader.onload = function (e) {
    preview.src = e.target.result;
    preview.style.display = "block";
  };
  
  
  if (file.size > 1024 * 1024) {
    msg.textContent = "Max 1MB photo allowed";
    msg.classList.add("error");
    return;
  }
  reader.readAsDataURL(file);
});



  

// ================= SIGNUP CLICK =================
signupBtn.addEventListener("click", signup);

  function signup() {
    const userid = document.getElementById("userid").value.trim();
    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const mobile = document.getElementById("mobile").value.trim();
    const city = document.getElementById("city").value.trim();
    const password = document.getElementById("password").value.trim();
    const file = photoInput.files[0];


    msg.textContent = "";
    msg.className = "";

    if (!userid || !name || !email || !mobile || !city || !password) {
      msg.textContent = "All fields are required";
      msg.classList.add("error");
      return;
    }

    if (!file) {
      msg.textContent = "Please upload photo";
      msg.classList.add("error");
      return;
    }

    const reader = new FileReader();

    // console.log(userid, name, email, mobile, city, password, base64Image, file.type);
    

    reader.onload = function () {
      const base64Image = reader.result.split(",")[1];

      // 👇 file.type yahin se pass karo
      sendData(userid, name, email, mobile, city, password, base64Image, file.type);
      Londing.style.display = "block"

    };

    reader.readAsDataURL(file);
  }





// ================= SEND TO BACKEND =================
function sendData(userid, name, email, mobile, city, password, base64Image, photoType) {

  fetch(API_URL, {
    method: "POST",
    body: JSON.stringify({
      action: "signup",
      userid: userid,
      name: name,
      email: email,
      mobile: mobile,
      city: city,
      password: password,
      photo: base64Image,
      photoType: photoType   // ✅ now defined
    })
  })
    .then(res => res.json())
    .then(data => {

      if (data.status === "success") {
        Londing.style.display = "none"  
        msg.textContent = "Signup successful!";
        msg.classList.add("success");

        document.getElementById("userid").value = "";
        document.getElementById("name").value = "";
        document.getElementById("email").value = "";
        document.getElementById("mobile").value = "";
        document.getElementById("city").value = "";
        document.getElementById("password").value = "";
        preview.style.display = "none";
        photoInput.value = "";

        setTimeout(function(){
          location.href = "login.html"
        },2000)

      } else if (data.status === "exists") {
        msg.textContent = "User ID already exists";
        msg.classList.add("error");
      } else {
        msg.textContent = "Server error!";
        msg.classList.add("error");
        console.log(data.message);
      }

    })
    .catch(err => {
      msg.textContent = "Network / Server problem";
      msg.classList.add("error");
      console.error(err);
    });
}


// ================= GO TO LOGIN =================
function goToLogin(){
  window.location.href = "login.html";
}



function setError(id, message){
  let msg = document.getElementById(id + "-msg");
  msg.textContent = message;
  msg.className = "error";
}

function setSuccess(id, message = ""){
  let msg = document.getElementById(id + "-msg");
  msg.textContent = message;
  msg.className = "success";
}

function validateForm(){

  let valid = true;

  let userid = useridInput();
  let name   = nameInput();
  let email  = emailInput();
  let mobile = mobileInput();
  let city   = cityInput();
  let pass   = passInput();
  let photo  = photoInput();

  return valid;
}

/* -------- Individual Validators -------- */

function useridInput(){
  let v = userid.value.trim();
  if(!/^[a-z0-9]+$/.test(v)){
    setError("userid","User ID: only lowercase letters & numbers, no spaces");
    return false;
  }
  setSuccess("userid","Looks good ✔");
  return true;
}

// function nameInput(){
//   let v = name.value.trim();
//   if(!/^[A-Za-z ]+$/.test(v)){
//     setError("name","Only letters allowed");
//     return false;
//   }
//   name.value = v.toLowerCase().replace(/\b\w/g,c=>c.toUpperCase());
//   setSuccess("name","");
//   return true;
// }

function emailInput(){
  let v = email.value.trim();
  if(!/^\S+@\S+\.\S+$/.test(v)){
    setError("email","Enter valid email");
    return false;
  }
  setSuccess("email","");
  return true;
}

function mobileInput(){
  let v = mobile.value.trim();
  if(!/^\d{10}$/.test(v)){
    setError("mobile","Enter 10 digit number");
    return false;
  }
  setSuccess("mobile","");
  return true;
}

function cityInput(){
  let v = city.value.trim();
  if(!/^[A-Za-z ]+$/.test(v)){
    setError("city","Only letters allowed");
    return false;
  }
  city.value = v.charAt(0).toUpperCase() + v.slice(1).toLowerCase();
  setSuccess("city","");
  return true;
}

function passInput(){
  let v = password.value;
  let ptn = /^(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&]).{8,}$/;
  if(!ptn.test(v)){
    setError("password","1 capital, 1 number, 1 special, min 8 chars");
    return false;
  }
  setSuccess("password","Strong ✔");
  return true;
}

let UserInput = document.querySelectorAll('.user-input');

UserInput.forEach(input=>{
  input.addEventListener('input',()=>{
    if(input.id === "userid") useridInput();
    if(input.id === "name") nameInput();
    if(input.id === "email") emailInput();
    if(input.id === "mobile") mobileInput();
    if(input.id === "city") cityInput();
    if(input.id === "password") passInput();
  });

  if(input.type === "file"){
    input.addEventListener('change', photoInput);
  }
});
