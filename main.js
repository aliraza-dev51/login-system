function register() {
    const userName = document.getElementById(`signup-name`).value;
    const userEmail = document.getElementById(`signup-email`).value;
    const userPassword = document.getElementById(`signup-password`).value;

    const user = {
        name: userName,
        email: userEmail,
        password: userPassword  
    };

    localStorage.setItem(userEmail, JSON.stringify(user));
    alert(`Registration successful! Please login.`);
    document.getElementById(`signup-form`).style.display = `none`;
    document.getElementById(`login-form`).style.display = `block`;  

    userName.value = "";
    userEmail.value = "";
    userPassword.value = "";
}

function login() {  
    const userEmail = document.getElementById(`login-email`).value;
    const userPassword = document.getElementById(`login-password`).value;   
    const storedUser = JSON.parse(localStorage.getItem(userEmail));

    if (storedUser && storedUser.password === userPassword) {
        alert(`Welcome ${storedUser.name}!`);
    
        window.location.href = "dashboard.html";
    } else {
        alert(`Invalid email or password!`);
    }       
    userEmail.value = "";
    userPassword.value = "";    
        


}
function logout() {
    localStorage.removeItem("currentUser");
    window.location.href = "index.html";    

    userName.value = "";
    userEmail.value = "";
    userPassword.value = "";    

}