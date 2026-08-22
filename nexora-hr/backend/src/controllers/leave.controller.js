const {
    createLeaveRequest,
    getMyLeaveRequests,
    getLeaveRequestById,
    getAllLeaveRequests,
    approveLeaveRequest,
    rejectLeaveRequest,
} = require("../services/leave.service");

module.exports = {
    createLeaveRequest,
    getMyLeaveRequests,
    getLeaveRequestById,
    getAllLeaveRequests,
    approveLeaveRequest,
    rejectLeaveRequest,
};