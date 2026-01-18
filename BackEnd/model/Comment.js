const mongoose = require("mongoose");

const comSchema = new mongoose.Schema(
    {
        userID: {
            type: mongoose.Schema.Types.ObjectId,
            required: true,
            ref: "User",
        },
        adID: {
            type: mongoose.Schema.Types.ObjectId,
            // type: String,
            required: [ true, "Please add category"],

        },
        userName: {
            type: String,
            required: [ true, "Please add title"],
        }, 
        description: {
            type: String,
            required: [ true, "Please add description"],
        }, 
    },
    {
        timestamps: true,
    }
);

module.exports = mongoose.model("Comment", comSchema);