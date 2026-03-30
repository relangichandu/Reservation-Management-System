if (!localStorage.getItem("loggedInUser")) {
  alert("Please login first");
  window.location.href = "index.html";
}

window.onload = displayReservations;

function displayReservations() {
  let currentUser = localStorage.getItem("loggedInUser");
  let reservations = JSON.parse(localStorage.getItem("reservations")) || [];

  let table = document.getElementById("reservationTable");
  table.innerHTML = "";

  let today = new Date();
  today.setHours(0,0,0,0);

  let userData = reservations.filter(r => r.user === currentUser);

  userData.forEach(r => {
    let bookingDate = new Date(r.date);
    let status = bookingDate < today ? "Completed" : "Upcoming";

    table.innerHTML += `
      <tr>
        <td>${r.name}</td>
        <td>${r.train}</td>
        <td>${r.date}</td>
        <td>${status}</td>
        <td>
          <button onclick="editReservation(${r.id})">Edit</button>
          <button onclick="deleteReservation(${r.id})">Delete</button>
        </td>
      </tr>
    `;
  });
}

function searchReservation() {
  let search = document.getElementById("search").value.toLowerCase();
  let currentUser = localStorage.getItem("loggedInUser");

  let reservations = JSON.parse(localStorage.getItem("reservations")) || [];
  let table = document.getElementById("reservationTable");
  table.innerHTML = "";

  let filtered = reservations.filter(r =>
    r.user === currentUser && r.name.toLowerCase().includes(search)
  );

  filtered.forEach(r => {
    table.innerHTML += `
      <tr>
        <td>${r.name}</td>
        <td>${r.train}</td>
        <td>${r.date}</td>
        <td>
          <button onclick="editReservation(${r.id})">Edit</button>
          <button onclick="deleteReservation(${r.id})">Delete</button>
        </td>
      </tr>
    `;
  });
}

function editReservation(id) {
  localStorage.setItem("editId", id);
  window.location.href = "book.html";
}

function deleteReservation(id) {
  let reservations = JSON.parse(localStorage.getItem("reservations")) || [];
  reservations = reservations.filter(r => r.id !== id);
  localStorage.setItem("reservations", JSON.stringify(reservations));
  displayReservations();
}