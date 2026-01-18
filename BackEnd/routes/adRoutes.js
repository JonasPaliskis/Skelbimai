const express = require("express");
const router = express.Router();

const { 
    createAd, 
    getAllMyAds,
    getAllCatAds,
    getOneAd,
    getAllAds,
    updateAd,
    deleteAd 
    } = require("../controllers/adControllers.js");
const { protect } = require("../middleware/authMiddleware.js");

router.route("/").post(protect, createAd).get(protect, getAllMyAds);
router.route("/category/:catID").get(getAllCatAds);
router.route("/all").get(getAllAds);

// router.get("/:id", getOneAd);
router.route("/:id").get(getOneAd).put(protect, updateAd).delete(protect, deleteAd);

module.exports = router;