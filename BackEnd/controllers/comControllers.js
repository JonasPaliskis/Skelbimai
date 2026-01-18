const asyncHandler = require("express-async-handler");
const Comment = require("../model/Comment.js");
// console.log(Ad);


// Create Comment
// POST
// @route /com/create
// PRIVITE owner, admin

const createCom = asyncHandler(
    async(req, res) => {
        // const {title, description, price} = req.body;

        if(!req.body.description){
            res.status(400);
            throw new Error("Please fill require fields");
        }

        const com = await Comment.create({
            description: req.body.description,
            userName: req.body.userName,
            adID: req.body.adID,
            userID: req.user.id,
        });
        res.status(200).json(com);
    }
);

// get all my coms
// GET
// @route /com
const getAllMyCom = asyncHandler(async(req, res) => {
    const com = await Comment.find({ userID: req.user.id });

    res.status(200).json(com);
});

// // get all Ad's Comments
// // GET
// // @route /com/ad/:adID
const getAllAdCom = asyncHandler(async(req, res) => {

    let { adID } = req.params;

    adID = adID.trim();

    const com = await Comment.find({adID: adID});

    res.status(200).json(com);
});



// // get one ad
// // GET
// // @route /ads/:id
// // PRIVATE


const getOneCom = asyncHandler(async (req, res) => {

    let { id } = req.params;

    id = id.trim();

    console.log("Got ID:", JSON.stringify(id));
    const com = await Comment.findById(id);

    if (!com) {
        res.status(404);
        throw new Error("Comment not found");
    }

    res.status(200).json(com);

    // ----------------------------------------------------
    
});

// // get all Comment
// // GET
// // @route /com/all
// // PUBLIC

const getAllComs = asyncHandler( async (req, res) => {
    const allComs = await Comment.find({});
    res.status(200).json(allComs);

    }

);

// // Update Comment
// // Put
// // @route /com/:id
// // PRIVATE
const updateCom = asyncHandler( async(req, res) => {

    let { id } = req.params;

    id = id.trim();

    const com = await Comment.findById(id);

    if(!com){
        res.status(404);
        throw new Error("Comment not found");
    }

    if(!req.user){
        res.status(404);
        throw new Error("User not found");
    }

    if(com.userID.toString() !== req.user.id && req.user.role !== "admin") {
        res.status(401);
        throw new Error("User not authorized");

    }

    if(req.user.role === "admin" || com.userID.toString() === req.user.id){
        console.log("-------------------------------------Updating Comment");
        const updateCom = await Comment.findByIdAndUpdate(req.params.id, req.body, {
            new: true,
            runValidators: true,

        });

        console.log("-------------------------------------Updating Comment");

        res.status(200).json(updateCom);
    }
});


// // DELETE comment
// // DELETE
// // @route /com/:id
// // PRIVATE
const deleteCom = asyncHandler( async(req, res) => {

    let { id } = req.params;

    id = id.trim();

    const com = await Comment.findById(id);

    if(!com){
        res.status(404);
        throw new Error("Comment not found");
    }

    if(!req.user){
        res.status(404);
        throw new Error("User not found");
    }

    if(com.userID.toString() !== req.user.id && req.user.role !== "admin") {
        res.status(401);
        throw new Error("User not authorized");

    }

    await Comment.findByIdAndDelete(req.params.id);


        res.status(200).json({id: req.params.id});
});


module.exports = { 
    createCom, 
    getAllMyCom, 
    getAllAdCom, 
    getOneCom,
    getAllComs, 
    updateCom, 
    deleteCom /*, getAllMyAds, getAllCatAds, getOneAd, getAllAds, updateAd, deleteAd*/
};
