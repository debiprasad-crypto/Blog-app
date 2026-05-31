const mongoose = require("mongoose");

const PostSchema = new mongoose.Schema({
  title: String,
  content: String,

  author: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
  },

  // 👇 ADD THIS PART (COMMENTS)
  comments: [
    {
      text: String,
      createdAt: {
        type: Date,
        default: Date.now,
      },
    },
  ],

  createdAt: {
    type: Date,
    default: Date.now,
  },
});

module.exports = mongoose.model("Post", PostSchema);