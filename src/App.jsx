import { useState } from 'react';
import reactLogo from './assets/react.svg';
import viteLogo from '/vite.svg';
import './App.css';

function App() {
  const [showMain, setShowMain] = useState(false);
  const [showArticle, setShowArticle] = useState(false);

  return (
    <div className="app-container">
      {!showMain ? (
        // Tampilan Awal
        <div className="welcome-screen">
          <h1>Selamat Datang 🚀</h1>
          <button onClick={() => setShowMain(true)}>Masuk</button>
        </div>
      ) : !showArticle ? (
        // HELLO WORLD
        <div className="main-screen">
          <div className="logo-container">
            <a href="https://vite.dev" target="_blank">
              <img src={viteLogo} className="logo" alt="Vite logo" />
            </a>
            <a href="https://react.dev" target="_blank">
              <img src={reactLogo} className="logo react" alt="React logo" />
            </a>
          </div>
          <h1>HELLO WORLD</h1>
          <div className="card">
            <p>Selamat datang di halaman saya</p>
            <button onClick={() => setShowArticle(true)}>Lihat Artikel</button>
          </div>
        </div>
      ) : (
        // ARTIKEL
        <div className="article-screen">
          <h1>📘 Mengenal Bahasa Pemrograman</h1>
          <p>
            Bahasa pemrograman adalah instruksi yang digunakan untuk
            memberikan perintah kepada komputer. Dengan bahasa ini,
            komputer dapat menjalankan berbagai proses mulai dari
            perhitungan sederhana hingga sistem kompleks.
          </p>

          <h2>1. Pentingnya Mempelajari Bahasa Pemrograman</h2>
          <ul>
            <li>Pengembangan teknologi digital</li>
            <li>Efisiensi dan otomatisasi</li>
            <li>Peluang karier di bidang IT</li>
            <li>Meningkatkan inovasi dan kreativitas</li>
          </ul>

          <h2>2. Fungsi Utama</h2>
          <table>
            <thead>
              <tr>
                <th>Fungsi</th>
                <th>Keterangan</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Pembuatan Aplikasi</td>
                <td>Digunakan untuk aplikasi web, mobile, hingga desktop.</td>
              </tr>
              <tr>
                <td>Pengelolaan Data</td>
                <td>Membantu analisis big data dan AI.</td>
              </tr>
              <tr>
                <td>Kontrol Perangkat</td>
                <td>Mengendalikan hardware dan IoT.</td>
              </tr>
              <tr>
                <td>Otomatisasi</td>
                <td>Mengurangi pekerjaan manual dengan sistem otomatis.</td>
              </tr>
            </tbody>
          </table>

          <h2>3. Contoh Bahasa Pemrograman Populer</h2>
          <p>
            Beberapa bahasa yang banyak digunakan di dunia teknologi:
          </p>
          <ol>
            <li><b>Python</b> – sederhana, sering digunakan dalam AI & data science.</li>
            <li><b>JavaScript</b> – bahasa utama web interaktif.</li>
            <li><b>Java</b> – populer untuk aplikasi Android.</li>
            <li><b>C++</b> – dipakai untuk game dan aplikasi performa tinggi.</li>
            <li><b>PHP</b> – banyak dipakai untuk website berbasis server.</li>
          </ol>

          <h2>4. Kesimpulan</h2>
          <p>
            Bahasa pemrograman adalah fondasi utama dalam dunia digital.
            Dengan mempelajarinya, seseorang dapat menciptakan inovasi
            yang bermanfaat di berbagai bidang kehidupan.
          </p>

          <button onClick={() => setShowArticle(false)}>Kembali</button>
        </div>
      )}
    </div>
  );
}

export default App;
