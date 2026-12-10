import { access_tokens } from "../storage.js";
function authenticateToken(req, res, next) {
  const authHeader = req.headers.authorization;

  if (!authHeader) {
    return res.status(401).json({
      message: "Authorization header missing",
    });
  }

  const [scheme, token] = authHeader.split(" ");

  if (scheme !== "Bearer" || !token) {
    return res.status(401).json({
      message: "Invalid authorization format",
    });
  }

  const storedToken = access_tokens.get(token);

  if (!storedToken) {
    return res.status(401).json({
      message: "Invalid access token",
    });
  }

  if (Date.now() >= storedToken.expiresAt) {
    access_tokens.delete(token);

    return res.status(401).json({
      message: "Access token expired",
    });
  }

  req.user = storedToken.user;

  next();
}

export default authenticateToken;