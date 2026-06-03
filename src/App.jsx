import { useEffect, useState } from 'react';

function App() {
  const [deferredPrompt, setDeferredPrompt] = useState(null);

  useEffect(() => {
    window.addEventListener('beforeinstallprompt', (e) => {
      e.preventDefault();
      setDeferredPrompt(e);
    });
  }, []);

  const handleInstall = () => {
    if (deferredPrompt) {
      deferredPrompt.prompt();
      deferredPrompt.userChoice.then((choiceResult) => {
        setDeferredPrompt(null);
      });
    } else {
      // Manifest hali tayyor bo'lmasa, foydalanuvchiga eslatma beramiz
      alert("Hozircha PWA manifest sozlanmagan. Iltimos, vite-plugin-pwa sozlamalarini tekshiring.");
    }
  };

  return (
    <div style={{ padding: '20px' }}>
      <h1>Sozlamalar</h1>
      
      {/* SHU YERNI O'ZGARTIRDIK: tugmani har doim ko'rsatamiz */}
      <button 
        onClick={handleInstall} 
        style={{ padding: '10px 20px', cursor: 'pointer', backgroundColor: '#007bff', color: 'white', border: 'none', borderRadius: '5px' }}
      >
        Ekranga qo'shish
      </button>
    </div>
  );
}

export default App;