const jwt  = require('jsonwebtoken');
const jwtSecret = process.env.JWT_SECRET;



const authReq = (req , res , next) => {
    const token = req.cookies.token;

    if(!token){
        return res.status(401).json({message : 'action is not authorized'});
    }

    try{
        const decoded = jwt.verify(token , jwtSecret);
        req.userId = decoded.userID;
        next();
    }catch(err){
        return res.status(401).json({message : 'action is not authorized'});
    }
}


module.exports = authReq;