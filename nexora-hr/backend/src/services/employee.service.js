const pool = require("../config/database");


// =====================================================
// EMPLOYEE: GET MY PROFILE
// =====================================================

async function getMyProfile(req, res) {
    try {
        const result = await pool.query(
            `SELECT
                u.id,
                u.employee_id,
                u.email,
                u.role,
                u.email_verified,
                e.full_name,
                e.phone,
                e.address,
                e.department,
                e.designation,
                e.joining_date,
                e.profile_picture,
                e.status
             FROM users u
             LEFT JOIN employees e
                ON e.user_id = u.id
             WHERE u.id = $1`, [req.user.id]
        );

        if (result.rows.length === 0) {
            return res.status(404).json({
                success: false,
                message: "Employee profile not found",
            });
        }

        return res.status(200).json({
            success: true,
            message: "Employee profile retrieved successfully",
            data: result.rows[0],
        });
    } catch (error) {
        console.error("Get employee profile error:", error);

        return res.status(500).json({
            success: false,
            message: "Failed to retrieve employee profile",
        });
    }
}


// =====================================================
// EMPLOYEE: UPDATE MY PROFILE
// =====================================================

async function updateMyProfile(req, res) {
    try {
        const {
            full_name,
            phone,
            address,
            profile_picture,
        } = req.body;

        const result = await pool.query(
            `UPDATE employees
             SET
                full_name = COALESCE($1, full_name),
                phone = COALESCE($2, phone),
                address = COALESCE($3, address),
                profile_picture = COALESCE($4, profile_picture),
                updated_at = NOW()
             WHERE user_id = $5
             RETURNING
                id,
                user_id,
                full_name,
                phone,
                address,
                department,
                designation,
                joining_date,
                profile_picture,
                status`, [
                full_name,
                phone,
                address,
                profile_picture,
                req.user.id,
            ]
        );

        if (result.rows.length === 0) {
            return res.status(404).json({
                success: false,
                message: "Employee profile not found",
            });
        }

        return res.status(200).json({
            success: true,
            message: "Employee profile updated successfully",
            data: result.rows[0],
        });
    } catch (error) {
        console.error("Update employee profile error:", error);

        return res.status(500).json({
            success: false,
            message: "Failed to update employee profile",
        });
    }
}


// =====================================================
// HR: GET ALL EMPLOYEES
// =====================================================

async function getAllEmployees(req, res) {
    try {
        const result = await pool.query(
            `SELECT
                e.id,
                u.id AS user_id,
                u.employee_id,
                u.email,
                u.role,
                u.email_verified,

                e.full_name,
                e.phone,
                e.address,
                e.department,
                e.designation,
                e.joining_date,
                e.profile_picture,
                e.documents,
                e.status,

                e.created_at,
                e.updated_at

             FROM employees e

             INNER JOIN users u
                ON u.id = e.user_id

             ORDER BY e.created_at DESC`
        );

        return res.status(200).json({
            success: true,
            message: "Employees retrieved successfully",
            data: result.rows,
        });
    } catch (error) {
        console.error("Get all employees error:", error);

        return res.status(500).json({
            success: false,
            message: "Failed to retrieve employees",
        });
    }
}


// =====================================================
// HR: GET EMPLOYEE BY ID
// =====================================================

async function getEmployeeById(req, res) {
    try {
        const { id } = req.params;

        const result = await pool.query(
            `SELECT
                e.id,
                u.id AS user_id,
                u.employee_id,
                u.email,
                u.role,
                u.email_verified,

                e.full_name,
                e.phone,
                e.address,
                e.department,
                e.designation,
                e.joining_date,
                e.profile_picture,
                e.documents,
                e.status,

                e.created_at,
                e.updated_at

             FROM employees e

             INNER JOIN users u
                ON u.id = e.user_id

             WHERE e.id = $1`, [id]
        );

        if (result.rows.length === 0) {
            return res.status(404).json({
                success: false,
                message: "Employee not found",
            });
        }

        return res.status(200).json({
            success: true,
            message: "Employee retrieved successfully",
            data: result.rows[0],
        });
    } catch (error) {
        console.error("Get employee by ID error:", error);

        return res.status(500).json({
            success: false,
            message: "Failed to retrieve employee",
        });
    }
}


// =====================================================
// HR: UPDATE EMPLOYEE
// =====================================================

async function updateEmployee(req, res) {
    const client = await pool.connect();

    try {
        const { id } = req.params;

        const {
            full_name,
            phone,
            address,
            department,
            designation,
            joining_date,
            profile_picture,
        } = req.body;

        await client.query("BEGIN");

        const employeeResult = await client.query(
            `UPDATE employees
             SET
                full_name = COALESCE($1, full_name),
                phone = COALESCE($2, phone),
                address = COALESCE($3, address),
                department = COALESCE($4, department),
                designation = COALESCE($5, designation),
                joining_date = COALESCE($6, joining_date),
                profile_picture = COALESCE($7, profile_picture),
                updated_at = NOW()
             WHERE id = $8
             RETURNING id`, [
                full_name,
                phone,
                address,
                department,
                designation,
                joining_date,
                profile_picture,
                id,
            ]
        );

        if (employeeResult.rows.length === 0) {
            await client.query("ROLLBACK");

            return res.status(404).json({
                success: false,
                message: "Employee not found",
            });
        }

        const result = await client.query(
            `SELECT
                e.id,
                u.id AS user_id,
                u.employee_id,
                u.email,
                u.role,
                u.email_verified,

                e.full_name,
                e.phone,
                e.address,
                e.department,
                e.designation,
                e.joining_date,
                e.profile_picture,
                e.documents,
                e.status,

                e.created_at,
                e.updated_at

             FROM employees e

             INNER JOIN users u
                ON u.id = e.user_id

             WHERE e.id = $1`, [id]
        );

        await client.query("COMMIT");

        return res.status(200).json({
            success: true,
            message: "Employee updated successfully",
            data: result.rows[0],
        });
    } catch (error) {
        await client.query("ROLLBACK");

        console.error("Update employee error:", error);

        return res.status(500).json({
            success: false,
            message: "Failed to update employee",
        });
    } finally {
        client.release();
    }
}


// =====================================================
// HR: UPDATE EMPLOYEE STATUS
// =====================================================

async function updateEmployeeStatus(req, res) {
    try {
        const { id } = req.params;
        const { status } = req.body;

        if (!["Active", "Inactive"].includes(status)) {
            return res.status(400).json({
                success: false,
                message: "Invalid status. Use Active or Inactive",
            });
        }

        const result = await pool.query(
            `UPDATE employees
             SET
                status = $1,
                updated_at = NOW()
             WHERE id = $2
             RETURNING
                id,
                user_id,
                full_name,
                phone,
                address,
                department,
                designation,
                joining_date,
                profile_picture,
                documents,
                status,
                created_at,
                updated_at`, [status, id]
        );

        if (result.rows.length === 0) {
            return res.status(404).json({
                success: false,
                message: "Employee not found",
            });
        }

        return res.status(200).json({
            success: true,
            message: `Employee status changed to ${status}`,
            data: result.rows[0],
        });
    } catch (error) {
        console.error(
            "Update employee status error:",
            error
        );

        return res.status(500).json({
            success: false,
            message: "Failed to update employee status",
        });
    }
}


module.exports = {
    getMyProfile,
    updateMyProfile,
    getAllEmployees,
    getEmployeeById,
    updateEmployee,
    updateEmployeeStatus,
};