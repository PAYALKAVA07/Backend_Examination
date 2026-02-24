const jwt = require('jsonwebtoken');

const authenticate = (req, res, next) => {
    console.log(req.headers);

    const authToken = req.headers.authorization;
    if (!authToken || !authToken.startsWith('Bearer ')) {
        return res.status(401).json({ message: 'Access Denied. No token provided..!' });
    }


    const token = authToken.split(" ")[1];

    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        req.user = decoded;
        next();
    } catch {
        return res.status(401).json({ message: "Invalid token" });
    }
}

module.exports = authenticate;