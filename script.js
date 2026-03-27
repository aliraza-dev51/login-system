// Toggle Forms
document.getElementById('show-login').addEventListener('click', () => {
    document.getElementById('signup-form').style.display = 'none';
    document.getElementById('login-form').style.display = 'block';
});

document.getElementById('show-signup').addEventListener('click', () => {
    document.getElementById('login-form').style.display = 'none';
    document.getElementById('signup-form').style.display = 'block';
});

// Signup Logic
document.getElementById('signup-btn').addEventListener('click', () => {
    let name = document.getElementById('signup-name').value.trim();
    let email = document.getElementById('signup-email').value.trim();
    let password = document.getElementById('signup-password').value.trim();

    if (!name || !email || !password) {
        alert('Please fill all fields!');
        return;
    }

    let user = {name, email, password};
    localStorage.setItem('user', JSON.stringify(user));
    alert('Signup successful! Please login.');
    
    document.getElementById('signup-form').style.display = 'none';
    document.getElementById('login-form').style.display = 'block';
});

// Login Logic
document.getElementById('login-btn').addEventListener('click', () => {
    let email = document.getElementById('login-email').value.trim();
    let password = document.getElementById('login-password').value.trim();

    let user = JSON.parse(localStorage.getItem('user'));

    if(user && user.email === email && user.password === password){
        alert(`Welcome back, ${user.name}!`);
        // Redirect or show dashboard page here
        window.location.href = "dashboard.html"; // optional
    } else {
        alert('Invalid email or password!');
    }
});