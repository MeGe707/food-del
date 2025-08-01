import jwt from "jsonwebtoken";

const authMiddleware = (req, res, next) => {
    const {token} = req.headers;
    if (!token) {
        return res.json({message: "No token provided", success: false});
    }
    try {
        const token_decode = jwt.verify(token, process.env.JWT_SECRET);
        req.body.userId = token_decode.id;
        if (!req.body) req.body = {};
        next();
    } catch (error) {
        console.log(error)
        res.json({message: "Invalid token", success: false});
    }
}

export default authMiddleware;