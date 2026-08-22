require("dotenv").config();

const pool = require("../src/config/database");
const { hashPassword } = require("../src/utils/password");

async function createHR() {
  const email = "hr@example.com";
  const password = "HR@Nexora2026!";
  const employeeId = "HR001";
  const fullName = "HR Administrator";

  const client = await pool.connect();

  try {
    await client.query("BEGIN");

    const existing = await client.query(
      `SELECT id, email, employee_id, role
       FROM users
       WHERE email = $1 OR employee_id = $2`,
      [email, employeeId]
    );

    if (existing.rows.length > 0) {
      console.log("User already exists:");
      console.log(existing.rows[0]);

      await client.query("ROLLBACK");
      return;
    }

    const passwordHash = await hashPassword(password);

    const userResult = await client.query(
      `INSERT INTO users
       (employee_id, email, password_hash, role)
       VALUES ($1, $2, $3, $4)
       RETURNING id, employee_id, email, role, email_verified`,
      [
        employeeId,
        email,
        passwordHash,
        "HR",
      ]
    );

    const user = userResult.rows[0];

    await client.query(
      `INSERT INTO employees
       (user_id, full_name)
       VALUES ($1, $2)`,
      [user.id, fullName]
    );

    await client.query("COMMIT");

    console.log("");
    console.log("HR account created successfully");
    console.log("--------------------------------");
    console.log("Email:", email);
    console.log("Password:", password);
    console.log("Employee ID:", employeeId);
    console.log("Role:", user.role);
    console.log("");
  } catch (error) {
    await client.query("ROLLBACK");

    console.error("Failed to create HR account:");
    console.error(error.message);
  } finally {
    client.release();
    await pool.end();
  }
}

createHR();
