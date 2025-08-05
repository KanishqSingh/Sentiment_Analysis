require('dotenv').config(); // keep at the top
const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const axios = require('axios');

const app = express();
app.use(cors());
app.use(bodyParser.json());

app.post('/api/sentiment', async (req, res) => {
  const { text } = req.body;

  try {
    const response = await axios.post(
      "https://api-inference.huggingface.co/models/siebert/sentiment-roberta-large-english",
      { inputs: text }, // proper body format for Hugging Face
      {
        headers: {
          Authorization: `Bearer ${process.env.HF_API_KEY}`,
          "Content-Type": "application/json",
        },
      }
    );
   
    console.log('data',response.data);
    
    res.json(response.data); 
  } catch (error) {
    console.error('Hugging Face API Error:', error.response?.data || error.message);
    res.status(500).json({ error: 'Failed to analyze sentiment' });
  }
});

app.listen(5000, () => console.log('Server running on http://localhost:5000'));
