import { Router } from "express";
import jwt from "jsonwebtoken";
import bcrypt from "bcrypt";
import User from "../models/user.model.js";
import { privateKey, publicKey as keyPub } from "../keys/index.js";

const router = Router();

// POST /api/auth → Connexion
router.post("/", async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email });
    if (!user) {
      return res.status(401).json("Email ou mot de passe incorrect");
    }

    const isMatch = bcrypt.compareSync(password, user.password);
    if (!isMatch) {
      return res.status(401).json("Email ou mot de passe incorrect");
    }

    const token = jwt.sign({}, privateKey, {
      subject: user._id.toString(),
      expiresIn: "1h",
      algorithm: "RS256",
    });

    res.cookie("token", token, { httpOnly: true });

    // Renvoyer l'utilisateur sans le password
    const publicUser = {
      _id: user._id,
      username: user.username,
      email: user.email,
    };

    res.json(publicUser);
  } catch (e) {
    res.status(500).json(e.message);
  }
});

router.get("/current", async (req, res) => {
  const { token } = req.cookies;
  if (token) {
    try {
      const decodedToken = jwt.verify(token, keyPub);
      console.log(decodedToken);
      const currentUser = await User.findById(decodedToken.sub).exec();
      if (currentUser) {
        return res.json(currentUser);
      } else {
        return res.json(null);
      }
    } catch (e) {
      return res.json(null);
    }
  } else {
    return res.json(null);
  }
});

// DELETE /api/auth → Déconnexion (supprime le cookie)
router.delete("/", (req, res) => {
  res.clearCookie("token");
  res.end();
});

export default router;
