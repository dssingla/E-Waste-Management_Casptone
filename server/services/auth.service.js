const bcrypt = require("bcryptjs");
const User = require("../models/user.model");

async function registerUser({name, email, password, role}) {
  const existingUser = await User.findOne({email});

  if (existingUser) {
    const error = new Error("An account with this email already exists.");
    error.statusCode = 409;
    throw error;
  }
  const hashedPassword = await bcrypt.hash(password, 12);
  const user = await User.create({name, email, password: hashedPassword, role});
  return user;
}


async function loginUser({email, password}) {
  const user = await User.findOne({email,}).select("+password");
  if (!user) {
    const error = new Error("Invalid email or password.");
    error.statusCode = 401;
    throw error;
  }

  const passwordValid = await bcrypt.compare(password,user.password);

  if (!passwordValid) {
    const error = new Error("Invalid email or password.");
    error.statusCode = 401;
    throw error;
  }

  if (!user.isActive) {
    const error = new Error("Your account is inactive.");
    error.statusCode = 403;
    throw error;
  }

  return user;
}


async function getUserById(userId) {
  return User.findById(userId);
}


module.exports = {registerUser, loginUser, getUserById,};