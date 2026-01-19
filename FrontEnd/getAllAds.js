const titleInput = document.getElementById("titleInput");
const descriptionInput = document.getElementById("descriptionInput");
const priceInput = document.getElementById("priceInput");
const catSelect = document.getElementById("categorySelect");

const editAd = document.getElementById("editAd");


const adsContainer = document.getElementById("adsContainer");

import { getAllCats, displayCat } from "./getAllCats.js";
import { getAllAdComs} from "./getAllAdComments.js";



// getAllCats();
const  getAllAds = async()=> {
    // const tokenData = JSON.parse(localStorage.getItem("token")).username;
    // if (!tokenData || !tokenData.token){
    //     console.log("No token, please login");
    //     Greeting.innerText = `Labas, ${dataFromLS()}`;
    // } else {
    //     Greeting.innerText = `Labas, ${dataFromLS()}`;
    // }


    // console.log("token data: ", tokenData);

    fetch("http://localhost:8000/ads/all")
    .then(res => {
        if(!res.ok){
            throw new Error(`Server responded with status ${res.stauts}`);
        }
        return res.json();
    })
    .then((ads) => {
        
        const tokenData = JSON.parse(localStorage.getItem("token"));
        console.log("tokenData: ", tokenData);

        // const loggedInUserId = tokenData ? tokenData._id : null;
        // console.log(loggedInUserId);

        console.log(ads);

        adsContainer.innerHTML = "";
        

        ads.forEach(ad => {
            displayAd(ad, tokenData);

        });

        // displayAds(ads);
    })
    .catch((err) => console.error(err));
};
// getAllAds();

// let editingAdId = null;


const displayAd = (ad, tokenData) => {

    // adsContainer.innerHTML = "";

    // const tokenData = JSON.parse(localStorage.getItem("token"));
    // console.log("tokenData: ", tokenData);

        const loggedInUserId = tokenData ? tokenData._id : null;
        console.log(loggedInUserId);

    // adsList.forEach(ad => {
        const card = document.createElement("div");
        card.classList.add('bg-light', 'm-2', 'p-2');
        // card.classList.add("card");
        // card.style.border = "1px solid black";
        // card.style.margin = "20px";
        // card.style.padding = "20px";
        
        const userName = document.createElement("h6");

        userName.textContent = ad.userName;
        console.log(ad);


        const title = document.createElement("h3");
        title.textContent = ad.title;

        const category = document.createElement("h5");

        fetch(`http://localhost:8000/cat/${ad.catID}`)
        .then(res => {
            if(!res.ok){
                throw new Error(`Server responded with status ${res.stauts} : ${ad.catID}`);
            }
            return res.json();
        })
        .then((cats) => { 
            console.log(cats);
            if(ad.catID === null){
                cats.title = 'other'
            }
            category.textContent = cats.title;

        })
        .catch((err) => console.error(err));

        const description = document.createElement("p");
        description.textContent = ad.description;

        const price = document.createElement("p");
        price.textContent = `Price: ${ad.price} Eur`;


        card.append(userName, title, price, category, description);
        adsContainer.append(card);

        if(tokenData){
            if( loggedInUserId && loggedInUserId.toString() === ad.userID.toString() || tokenData.role === 'admin'){
                const buttonsContainer = document.createElement("div");
                buttonsContainer.setAttribute("class", "adButtonsContainer");

                const editBtn = document.createElement("button");
                editBtn.textContent = "EDIT";
                // editBtn.classList.add("edit");
                editBtn.classList.add("btn","btn-warning");

                editBtn.setAttribute("data-id", ad._id);

                // const all_ad_edit_btn = document.querySelectorAll(".edit");


                    editBtn.addEventListener("click", (eve) => {

                    
                        console.log("Edit ad id:",eve.currentTarget.getAttribute("data-id"));
                        edit_ad_by_id(
                            eve.currentTarget.getAttribute("data-id"),
                            tokenData.token
                        );
                    });

                const deleteBtn = document.createElement("button");
                deleteBtn.textContent = "DELETE";
                // deleteBtn.classList = "delete";
                deleteBtn.classList.add("btn","btn-danger");
                deleteBtn.setAttribute("data-id", ad._id);

                buttonsContainer.append(editBtn, deleteBtn);
                card.append(buttonsContainer)

                    deleteBtn.addEventListener("click", (eve) => {

                        console.log("DELETE ad id:",eve.currentTarget.getAttribute("data-id"));
                        delete_by_id(
                            eve.currentTarget.getAttribute("data-id"),
                            tokenData.token,
                            "ads"
                        );
                    });

            }
        }



        


        const seeAdCommentsBtn = document.createElement("button");
        seeAdCommentsBtn.classList.add("btn","btn-primary");
        const comments_div = document.createElement("div");  
        const add_comments_div = document.createElement("div");  
        comments_div.id = `Comments_${ad._id}`;
        const closeAdCommentsBtn = document.createElement("button");
        closeAdCommentsBtn.classList.add("btn","btn-primary");

        const AddAdCommentsBtn = document.createElement("button");
        AddAdCommentsBtn.classList.add("btn","btn-primary");

        card.append(seeAdCommentsBtn, closeAdCommentsBtn, AddAdCommentsBtn, add_comments_div, comments_div);


        seeAdCommentsBtn.textContent = "See comments";
        AddAdCommentsBtn.textContent = "Commnet";

        // seeAdCommentsBtn.classList.add("Ad_Comments");
        closeAdCommentsBtn.textContent = "Close comments";


        seeAdCommentsBtn.setAttribute("data-id", ad._id);

            seeAdCommentsBtn.addEventListener("click", (eve) => {

                console.log("See Ads comments id:",eve.currentTarget.getAttribute("data-id"));

                getAllAdComs(eve.currentTarget.getAttribute("data-id"));
               
        });

        closeAdCommentsBtn.addEventListener("click", (eve) => {

                comments_div.innerHTML = '';
               
        });
    }; //);
// };


async function edit_ad_by_id(id, token) {
  try {
    const response = await fetch(
      `http://localhost:8000/ads/${id}`,
      {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`, // see note below
        },
      }
    );

    if (!response.ok) {
      throw new Error(`Failed to get http://localhost:8000/ads/${id}`);
    }

    const ad = await response.json();


    console.log(`Get http://localhost:8000/ads/${id}  edit`);
    console.log(response);

    titleInput.value = ad.title;
    descriptionInput.value = ad.description;
    priceInput.value = ad.price;
    catSelect.value = ad.catID;

    editAd.style.visibility = "visible";

    editAd.addEventListener("click", (e) => {
        e.preventDefault();

        editAd.style.visibility = "hidden";

    
        const token = JSON.parse(localStorage.getItem("token"));
        console.log(token);
    
        const adContent={
            catID:catSelect.value,
            userID:ad.userID,
            userName: ad.userName,
            title:titleInput.value.trim(),
            description:descriptionInput.value.trim(),
            price:priceInput.value.trim(),
        };
    
    
        if(!token){
            console.log("No JWT token. Please log in");
        }
    
        fetch(`http://localhost:8000/ads/${id}`, {
            method: "PUT",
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
            alert("skelbimas Pakeistas!");
            // getAllAds();
            location.reload();
        })
        .catch((err) => console.error(err));

        titleInput.value = '';
        descriptionInput.value = '';
        priceInput.value = '';
        catSelect.value = '';
        
    });

    // getAllAds();
    // getAllCats();

  } catch (err) {
    console.error("Error while DELETE:", err);
  }
};

async function delete_by_id(id, token, url_link) {
  try {
    const response = await fetch(
      `http://localhost:8000/${url_link}/${id}`,
      {
        method: "DELETE",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`, // see note below
        },
      }
    );

    if (!response.ok) {
      throw new Error(`Failed to delete http://localhost:8000/${url_link}/${id}`);
    }

    console.log(`Deleted http://localhost:8000/${url_link}/${id}`);

    // getAllAds();
    location.reload();
    // getAllCats();

  } catch (err) {
    console.error("Error while DELETE:", err);
  }
};


export { getAllAds, displayAd, /*delete_by_id, edit_ad_by_id*/};
