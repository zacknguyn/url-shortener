const rateLimit = require('express-rate-limit');

const createUrlLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15mins
  max: 50, // Max 10 URLs per 15mins per IP
  message: { error: 'Too many URLs been created recently, try again later.' }
})

module.exports = { createUrlLimiter }
