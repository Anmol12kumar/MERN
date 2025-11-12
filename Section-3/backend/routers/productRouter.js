const express = require("express");

const Model = require("../models/productModel");

const router = express.Router();

router.post("/add", (req, res) => {
  // res.send("Hello from Product's Add Route");
  console.log(req.body);

  new Model(req.body)
    .save() //Saving the user data to the database
    .then((result) => {
      //Handling the successful save operation
      res.status(200).json(result); //Sending a JSON response with the saved user data
    })
    .catch((err) => {
      this.status(500).json(err); //Handling any errors that occur during the save operation
      console.log(err);
    });
});

router.get("/getall", (req, res) => {
  res.send("Hello from Product's getall route");
});

router.get("/getbyid", (req, res) => {
  res.send("Hello from Product's getbyid route");
});

router.get("/delete", (req, res) => {
  res.send("Hello from Product's Delete Route");
});

router.get("/update", (req, res) => {
  res.send("Hello from Product's Update Route");
});

module.exports = router;