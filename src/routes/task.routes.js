const router = require("express").Router();
const auth = require("../middleware/auth.middleware");
const upload = require("../middleware/upload.middleware"); // IMPORTANT: do NOT .single()
const { body } = require("express-validator");
const tasks = require("../controllers/task.controller");

// Authenticate all routes
router.use(auth);

// Create task (with file upload)
router.post(
  "/",
  upload.single("attachment"),   // <-- FIXED
  [
    body("title").notEmpty().withMessage("Title required"),
  ],
  tasks.createTask
);

// List tasks
router.get("/", tasks.listTasks);

// Get one
router.get("/:id", tasks.getTaskById);

// Update task
router.put("/:id", upload.single("attachment"), tasks.updateTask);

// Delete task
router.delete("/:id", tasks.deleteTask);

module.exports = router;
