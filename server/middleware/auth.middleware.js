const {
  verifyToken,
} = require("../utils/token");

const {
  getUserById,
} = require("../services/auth.service");


const COOKIE_NAME =
  process.env.COOKIE_NAME ||
  "ewaste_token";


async function authenticate(
  req,
  res,
  next
) {
  try {
    const token =
      req.cookies[
        COOKIE_NAME
      ];


    if (!token) {
      return res.status(401).json({
        success: false,
        message:
          "Authentication required.",
      });
    }


    const decoded =
      verifyToken(token);


    const user =
      await getUserById(
        decoded.userId
      );


    if (!user) {
      return res.status(401).json({
        success: false,
        message:
          "User account not found.",
      });
    }


    if (!user.isActive) {
      return res.status(403).json({
        success: false,
        message:
          "User account is inactive.",
      });
    }


    req.user = user;

    next();

  } catch (error) {
    return res.status(401).json({
      success: false,
      message:
        "Invalid or expired authentication.",
    });
  }
}


function authorize(...roles) {
  return (req, res, next) => {
    if (!req.user) {
      return res.status(401).json({
        success: false,
        message:
          "Authentication required.",
      });
    }


    if (
      !roles.includes(
        req.user.role
      )
    ) {
      return res.status(403).json({
        success: false,
        message:
          "You do not have permission to perform this action.",
      });
    }


    next();
  };
}


module.exports = {
  authenticate,
  authorize,
};