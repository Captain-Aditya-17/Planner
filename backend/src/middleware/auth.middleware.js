import jwt from 'jsonwebtoken';
import tokenBlacklistModel from '../model/blacklist.model.js';


export const authMiddleware = async (req, res, next) => {
    const token = req.cookies.token || req.header('Authorization')?.replace('Bearer ', '');
    if (!token) {
        return res.status(401).json({ message: 'Access denied. No token provided.' });
    }

    try {
        const isBlackListed = await tokenBlacklistModel.findOne({ token });
        if (isBlackListed) {
            return res.status(401).json({ message: 'Token is blacklisted. Please log in again.' });
        }
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        req.user = decoded;
        next();
    } catch (error) {
        return res.status(500).json({ message: 'Internal server error.' });

    }
}