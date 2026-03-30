// 🔐 Check login
window.onload = function () {
  let user = localStorage.getItem("loggedInUser");

  if (!user) {
    alert("Please login first");
    window.location.href = "index.html";
  }
};

// 🚪 Logout
function logout() {
  localStorage.removeItem("loggedInUser");
  window.location.href = "index.html";
}

// 🔄 Navigation between pages
function goTo(page) {
  if (page === "home") {
    window.location.href = "dashboard.html";
  } 
  else if (page === "book") {
    window.location.href = "book.html";
  } 
  else if (page === "view") {
    window.location.href = "view.html";
  }
}