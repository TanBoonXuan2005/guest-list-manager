const guests = [];

function addGuest() {
  const guestnameInput = document.getElementById('guest-name');
  const guestList = document.getElementById('guest-list');
  const newGuest = document.getElementById('li');
  const message = document.getElementById('guest-message');

  const emptyGuestName = guestnameInput.value === '';
  if (emptyGuestName) {
    message.innerHTML = `Please enter a guest name!`;
  } else {
    message.innerHTML = `${guestnameInput.value} was added to guest list!`;
    guests.push(guestnameInput);
  }
}
