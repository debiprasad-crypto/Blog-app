router.post("/login", async(req,res)=>{

    const {email,password}=req.body;

    const user = await User.findOne({email});

    if(!user){
        return res.status(400).json({
            msg:"User Not Found"
        });
    }

    const isMatch =
    await bcrypt.compare(password,user.password);

    if(!isMatch){
        return res.status(400).json({
            msg:"Invalid Credentials"
        });
    }

    const token = jwt.sign(
        {id:user._id},
        process.env.JWT_SECRET,
        {expiresIn:"1d"}
    );

    res.json({token});
});