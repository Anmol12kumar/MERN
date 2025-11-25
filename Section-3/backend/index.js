const cors = require('cors');                                    //Cross-Origin Resource Sharing middleware

const express = require('express');                              // Importing a package named 'packageName'

const UserRouter = require('./routers/userRouter');              // Importing the userRouter module
const ProductRouter = require('./routers/productRouter');        // Importing the productRouter module

const app = express();                                           // Creating an instance of the express application

const PORT = 5000;                                               // Defining the port number for the server to listen on

app.use(cors({                                                   // Enabling CORS for all routes
    origin: '*',                                                 // Allowing requests from any origin
}));                                                 

app.use(express.json());                                         // Middleware to parse JSON request bodies
app.use('/user', UserRouter);                                    // Using the userRouter for routes starting with '/user'
app.use('/product', ProductRouter);                              // Using the productRouter for routes starting with '/product'

// app.get('/' , (req, res) => {                                 // Defining a route for the root URL
// res.send("Hello from Backend");                               // Sending a response when the root URL is accessed
// });

// app.get('/add' , (req, res) => {                              // Defining a route for the '/about' URL
//     res.send("Hello from Add Route");                         // Sending a response when the '/about' URL is accessed
// });

// app.get('/getall' , (req, res) => {                           // Defining a route for the '/getall' URL
//     res.send("Hello from getall route")});                    // Creating an array of user objects

// app.get('/delete' , (req, res) => {                           // Defining a route for the '/delete' URL
//     res.send("Hello from Delete Route");                      // Sending a response when the '/delete' URL is accessed
// });

// app.get('/update' , (req, res) => {                           // Defining a route for the '/update' URL
//     res.send("Hello from Update Route");                      // Sending a response when the '/update' URL is accessed
// });

app.listen(PORT, () => {                                         // Starting the server and listening on the defined port
    console.log("Server is running on port -" + PORT);
});                       