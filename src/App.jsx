import { useState } from 'react';
import './App.css';

function App() {
  // State untuk mengontrol halaman mana yang sedang aktif
  const [activeTab, setActiveTab] = useState('store');

  const mockGames = [
    { id: 1, title: "Counter-Strike 2", price: "Free to Play", tags: "FPS, Action", imgUrl: "https://cdn.akamai.steamstatic.com/steam/apps/730/header.jpg" },
    { id: 2, title: "Dota 2", price: "Free to Play", tags: "MOBA, Strategy", imgUrl: "https://cdn.akamai.steamstatic.com/steam/apps/570/header.jpg" },
    { id: 3, title: "PUBG: BATTLEGROUNDS", price: "Free to Play", tags: "Survival, Shooter", imgUrl: "https://cdn.akamai.steamstatic.com/steam/apps/578080/header.jpg" },
    { id: 4, title: "Apex Legends", price: "Free to Play", tags: "Hero Shooter, FPS", imgUrl: "https://cdn.akamai.steamstatic.com/steam/apps/1172470/header.jpg" },
    { id: 5, title: "Grand Theft Auto V", price: "Rp 150.000", tags: "Open World, Action", imgUrl: "https://cdn.akamai.steamstatic.com/steam/apps/271590/header.jpg" },
    { id: 6, title: "Cyberpunk 2077", price: "Rp 700.000", tags: "RPG, Sci-fi", imgUrl: "https://cdn.akamai.steamstatic.com/steam/apps/1091500/header.jpg" },
    { id: 7, title: "Rust", price: "Rp 260.000", tags: "Survival, Multiplayer", imgUrl: "https://cdn.akamai.steamstatic.com/steam/apps/252490/header.jpg" },
    { id: 8, title: "Monster Hunter: World", price: "Rp 330.000", tags: "Action, RPG", imgUrl: "https://cdn.akamai.steamstatic.com/steam/apps/582010/header.jpg" }
  ];

  // Fungsi untuk me-render konten berdasarkan tab yang aktif
  const renderContent = () => {
    switch (activeTab) {
      case 'store':
        return (
          <>
            <section className="search-bar">
              <input type="text" placeholder="Cari game favoritmu di sini..." />
              <button className="neon-btn">Cari</button>
            </section>

            <section className="banner">
              <h2>Unggulan & Direkomendasikan</h2>
              <div className="banner-game">
                <img src={mockGames[0].imgUrl} alt="Main Banner" className="banner-img" />
                <div className="banner-info">
                  <h3>Dunia Gaming Terluas</h3>
                  <p>Temukan ribuan game seru, dari FPS intens hingga petualangan epik. Mainkan sekarang bersama jutaan pemain lainnya!</p>
                  <button className="cta-button">Mainkan Sekarang</button>
                </div>
              </div>
            </section>

            <section className="game-list">
              <div className="list-header">
                <h2>Paling Laris</h2>
                {/* Tombol Lihat Semua berfungsi mengubah state ke allGames */}
                <button className="text-btn" onClick={() => setActiveTab('allGames')}>
                  Lihat Semua Top Sellers →
                </button>
              </div>
              
              <div className="cards">
                {mockGames.slice(0, 4).map(game => ( // Hanya tampilkan 4 di halaman depan
                  <div key={game.id} className="card modern-card">
                    <img src={game.imgUrl} alt={game.title} className="card-img" />
                    <div className="card-info">
                      <h4>{game.title}</h4>
                      <p className="tags">{game.tags}</p>
                      <div className="price-tag">{game.price}</div>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          </>
        );
      
      case 'allGames':
        return (
          <section className="all-games-page fade-in">
            <h2>Semua Game (Top Sellers)</h2>
            <div className="grid-cards">
              {mockGames.map(game => (
                <div key={game.id} className="card grid-card">
                  <img src={game.imgUrl} alt={game.title} className="card-img" />
                  <div className="card-info">
                    <h4>{game.title}</h4>
                    <p className="tags">{game.tags}</p>
                    <div className="price-tag">{game.price}</div>
                  </div>
                </div>
              ))}
            </div>
          </section>
        );

      case 'community':
        return (
          <section className="page-content fade-in">
            <h2>Komunitas Gamer</h2>
            <div className="dummy-box">
              <h3>Forum Diskusi Sedang Aktif</h3>
              <p>Bergabunglah dengan ribuan player lainnya. Bagikan klip terbaikmu, cari teman mabar, atau diskusikan meta terbaru!</p>
              <button className="neon-btn">Masuk ke Forum</button>
            </div>
          </section>
        );

      case 'about':
        return (
          <section className="page-content fade-in">
            <h2>Tentang Toko Game Aditya</h2>
            <div className="dummy-box">
              <p>Toko Game Aditya adalah platform distribusi digital modern yang didedikasikan untuk memberikan pengalaman terbaik bagi para gamer. Kami menyediakan akses ke ribuan game dengan performa unduhan maksimal dan antarmuka pengguna yang mulus.</p>
            </div>
          </section>
        );

      case 'support':
        return (
          <section className="page-content fade-in">
            <h2>Pusat Bantuan</h2>
            <div className="dummy-box">
              <p>Mengalami masalah dengan akun atau game Anda? Tim Support kami siap membantu 24/7.</p>
              <input type="text" placeholder="Apa masalah yang Anda alami?" className="support-input" />
              <button className="cta-button" style={{marginTop: '10px'}}>Cari Solusi</button>
            </div>
          </section>
        );

      default:
        return null;
    }
  };

  return (
    <div className="app-wrapper">
     <header className="navbar-full glass-nav">
        <div className="navbar-content">
          {/* LOGO 3D BARU */}
          <div className="logo-section" onClick={() => setActiveTab('store')}>
            {/* LOGO CYBERPUNK / NEON CORE SVG */}
            <div className="cyber-logo-wrapper">
              <svg viewBox="0 0 100 100" className="neon-svg-logo">
                <defs>
                  {/* Efek Neon Glow Kustom */}
                  <filter id="neonGlow" x="-50%" y="-50%" width="200%" height="200%">
                    <feGaussianBlur in="SourceGraphic" stdDeviation="4" result="blur1" />
                    <feGaussianBlur in="SourceGraphic" stdDeviation="12" result="blur2" />
                    <feMerge>
                      <feMergeNode in="blur2" />
                      <feMergeNode in="blur1" />
                      <feMergeNode in="SourceGraphic" />
                    </feMerge>
                  </filter>
                </defs>
                {/* Hexagon Luar (Cyan) */}
                <polygon points="50,5 89,27.5 89,72.5 50,95 11,72.5 11,27.5" fill="none" stroke="#00f0ff" strokeWidth="4" filter="url(#neonGlow)" />
                {/* Hexagon Dalam (Ungu) */}
                <polygon points="50,22 74,36 74,64 50,78 26,64 26,36" fill="none" stroke="#8a2be2" strokeWidth="6" filter="url(#neonGlow)" />
                {/* Core Tengah (Cyan Terang) */}
                <circle cx="50" cy="50" r="10" fill="#00f0ff" filter="url(#neonGlow)" />
              </svg>
            </div>

            <h1 className="logo-3d-text">
              <span className="text-4ditsh03">4DITSH03</span>
              <span className="text-store">STORE</span>
            </h1>
          </div>

          <nav className="main-nav">
            <button className={activeTab === 'store' || activeTab === 'allGames' ? 'active' : ''} onClick={() => setActiveTab('store')}>Store</button>
            <button className={activeTab === 'community' ? 'active' : ''} onClick={() => setActiveTab('community')}>Community</button>
            <button className={activeTab === 'about' ? 'active' : ''} onClick={() => setActiveTab('about')}>About</button>
            <button className={activeTab === 'support' ? 'active' : ''} onClick={() => setActiveTab('support')}>Support</button>
          </nav>
          <div className="user-actions">
            <button className="install-btn neon-border">Install App</button>
            <a href="#" className="login-link">Login</a>
          </div>
        </div>
      </header>

      <main className="steam-container">
        {renderContent()}
      </main>
    </div>
  );
}

export default App;