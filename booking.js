// Login check
if (!localStorage.getItem("loggedInUser")) {
  alert("Please login first");
  window.location.href = "index.html";
}

// BOOK
function bookReservation() {
  let name = document.getElementById("name").value;
  let train = document.getElementById("train").value;
  let date = document.getElementById("date").value;
  let currentUser = localStorage.getItem("loggedInUser");

  if (name === "" || train === "" || date === "") {
    alert("Fill all fields");
    return;
  }

  let today = new Date();
  today.setHours(0,0,0,0);

  if (new Date(date) < today) {
    alert("Cannot book past date");
    return;
  }

  let reservations = JSON.parse(localStorage.getItem("reservations")) || [];
  let editId = localStorage.getItem("editId");

  if (editId) {
    reservations = reservations.map(r =>
      r.id == editId ? { id: r.id, name, train, date, user: currentUser } : r
    );
    localStorage.removeItem("editId");
  } else {
    reservations.push({
      id: Date.now(),
      name,
      train,
      date,
      user: currentUser
    });
  }

  localStorage.setItem("reservations", JSON.stringify(reservations));

  alert("Saved!");
  window.location.href = "view.html";
}

// LOAD EDIT
function loadEditData() {
  let editId = localStorage.getItem("editId");
  if (!editId) return;

  let reservations = JSON.parse(localStorage.getItem("reservations")) || [];
  let res = reservations.find(r => r.id == editId);

  if (res) {
    document.getElementById("name").value = res.name;
    document.getElementById("train").value = res.train;
    document.getElementById("date").value = res.date;
  }
}