const bcrypt = require("bcrypt");

module.exports = {
  hashPassword: async (password) => {
    return bcrypt.hashSync(password, 10);
  },
  comparePassword: async (password, hashed) => {
    return bcrypt.compareSync(password, hashed);
  },
};
