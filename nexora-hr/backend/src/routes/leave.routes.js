const express = require("express");

const {
    createLeaveRequest,
    getMyLeaveRequests,
    getLeaveRequestById,
    getAllLeaveRequests,
    approveLeaveRequest,
    rejectLeaveRequest,
} = require("../controllers/leave.controller");

const authenticate = require("../middleware/auth.middleware");
const authorize = require("../middleware/role.middleware");

const router = express.Router();


// =====================================================
// EMPLOYEE ROUTES
// =====================================================

router.post(
    "/",
    authenticate,
    createLeaveRequest
);

router.get(
    "/",
    authenticate,
    getMyLeaveRequests
);


// =====================================================
// HR ROUTES
// IMPORTANT: /all MUST COME BEFORE /:id
// =====================================================

router.get(
    "/all",
    authenticate,
    authorize("HR"),
    getAllLeaveRequests
);


// =====================================================
// EMPLOYEE: SINGLE REQUEST
// =====================================================

router.get(
    "/:id",
    authenticate,
    getLeaveRequestById
);


// =====================================================
// HR: APPROVE / REJECT
// =====================================================

router.put(
    "/:id/approve",
    authenticate,
    authorize("HR"),
    approveLeaveRequest
);

router.put(
    "/:id/reject",
    authenticate,
    authorize("HR"),
    rejectLeaveRequest
);


module.exports = router;