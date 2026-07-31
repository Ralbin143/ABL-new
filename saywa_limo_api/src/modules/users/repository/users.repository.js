const Users = require("../../../../models/Users");

async function findByUserName(userName) {
  return Users.findOne({ userName });
}

async function findById(id) {
  return Users.findById(id);
}

async function create(data) {
  const user = new Users(data);
  return user.save();
}

async function updateById(id, data) {
  return Users.findByIdAndUpdate(id, data, { new: true });
}

async function list(filter = {}) {
  return Users.find(filter);
}

module.exports = {
  findByUserName,
  findById,
  create,
  updateById,
  list,
  model: Users,
};
