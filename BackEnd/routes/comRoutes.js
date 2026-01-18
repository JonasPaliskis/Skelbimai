const express = require("express");
const router = express.Router();

const { 
    createCom, 
    getAllMyCom, 
    getAllAdCom, 
    getOneCom,
    getAllComs, 
    updateCom, 
    deleteCom /*, getAllMyAds, getAllCatAds, getOneAd, getAllAds, updateAd, deleteAd*/
} = require("../controllers/comControllers.js");
const { protect } = require("../middleware/authMiddleware.js");

router.route("/").post(protect, createCom).get(protect, getAllMyCom);
router.route("/advertisement/:adID").get(getAllAdCom);
router.route("/all").get(getAllComs);

// router.get("/:id", getOneAd);
router.route("/:id").get(getOneCom).put(protect, updateCom).delete(protect, deleteCom);

module.exports = router;