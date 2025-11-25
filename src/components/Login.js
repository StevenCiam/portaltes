import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

// Import Gambar Logo (Pastikan file ini ada di folder src/images/)
import logo from '../images/Logo-acromix.png'; 

function Login() {
  const [username, setUsername] = useState('');
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    // Validasi input kosong
    if (!username.trim()) return alert('Mohon masukkan nama pengguna!');

    // Cek Role (Admin atau Karyawan)
    if (username.toLowerCase() === 'admin') {
      localStorage.setItem('role', 'admin');
      navigate('/admin');
    } else {
      localStorage.setItem('role', 'karyawan');
      localStorage.setItem('currentUser', username);
      navigate('/assessment');
    }
  };

  return (
    <div className="split-screen">
      
      {/* BAGIAN KIRI (PANEL BIRU) */}
      <div className="left-pane">
        
        {/* Logo Perusahaan */}
        <img src={logo} alt="Logo PT Arcomix" className="company-logo" />
        
        <div className="content">
          <h1>Halo!</h1>
          <h2>Selamat Datang di Portal ITIL<br />PT. Arcomix</h2>
          <p>
            Sistem Analisis Kesiapan infrastruktur TI<br />
            menggunakan framework ITIL untuk Mengukur kesiapan teknologi informasi guna mendorong transformasi digital dan keunggulan operasional perusahaan.
          </p>
        </div>
      </div>

      {/* BAGIAN KANAN (PANEL GELAP - LOGIN) */}
      <div className="right-pane">
        <div className="login-box">
          <h3>Login</h3>
          <p className="subtitle">Masuk ke akun Anda</p>
          
          <form onSubmit={handleLogin}>
            <div className="input-group">
              <input 
                type="text" 
                placeholder="Masukkan Username / Nama" 
                value={username}
                onChange={(e) => setUsername(e.target.value)}
              />
            </div>
            
            <button type="submit" className="btn-login">
              Masuk
            </button>
            
            <p className="hint">
              *Ketik <b>admin</b> untuk masuk sebagai Admin.<br/>
              *Ketik <b>nama Anda</b> untuk masuk sebagai Karyawan.
            </p>
          </form>
        </div>
      </div>
    </div>
  );
}

export default Login;