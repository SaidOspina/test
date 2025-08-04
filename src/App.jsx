import React from 'react';
import './App.css';

const App = () => {
  const handleBackToHome = () => {
    // En una aplicación real, esto navegaría a la página principal
    window.location.href = '/';
  };

  return (
    <>
      <div className="container">
        <div className="content">
          {/* Header 404 */}
          <div className="header">
            <h1 className="error-code">404 NOT FOUND</h1>
          </div>

          <div className="main-content">
            {/* Scarecrow Image */}
            <div className="image-container">
              <img 
                src="https://res.cloudinary.com/dqaxadodm/image/upload/v1754334279/preview-removebg-preview_nl4vnb.png" 
                alt="Scarecrow 404" 
                className="scarecrow-image"
              />
            </div>

            {/* Text Content */}
            <div className="text-content">
              <h1 className="main-title">
                I have bad news for you
              </h1>
              
              <p className="description">
                The page you are looking for might be removed or is temporarily unavailable
              </p>

              <button 
                onClick={handleBackToHome}
                className="back-button"
              >
                BACK TO HOMEPAGE
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default App;