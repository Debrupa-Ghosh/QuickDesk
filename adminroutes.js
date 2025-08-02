const User = require("../models/User");
router.get("/users", async (req, res) => {
  const users = await User.find();
  res.json(users);
});

router.put("/users/:id/role", async (req, res) => {
  await User.findByIdAndUpdate(req.params.id, { role: req.body.role });
  res.json({ success: true });
});
