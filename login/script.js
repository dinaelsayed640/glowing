

const loginTab = document.getElementById("loginTab");
const registerTab = document.getElementById("registerTab");
const loginForm = document.getElementById("loginForm");
const registerForm = document.getElementById("registerForm");

// تبديل النماذج
loginTab.addEventListener("click", () => {
  loginTab.classList.add("active");
  registerTab.classList.remove("active");
  loginForm.classList.add("active");
  registerForm.classList.remove("active");
});

registerTab.addEventListener("click", () => {
  registerTab.classList.add("active");
  loginTab.classList.remove("active");
  registerForm.classList.add("active");
  loginForm.classList.remove("active");
});

// التحقق من صحة البيانات ونقل إلى صفحة أخرى
loginForm.addEventListener("submit", function(e) {
  e.preventDefault();
  
  const email = document.getElementById("loginEmail").value;
  const password = document.getElementById("loginPassword").value;
  
  if (validateLogin(email, password)) {
    // تخزين بيانات المستخدم (اختياري)
    localStorage.setItem("loggedIn", "true");
    localStorage.setItem("userEmail", email);
    
    // الانتقال إلى الصفحة الجديدة
    window.location.href = "welcome.html"; 
  }
});

registerForm.addEventListener("submit", function(e) {
  e.preventDefault();
  
  const fullName = document.getElementById("fullName").value;
  const email = document.getElementById("regEmail").value;
  const password = document.getElementById("regPassword").value;
  const confirmPass = document.getElementById("confirmPassword").value;
  
  if (validateRegistration(fullName, email, password, confirmPass)) {
    // تخزين بيانات المستخدم (اختياري)
    localStorage.setItem("loggedIn", "true");
    localStorage.setItem("userEmail", email);
    localStorage.setItem("userName", fullName);
    
    // الانتقال إلى الصفحة الجديدة
    window.location.href = "welcome.html"; // يمكنك تغيير اسم الصفحة
  }
});

// دوال التحقق من الصحة
function validateLogin(email, password) {
  if (!email || !password) {
    alert("Please fill in all fields");
    return false;
  }
  
  if (!validateEmail(email)) {
    alert("Please enter a valid email address");
    return false;
  }
  
  // هنا يمكنك إضافة المزيد من شروط التحقق
  return true;
}

function validateRegistration(fullName, email, password, confirmPass) {
  if (!fullName || !email || !password || !confirmPass) {
    alert("Please fill in all fields");
    return false;
  }
  
  if (!validateEmail(email)) {
    alert("Please enter a valid email address");
    return false;
  }
  
  if (password !== confirmPass) {
    alert("Passwords do not match");
    return false;
  }
  
  if (password.length < 6) {
    alert("Password must be at least 6 characters");
    return false;
  }
  
  return true;
}

function validateEmail(email) {
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return re.test(email);
}