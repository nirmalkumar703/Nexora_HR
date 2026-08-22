const pool = require("../config/database");
const {
    hashPassword,
    comparePassword,
} = require("../utils/password");
const { generateToken } = require("../utils/jwt");

async function signup({
    employee_id,
    email,
    password,
    role = "EMPLOYEE",
    full_name,
}) {
    const existingUser = await pool.query(
        "SELECT id FROM users WHERE email = $1 OR employee_id = $2", [email, employee_id]
    );

    if (existingUser.rows.length > 0) {
        throw new Error("Email or Employee ID already exists");
    }

    const passwordHash = await hashPassword(password);

    const client = await pool.connect();

    try {
        await client.query("BEGIN");

        const userResult = await client.query(
            `INSERT INTO users
       (employee_id, email, password_hash, role)
       VALUES ($1, $2, $3, $4)
       RETURNING id, employee_id, email, role, email_verified, created_at`, [employee_id, email, passwordHash, role]
        );

        const user = userResult.rows[0];

        await client.query(
            `INSERT INTO employees
       (user_id, full_name)
       VALUES ($1, $2)`, [user.id, full_name]
        );

        await client.query("COMMIT");

        const token = generateToken(user);

        return {
            user,
            token,
        };
    } catch (error) {
        await client.query("ROLLBACK");
        throw error;
    } finally {
        client.release();
    }
}

async function login(email, password) {
    const result = await pool.query(
        `SELECT
       id,
       employee_id,
       email,
       password_hash,
       role,
       email_verified
     FROM users
     WHERE email = $1`, [email]
    );

    if (result.rows.length === 0) {
        throw new Error("Invalid email or password");
    }

    const user = result.rows[0];

    const passwordValid = await comparePassword(
        password,
        user.password_hash
    );

    if (!passwordValid) {
        throw new Error("Invalid email or password");
    }

    delete user.password_hash;

    const token = generateToken(user);

    return {
        user,
        token,
    };
}

async function getCurrentUser(userId) {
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
       e.profile_picture
     FROM users u
     LEFT JOIN employees e
       ON e.user_id = u.id
     WHERE u.id = $1`, [userId]
    );

    if (result.rows.length === 0) {
        throw new Error("User not found");
    }

    return result.rows[0];
}

module.exports = {
    signup,
    login,
    getCurrentUser,
};