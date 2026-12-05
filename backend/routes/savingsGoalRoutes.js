const router = require("express").Router();
const ctrl = require("../controllers/savingsGoalController");
const auth = require("../middleware/authMiddleware");
const protect = auth.protect || auth;
router.get("/", protect, ctrl.getAll);
router.post("/", protect, ctrl.create);
router.put("/:id", protect, ctrl.update);
router.delete("/:id", protect, ctrl.remove);
module.exports = router;
