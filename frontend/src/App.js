import React, { useState } from 'react';
import './App.css';

function App() {
  const [darkMode, setDarkMode] = useState(true);
  const [selectedImage, setSelectedImage] = useState(null);
  const [imagePreview, setImagePreview] = useState(null);
  const [resultImage, setResultImage] = useState(null);
  const [message, setMessage] = useState('');
  const [isUploading, setIsUploading] = useState(false);
  const [isConverting, setIsConverting] = useState(false);

  const handleImageSelect = (e) => {
    const file = e.target.files[0];
    if (file) {
      setSelectedImage(file);
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result);
      };
      reader.readAsDataURL(file);
      setMessage('');
      setResultImage(null);
    }
  };

  const handleUpload = async () => {
    if (!selectedImage) {
      setMessage('Please select an image first');
      return;
    }

    setIsUploading(true);
    setMessage('Uploading image...');

    // Simulate upload
    setTimeout(() => {
      setIsUploading(false);
      setMessage('Image uploaded successfully!');
    }, 1500);
  };

  const handleConvert = async () => {
    if (!selectedImage) {
      setMessage('Please select and upload an image first');
      return;
    }

    setIsConverting(true);
    setMessage('Converting to game character...');

    // Simulate AI conversion
    setTimeout(() => {
      setIsConverting(false);
      setResultImage(imagePreview); // In real app, this would be the AI result
      setMessage('Character generated successfully!');
    }, 3000);
  };

  const handleDownload = () => {
    if (!resultImage) return;

    const link = document.createElement('a');
    link.href = resultImage;
    link.download = `game-character-${Date.now()}.png`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    setMessage('Image downloaded successfully!');
  };

  return (
    <div className={`app ${darkMode ? 'dark' : 'light'}`}>
      <div className="container">
        <header className="header">
          <div className="logo">
            <span className="logo-icon">🎮</span>
            <h1>Game Character AI</h1>
          </div>
          <button 
            className="theme-toggle"
            onClick={() => setDarkMode(!darkMode)}
            aria-label="Toggle theme"
          >
            {darkMode ? '☀️' : '🌙'}
          </button>
        </header>

        <main className="main-content">
          <section className="upload-section">
            <h2>Upload Your Image</h2>
            <div className="upload-area">
              <input
                type="file"
                id="file-input"
                accept="image/*"
                onChange={handleImageSelect}
                className="file-input"
              />
              <label htmlFor="file-input" className="file-label">
                <div className="upload-icon">📁</div>
                <p>Click to select an image</p>
                <span className="file-hint">PNG, JPG up to 10MB</span>
              </label>
            </div>

            {imagePreview && (
              <div className={`preview-container ${selectedImage ? 'active' : ''}`}>
                <img src={imagePreview} alt="Preview" className="preview-image" />
                <div className="preview-overlay">Selected</div>
              </div>
            )}

            <div className="button-group">
              <button
                className={`btn btn-primary ${isUploading ? 'loading' : ''}`}
                onClick={handleUpload}
                disabled={!selectedImage || isUploading}
              >
                {isUploading ? (
                  <>
                    <span className="spinner"></span>
                    Uploading...
                  </>
                ) : (
                  'Upload Image'
                )}
              </button>

              <button
                className={`btn btn-secondary ${isConverting ? 'loading' : ''}`}
                onClick={handleConvert}
                disabled={!selectedImage || isConverting}
              >
                {isConverting ? (
                  <>
                    <span className="spinner"></span>
                    Converting...
                  </>
                ) : (
                  '✨ Convert to Game Character'
                )}
              </button>
            </div>

            {message && (
              <div className={`message ${message.includes('success') ? 'success' : 'info'}`}>
                {message}
              </div>
            )}
          </section>

          {resultImage && (
            <section className="result-section">
              <h2>AI Generated Character</h2>
              <div className="result-container">
                <img src={resultImage} alt="Result" className="result-image" />
                <div className="result-badge">AI Enhanced</div>
              </div>
              <button
                className="btn btn-download"
                onClick={handleDownload}
              >
                ⬇️ Download Character
              </button>
            </section>
          )}
        </main>
      </div>
    </div>
  );
}

export default App;