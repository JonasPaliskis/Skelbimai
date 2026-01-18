const asyncHandler = require("express-async-handler");
const Category = require("../model/Category.js");
// console.log(Ad);


// Create category
// POST
// @route /cat/create
// PRIVITE admin

const createCat = asyncHandler(
    async(req, res) => {
        // const {title, description, price} = req.body;

        if(!req.body.title) {
            res.status(400);
            throw new Error("Please add require title");
        }

        const category = await Category.create({
            title:  req.body.title,
            userID: req.user.id,
        });
        res.status(200).json(category);
    }
);

// get one category
// GET
// @route /cat/:id
// Public


const getOneCat = asyncHandler(async (req, res) => {

    let { id } = req.params;

    id = id.trim();

    console.log("Get One Category ID:", JSON.stringify(id));

    // if (!mongoose.Types.ObjectId.isValid(id)) {
    //     res.status(400);
    //     throw new Error("Invalid cat ID");
    // }

    const category = await Category.findById(id);

    if (!category) {
        res.status(404);
        throw new Error("category not found");
    }

    res.status(200).json(category);

    // ----------------------------------------------------
    
});

// get all cat
// GET
// @route /cat/all
// PUBLIC

const getAllCat = asyncHandler( async (req, res) => {
    const allCat = await Category.find({});
    res.status(200).json(allCat);

    }

);

// Update cat
// Put
// @route /cat/:id
// PRIVATE
const updateCat = asyncHandler( async(req, res) => {
    
    let { id } = req.params;
    id = id.trim();  
    const category = await Category.findById(id);

    if(!category){
        res.status(404);
        throw new Error("Category not found");
    }

    if(!req.user){
        res.status(404);
        throw new Error("User not found");
    }

    if(req.user.role !== "admin") {
        res.status(401);
        throw new Error("User not authorized");

    }

    if(req.user.role === "admin"){
        let { id } = req.params;
        id = id.trim();
        const updateCat = await Category.findByIdAndUpdate(id, req.body, {
            new: true,
        });


        res.status(200).json(updateCat);
    }
});


// DELETE cat
// DELETE
// @route /cat/:id
// PRIVATE admin
const deleteCat = asyncHandler( async(req, res) => {

    let { id } = req.params;

    id = id.trim();

    const category = await Category.findById(id);
    
    if(!category){
        res.status(404);
        throw new Error("Category not found");
    }

    if(!req.user){
        res.status(404);
        throw new Error("User not found");
    }

    if(req.user.role !== "admin") {
        res.status(401);
        throw new Error("User not authorized");

    }

    await Category.findByIdAndDelete(req.params.id);


        res.status(200).json({id: req.params.id});
    

});


module.exports = { 
    createCat,
    getAllCat,
    getOneCat,
    updateCat,
    deleteCat
};
