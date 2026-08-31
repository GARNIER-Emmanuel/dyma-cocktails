import { Router } from "express";
import User from "../models/user.model.js";
import { authenticateToken } from "../middlewares/auth.js";

const router = Router();

// POST /api/users → Inscription
router.post("/", async (req, res) => {
  try {
    const { email, username, password } = req.body;

    // Vérifier si l'email existe déjà
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json("Un utilisateur avec cet email existe déjà");
    }

    const user = new User({ email, username, password });
    await user.save();

    res.status(201).json(user);
  } catch (e) {
    res.status(500).json(e.message);
  }
});

// GET /api/users/profile → Profil (protégé)
router.get("/profile", authenticateToken, async (req, res) => {
  try {
    const user = await User.findById(req.user.sub);
    if (!user) {
      return res.status(404).json("Utilisateur non trouvé");
    }
    res.json(user);
  } catch (e) {
    res.status(500).json(e.message);
  }
});

export default router;
