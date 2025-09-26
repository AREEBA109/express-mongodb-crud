const express = require("express");
const router = express.Router();

// Import controllers
const {
  createUser,
  getUsers,
  updateUser,
  deleteUser,
} = require("../controllers/userController");

// ------------------------
// Test API
// ------------------------
router.get("/", (req, res) => {
  try {
    res.status(200).send("API is working!");
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ------------------------
// User CRUD Routes
// ------------------------

// Create a new user
router.post("/users", createUser);

// Get all users
router.get("/users", getUsers);

// Update a user by ID
router.put("/users/:id", updateUser);

// Delete a user by ID
router.delete("/users/:id", deleteUser);

// Export the router
module.exports = router;
