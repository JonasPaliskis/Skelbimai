// import User from "../BackEnd/model/User.js";
import { getAllAds } from "./getAllAds.js";

const adsForm = document.getElementById("adsForm");
const titleInput = document.getElementById("titleInput");
const descriptionInput = document.getElementById("descriptionInput");
const priceInput = document.getElementById("priceInput");
const catSelect = document.getElementById("categorySelect");

// const createAd = document.getElementById("createAd");
const editAd = document.getElementById("editAd");

const Greeting = document.getElementById("Greeting");


editAd.style.visibility = "hidden";

adsForm.addEventListener("submit", (e) => {
    e.preventDefault();


    const token = JSON.parse(localStorage.getItem("token"));
    console.log(token);

    const adContent={
        catID:catSelect.value,
        userName: token.userName,
        title:titleInput.value.trim(),
        description:descriptionInput.value.trim(),
        price:priceInput.value.trim(),
    };


    if(!token){
        console.log("No JWT token. Please log in");
    }

    fetch("http://localhost:8000/ads", {
        method: "POST",
        headers: { 
            "Content-Type": "application/json",
            authorization: `Bearer ${token.token}`,
        },
        body: JSON.stringify(adContent),
    })
    .then((resp) => {

        if(!resp.ok) {
            throw new Error(`Serever responded woth status ${resp.status}`);
        }
        return resp.json();
    })
    .then((data) => {
        console.log(data);
        alert("skelbimas sukurtas!");
        
        getAllAds();
    })
    .catch((err) => console.error(err));
    
});

export { adsForm };
