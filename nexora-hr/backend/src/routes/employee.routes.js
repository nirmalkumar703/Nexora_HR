const express = require("express");

const {
    getMyProfile,
    updateMyProfile,
    getAllEmployees,
    getEmployeeById,
    updateEmployee,
    updateEmployeeStatus,
} = require("../controllers/employee.controller");

const authenticate = require("../middleware/auth.middleware");
const authorize = require("../middleware/role.middleware");

const router = express.Router();


// =====================================================
// CURRENT USER
// =====================================================

router.get(
    "/me",
    authenticate,
    getMyProfile
);

router.put(
    "/me",
    authenticate,
    updateMyProfile
);


// =====================================================
// HR EMPLOYEE MANAGEMENT
// IMPORTANT: /me MUST COME BEFORE /:id
// =====================================================

router.get(
    "/",
    authenticate,
    authorize("HR"),
    getAllEmployees
);

router.get(
    "/:id",
    authenticate,
    authorize("HR"),
    getEmployeeById
);

router.put(
    "/:id",
    authenticate,
    authorize("HR"),
    updateEmployee
);

router.patch(
    "/:id/status",
    authenticate,
    authorize("HR"),
    updateEmployeeStatus
);


module.exports = router;