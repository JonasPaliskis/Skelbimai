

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

const signOut = document.getElementById("signOut");

function userReaload() {
    const tokenData = JSON.parse(localStorage.getItem("token"));
            console.log("tokenData: ", tokenData);

    // const registerForm = document.getElementById("registerForm");
    // const loginForm = document.getElementById("loginForm");
    // const catForm = document.getElementById("catForm");
    const catContainer = document.getElementById("catContainer");

    if (tokenData && tokenData.role !== 'admin') {
        registerForm.style.display = 'none';
        loginForm.style.display = 'none';
        catForm.style.display = 'none';
        catContainer.style.display = 'none';
        adsForm.style.display = '';
        signOut.style.display = '';

    } else if ( tokenData && tokenData.role === 'admin') {
        registerForm.style.display = 'none';
        loginForm.style.display = 'none';
        catForm.style.display = '';
        catContainer.style.display = '';
        adsForm.style.display = '';
        signOut.style.display = '';



    } else {
        registerForm.style.display = '';
        loginForm.style.display = '';
        catForm.style.display = 'none';
        catContainer.style.display = 'none';
        adsForm.style.display = 'none';
        signOut.style.display = 'none';

    }
}
userReaload();

// ========================= LOG OUT Atsijungimas Paskiros ============================

signOut.addEventListener("click", () => {
    localStorage.removeItem("token");
    alert("Vartotojas atjungtas");

    getAllAds();
    userReaload();

});