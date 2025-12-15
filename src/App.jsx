import React, { useState } from 'react';
import { jsonToCsv } from './components/JsonToCsvConverter';

function App() {
  const [jsonInput, setJsonInput] = useState('');
  const [csvOutput, setCsvOutput] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [copySuccess, setCopySuccess] = useState(false);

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

    try {
      const blob = new Blob([csvOutput], { type: 'text/csv;charset=utf-8;' });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.setAttribute('download', 'converted.csv');
      document.body.appendChild(link);
      link.click();

      // 清理：移除 DOM 元素并释放 URL
      setTimeout(() => {
        if (link.parentNode) {
          document.body.removeChild(link);
        }
        URL.revokeObjectURL(url);
      }, 0);
    } catch (err) {
      setError('Failed to download CSV: ' + err.message);
    }
  };

  const handleCopy = async () => {
    if (!csvOutput) {
      setError('No CSV to copy');
      return;
    }

    try {
      await navigator.clipboard.writeText(csvOutput);
      setCopySuccess(true);
      setError('');
      // 3秒后清除成功提示
      setTimeout(() => {
        setCopySuccess(false);
      }, 3000);
    } catch (err) {
      // 降级方案：使用传统的复制方法
      try {
        const textArea = document.createElement('textarea');
        textArea.value = csvOutput;
        textArea.style.position = 'fixed';
        textArea.style.left = '-999999px';
        textArea.style.top = '-999999px';
        document.body.appendChild(textArea);
        textArea.focus();
        textArea.select();
        const successful = document.execCommand('copy');
        document.body.removeChild(textArea);

        if (successful) {
          setCopySuccess(true);
          setError('');
          setTimeout(() => {
            setCopySuccess(false);
          }, 3000);
        } else {
          throw new Error('Copy command failed');
        }
      } catch (fallbackErr) {
        setError('Failed to copy CSV: ' + fallbackErr.message);
        setCopySuccess(false);
      }
    }
  };

  return (
    <div className="app">
      <div className="content-wrapper">
        <header className="app-header">
          <h1>JSON to CSV Converter</h1>
          <p className="header-subtitle">Convert your JSON data to CSV format quickly and easily</p>
        </header>

        <main className="app-main">
          <div className="button-group">
            <button
              className="btn-convert"
              onClick={handleConvert}
              aria-label="Convert JSON to CSV"
            >
              Convert to CSV
            </button>
            <button
              className="btn-copy"
              onClick={handleCopy}
              aria-label="Copy CSV to clipboard"
              disabled={!csvOutput}
            >
              {copySuccess ? 'Copied!' : 'Copy CSV'}
            </button>
            <button
              className="btn-download"
              onClick={handleDownload}
              aria-label="Download CSV file"
              disabled={!csvOutput}
            >
              Download CSV
            </button>
          </div>

          <div className="container">
            <section className="section section-input">
              <h2>JSON Input</h2>
              <textarea
                value={jsonInput}
                onChange={(e) => setJsonInput(e.target.value)}
                placeholder='Enter JSON data here...
Example:
[{"name": "John", "age": 30}, {"name": "Jane", "age": 25}]'
                aria-label="JSON input field"
              />
              {error && <div className="error" role="alert">{error}</div>}
              {success && <div className="success" role="status">{success}</div>}
            </section>

            <section className="section section-output">
              <h2>CSV Output</h2>
              <textarea
                value={csvOutput}
                readOnly
                placeholder="CSV output will appear here..."
                aria-label="CSV output field"
              />
              {copySuccess && <div className="success" role="status">CSV copied to clipboard!</div>}
            </section>
          </div>
        </main>
      </div>

      <span className="app-footer">
        JSON to CSV Converter - Simple and efficient data conversion tool
      </span>
    </div>
  );
}

export default App;
