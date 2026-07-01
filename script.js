// =======================
// Handle form switcher
// =======================
const switchers = [...document.querySelectorAll('.switcher')];

switchers.forEach(item => {
  item.addEventListener('click', function() {
    switchers.forEach(item => item.parentElement.classList.remove('is-active'));
    this.parentElement.classList.add('is-active');
  });
});

// =======================
// Signup
// =======================
const signupForm = document.querySelector('.form-signup');
signupForm.addEventListener('submit', function(e) {
  e.preventDefault();

  const username = document.querySelector('#signup-username').value.trim();
  const email = document.querySelector('#signup-email').value.trim();
  const password = document.querySelector('#signup-password').value.trim();

  if (username && email && password) {
    let users = JSON.parse(localStorage.getItem('users')) || [];

    // Check if email already exists
    const userExists = users.find(u => u.email.toLowerCase() === email.toLowerCase());
    if (userExists) {
      alert('⚠️ This email is already registered. Please login instead.');
      return;
    }

    // Add new user
    const newUser = { username, email, password };
    users.push(newUser);
    localStorage.setItem('users', JSON.stringify(users));

    alert('✅ Signup successful! You can now login.');
    signupForm.reset();

    // Switch to login form automatically
    document.querySelector('.form-wrapper.is-active').classList.remove('is-active');
    document.querySelector('.form-login').parentElement.classList.add('is-active');
  } else {
    alert('⚠️ Please fill in all fields.');
  }
});

// =======================
// Login
// =======================
const loginForm = document.querySelector('.form-login');
loginForm.addEventListener('submit', function(e) {
  e.preventDefault();

  const email = document.querySelector('#login-email').value.trim();
  const password = document.querySelector('#login-password').value.trim();

  let users = JSON.parse(localStorage.getItem('users')) || [];

  // Match email + password
  const savedUser = users.find(u => 
    u.email.toLowerCase() === email.toLowerCase() && u.password === password
  );

  if (savedUser) {
    alert(`🎉 Welcome back, ${savedUser.username}!`);
    loginForm.reset();

    // ✅ Optional: Save logged in user for display only, no redirect enforced
    localStorage.setItem("loggedInUser", savedUser.username);

    // Remove automatic redirect
    // window.location.href = "shop.html"; <-- Hata diya
  } else {
    alert('❌ Invalid email or password. Please try again.');
  }
});
