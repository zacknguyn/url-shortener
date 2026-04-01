const Url = require('../models/Url');

// Generate random short code
const generateShortCode = () => {
  return Math.random().toString(36).substring(2, 8);
};

// sends: originalUrl, returns: bool (Created/Failed to create)
const createShortUrl = async (req, res) => {
  try {
    const { originalUrl } = req.body;

    // CASE: OriginalURL is empty
    if (!originalUrl) {
      return res.status(400).json({ error: 'OriginalUrl has to be defined!' });
    }

    // CASE: originalUrl already existed, CODE: 200 (OK)
    let url = await Url.findOne({ originalUrl });
    if (url) {
      return res.json({ shortCode: `${url.shortCode}` });
    }

    // CASE: if not existed and isnt empty => proceed to createShortUrl
    let shortCode;
    let exists = true;
    while (exists) {
      shortCode = generateShortCode();
      exists = await Url.findOne({ shortCode }); // If findOne founds a shortCode => reverse true to false => stop while loop
    }

    // Create new via schema and save to MongoDB
    url = new Url({
      originalUrl,
      shortCode
    });
    await url.save();

    // Return code 201 when it's done
    res.status(201).json({
      shortUrl: `${req.protocol}://${req.get('host')}/${url.shortCode}`,
      originalUrl,
      shortCode,
    });

  } catch (error) {
    console.log(error);
    res.status(500).json({ error: 'Theres something wrong while creating short URL.' });
  }
};

// Sends: req.params, Returns: originalUrl
const redirectUrl = async (req, res) => {
  try {
    const { shortCode } = req.params;

    const url = await Url.findOne({ shortCode });

    if (!url) {
      return res.status(404).json({ error: 'URL doesnt exist' })
    }

    // CASE: if url is real => update: TotalClicks, lastAccessed => Redirect to real URL
    url.totalClicks += 1;
    url.lastAccessed = new Date();
    await url.save();

    res.redirect(url.originalUrl);

  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Server error' });
  }
};

const getUrlStats = async (req, res) => {
  try {
    const { shortCode } = req.params;

    let url = await Url.findOne({ shortCode });
    if (!url) {
      return res.status(404).json({ error: 'URL doesnt exist to be able to watch the stats' });
    }

    // If url is found => json out all infos
    res.json({
      originalUrl: url.originalUrl,
      shortCode: url.shortCode,
      totalClicks: url.totalClicks,
      createdAt: url.createdAt,
      lastAccessed: url.lastAccessed,
    })

  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Server error' });
  }
};

// Get all URLs (for dashboard)
const getAllUrls = async (req, res) => {
  try {
    const urls = await Url.find().sort({ createdAt: -1 });
    res.json(urls);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Server error' });
  }
};

module.exports = {
  createShortUrl,
  redirectUrl,
  getUrlStats,
  getAllUrls
};
