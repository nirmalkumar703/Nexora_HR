const pool = require("../config/database");

async function getEmployeeId(userId) {
    const result = await pool.query(
        `SELECT id
         FROM employees
         WHERE user_id = $1`, [userId]
    );

    if (result.rows.length === 0) {
        throw new Error("Employee profile not found");
    }

    return result.rows[0].id;
}


// =====================================================
// EMPLOYEE: CREATE LEAVE REQUEST
// =====================================================

async function createLeaveRequest(req, res) {
    try {
        const employeeId = await getEmployeeId(req.user.id);

        const {
            leave_type,
            start_date,
            end_date,
            remarks,
        } = req.body;

        if (!leave_type || !start_date || !end_date) {
            return res.status(400).json({
                success: false,
                message: "Leave type, start date, and end date are required",
            });
        }

        const validLeaveTypes = [
            "Paid",
            "Sick",
            "Unpaid",
        ];

        if (!validLeaveTypes.includes(leave_type)) {
            return res.status(400).json({
                success: false,
                message: "Invalid leave type. Use Paid, Sick, or Unpaid",
            });
        }

        if (end_date < start_date) {
            return res.status(400).json({
                success: false,
                message: "End date cannot be before start date",
            });
        }

        const result = await pool.query(
            `INSERT INTO leave_requests
            (
                employee_id,
                leave_type,
                start_date,
                end_date,
                remarks
            )
            VALUES ($1, $2, $3, $4, $5)
            RETURNING
                id,
                employee_id,
                leave_type,
                start_date,
                end_date,
                remarks,
                status,
                hr_comment,
                created_at,
                updated_at`, [
                employeeId,
                leave_type,
                start_date,
                end_date,
                remarks || null,
            ]
        );

        return res.status(201).json({
            success: true,
            message: "Leave request submitted successfully",
            data: result.rows[0],
        });
    } catch (error) {
        console.error(
            "Create leave request error:",
            error
        );

        return res.status(500).json({
            success: false,
            message: "Failed to submit leave request",
        });
    }
}


// =====================================================
// EMPLOYEE: GET OWN LEAVE REQUESTS
// =====================================================

async function getMyLeaveRequests(req, res) {
    try {
        const employeeId = await getEmployeeId(req.user.id);

        const result = await pool.query(
            `SELECT
                id,
                leave_type,
                start_date,
                end_date,
                remarks,
                status,
                hr_comment,
                created_at,
                updated_at
             FROM leave_requests
             WHERE employee_id = $1
             ORDER BY created_at DESC`, [employeeId]
        );

        return res.status(200).json({
            success: true,
            message: "Leave requests retrieved successfully",
            data: result.rows,
        });
    } catch (error) {
        console.error(
            "Get leave requests error:",
            error
        );

        return res.status(500).json({
            success: false,
            message: "Failed to retrieve leave requests",
        });
    }
}


// =====================================================
// EMPLOYEE: GET ONE LEAVE REQUEST
// =====================================================

async function getLeaveRequestById(req, res) {
    try {
        const employeeId = await getEmployeeId(req.user.id);
        const { id } = req.params;

        const result = await pool.query(
            `SELECT
                id,
                leave_type,
                start_date,
                end_date,
                remarks,
                status,
                hr_comment,
                created_at,
                updated_at
             FROM leave_requests
             WHERE id = $1
             AND employee_id = $2`, [id, employeeId]
        );

        if (result.rows.length === 0) {
            return res.status(404).json({
                success: false,
                message: "Leave request not found",
            });
        }

        return res.status(200).json({
            success: true,
            message: "Leave request retrieved successfully",
            data: result.rows[0],
        });
    } catch (error) {
        console.error(
            "Get leave request error:",
            error
        );

        return res.status(500).json({
            success: false,
            message: "Failed to retrieve leave request",
        });
    }
}


// =====================================================
// HR: GET ALL LEAVE REQUESTS
// =====================================================

async function getAllLeaveRequests(req, res) {
    try {
        const result = await pool.query(
            `SELECT
                lr.id,
                lr.leave_type,
                lr.start_date,
                lr.end_date,
                lr.remarks,
                lr.status,
                lr.hr_comment,
                lr.created_at,
                lr.updated_at,

                e.id AS employee_id,
                e.full_name,
                e.department,
                e.designation,

                u.employee_id AS employee_code,
                u.email

             FROM leave_requests lr

             INNER JOIN employees e
                ON e.id = lr.employee_id

             INNER JOIN users u
                ON u.id = e.user_id

             ORDER BY
                CASE
                    WHEN lr.status = 'Pending' THEN 0
                    ELSE 1
                END,
                lr.created_at DESC`
        );

        return res.status(200).json({
            success: true,
            message: "All leave requests retrieved successfully",
            data: result.rows,
        });
    } catch (error) {
        console.error(
            "Get all leave requests error:",
            error
        );

        return res.status(500).json({
            success: false,
            message: "Failed to retrieve leave requests",
        });
    }
}


// =====================================================
// HR: APPROVE LEAVE REQUEST
// =====================================================

async function approveLeaveRequest(req, res) {
    try {
        const { id } = req.params;

        const existing = await pool.query(
            `SELECT
                id,
                status
             FROM leave_requests
             WHERE id = $1`, [id]
        );

        if (existing.rows.length === 0) {
            return res.status(404).json({
                success: false,
                message: "Leave request not found",
            });
        }

        if (existing.rows[0].status !== "Pending") {
            return res.status(409).json({
                success: false,
                message: "Only pending leave requests can be approved",
            });
        }

        const result = await pool.query(
            `UPDATE leave_requests
             SET
                status = 'Approved',
                hr_comment = NULL,
                updated_at = NOW()
             WHERE id = $1
             RETURNING
                id,
                employee_id,
                leave_type,
                start_date,
                end_date,
                remarks,
                status,
                hr_comment,
                created_at,
                updated_at`, [id]
        );

        return res.status(200).json({
            success: true,
            message: "Leave request approved successfully",
            data: result.rows[0],
        });
    } catch (error) {
        console.error(
            "Approve leave request error:",
            error
        );

        return res.status(500).json({
            success: false,
            message: "Failed to approve leave request",
        });
    }
}


// =====================================================
// HR: REJECT LEAVE REQUEST
// =====================================================

async function rejectLeaveRequest(req, res) {
    try {
        const { id } = req.params;
        const { hr_comment } = req.body;

        const existing = await pool.query(
            `SELECT
                id,
                status
             FROM leave_requests
             WHERE id = $1`, [id]
        );

        if (existing.rows.length === 0) {
            return res.status(404).json({
                success: false,
                message: "Leave request not found",
            });
        }

        if (existing.rows[0].status !== "Pending") {
            return res.status(409).json({
                success: false,
                message: "Only pending leave requests can be rejected",
            });
        }

        if (!hr_comment ||
            !hr_comment.trim()
        ) {
            return res.status(400).json({
                success: false,
                message: "HR comment is required when rejecting a leave request",
            });
        }

        const result = await pool.query(
            `UPDATE leave_requests
             SET
                status = 'Rejected',
                hr_comment = $2,
                updated_at = NOW()
             WHERE id = $1
             RETURNING
                id,
                employee_id,
                leave_type,
                start_date,
                end_date,
                remarks,
                status,
                hr_comment,
                created_at,
                updated_at`, [
                id,
                hr_comment.trim(),
            ]
        );

        return res.status(200).json({
            success: true,
            message: "Leave request rejected successfully",
            data: result.rows[0],
        });
    } catch (error) {
        console.error(
            "Reject leave request error:",
            error
        );

        return res.status(500).json({
            success: false,
            message: "Failed to reject leave request",
        });
    }
}


module.exports = {
    createLeaveRequest,
    getMyLeaveRequests,
    getLeaveRequestById,
    getAllLeaveRequests,
    approveLeaveRequest,
    rejectLeaveRequest,
};