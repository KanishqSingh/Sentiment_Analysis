import React, { useState } from 'react';
import axios from 'axios';

function App() {
  const [text, setText] = useState('');
  const [results, setResults] = useState([]);

  const handleAnalyze = async () => {
    try {
      const res = await axios.post('http://localhost:5000/api/sentiment', { text });
      console.log('first response',res);
      console.log('second response',res.data);
      const predictions = res.data[0]; 
      console.log('predictions',predictions);
      
      setResults(predictions); 
    } catch (error) {
      console.error(error);
      alert("Error analyzing sentiment");
    }
  };

  return (
    <div style={{ padding: '20px', fontFamily: 'Arial' }}>
      <h1>Sentiment Analysis</h1>
      <textarea
        rows="4"
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Type something..."
        style={{ width: '300px', padding: '10px' }}
      />
      <br />
      <button onClick={handleAnalyze} style={{ marginTop: '10px' }}>Analyze Sentiment</button>

      {results.length > 0 && (
        <div style={{ marginTop: '20px' }}>
          <h3>Results:</h3>
          {results.map((item, index) => (
            <div key={index}>
              <p>Label: <strong>{item.label}</strong></p>
              <p>Confidence: <strong>{(item.score * 100).toFixed(2)}%</strong></p>
              <hr />
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default App;
