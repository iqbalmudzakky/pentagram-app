const { verifyToken } = require("../helpers/jwt");

module.exports = function authentication({ req }) {
  const authHeader = req.headers.authorization || "";

  // check if authorization header is present
  if (!authHeader) {
    throw new Error("Unauthorized: No token provided");
  }

  const [type, token] = authHeader.split(" ");
  // check if the authorization type is Bearer
  if (type !== "Bearer") {
    throw new Error("invalid auth type");
  }

  // decode and verify token
  const decoded = verifyToken(token);
  return { userId: decoded.id, username: decoded.username };
};
