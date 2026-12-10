import jwt from "jsonwebtoken";

const auth = (req, res, next) => {

    const token = req.headers.authorization?.split(" ")[1];

    if (!token) {
           return res.json({
            msg: "Token is required"
        });
    }

    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET_KEY);

        req.faculty = decoded;
        next();
    }
    catch (err) {
        return res.json({
            msg: "Invalid Token"
        });
    }
};

export default auth;