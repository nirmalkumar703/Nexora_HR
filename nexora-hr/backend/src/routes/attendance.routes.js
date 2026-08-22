const express = require("express");

const {
  checkIn,
  checkOut,
  getTodayAttendance,
  getAttendanceHistory,
} = require("../controllers/attendance.controller");

const authenticate = require("../middleware/auth.middleware");

const router = express.Router();

router.post(
  "/check-in",
  authenticate,
  checkIn
);

router.post(
  "/check-out",
  authenticate,
  checkOut
);

router.get(
  "/today",
  authenticate,
  getTodayAttendance
);

router.get(
  "/history",
  authenticate,
  getAttendanceHistory
);

module.exports = router;
