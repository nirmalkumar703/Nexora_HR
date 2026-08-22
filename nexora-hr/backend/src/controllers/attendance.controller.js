const pool = require("../config/database");

function getIndiaDate() {
    return new Intl.DateTimeFormat("en-CA", {
        timeZone: "Asia/Kolkata",
    }).format(new Date());
}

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

async function checkIn(req, res) {
    try {
        const employeeId = await getEmployeeId(req.user.id);
        const attendanceDate = getIndiaDate();

        const existing = await pool.query(
            `SELECT id, check_in, check_out, status
       FROM attendance
       WHERE employee_id = $1
       AND attendance_date = $2`, [employeeId, attendanceDate]
        );

        if (existing.rows.length > 0) {
            const attendance = existing.rows[0];

            if (attendance.check_in) {
                return res.status(409).json({
                    success: false,
                    message: "You have already checked in today",
                    data: attendance,
                });
            }

            const result = await pool.query(
                `UPDATE attendance
         SET check_in = NOW(),
             status = 'Present'
         WHERE id = $1
         RETURNING *`, [attendance.id]
            );

            return res.status(200).json({
                success: true,
                message: "Check-in successful",
                data: result.rows[0],
            });
        }

        const result = await pool.query(
            `INSERT INTO attendance
       (
         employee_id,
         attendance_date,
         check_in,
         status
       )
       VALUES ($1, $2, NOW(), 'Present')
       RETURNING *`, [employeeId, attendanceDate]
        );

        return res.status(201).json({
            success: true,
            message: "Check-in successful",
            data: result.rows[0],
        });
    } catch (error) {
        console.error("Check-in error:", error);

        return res.status(500).json({
            success: false,
            message: "Failed to check in",
        });
    }
}

async function checkOut(req, res) {
    try {
        const employeeId = await getEmployeeId(req.user.id);
        const attendanceDate = getIndiaDate();

        const existing = await pool.query(
            `SELECT *
       FROM attendance
       WHERE employee_id = $1
       AND attendance_date = $2`, [employeeId, attendanceDate]
        );

        if (existing.rows.length === 0) {
            return res.status(404).json({
                success: false,
                message: "You have not checked in today",
            });
        }

        const attendance = existing.rows[0];

        if (!attendance.check_in) {
            return res.status(400).json({
                success: false,
                message: "You must check in before checking out",
            });
        }

        if (attendance.check_out) {
            return res.status(409).json({
                success: false,
                message: "You have already checked out today",
                data: attendance,
            });
        }

        const result = await pool.query(
            `UPDATE attendance
       SET check_out = NOW()
       WHERE id = $1
       RETURNING *`, [attendance.id]
        );

        return res.status(200).json({
            success: true,
            message: "Check-out successful",
            data: result.rows[0],
        });
    } catch (error) {
        console.error("Check-out error:", error);

        return res.status(500).json({
            success: false,
            message: "Failed to check out",
        });
    }
}

async function getTodayAttendance(req, res) {
    try {
        const employeeId = await getEmployeeId(req.user.id);
        const attendanceDate = getIndiaDate();

        const result = await pool.query(
            `SELECT
         id,
         attendance_date,
         check_in,
         check_out,
         status
       FROM attendance
       WHERE employee_id = $1
       AND attendance_date = $2`, [employeeId, attendanceDate]
        );

        if (result.rows.length === 0) {
            return res.status(200).json({
                success: true,
                message: "No attendance record for today",
                data: null,
            });
        }

        return res.status(200).json({
            success: true,
            message: "Today's attendance retrieved successfully",
            data: result.rows[0],
        });
    } catch (error) {
        console.error("Get today's attendance error:", error);

        return res.status(500).json({
            success: false,
            message: "Failed to retrieve today's attendance",
        });
    }
}

async function getAttendanceHistory(req, res) {
    try {
        const employeeId = await getEmployeeId(req.user.id);

        const result = await pool.query(
            `SELECT
         id,
         attendance_date,
         check_in,
         check_out,
         status
       FROM attendance
       WHERE employee_id = $1
       ORDER BY attendance_date DESC`, [employeeId]
        );

        return res.status(200).json({
            success: true,
            message: "Attendance history retrieved successfully",
            data: result.rows,
        });
    } catch (error) {
        console.error("Get attendance history error:", error);

        return res.status(500).json({
            success: false,
            message: "Failed to retrieve attendance history",
        });
    }
}

module.exports = {
    checkIn,
    checkOut,
    getTodayAttendance,
    getAttendanceHistory,
};