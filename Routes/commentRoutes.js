router.post("/:postId",auth,async(req,res)=>{

    const comment =
    await Comment.create({

        postId:req.params.postId,

        userId:req.user.id,

        text:req.body.text

    });

    res.json(comment);

});