// src/pages/api/banner.js
import { generateBannerSvg } from '../../components/Banner';

export default function handler(req, res) {
  // Grab the ?type=, ?text=, and ?theme= parameters from your URL!
  const { 
    type = 'header', 
    text = '',       
    theme = 'royal'
  } = req.query;

  try {
    const svg = generateBannerSvg({ type, text, themeName: theme });

    res.setHeader('Content-Type', 'image/svg+xml');
    res.setHeader('Cache-Control', 'public, max-age=60'); 
    
    return res.status(200).send(svg);
    
  } catch (error) {
    console.error("Banner generation failed:", error);
    return res.status(500).json({ error: "Failed to generate banner" });
  }
}