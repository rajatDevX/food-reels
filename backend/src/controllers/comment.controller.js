const Comment = require("../models/comment.model");
const Food = require("../models/food.model");
async function addComment(req, res) {
  try {
    const { foodId, text } = req.body;

    if (!foodId || !text) {
      return res.status(400).json({
        message: "Food ID and comment are required",
      });
    }

    const food = await Food.findById(foodId);

    if (!food) {
      return res.status(404).json({
        message: "Food not found",
      });
    }

    const comment = await Comment.create({
      user: req.user._id,
      food: foodId,
      text,
    });

    food.commentsCount = (food.commentsCount || 0) + 1;
    await food.save();

    res.status(201).json({
      message: "Comment added successfully",
      comment,
    });
  } catch (err) {
    console.error(err);

    res.status(500).json({
      message: err.message,
    });
  }
}

async function getComments(req, res) {
  try {
    const comments = await Comment.find({
      food: req.params.foodId,
    })
      .populate("user", "fullname email")
      .sort({ createdAt: -1 });

    res.status(200).json({
      comments,
    });
  } catch (err) {
    res.status(500).json({
      message: err.message,
    });
  }
}

async function deleteComment(req, res) {
  try {
    const comment = await Comment.findById(req.params.commentId);

    if (!comment) {
      return res.status(404).json({
        message: "Comment not found",
      });
    }

    if (comment.user.toString() !== req.user._id.toString()) {
      return res.status(403).json({
        message: "Unauthorized",
      });
    }

    await Comment.findByIdAndDelete(comment._id);

    await Food.findByIdAndUpdate(comment.food, {
      $inc: { commentsCount: -1 },
    });

    res.status(200).json({
      message: "Comment deleted successfully",
    });
  } catch (err) {
    res.status(500).json({
      message: err.message,
    });
  }
}

module.exports = {
  addComment,
  getComments,
  deleteComment,
};
