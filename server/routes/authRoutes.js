import express from "express";
import passport from "passport";

const router = express.Router();

// 🔹 Start Google login
router.get("/google", passport.authenticate("google", { scope: ["profile", "email"] }));

// 🔹 Callback after Google login
router.get(
  "/google/callback",
  passport.authenticate("google", { failureRedirect: "/login" }),
  (req, res) => {
    // ✅ Successful login
    res.redirect("http://localhost:3000/dashboard"); // frontend URL after login
  }
);

// 🔹 Logout
router.get("/logout", (req, res) => {
  req.logout((err) => {
    if (err) return res.status(500).json({ error: "Logout failed" });
    res.redirect("/");
  });
});

export default router;
