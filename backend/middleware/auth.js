const admin = require('firebase-admin');

// Initialize Firebase Admin (requires service account)
// For now, we'll check for the environment variable or a local JSON
if (!admin.apps.length) {
    try {
        admin.initializeApp({
            credential: admin.credential.applicationDefault(), // Or customize with serviceAccount JSON
        });
    } catch (error) {
        console.warn('Firebase Admin failed to initialize. Auth middleware will be in simulated mode.', error.message);
    }
}

const verifyToken = async (req, res, next) => {
    const token = req.headers.authorization?.split('Bearer ')[1];

    if (!token) {
        return res.status(401).json({ message: 'No token provided' });
    }

    try {
        const decodedToken = await admin.auth().verifyIdToken(token);
        req.user = decodedToken;
        next();
    } catch (error) {
        console.error('Error verifying Firebase token:', error);
        res.status(403).json({ message: 'Unauthorized' });
    }
};

module.exports = { verifyToken };
