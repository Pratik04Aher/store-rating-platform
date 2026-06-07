const express = require("express");
const router = express.Router();

const authMiddleware =
require("../middleware/authMiddleware");

const adminMiddleware =
require("../middleware/adminMiddleware");

const {
 dashboard,
 addStore,
 getUsers
}
=
require("../controllers/adminController");

console.log("authMiddleware =", authMiddleware);
console.log("adminMiddleware =", adminMiddleware);
console.log("dashboard =", dashboard);
console.log("addStore =", addStore);

router.get(
    "/dashboard",
    authMiddleware,
    adminMiddleware,
    dashboard
);

router.post(
    "/store",
    authMiddleware,
    adminMiddleware,
    addStore
);

router.get(
    "/users",
    authMiddleware,
    adminMiddleware,
    getUsers
);

module.exports = router;