const express = require("express");
const Post = require("../models/Post");
const auth = require("../middleware/auth");

const router = express.Router();

// ================= CREATE POST =================
router.post("/", async (req, res) => {
  const post = await Post.create({
    title: req.body.title,
    content: req.body.content,
    author: null,
  });

  res.json(post);
});

// ================= GET ALL POSTS =================
router.get("/", async (req, res) => {
  const posts = await Post.find().populate("author", "name");

  res.json(posts);
});

// ================= UPDATE POST =================
router.put("/:id", auth, async (req, res) => {
  const post = await Post.findByIdAndUpdate(
    req.params.id,
    req.body,
    { new: true }
  );

  res.json(post);
});

// ================= DELETE POST =================
router.delete("/:id", async (req, res) => {
  console.log("DELETE HIT:", req.params.id);

  await Post.findByIdAndDelete(req.params.id);

  res.json({
    msg: "Post Deleted",
  });
});

// ================= ADD COMMENT (NEW FEATURE) =================
router.post("/:id/comment", async (req, res) => {
  try {
    const post = await Post.findById(req.params.id);

    post.comments.push({
      text: req.body.text,
    });

    await post.save();

    res.json(post);
  } catch (error) {
    res.status(500).json(error);
  }
});

module.exports = router;