const { validationResult } = require("express-validator");
const authService = require("../service/auth.service");

const createAdmin = async (req, res) => {
  try {
    const data = await authService.createAdminUser();
    return res.status(200).json({ data });
  } catch (error) {
    return res.status(200).json({ message: error });
  }
};

const loginAction = async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(422).json({ errors: errors.array() });
  }
  try {
    const result = await authService.login({
      userId: req.body.userId,
      password: req.body.password,
    });
    return res.status(result.status).json(result.body);
  } catch (error) {
    return res.status(400).json({
      message: error.message || error,
    });
  }
};

module.exports = {
  createAdmin,
  loginAction,
};
