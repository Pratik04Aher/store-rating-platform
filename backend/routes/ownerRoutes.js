const express = require("express");
const router = express.Router();

const authMiddleware =
require("../middleware/authMiddleware");

const {
 ownerDashboard
}
=
require("../controllers/ownerController");

router.get(
    "/dashboard",
    authMiddleware,
    ownerDashboard
);

module.exports=router;