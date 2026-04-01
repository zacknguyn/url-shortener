const express = require('express');
const router = express.Router();
const { createShortUrl, redirectUrl, getUrlStats, getAllUrls } = require('../controllers/urlController');

// Create short URL
router.post('/shorten', createShortUrl);

// Get all URLs (for dashboard)
router.get('/urls', getAllUrls);

// Get URL stats
router.get('/stats/:shortCode', getUrlStats);

// Redirect short URL (this should be at the root level)
router.get('/:shortCode', redirectUrl);

module.exports = router;
