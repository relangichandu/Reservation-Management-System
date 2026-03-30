function login() {
  let username = document.getElementById("username").value;
  let password = document.getElementById("password").value;

  let user = JSON.parse(localStorage.getItem(username));

  if (user && user.password === password) {
    alert("Login Success");
    localStorage.setItem("loggedInUser", username);
    window.location.href = "dashboard.html";
  } else {
    alert("Invalid Username or Password");
  }
}

function register() {
  let username = document.getElementById("username").value;
  let password = document.getElementById("password").value;

  if (username === "" || password === "") {
    alert("Fill all fields");
    return;
  }

  let user = {
    username: username,
    password: password
  };

  localStorage.setItem(username, JSON.stringify(user));

  alert("Registered Successfully");
  window.location.href = "index.html";
}