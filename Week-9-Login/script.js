// Login Page Script
const loginForm = document.getElementById('loginForm');
if (loginForm) {
  loginForm.addEventListener('submit', function(e){
    e.preventDefault();
    const username = document.getElementById('username').value;
    const password = document.getElementById('password').value;

    // Hardcoded credentials
    if(username === 'admin' && password === '1234'){
      localStorage.setItem('loggedIn', 'true'); // Mark user as logged in
      window.location.href = 'dashboard.html';
    } else {
      document.getElementById('error').textContent = 'Invalid username or password!';
    }
  });
}

// Dashboard Page Script
const logoutBtn = document.getElementById('logoutBtn');
if (logoutBtn) {
  // Check if user is logged in
  if(localStorage.getItem('loggedIn') !== 'true'){
    window.location.href = 'index.html';
  }

  logoutBtn.addEventListener('click', function(){
    localStorage.removeItem('loggedIn'); // Clear login status
    window.location.href = 'index.html';
  });
}