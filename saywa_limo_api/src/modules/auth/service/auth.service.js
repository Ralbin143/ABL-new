const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const config = require("../../../config");
const usersRepository = require("../../users/repository/users.repository");
const AppError = require("../../../common/AppError");

async function login({ userId, password }) {
  const user = await usersRepository.findByUserName(userId);
  if (!user) {
    throw new AppError("User not found", 500);
  }

  const passwordValid = bcrypt.compareSync(password, user.password);
  if (!passwordValid) {
    return {
      status: 401,
      body: { token: null, message: "Invalid Password" },
    };
  }

  const token = jwt.sign(
    {
      id: user.password,
      userId: user._id,
    },
    config.jwtPrivateKey,
    { expiresIn: config.jwtExpiresIn }
  );

  return {
    status: 200,
    body: {
      token,
      message: user.status === "Live" ? "Login Success" : "Suspended",
      data: user,
    },
  };
}

async function createAdminUser() {
  const password = "newAdmin@123";
  const salt = await bcrypt.genSalt(8);
  const hashed_password = await bcrypt.hash(password, salt);
  const created = await usersRepository.create({
    userName: "All Black Limo_Admin",
    firstName: "Admin",
    lastName: "Admin",
    countryCode: "+91",
    contactNumber: "9999999999",
    emailId: "-",
    address: "-",
    gender: "-",
    designation: "Admin",
    password: hashed_password,
  });
  return created;
}

module.exports = {
  login,
  createAdminUser,
};
