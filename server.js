require('dotenv').config();
const express = require('express');
const multer = require('multer');
const cors = require('cors');
const fs = require('fs');

const app = express();
const port = 3000;

app.use(cors());
app.use(express.json());

const upload = multer({ dest: 'uploads/' });

// --- MOCK MODE: SIMULATED SUCCESSFUL RESPONSE ---
const MOCK_RESPONSE = {
  "tests": [
    { 
      "name": "Hemoglobin", 
      "value": 11.2, 
      "unit": "g/dL", 
      "status": "low",
      "ref_range": { "low": 13.5, "high": 17.5 }
    },
    { 
      "name": "Total Leukocyte Count (WBC)", 
      "value": 14500, 
      "unit": "/cumm", 
      "status": "high",
      "ref_range": { "low": 4000, "high": 11000 }
    },
    { 
      "name": "Platelet Count", 
      "value": 250000, 
      "unit": "/cumm", 
      "status": "normal",
      "ref_range": { "low": 150000, "high": 450000 }
    }
  ],
  "summary": "The report shows Low Hemoglobin (Anemia) and High WBC count (Leukocytosis).",
  "explanations": [
    "Low Hemoglobin indicates Anemia, which may cause fatigue or weakness.",
    "High White Blood Cell count often indicates the body is fighting an infection or inflammation.",
    "Platelet count is within the healthy range."
  ]
};

app.post('/api/analyze', upload.single('report'), async (req, res) => {
  try {
    console.log("Processing upload...");
    
    // Simulate a 2-second delay to look like real AI processing
    setTimeout(() => {
      console.log("Success! Returning mock data.");
      
      // Cleanup the uploaded file
      if (req.file) fs.unlinkSync(req.file.path);
      
      // Return the fake perfect data
      res.json({ success: true, data: MOCK_RESPONSE });
    }, 2000);

  } catch (error) {
    console.error("Error:", error);
    res.status(500).json({ success: false, error: error.message });
  }
});

app.listen(port, () => {
  console.log(`Server running on http://localhost:${port}`);
});