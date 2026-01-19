const registerForm = document.getElementById("registerForm");
const usernameInputReg = document.getElementById("usernameInputReg");
const emailInputReg = document.getElementById("emailInputReg");
const passwordInputReg = document.getElementById("passwordInputReg");
const submitReg = document.getElementById("submitReg");

import { getAllAds } from "./getAllAds.js";
import { getAllCats, displayCat } from "./getAllCats.js";

registerForm.addEventListener("submit", (e) => {
  e.preventDefault();

  const name = usernameInputReg.value;
  const email = emailInputReg.value.trim();
  const password = passwordInputReg.value;

  console.log(name, email, password)

  fetch("http://localhost:8000/users/register", {
      method: "POST",
      headers: {"Content-Type": "application/json" },
      body: JSON.stringify({ name, email, password}),
  })
  .then((resp) => resp.json())
  .then((data) => {
      console.log(data)
      getAllAds();
      getAllCats();
      alert("user registerd sucsesfully");
      location.reload();
  })
  .catch((err) => console.error(err));
});

export { registerForm };
