const mongoose = require("mongoose");

const adSchema = new mongoose.Schema(
    {
        userID: {
            type: mongoose.Schema.Types.ObjectId,
            required: true,
            ref: "User",
        },
        catID: {
            type: mongoose.Schema.Types.ObjectId,
            // type: String,
            required: [ true, "Please add category"],

        },
        userName: {
            type: String,
            required: [ true, "Please add title"],
        }, 
        title: {
            type: String,
            required: [ true, "Please add title"],
        },
        description: {
            type: String,
            required: [ true, "Please add description"],
        }, 
        price: {
            type: Number,
            required: [ true, "Please add price, Euro"],
        },
        // category: {
        //     type: String,
        //     required: true,
        // },
    },
    {
        timestamps: true,
    }
);

module.exports = mongoose.model("Ad", adSchema);