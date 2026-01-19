
const loginForm = document.getElementById("loginForm");
const emailInputLog = document.getElementById("emailInputLog");
const passwordInputLog = document.getElementById("passwordInputLog");
// const submitLog = document.getElementById("submitLog");

const Greeting = document.getElementById("Greeting");


import { getAllAds } from "./getAllAds.js";
import { getAllCats, displayCat } from "./getAllCats.js";

loginForm.addEventListener("submit", (e) => {
    e.preventDefault();

    const email = emailInputLog.value.trim().toLowerCase();
    const password = passwordInputLog.value.trim();

    fetch("http://localhost:8000/users/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({email, password}),
    })
    .then((resp) => resp.json())
    .then((data) => {//console.log(data))
        console.log(data)
        // alert("user registerd sucsesfully")
        localStorage.setItem("token", JSON.stringify(data))

        Greeting.textContent = `Labas, ${data.username}`;

        loginForm.reset();

        //2Cia turi uzkrauti,buti visi skelabimai
        getAllAds();
        getAllCats()
        location.reload();

    })
    .catch((err) => console.error(err));
});

export { loginForm };
