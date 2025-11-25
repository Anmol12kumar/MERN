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
      res.status(500).json(err); //Handling any errors that occur during the save operation
      console.log(err);
    });
});

router.get("/getall", (req, res) => {
  Model.find() //Finding all user documents in the database
    .then((result) => {
      //Handling the successful find operation
      res.status(200).json(result); //Sending a JSON response with all user data
    })
    .catch((err) => {
      res.status(500).json(err); //Handling any errors that occur during the find operation
      console.log(err);
    });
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

router.get("/getbyprice/:price", (req, res) => {
  //Defining a route for the '/getbycity' URL of this router
  Model.find({ price: req.params.price }) //Finding user documents in the database that match the specified price
    .then((result) => {
      //Handling the successful find operation
      res.status(200).json(result); //Sending a JSON response with the matching user data
    })
    .catch((err) => {
      res.status(500).json(err); //Handling any errors that occur during the find operation
      console.log(err);
    });
});

router.delete("/delete/:id", (req, res) => {
  //Defining a route for the '/deletebyid' URL of this router
  Model.findByIdAndDelete(req.params.id) //Finding and deleting a user document by its ID
    .then((result) => {
      res.status(200).json(result); //Sending a JSON response confirming deletion
    })
    .catch((err) => {
      res.status(500).json(err); //Handling any errors that occur during the delete operation
      console.log(err);
    });
});

router.put("/update/:id", (req, res) => {
  //Defining a route for the '/updatebyid' URL of this router
  Model.findByIdAndUpdate(req.params.id, req.body, { new: true }) //Finding and updating a user document by its ID with the provided data
    .then((result) => {
      res.status(200).json(result); //Sending a JSON response with the updated user data
    })
    .catch((err) => {
      res.status(500).json(err); //Handling any errors that occur during the update operation
      console.log(err);
    });
});

router.get("/getbystock/:stock", (req, res) => {
  //Defining a route for the '/getbyid' URL of this router
  Model.find({ stock: req.params.stock }) //Finding user documents in the database that match the specified stock value
    .then((result) => {
      res.status(200).json(result);
    })
    .catch((err) => {
      res.status(500).json(err);
      console.log(err);
    });
});

module.exports = router;