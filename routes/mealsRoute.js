const express = require("express");
const router = express.Router();
const Meal = require('../models/mealModel') ;


router.get("/getallmeals", async(req, res) => {

    try {
        const meals = await Meal.find({}) 
        res.send(meals)
    } catch (error) {
        return res.status(400).json({message : error})
    }

});

module.exports = router;