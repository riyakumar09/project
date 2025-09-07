const express = require("express");
const dotenv = require("dotenv");
const cors = require("cors");
const connectDB = require("./db/dbconfig");
const userRoutes = require("./Routes/userRoutes");
const userDetailsRoutes = require("./Routes/userDetailsRoutes");

dotenv.config();

const app = express();

connectDB();

// Middleware
app.use(express.json());
app.use(cors());

// Routes
app.use("/api/users", userRoutes);
app.use("/api/userdetails", userDetailsRoutes);

const PORT = process.env.PORT || 8006;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
