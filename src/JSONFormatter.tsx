import { useState, useCallback, useMemo } from 'react';
import { validateJSON, formatJSON, highlightJSON } from './utils';

const JSONFormatter = () => {
  const [input, setInput] = useState('');
  const [output, setOutput] = useState('');

  const validation = useMemo(() => validateJSON(input), [input]);
  
  const formattedOutput = useMemo(() => {
    if (!validation.isValid || !input.trim()) return '';
    const formatted = formatJSON(input);
    return highlightJSON(formatted);
  }, [input, validation.isValid]);

  const handleFormat = useCallback(() => {
    if (validation.isValid) {
      setOutput(formattedOutput);
    }
  }, [validation.isValid, formattedOutput]);

  const handleClear = useCallback(() => {
    setInput('');
    setOutput('');
  }, []);

  const handleCopy = useCallback(async () => {
    if (output) {
      const textContent = output.replace(/<[^>]*>/g, '');
      await navigator.clipboard.writeText(textContent);
    }
  }, [output]);

  const getStatus = () => {
    if (!input.trim()) return { text: 'Empty', className: 'empty' };
    return validation.isValid 
      ? { text: 'Valid JSON', className: 'valid' }
      : { text: 'Invalid JSON', className: 'invalid' };
  };

  const status = getStatus();

  return (
    <div className="container">
      <header className="header">
        <h1>JSON Formatter & Viewer</h1>
        <p>Pretty-print, validate, and highlight JSON syntax</p>
      </header>

      <div className="formatter">
        <div className="panel">
          <div className="panel-header">
            <span className="panel-title">Input JSON</span>
            <span className={`status ${status.className}`}>
              {status.text}
            </span>
          </div>
          <textarea
            className="textarea"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Paste your JSON here..."
            spellCheck={false}
          />
          <div className="actions">
            <button 
              className="btn" 
              onClick={handleFormat}
              disabled={!validation.isValid}
            >
              Format JSON
            </button>
            <button className="btn" onClick={handleClear}>
              Clear
            </button>
          </div>
        </div>

        <div className="panel">
          <div className="panel-header">
            <span className="panel-title">Formatted Output</span>
            {output && (
              <button className="btn" onClick={handleCopy}>
                Copy
              </button>
            )}
          </div>
          <div className="output">
            {validation.error && input.trim() ? (
              <div className="error">
                <strong>Error:</strong> {validation.error}
              </div>
            ) : (
              <div dangerouslySetInnerHTML={{ __html: output || 'Formatted JSON will appear here...' }} />
            )}
          </div>
        </div>
      </div>

      <footer className="footer">
        Made with <span className="heart">♥</span> by Eswaran
      </footer>
    </div>
  );
};

export default JSONFormatter;