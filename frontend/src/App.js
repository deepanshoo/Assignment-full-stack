import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './App.css';

const API_BASE = 'http://localhost:5000';

function App() {
  const [images, setImages] = useState([]);
  const [uploading, setUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);

  useEffect(() => {
    fetchImages();
  }, []);

  const fetchImages = async () => {
    try {
      const response = await axios.get(`${API_BASE}/images`);
      setImages(response.data);
    } catch (error) {
      console.error('Error fetching images:', error);
    }
  };

  const handleFileUpload = async (event) => {
    const file = event.target.files[0];
    if (!file) return;

    if (file.size > 3 * 1024 * 1024) {
      alert('File size must be less than 3MB');
      return;
    }

    if (!['image/jpeg', 'image/png'].includes(file.type)) {
      alert('Only JPEG and PNG files are allowed');
      return;
    }

    const formData = new FormData();
    formData.append('image', file);

    setUploading(true);
    setUploadProgress(0);

    try {
      await axios.post(`${API_BASE}/upload`, formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
        onUploadProgress: (progressEvent) => {
          const progress = Math.round((progressEvent.loaded * 100) / progressEvent.total);
          setUploadProgress(progress);
        }
      });
      
      fetchImages();
      event.target.value = '';
    } catch (error) {
      console.error('Upload error:', error);
      alert('Upload failed');
    } finally {
      setUploading(false);
      setUploadProgress(0);
    }
  };

  const handleDelete = async (id) => {
    try {
      await axios.delete(`${API_BASE}/images/${id}`);
      fetchImages();
    } catch (error) {
      console.error('Delete error:', error);
      alert('Delete failed');
    }
  };

  return (
    <div className="app">
      <header className="header">
        <h1>Mini Image Gallery</h1>
      </header>

      <div className="upload-section">
        <input
          type="file"
          accept="image/jpeg,image/png"
          onChange={handleFileUpload}
          disabled={uploading}
          className="file-input"
        />
        {uploading && (
          <div className="progress-container">
            <div className="progress-bar">
              <div 
                className="progress-fill" 
                style={{ width: `${uploadProgress}%` }}
              ></div>
            </div>
            <span>{uploadProgress}%</span>
          </div>
        )}
      </div>

      <div className="gallery">
        {images.map((image) => (
          <div key={image.id} className="image-card">
            <img
              src={`${API_BASE}/images/${image.id}`}
              alt={image.filename}
              className="gallery-image"
            />
            <div className="image-info">
              <span className="filename">{image.filename}</span>
              <button
                onClick={() => handleDelete(image.id)}
                className="delete-btn"
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>

      {images.length === 0 && (
        <div className="empty-state">
          <p>No images uploaded yet. Upload your first image!</p>
        </div>
      )}
    </div>
  );
}

export default App;