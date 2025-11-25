import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

function AdminDashboard() {
  const navigate = useNavigate();
  const [data, setData] = useState([]);

  // Saat halaman dibuka, ambil data dari LocalStorage
  useEffect(() => {
    const storedData = JSON.parse(localStorage.getItem('itilData')) || [];
    setData(storedData);
  }, []);

  const handleClear = () => {
    if(window.confirm("Apakah Anda yakin ingin menghapus semua data rekap?")) {
      localStorage.removeItem('itilData');
      setData([]);
    }
  }

  return (
    <div className="container">
      <div className="header-row">
        <h3>Administrator Panel</h3>
        <div className="action-buttons">
          <button onClick={handleClear} className="btn-danger">Hapus Data</button>
          <button onClick={() => navigate('/')} className="btn-secondary">Logout</button>
        </div>
      </div>

      <div className="card">
        <h2>Rekapitulasi Kesiapan Infrastruktur TI</h2>
        <p>Berikut adalah hasil input assessment dari karyawan.</p>

        <div className="table-wrapper">
          <table className="custom-table">
            <thead>
              <tr>
                <th>Nama Karyawan</th>
                <th>Tanggal</th>
                <th>Strategy</th>
                <th>Design</th>
                <th>Transition</th>
                <th>Operation</th>
                <th>CSI</th>
                <th>Total Skor</th>
                <th>Catatan</th>
              </tr>
            </thead>
            <tbody>
              {data.length > 0 ? (
                data.map((row) => (
                  <tr key={row.id}>
                    <td>{row.name}</td>
                    <td>{row.date}</td>
                    <td>{row.scores.strategy}</td>
                    <td>{row.scores.design}</td>
                    <td>{row.scores.transition}</td>
                    <td>{row.scores.operation}</td>
                    <td>{row.scores.csi}</td>
                    <td><strong>{row.total}</strong></td>
                    <td>{row.notes}</td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="9" align="center">Belum ada data yang masuk.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default AdminDashboard;