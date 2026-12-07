//your JS code here. If required.
const textInput = document.getElementById("text");
const delayInput = document.getElementById("delay");
const btn = document.getElementById("btn");
const output = document.getElementById("output");

// Returns a promise that resolves after `ms` milliseconds
function wait(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function showMessage() {
  const text = textInput.value;
  const delay = Number(delayInput.value);

  output.textContent = ""; // clear any previous message

  await wait(delay);

  output.textContent = text;
}

btn.addEventListener("click", showMessage);