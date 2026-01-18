
const express = require("express");
const dotenv = require("dotenv");
const cors   = require("cors");

const connectDB = require("./config/db.js");
const userRouter = require("./routes/userRoutes.js");
const adsRouter = require("./routes/adRoutes.js");
const catRouter = require("./routes/catRoutes.js");
const comRouter = require("./routes/comRoutes.js");

const errorHandler = require("./middleware/errorHandler.js");


dotenv.config();       //--------MUST BE ON TOP

const app = express();
const port = `${process.env.PORT}`;


connectDB();
app.use(express.json());
app.use(cors());
app.use(express.urlencoded({extended: true}));
app.use(errorHandler);


// ROUTES:
app.use("/users", userRouter);  //  http://localhost:8000/users/register
app.use("/ads", adsRouter);     //  http://localhost:8000/ads
app.use("/cat", catRouter);     //  http://localhost:8000/cat
app.use("/com", comRouter);     //  http://localhost:8000/cat



app.listen(port, () => console.log(`Server is running on port ${port}`));