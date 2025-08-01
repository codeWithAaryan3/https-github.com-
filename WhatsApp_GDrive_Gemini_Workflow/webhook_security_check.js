// Sample Webhook Token Validator Middleware
module.exports = function validateToken(req, res, next) {
    const expectedToken = process.env.WEBHOOK_SECRET;
    const token = req.headers['x-webhook-token'];
    if (token !== expectedToken) {
        return res.status(403).send('Invalid token');
    }
    next();
};