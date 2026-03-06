<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<title>Login Form</title>

<style>
body{
    font-family: Arial, sans-serif;
    background:#f4f4f4;
    display:flex;
    justify-content:center;
    align-items:center;
    height:100vh;
}

.login-box{
    background:white;
    padding:30px;
    border-radius:8px;
    width:300px;
    box-shadow:0 0 10px rgba(0,0,0,0.1);
}

.login-box h2{
    text-align:center;
}

input{
    width:100%;
    padding:10px;
    margin:10px 0;
    border:1px solid #ccc;
    border-radius:5px;
}

button{
    width:100%;
    padding:10px;
    background:#007BFF;
    color:white;
    border:none;
    border-radius:5px;
    cursor:pointer;
}

button:hover{
    background:#0056b3;
}

.error{
    color:red;
    font-size:14px;
}
</style>

</head>
<body>

<div class="login-box">
<h2>Login</h2>

<form id="loginForm">

<input type="text" id="username" placeholder="Enter username">

<input type="password" id="password" placeholder="Enter password">

<p class="error" id="error"></p>

<button type="submit">Login</button>

</form>
</div>

<script>

document.getElementById("loginForm").addEventListener("submit", function(e){

e.preventDefault();

let username = document.getElementById("username").value;
let password = document.getElementById("password").value;
let error = document.getElementById("error");

if(username === "" || password === ""){
    error.textContent = "Please fill in all fields";
}
else if(username === "admin" && password === "1234"){
    alert("Login successful!");
}
else{
    error.textContent = "Invalid username or password";
}

});

</script>

</body>
</html>