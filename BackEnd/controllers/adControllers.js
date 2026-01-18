const asyncHandler = require("express-async-handler");
const Ad = require("../model/Ad.js");
// console.log(Ad);


// Create ad
// POST
// @route /ads/create
// PRIVITE owner, admin

const createAd = asyncHandler(
    async(req, res) => {
        const {title, description, price} = req.body;

        if(!req.body.title || !req.body.description || !req.body.price ) {
            res.status(400);
            throw new Error("Please fill require fields");
        }

        const ad = await Ad.create({
            title: req.body.title,
            description: req.body.description,
            price: req.body.price,
            userName: req.body.userName,
            catID: req.body.catID,
            userID: req.user.id,
        });
        res.status(200).json(ad);
    }
);

// get all my ads
// GET
// @route /ads
const getAllMyAds = asyncHandler(async(req, res) => {
    const ads = await Ad.find({ userID: req.user.id });

    res.status(200).json(ads);
});

// get all Category ads
// GET
// @route /ads
const getAllCatAds = asyncHandler(async(req, res) => {

    let { catID } = req.params;

    catID = catID.trim();

    const ads = await Ad.find({catID: catID});

    res.status(200).json(ads);
});



// get one ad
// GET
// @route /ads/:id
// PRIVATE


const getOneAd = asyncHandler(async (req, res) => {

    let { id } = req.params;

    id = id.trim();

    console.log("Got ID:", JSON.stringify(id));
    const ad = await Ad.findById(id);

    if (!ad) {
        res.status(404);
        throw new Error("Ad not found");
    }

    res.status(200).json(ad);

    // ----------------------------------------------------
    
});

// get all ads
// GET
// @route /ads/all
// PUBLIC

const getAllAds = asyncHandler( async (req, res) => {
    const allAds = await Ad.find({});
    res.status(200).json(allAds);

    }

);

// Update ads
// Put
// @route /ads/:id
// PRIVATE
const updateAd = asyncHandler( async(req, res) => {

    let { id } = req.params;

    id = id.trim();

    const ad = await Ad.findById(id);

    if(!ad){
        res.status(404);
        throw new Error("Ad not found");
    }

    if(!req.user){
        res.status(404);
        throw new Error("User not found");
    }

    if(ad.userID.toString() !== req.user.id && req.user.role !== "admin") {
        res.status(401);
        throw new Error("User not authorized");

    }

    if(req.user.role === "admin" || ad.userID.toString() === req.user.id){
        console.log("-------------------------------------Updating Ad");
        const updateAd = await Ad.findByIdAndUpdate(req.params.id, req.body, {
            new: true,
            runValidators: true,

        });

        console.log("-------------------------------------Updating Ad");

        res.status(200).json(updateAd);
    }
});


// DELETE ads
// DELETE
// @route /ads/:id
// PRIVATE
const deleteAd = asyncHandler( async(req, res) => {

    let { id } = req.params;

    id = id.trim();

    const ad = await Ad.findById(id);

    if(!ad){
        res.status(404);
        throw new Error("Ad not found");
    }

    if(!req.user){
        res.status(404);
        throw new Error("User not found");
    }

    if(ad.userID.toString() !== req.user.id && req.user.role !== "admin") {
        res.status(401);
        throw new Error("User not authorized");

    }

    await Ad.findByIdAndDelete(req.params.id);


        res.status(200).json({id: req.params.id});
});


module.exports = { createAd, getAllMyAds, getAllCatAds, getOneAd, getAllAds, updateAd, deleteAd};
