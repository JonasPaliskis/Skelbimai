// const catSelect = document.getElementById("categorySelect");


async function getAllAdComs(adID) {
    // const tokenData = JSON.parse(localStorage.getItem("token")).username;

    fetch(`http://localhost:8000/com/advertisement/${adID}`, {
        method: "GET",
        headers: {"Content-Type": "application/json"},
    })
    .then(res => {
        if(!res.ok){
            throw new Error(`Server responded with status ${res.stauts}`);
        }
        return res.json();
    })
    .then((coms) => { 

        const tokenData = JSON.parse(localStorage.getItem("token"));
        const loggedInUserId = tokenData ? tokenData._id : null;

        console.log(coms);

        const comments_div = document.getElementById(`Comments_${adID}`);
        comments_div.innerHTML = '';

        coms.forEach(com => {
            

            displayCom(com, comments_div);

        });

    })
    .catch((err) => console.error(err));
};
// getAllAdComs();

const displayCom = (com, comments_div) => {
    


    // adsContainer.innerHTML = "";

    const tokenData = JSON.parse(localStorage.getItem("token"));
    console.log("tokenData: ", tokenData);

        const loggedInUserId = tokenData ? tokenData._id : null;
        console.log(loggedInUserId);
        
        const comments_div_div = document.createElement("div");

        const userName = document.createElement("h4");
        userName.textContent = com.userName;
        console.log(com);

        const description = document.createElement("p");
        description.textContent = com.description;

        comments_div_div.append(userName,description);
        comments_div.append(comments_div_div);

        if(tokenData){

            if(loggedInUserId && loggedInUserId.toString() === com.userID.toString() || tokenData.role === 'admin'){
                const buttonsContainer = document.createElement("div");
                buttonsContainer.setAttribute("class", "comButtonsContainer");

                const editBtn = document.createElement("button");
                editBtn.textContent = "EDIT";
                editBtn.classList.add("edit");
                editBtn.classList.add("btn","btn-warning");

                editBtn.setAttribute("data-id", com._id);



                    editBtn.addEventListener("click", (eve) => {

                    
                        console.log("Edit ad id:",eve.currentTarget.getAttribute("data-id"));
                        edit_com_by_id(
                            eve.currentTarget.getAttribute("data-id"),
                            tokenData.token
                        );
                    });

                const deleteBtn = document.createElement("button");
                deleteBtn.textContent = "DELETE";
                deleteBtn.classList.add("delete")
                deleteBtn.classList.add("btn","btn-danger");

                deleteBtn.setAttribute("data-id", com._id);

                buttonsContainer.append(editBtn, deleteBtn);
                comments_div_div.append(buttonsContainer);

                    deleteBtn.addEventListener("click", (eve) => {

                        console.log("DELETE commmet id:",eve.currentTarget.getAttribute("data-id"));
                        delete_by_id(
                            eve.currentTarget.getAttribute("data-id"),
                            tokenData.token,
                            "com"
                        );
                    });
            }
        }
        
    };

export {getAllAdComs};