const Url = require("../models/Url");
const { nanoid } = require("nanoid");

const createShortUrl = async (req, res) => {
  try {
    const { url } = req.body;

    if (!url) {
      return res.status(400).json({
        message: "URL is required",
      });
    }

    const shortCode = nanoid(6);

    const newUrl = await Url.create({
      url,
      shortCode,
    });

    res.status(201).json(newUrl);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

const getOriginalUrl = async (req, res) => {
  try {
    const { shortCode } = req.params;

    const url = await Url.findOne({ shortCode });

    if (!url) {
      return res.status(404).json({
        message: "URL not found",
      });
    }

    url.accessCount += 1;
    await url.save();

    res.status(200).json(url);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};
const updateShortUrl = async (req, res) => {
  try {
    const { shortCode } = req.params;
    const { url } = req.body;

    const existingUrl = await Url.findOne({ shortCode });

    if (!existingUrl) {
      return res.status(404).json({
        message: "URL not found",
      });
    }

    existingUrl.url = url;
    await existingUrl.save();

    res.status(200).json(existingUrl);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};
const deleteShortUrl = async (req, res) => {
  try {
    const { shortCode } = req.params;

    const deletedUrl = await Url.findOneAndDelete({
      shortCode,
    });

    if (!deletedUrl) {
      return res.status(404).json({
        message: "URL not found",
      });
    }

    res.status(204).send();
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};
const getStats = async (req, res) => {
  try {
    const { shortCode } = req.params;

    const url = await Url.findOne({ shortCode });

    if (!url) {
      return res.status(404).json({
        message: "URL not found",
      });
    }

    res.status(200).json({
      id: url._id,
      url: url.url,
      shortCode: url.shortCode,
      createdAt: url.createdAt,
      updatedAt: url.updatedAt,
      accessCount: url.accessCount,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};
const getAllUrls = async (req, res) => {
  try {
    const urls = await Url.find().sort({
      createdAt: -1,
    });

    res.status(200).json(urls);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};
module.exports = {
  createShortUrl,
  getOriginalUrl,
  updateShortUrl,
  deleteShortUrl,
  getStats,
  getAllUrls,
};