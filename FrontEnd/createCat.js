// import User from "../BackEnd/model/User.js";
import { getAllCats, displayCat } from "./getAllCats.js";

const catForm = document.getElementById("catForm");
const catTitleInput = document.getElementById("catTitleInput");

// const createAd = document.getElementById("createAd");
const editCat = document.getElementById("editCat");



editCat.style.visibility = "hidden";

catForm.addEventListener("submit", (e) => {
    e.preventDefault();


    const token = JSON.parse(localStorage.getItem("token"));
    console.log(token);

    const catContent={
        userName: token.userName,
        title:catTitleInput.value.trim(),
    };


    if(!token){
        console.log("No JWT token. Please log in. You are not Admin");
    }

    fetch("http://localhost:8000/cat", {
        method: "POST",
        headers: { 
            "Content-Type": "application/json",
            authorization: `Bearer ${token.token}`,
        },
        body: JSON.stringify(catContent),
    })
    .then((resp) => {

        if(!resp.ok) {
            throw new Error(`Serever responded woth status ${resp.status}`);
        }
        return resp.json();
    })
    .then((data) => {
        console.log(data);
        alert("Kategorija sukurtas!");
        getAllCats();
    })
    .catch((err) => console.error(err));
    
});

export { catForm };
