function rollDice() {
  return Math.floor(Math.random() * 6) + 1;
}

const ul = document.getElementById("rolls");
let roll;

do {
  roll = rollDice();
  const li = document.createElement("li");
  li.textContent = roll;
  ul.appendChild(li);
} while (roll !== 6);
