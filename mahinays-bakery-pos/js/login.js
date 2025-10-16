const usernameInput = document.getElementById('username');
const passwordInput = document.getElementById('password');
const loginBtn = document.getElementById('loginBtn');

// Enable button only when both fields have text
function checkInputs() {
  if (usernameInput.value.trim() && passwordInput.value.trim()) {
    loginBtn.disabled = false;
  } else {
    loginBtn.disabled = true;
  }
}

usernameInput.addEventListener('input', checkInputs);
passwordInput.addEventListener('input', checkInputs);

loginBtn.addEventListener('click', () => {
  const username = usernameInput.value.trim();
  const password = passwordInput.value.trim();

  if (username === 'junerey' && password === '062106') {
    alert('Login successful!');
    window.location.href = 'main.html'; // redirect to your POS page
  } else {
    alert('Invalid username or password');
  }
});
