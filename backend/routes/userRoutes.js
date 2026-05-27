const express = require("express");

const router = express.Router();

const {
  getUsers,
  addUser,
  loginUser,
  registerUser
} = require("../controllers/userController");

router.get("/", getUsers);
router.post("/", addUser);
router.post("/login", loginUser);
router.post("/register", registerUser);

module.exports = router;