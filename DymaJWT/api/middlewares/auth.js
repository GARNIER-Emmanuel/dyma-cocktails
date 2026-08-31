import jwt from "jsonwebtoken";
import { publicKey } from "../keys/index.js";

export function authenticateToken(req, res, next) {
  const token = req.cookies.token;

  if (!token) {
    return res.status(401).json("Accès refusé : token manquant");
  }

  try {
    const decoded = jwt.verify(token, publicKey, {
      algorithms: ["RS256"],
    });
    req.user = decoded;
    next();
  } catch (e) {
    return res.status(403).json("Token invalide ou expiré");
  }
}
