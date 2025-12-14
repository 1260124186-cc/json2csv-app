import React, { useState } from 'react';
import { jsonToCsv } from './components/JsonToCsvConverter';

function App() {
  const [jsonInput, setJsonInput] = useState('');
  const [csvOutput, setCsvOutput] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const handleConvert = () => {
    try {
      setError('');
      setSuccess('');
      
      if (!jsonInput.trim()) {
        throw new Error('JSON input is empty');
      }

      const parsedJson = JSON.parse(jsonInput);
      const csv = jsonToCsv(parsedJson);
      
      setCsvOutput(csv);
      setSuccess('JSON to CSV conversion successful!');
    } catch (err) {
      setError(err.message);
      setCsvOutput('');
    }
  };

  const handleDownload = () => {
    if (!csvOutput) {
      setError('No CSV to download');
      return;
    }

    const blob = new Blob([csvOutput], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', 'converted.csv');
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="app">
      <h1>JSON to CSV Converter</h1>
      
      <div className="button-group">
        <button className="btn-convert" onClick={handleConvert}>
          Convert to CSV
        </button>
        <button className="btn-download" onClick={handleDownload}>
          Download CSV
        </button>
      </div>

      <div className="container">
        <div className="section">
          <h2>JSON Input</h2>
          <textarea
            value={jsonInput}
            onChange={(e) => setJsonInput(e.target.value)}
            placeholder='Enter JSON data here...
Example:
[{"name": "John", "age": 30}, {"name": "Jane", "age": 25}]'
          />
          {error && <div className="error">{error}</div>}
          {success && <div className="success">{success}</div>}
        </div>

        <div className="section">
          <h2>CSV Output</h2>
          <textarea
            value={csvOutput}
            readOnly
            placeholder="CSV output will appear here..."
          />
        </div>
      </div>
    </div>
  );
}

export default App;
