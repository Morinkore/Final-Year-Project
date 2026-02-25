// Navbar toggle
var navLinks = document.getElementById("navLinks");

function showMenu() {
  navLinks.style.right = "0";
}

function hideMenu() {
  navLinks.style.right = "-220px"; // Match CSS width
}

// Book room from room card
function bookRoom(room, price) {
  // Get booking form values from the top booking box
  const checkin = document.getElementById("checkin").value;
  const checkout = document.getElementById("checkout").value;
  const guests = document.getElementById("guests").value;
  const rooms = document.getElementById("RoomNum").value || 1; // default 1 if not selected

  if (!checkin || !checkout || !guests) {
    alert("Please fill in your check-in, check-out, and number of guests first!");
    return;
  }

  // Calculate number of nights
  const checkInDate = new Date(checkin);
  const checkOutDate = new Date(checkout);
  const oneDay = 1000 * 60 * 60 * 24;
  const nights = Math.ceil((checkOutDate - checkInDate) / oneDay);

  // Calculate total: price × nights × rooms
  const total = price * nights * parseInt(rooms);

  // Redirect to payment page
  window.location.href = `payment.html?room=${encodeURIComponent(room)}` +
                         `&checkin=${encodeURIComponent(checkin)}` +
                         `&checkout=${encodeURIComponent(checkout)}` +
                         `&guests=${encodeURIComponent(guests)}` +
                         `&rooms=${encodeURIComponent(rooms)}` +
                         `&nights=${nights}` +
                         `&total=${total}`;
}

// Submit booking from booking box
function submitBooking() {
  const fullname = document.getElementById("fullname").value;
  const email = document.getElementById("email").value;
  const phone = document.getElementById("phone").value;
  const checkin = document.getElementById("checkin").value;
  const checkout = document.getElementById("checkout").value;
  const guests = document.getElementById("guests").value;
  const rooms = document.getElementById("RoomNum").value || 1;
  const room = document.getElementById("room").value;

  if (!fullname || !email || !phone || !checkin || !checkout || !guests || !room) {
    alert("Please fill in all booking details");
    return;
  }

  // Price per night
  let pricePerNight = 0;
  if (room.toLowerCase() === "standard room") pricePerNight = 1000;
  if (room.toLowerCase() === "deluxe room") pricePerNight = 2000;
  if (room.toLowerCase() === "suite") pricePerNight = 3000;

  // Calculate nights
  const checkInDate = new Date(checkin);
  const checkOutDate = new Date(checkout);
  const oneDay = 1000 * 60 * 60 * 24;
  const nights = Math.ceil((checkOutDate - checkInDate) / oneDay);

  // Total = price × nights × rooms
  const total = pricePerNight * nights * parseInt(rooms);

  // Redirect to payment page
  const url = `payment.html?room=${encodeURIComponent(room)}` +
              `&checkin=${encodeURIComponent(checkin)}` +
              `&checkout=${encodeURIComponent(checkout)}` +
              `&guests=${encodeURIComponent(guests)}` +
              `&rooms=${encodeURIComponent(rooms)}` +
              `&nights=${encodeURIComponent(nights)}` +
              `&total=${encodeURIComponent(total)}`;

  window.location.href = url;
}
