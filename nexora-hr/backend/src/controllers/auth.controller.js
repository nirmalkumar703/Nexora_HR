const authService = require("../services/auth.service");

async function signup(req, res) {
  try {
    const {
      employee_id,
      email,
      password,
      role,
      full_name,
    } = req.body;

    if (!employee_id || !email || !password || !full_name) {
      return res.status(400).json({
        success: false,
        message:
          "employee_id, email, password and full_name are required",
      });
    }

    if (password.length < 6) {
      return res.status(400).json({
        success: false,
        message: "Password must be at least 6 characters",
      });
    }

    if (role && !["EMPLOYEE", "HR"].includes(role)) {
      return res.status(400).json({
        success: false,
        message: "Invalid role",
      });
    }

    const result = await authService.signup({
      employee_id,
      email,
      password,
      role,
      full_name,
    });

    res.status(201).json({
      success: true,
      message: "Account created successfully",
      data: result,
    });
  } catch (error) {
    console.error("Signup error:", error);

    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
}

async function login(req, res) {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        success: false,
        message: "Email and password are required",
      });
    }

    const result = await authService.login(email, password);

    res.json({
      success: true,
      message: "Login successful",
      data: result,
    });
  } catch (error) {
    console.error("Login error:", error);

    res.status(401).json({
      success: false,
      message: error.message,
    });
  }
}

async function me(req, res) {
  try {
    const user = await authService.getCurrentUser(req.user.id);

    res.json({
      success: true,
      data: user,
    });
  } catch (error) {
    console.error("Get current user error:", error);

    res.status(404).json({
      success: false,
      message: error.message,
    });
  }
}

module.exports = {
  signup,
  login,
  me,
};
