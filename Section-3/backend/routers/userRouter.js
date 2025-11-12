const express = require("express"); //req is the snippet for request

const Model = require("../models/userModel"); //Importing the user model

const router = express.Router(); //Creating a new router object

router.post("/add", (req, res) => {
  //Defining a route for the root URL of this router
  // res.send("Hello from User's Add Route");         //Sending a response when the root URL of this router is accessed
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
  //Defining a route for the '/getall' URL of this router
  res.send("Hello from User's getall route"); //Sending a response when the '/getall' URL of this router is accessed
});

router.get("/getbyid", (req, res) => {
  //Defining a route for the '/getbyid' URL of this router
  res.send("Hello from User's getbyid route"); //Sending a response when the '/getbyid' URL of this router is accessed
});

router.get("/delete", (req, res) => {
  //Defining a route for the '/delete' URL of this router
  res.send("Hello from User's Delete Route"); //Sending a response when the '/delete' URL of this router is accessed
});

router.get("/update", (req, res) => {
  //Defining a route for the '/update' URL of this router
  res.send("Hello from User's Update Route"); //Sending a response when the '/update' URL of this router is accessed
});

module.exports = router; //Exporting the router object to be used in other files
