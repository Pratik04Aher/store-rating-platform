const express = require("express");
const cors = require("cors");
const pool = require("./config/db");

const authRoutes = require("./routes/authRoutes");

const app = express();
const testRoutes =
require("./routes/testRoutes");
const adminRoutes =
require("./routes/adminRoutes");
const storeRoutes =
require("./routes/storeRoutes");
const ratingRoutes =
require("./routes/ratingRoutes");
const ownerRoutes =
require("./routes/ownerRoutes");
app.use(cors());
app.use(express.json());
app.use("/api/auth", authRoutes);

app.use("/api/test", testRoutes);

app.use("/api/admin", adminRoutes);
app.use("/api/stores",storeRoutes);
app.use("/api/ratings", ratingRoutes);
app.use(
   "/api/owner",
   ownerRoutes
);
app.get("/", async (req, res) => {
    try {
        const result = await pool.query("SELECT NOW()");
        res.json(result.rows);
    }
    catch(err){
        console.log(err);
        res.status(500).send("Database Error");
    }
});


app.listen(5000, () => {
    console.log("Server running on port 5000");
});