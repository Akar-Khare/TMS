exports.logOut = ((req, res) => {

    
    res.clearCookie('jwt',{path:'/',sameSite:'none',secure:true});
    res.status(200).send("Logout successful")

})