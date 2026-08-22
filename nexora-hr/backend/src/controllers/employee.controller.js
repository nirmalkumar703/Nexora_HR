// const pool = require("../config/database");

// async function getMyProfile(req, res) {
//     try {
//         const result = await pool.query(
//             `SELECT
//         u.id,
//         u.employee_id,
//         u.email,
//         u.role,
//         u.email_verified,
//         e.full_name,
//         e.phone,
//         e.address,
//         e.department,
//         e.designation,
//         e.joining_date,
//         e.profile_picture
//        FROM users u
//        LEFT JOIN employees e
//          ON e.user_id = u.id
//        WHERE u.id = $1`, [req.user.id]
//         );

//         if (result.rows.length === 0) {
//             return res.status(404).json({
//                 success: false,
//                 message: "Employee profile not found",
//             });
//         }

//         return res.status(200).json({
//             success: true,
//             message: "Employee profile retrieved successfully",
//             data: result.rows[0],
//         });
//     } catch (error) {
//         console.error(
//             "Get employee profile error:",
//             error
//         );

//         return res.status(500).json({
//             success: false,
//             message: "Failed to retrieve employee profile",
//         });
//     }
// }

// async function updateMyProfile(req, res) {
//     try {
//         const {
//             full_name,
//             phone,
//             address,
//             profile_picture,
//         } = req.body;

//         const result = await pool.query(
//             `UPDATE employees
//        SET
//          full_name = COALESCE($1, full_name),
//          phone = COALESCE($2, phone),
//          address = COALESCE($3, address),
//          profile_picture = COALESCE($4, profile_picture),
//          updated_at = NOW()
//        WHERE user_id = $5
//        RETURNING
//          id,
//          user_id,
//          full_name,
//          phone,
//          address,
//          department,
//          designation,
//          joining_date,
//          profile_picture`, [
//                 full_name,
//                 phone,
//                 address,
//                 profile_picture,
//                 req.user.id,
//             ]
//         );

//         if (result.rows.length === 0) {
//             return res.status(404).json({
//                 success: false,
//                 message: "Employee profile not found",
//             });
//         }

//         return res.status(200).json({
//             success: true,
//             message: "Employee profile updated successfully",
//             data: result.rows[0],
//         });
//     } catch (error) {
//         console.error(
//             "Update employee profile error:",
//             error
//         );

//         return res.status(500).json({
//             success: false,
//             message: "Failed to update employee profile",
//         });
//     }
// }

// module.exports = {
//     getMyProfile,
//     updateMyProfile,
// };


const {
    getMyProfile,
    updateMyProfile,
    getAllEmployees,
    getEmployeeById,
    updateEmployee,
    updateEmployeeStatus,
} = require("../services/employee.service");

module.exports = {
    getMyProfile,
    updateMyProfile,
    getAllEmployees,
    getEmployeeById,
    updateEmployee,
    updateEmployeeStatus,
};