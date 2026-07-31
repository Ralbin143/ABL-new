const usersRepository = require("../repository/users.repository");

module.exports = {
  listUsers: (filter) => usersRepository.list(filter),
  getUser: (id) => usersRepository.findById(id),
  createUser: (data) => usersRepository.create(data),
  updateUser: (id, data) => usersRepository.updateById(id, data),
  repository: usersRepository,
};
