if (!localStorage.getItem("loggedInUser")) {
  window.location.href = "index.html";
}

let currentUser = localStorage.getItem("loggedInUser");

// Welcome message
let hour = new Date().getHours();
let msg = "Welcome";

if (hour < 12) msg = "Good Morning";
else if (hour < 18) msg = "Good Afternoon";
else msg = "Good Evening";

document.getElementById("welcome").innerText = msg + ", " + currentUser;

// Get reservations
let reservations = JSON.parse(localStorage.getItem("reservations")) || [];

// Filter user data
let userData = reservations.filter(r => r.user === currentUser);

// Total bookings
document.getElementById("total").innerText = userData.length;

// Last booking
if (userData.length > 0) {
  let last = userData[userData.length - 1];
  document.getElementById("recent").innerText =
    last.name + " (" + last.date + ")";
} else {
  document.getElementById("recent").innerText = "No bookings";
}

// Logout
function logout() {
  localStorage.removeItem("loggedInUser");
  window.location.href = "index.html";
}