// import { find } from "../BackEnd/model/Ad";

const catForm = document.getElementById("catForm");
const catTitleInput = document.getElementById("catTitleInput");

const editCat = document.getElementById("editCat");


const catContainer = document.getElementById("catContainer");
const catSelect = document.getElementById("categorySelect");

const selectFindByCat = document.getElementById("selectFindByCat");


const  getAllCats = async()=> {
    // const tokenData = JSON.parse(localStorage.getItem("token")).username;

    fetch("http://localhost:8000/cat/all", {
        method: "GET",
        headers: {"Content-Type": "application/json"},
    })
    .then(res => {
        if(!res.ok){
            throw new Error(`Server responded with status ${res.stauts}`);
        }
        return res.json();
    })
    .then((cat) => { 
        console.log(cat);

        displayCat(cat);
    })
    .catch((err) => console.error(err));
};
getAllCats();

const displayCat = (catList) => {

    catContainer.innerHTML = "";
    selectFindByCat.innerHTML = "";

    


    const tokenData = JSON.parse(localStorage.getItem("token"));
    const loggedInUserId = tokenData ? tokenData._id : null;
    console.log(loggedInUserId);

    catList.forEach(cat => {
        const card = document.createElement("div");
        card.classList.add('m-3', 'p-3', 'bg-white', 'rounded-4')
        const selectOptionCat = document.createElement("option");

            selectOptionCat.textContent = `${cat.title}`;
            selectOptionCat.value = `${cat._id}`;
            selectOptionCat.setAttribute("data-id", cat._id);

            catSelect.append(selectOptionCat);

        const title = document.createElement("h3");
        title.textContent = cat.title;

        card.append(title);
        catContainer.append(card);


        const selectCat = document.createElement("input");
        const selectCatLabel = document.createElement("label");
        const selectCatDiv = document.createElement("div");


        
        selectCat.value = `${cat._id}`;
        selectCat.id = `${cat._id}`;
        selectCat.type = 'radio';
        selectCat.name = 'category';
        selectCat.classList.add("form-check-input");

        selectCatLabel.textContent = `${cat.title}`;
        selectCatLabel.id = `${cat._id}`;
        selectCatLabel.classList.add("form-check-label");


        selectCat.setAttribute("data-id", cat._id);

        selectCatDiv.append(selectCat, selectCatLabel);

        selectFindByCat.append(selectCatDiv);







        if(loggedInUserId && tokenData.role == 'admin'/*loggedInUserId.toString() === cat.userID.toString()*/){

            const buttonsContainer = document.createElement("div");
            buttonsContainer.setAttribute("class", "catButtonsContainer");

            const editBtn = document.createElement("button");
            editBtn.textContent = "EDIT";
            editBtn.classList.add("btn","btn-warning");
            editBtn.setAttribute("data-id", cat._id);

            editBtn.addEventListener("click", (eve) => {

                    console.log("Edit cat id:",eve.currentTarget.getAttribute("data-id"));
                    edit_cat_by_id(
                        eve.currentTarget.getAttribute("data-id"),
                        tokenData.token
                    );
                });

            const deleteBtn = document.createElement("button");
            deleteBtn.textContent = "DELETE";
            // deleteBtn.classList.add("delete");
            deleteBtn.classList.add("btn","btn-danger");

            deleteBtn.setAttribute("data-id", cat._id);

            buttonsContainer.append(editBtn, deleteBtn);
            card.append(buttonsContainer)

            // const all_delete_btn = document.querySelectorAll(".delete");
            
            // deleteBtn.forEach((btn) => {

                deleteBtn.addEventListener("click", (eve) => {

                    console.log("DELETE cat id:",eve.currentTarget.getAttribute("data-id"));
                    delete_by_id(
                        eve.currentTarget.getAttribute("data-id"),
                        tokenData.token,
                        "cat"
                    );
                });
            // });
        }

    });

};





async function edit_cat_by_id(id, token) {
  try {
    const response = await fetch(
      `http://localhost:8000/cat/${id}`,
      {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`, // see note below
        },
      }
    );

    if (!response.ok) {
      throw new Error(`Failed to get http://localhost:8000/cat/${id}`);
    }

    const cat = await response.json();


    console.log(`Get http://localhost:8000/cat/${id}  edit`);
    console.log(response);

    catTitleInput.value = cat.title;

    editCat.style.visibility = "visible";

    editCat.addEventListener("click", (e) => {
        e.preventDefault();

        editCat.style.visibility = "hidden";

    
        const token = JSON.parse(localStorage.getItem("token"));
        console.log(token);
    
        const catContent={
            userID:cat.userID,
            title:catTitleInput.value.trim(),
        };
    
    
        if(!token){
            console.log("No JWT token. Please log in");
        }
    
        fetch(`http://localhost:8000/cat/${id}`, {
            method: "PUT",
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
            alert("skelbimas Pakeistas!");
            location.reload();
            // getAllCats();
        })
        .catch((err) => console.error(err));

        // location.reload();

        catTitleInput.value = '';
    });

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

    getAllCats();

  } catch (err) {
    console.error("Error while DELETE:", err);
  }
};



export { getAllCats, displayCat, delete_by_id};
