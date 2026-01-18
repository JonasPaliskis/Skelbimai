
const Greeting = document.getElementById("Greeting");

// ========================= gauti TOKEN is LS ============================
const dataFromLS = () => {
    console.log(JSON.parse(localStorage.getItem("token")));
    return JSON.parse(localStorage.getItem("token"))
        ? JSON.parse(localStorage.getItem("token")).username : "Guest";
};

// ========================= Registracija ============================

import { registerForm } from "./registerNewUser.js";
// console.log("Register form loaded:", registerForm);


// ========================= Prisisjungimas ============================

import { loginForm } from "./loginUser.js";

// ========================= Visos Kategorijos ============================
import { getAllCats, displayCat } from "./getAllCats.js";


// ========================= Visi skelbimai ============================
import { getAllAds, displayAd } from "./getAllAds.js";



// ========================= Pasirinkta Kategorija filtruoti ============================
const adsContainer = document.getElementById("adsContainer");


const  getAllAdsbyCat = async()=> {


    const getCategory = () => {
        const checkedRadioCat = document.querySelector('input[name="category"]:checked');
        
        if (checkedRadioCat) {
            return checkedRadioCat.value;
        } else {
            return "No category selected";
        }
    };

    // console.log();
    if (getCategory() === "No category selected"){

    } else if (getCategory() === 'all'){

        fetch("http://localhost:8000/ads/all")
        .then(res => {
            if(!res.ok){
                throw new Error(`Server responded with status ${res.stauts}`);
            }
            return res.json();
        })
        .then((ads) => { 
            console.log(ads);


            adsContainer.innerHTML = "";

            const tokenData = JSON.parse(localStorage.getItem("token"));
            console.log("tokenData: ", tokenData);

            ads.forEach(ad => {
                displayAd(ad, tokenData);
            
            });
        })
        .catch((err) => console.error(err));
    } else {

        fetch(`http://localhost:8000/ads/category/${getCategory()}`)
        .then(res => {
            if(!res.ok){
                throw new Error(`Server responded with status ${res.stauts}`);
            }
            return res.json();
        })
        .then((ads) => { 
            console.log(ads);

            const tokenData = JSON.parse(localStorage.getItem("token"));
            console.log("tokenData: ", tokenData);

            adsContainer.innerHTML = "";

            ads.forEach(ad => {
                console.log(ad);

                displayAd(ad, tokenData);
            
            });
        })
        .catch((err) => console.error(err));
    }


    // console.log("token data: ", tokenData);
};

getAllAdsbyCat();

const search_btn = document.getElementById('search_btn');

search_btn.addEventListener("click", (eve) => {
    console.log("search_btn")
    getAllAdsbyCat();
});

// ========================= skelbimu irasymas ============================

import { adsForm } from "./createAd.js";


// ========================= CREATE sukurimas CATEGORY  ============================

import { catForm } from "./createCat.js";


// ========================= DELETE Istrinimas ============================


// ========================= LOG OUT Atsijungimas Paskiros ============================
const signOut = document.getElementById("signOut");

signOut.addEventListener("click", () => {
    localStorage.removeItem("token");
    alert("Vartotojas atjungtas");

    getAllAds();
});