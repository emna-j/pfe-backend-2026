// authMiddleware.js
const protect = (req, res, next) => {
    // Pour l'instant, on laisse passer tout le monde
    next();
};

const authorize = (...roles) => {
    return (req, res, next) => {
        // Pour l'instant, on laisse passer tout le monde
        next();
    };
};

module.exports = { protect, authorize };
