const express = require("express");
const router = express.Router();

const userCon = require("../controller/userController");

router.post("/", userCon.saveUser);
router.get("/", userCon.getAllUser);
router.get("/:id", userCon.getUserById);
router.put("/:id", userCon.updateUser);
router.delete("/:id", userCon.deleteUser);

module.exports = router;