const express = require("express");
const router = express.Router();

const commentController = require("../controllers/comment.controller");
const authMiddleware = require("../middlewares/auth.middleware");

// Add a comment
router.post(
  "/",
  authMiddleware.authUserMiddleware,
  commentController.addComment,
);

// Get all comments of a food
router.get(
  "/:foodId",
  authMiddleware.authUserMiddleware,
  commentController.getComments,
);

// Delete a comment
router.delete(
  "/:commentId",
  authMiddleware.authUserMiddleware,
  commentController.deleteComment,
);

module.exports = router;
