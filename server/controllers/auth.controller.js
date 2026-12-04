const authService = require("../services/auth.service");
const {generateToken} = require("../utils/token");
const COOKIE_NAME = process.env.COOKIE_NAME || "ewaste_token";

const cookieOptions = {
httpOnly: true,
  secure: process.env.NODE_ENV ==="production",
  sameSite: process.env.NODE_ENV ==="production" ? "none" : "lax",
  maxAge: 7 * 24 * 60 * 60 * 1000,
  path: "/",
};


async function register(req, res, next) {
  try {
    const {name, email, password, role} = req.body;
    if ( !name || !email || !password || !role) {
      return res.status(400).json({
        success: false,
        message: "Name, email, password and role are required.",
      });
    }

    if (password.length < 8) {
      return res.status(400).json({
        success: false,
        message: "Password must contain at least 8 characters.",
      });
    }
    console.log("Registering user with role:", role);
    const user = await authService.registerUser({ name, email, password, role});
    const token = generateToken(user);
    res.cookie( COOKIE_NAME, token, cookieOptions);
    return res.status(201).json({
      success: true,
      message: "Account created successfully.",
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
      },
    });

  } catch (error) {
    next(error);
  }
}


async function login(req, res, next) {
  try {
    const {email, password} = req.body;
    if (!email || !password) {
      return res.status(400).json({
        success: false,
        message: "Email and password are required.",
      });
    }

    const user = await authService.loginUser({email, password});
    const token = generateToken(user);
    res.cookie( COOKIE_NAME, token, cookieOptions);

    return res.status(200).json({
      success: true,
      message: "Login successful.",
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
      },
    });

  } catch (error) {
    next(error);
  }
}


async function logout( req, res, next) {
  try {
    res.clearCookie(
      COOKIE_NAME,
      {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: process.env.NODE_ENV === "production" ? "none" : "lax",
        path: "/",
      }
    );


    return res.status(200).json({
      success: true,
      message: "Logged out successfully.",
    });

  } catch (error) {
    next(error);
  }
}


async function getMe(req, res, next) {
  try {
    return res.status(200).json({
      success: true,

      user: {
        id: req.user._id,
        name: req.user.name,
        email: req.user.email,
        role: req.user.role,
      },
    });

  } catch (error) {
    next(error);
  }
}


module.exports = {register, login, logout, getMe};