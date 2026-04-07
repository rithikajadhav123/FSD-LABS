import { useState, useEffect } from 'react';
import './App.css';

function App() {
  const [permission, setPermission] = useState(Notification.permission);
  const [product, setProduct] = useState(null);
  const [deferredPrompt, setDeferredPrompt] = useState(null);

  // Install prompt
  useEffect(() => {
    window.addEventListener('beforeinstallprompt', (e) => {
      e.preventDefault();
      setDeferredPrompt(e);
    });
  }, []);

  const handleInstallClick = async () => {
    if (deferredPrompt) {
      deferredPrompt.prompt();
      const { outcome } = await deferredPrompt.userChoice;
      if (outcome === 'accepted') {
        console.log('App installed');
      }
      setDeferredPrompt(null);
    }
  };

  // Notification permission
  const requestNotificationPermission = async () => {
    if (!('Notification' in window)) {
      alert("Browser does not support notifications");
      return;
    }
    const status = await Notification.requestPermission();
    setPermission(status);
  };

  // Fetch product
  const fetchSampleProduct = async () => {
    const res = await fetch('https://fakestoreapi.com/products/1');
    const data = await res.json();
    setProduct(data);
  };

  return (
    <div style={{ padding: '20px', maxWidth: '500px', margin: 'auto' }}>
      <h1>PWA Deal Alerts</h1>

      {/* Install Button */}
      {deferredPrompt && (
        <div style={{ marginBottom: '20px', background: '#e0f7fa', padding: '10px' }}>
          <p>Install this app for better experience</p>
          <button onClick={handleInstallClick}>Install App</button>
        </div>
      )}

      {/* Notification Permission */}
      <div style={{ marginBottom: '20px', background: '#f4f4f4', padding: '10px' }}>
        <p><b>Status:</b> {permission}</p>
        {permission !== 'granted' && (
          <button onClick={requestNotificationPermission}>
            Enable Notifications
          </button>
        )}
      </div>

      {/* Fetch Data */}
      <button onClick={fetchSampleProduct}>Fetch Product</button>

      {product && (
        <div style={{ marginTop: '20px' }}>
          <h3>{product.title}</h3>
          <p>${product.price}</p>
        </div>
      )}
    </div>
  );
}

export default App;