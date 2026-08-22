const express = require("express");

const {
  getMyProfile,
  updateMyProfile,
} = require("../controllers/employee.controller");

const authMiddleware = require("../middleware/auth.middleware");

const router = express.Router();

router.get(
  "/me",
  authMiddleware,
  getMyProfile
);

router.put(
  "/me",
  authMiddleware,
  updateMyProfile
);

module.exports = router;
