exports.createUrl = async (req, res) => {
  try {
    const { longUrl } = req.body;

    if (!longUrl) {
      return res.status(400).json({
        message: "Long Url is required",
      });
    }

    // check if already exists
    const existing = await Url.findOne({ longUrl });
    if (existing) {
      return res.json({
        shortUrl: ${BASE_URL}/${existing.shortCode},
        longUrl: existing.longUrl,
        shortCode: existing.shortCode,
        message:"url is already created "
      });
    }

    // generate shortCode until unique
    let shortCode;
    let exists;
    do {
      shortCode = nanoid(6);
      exists = await Url.findOne({ shortCode });
    } while (exists);

    const newUrl = await Url.create({ longUrl, shortCode });

    return res.json({
      shortUrl: ${BASE_URL}/${shortCode},
      longUrl,
      shortCode,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Something went wrong",
      error: error.message,
});
}
};