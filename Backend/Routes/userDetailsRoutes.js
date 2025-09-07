const express = require("express");
const router = express.Router();
const userDetailsController = require("../controller/userDetailsController");

router.get("/all", userDetailsController.getAllUsers);
router.get("/:id", userDetailsController.getUserById);
router.post("/pst", userDetailsController.addUser);
router.put("/edit/:id", userDetailsController.updateUser);
router.delete("/del/:id", userDetailsController.deleteUser);

module.exports = router;
