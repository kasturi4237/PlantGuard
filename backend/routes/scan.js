const express = require('express');
const multer = require('multer');
const path = require('path');
const fs = require('fs');
const Groq = require('groq-sdk');
const Scan = require('../models/Scan');
const { auth, optionalAuth } = require('../middleware/auth');

const router = express.Router();
const groq = new Groq({ apiKey: process.env.GROQ_API_KEY });

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    const dir = path.join(__dirname, '../uploads');
    if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
    cb(null, dir);
  },
  filename: (req, file, cb) => {
    const ext = path.extname(file.originalname);
    cb(null, `${Date.now()}-${Math.random().toString(36).slice(2)}${ext}`);
  }
});

const upload = multer({
  storage,
  limits: { fileSize: 10 * 1024 * 1024 },
  fileFilter: (req, file, cb) => {
    if (/jpeg|jpg|png|webp/.test(file.mimetype)) cb(null, true);
    else cb(new Error('Only JPEG, PNG, WEBP images allowed'));
  }
});

const ANALYSIS_PROMPT = `You are an expert agricultural pathologist with 20+ years of experience identifying crop diseases.

Analyze this crop/plant image carefully and provide a diagnosis.

Respond ONLY with a valid JSON object. No markdown, no code blocks, just raw JSON:
{
  "cropType": "detected crop or plant name",
  "isHealthy": true or false,
  "diseaseName": "disease name or null if healthy",
  "scientificName": "scientific name or null",
  "confidenceScore": number 0-100,
  "severity": "None" or "Mild" or "Moderate" or "Severe",
  "affectedAreaPercent": number 0-100,
  "cause": "Fungal" or "Bacterial" or "Viral" or "Pest" or "Nutrient Deficiency" or "Unknown" or "None",
  "symptoms": ["symptom 1", "symptom 2", "symptom 3"],
  "treatmentSteps": [
    {"step": 1, "action": "detailed treatment action", "type": "Organic" or "Chemical"},
    {"step": 2, "action": "detailed treatment action", "type": "Organic" or "Chemical"},
    {"step": 3, "action": "detailed treatment action", "type": "Chemical"}
  ],
  "preventiveMeasures": ["measure 1", "measure 2", "measure 3"],
  "yieldImpact": "description of potential yield impact if untreated",
  "urgency": "Monitor" or "Act Within Week" or "Immediate Action Required"
}

If the image is not a plant/crop, return: {"error": "Not a crop image"}`;

function extractJSON(text) {
  try { return JSON.parse(text.trim()); } catch {}
  const mdMatch = text.match(/```(?:json)?\s*([\s\S]*?)\s*```/);
  if (mdMatch) { try { return JSON.parse(mdMatch[1]); } catch {} }
  const objMatch = text.match(/\{[\s\S]*\}/);
  if (objMatch) { try { return JSON.parse(objMatch[0]); } catch {} }
  return null;
}

router.post('/analyze', optionalAuth, upload.single('image'), async (req, res) => {
  if (!req.file) return res.status(400).json({ message: 'No image uploaded' });

  if (!req.user) {
    const guestSession = req.headers['x-guest-session'];
    if (guestSession) {
      const guestScans = await Scan.countDocuments({ guestSession });
      if (guestScans >= 3) {
        fs.unlink(req.file.path, () => {});
        return res.status(403).json({ message: 'Guest limit reached. Please register for unlimited scans.' });
      }
    }
  }

  try {
    const imageBuffer = fs.readFileSync(req.file.path);
    const base64Image = imageBuffer.toString('base64');
    const mimeType = req.file.mimetype;

    // Check API key is configured
    if (!process.env.GROQ_API_KEY || process.env.GROQ_API_KEY === 'your_groq_api_key_here') {
      if (req.file) fs.unlink(req.file.path, () => {});
      return res.status(500).json({ message: 'Groq API key not configured. Add GROQ_API_KEY to backend/.env' });
    }

    let response;
    try {
      response = await groq.chat.completions.create({
        model: 'meta-llama/llama-4-scout-17b-16e-instruct',
        messages: [
          {
            role: 'user',
            content: [
              {
                type: 'image_url',
                image_url: { url: `data:${mimeType};base64,${base64Image}` }
              },
              { type: 'text', text: ANALYSIS_PROMPT }
            ]
          }
        ],
        temperature: 0.1,
        max_tokens: 1500
      });
    } catch (groqErr) {
      if (req.file) fs.unlink(req.file.path, () => {});
      console.error('Groq API error:', groqErr.status, groqErr.message);
      const msg = groqErr.status === 401
        ? 'Invalid Groq API key. Check your GROQ_API_KEY in backend/.env'
        : groqErr.status === 400
        ? 'Image format not supported by vision model. Try a JPEG or PNG.'
        : groqErr.message || 'Groq API call failed';
      return res.status(500).json({ message: msg });
    }

    const rawText = response.choices[0]?.message?.content || '';
    console.log('Groq raw response:', rawText.slice(0, 200));

    const analysis = extractJSON(rawText) || {
      cropType: 'Unknown',
      isHealthy: null,
      diseaseName: null,
      confidenceScore: 0,
      severity: 'None',
      error: 'Analysis inconclusive. Please try with a clearer, well-lit image.'
    };

    const imageUrl = `/uploads/${req.file.filename}`;

    // Try saving to DB but don't fail the whole request if DB is down
    let scan = { _id: Date.now().toString(), imageUrl, ...analysis, createdAt: new Date() };
    try {
      const saved = await Scan.create({
        userId: req.user?._id || null,
        guestSession: !req.user ? (req.headers['x-guest-session'] || null) : null,
        imageUrl,
        ...analysis
      });
      scan = saved;
      if (req.user) await req.user.updateOne({ $inc: { scanCount: 1 } });
    } catch (dbErr) {
      console.warn('DB save failed (continuing without save):', dbErr.message);
    }

    res.json({ scan });
  } catch (err) {
    if (req.file) fs.unlink(req.file.path, () => {});
    console.error('Analysis error:', err.status, err.message, err.stack?.slice(0, 300));
    res.status(500).json({ message: err.message || 'Analysis failed. Please try again.' });
  }
});

router.get('/history', auth, async (req, res) => {
  try {
    const { page = 1, crop, severity } = req.query;
    const limit = 9;
    const filter = { userId: req.user._id };
    if (crop) filter.cropType = new RegExp(crop, 'i');
    if (severity) filter.severity = severity;

    const [scans, total] = await Promise.all([
      Scan.find(filter).sort({ createdAt: -1 }).skip((page - 1) * limit).limit(limit),
      Scan.countDocuments(filter)
    ]);

    res.json({ scans, total, pages: Math.ceil(total / limit), current: Number(page) });
  } catch {
    res.status(500).json({ message: 'Server error' });
  }
});

router.get('/:id', optionalAuth, async (req, res) => {
  try {
    const scan = await Scan.findById(req.params.id);
    if (!scan) return res.status(404).json({ message: 'Scan not found' });
    res.json({ scan });
  } catch {
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;
