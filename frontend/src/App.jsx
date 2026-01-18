import { useState } from 'react';
import axios from 'axios';
import './App.css';

function App() {
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);

  // Handle file selection
  const handleFileChange = (e) => {
    setFile(e.target.files[0]);
    setResult(null);
    setError(null);
  };

  // Send file to Backend
  const handleUpload = async () => {
    if (!file) {
      alert("Please select a file first!");
      return;
    }

    setLoading(true);
    setError(null);

    const formData = new FormData();
    formData.append('report', file);

    try {
      // Connect to your Node.js backend running on port 3000
      const response = await axios.post('http://127.0.0.1:3000/api/analyze', formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });

      if (response.data.success) {
        setResult(response.data.data);
      } else {
        setError("Failed to analyze report.");
      }
    } catch (err) {
      setError("Error connecting to server. Is your backend running?");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container">
      <header className="header">
        <h1>🏥 Plum Medical Simplifier</h1>
        <p>Upload a medical report to get a patient-friendly explanation.</p>
      </header>

      <div className="upload-section">
        <input type="file" accept="image/*, .pdf" onChange={handleFileChange} />
        <button onClick={handleUpload} disabled={loading || !file} className="analyze-btn">
          {loading ? "Analyzing with AI..." : "Analyze Report"}
        </button>
      </div>

      {error && <div className="error-box">{error}</div>}

      {result && (
        <div className="results-container">
          {/* LEFT SIDE: Simple Explanation */}
          <div className="card simple-card">
            <h2>✨ Patient Summary</h2>
            <p className="summary-text">{result.summary}</p>
            <h3>Key Takeaways:</h3>
            <ul>
              {result.explanations?.map((exp, index) => (
                <li key={index}>{exp}</li>
              ))}
            </ul>
          </div>

          {/* RIGHT SIDE: Technical Details */}
          <div className="card tech-card">
            <h2>📊 Extracted Data</h2>
            <div className="table-responsive">
              <table>
                <thead>
                  <tr>
                    <th>Test Name</th>
                    <th>Value</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {result.tests?.map((test, index) => (
                    <tr key={index} className={test.status === 'normal' ? '' : 'alert-row'}>
                      <td>{test.name}</td>
                      <td>{test.value} {test.unit}</td>
                      <td>
                        <span className={`badge ${test.status}`}>
                          {test.status.toUpperCase()}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;