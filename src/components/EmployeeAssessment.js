import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

function EmployeeAssessment() {
  const navigate = useNavigate();
  const currentUser = localStorage.getItem('currentUser');

  const [form, setForm] = useState({
    strategy: 1,
    design: 1,
    transition: 1,
    operation: 1,
    csi: 1,
    notes: ''
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // 1. Ambil data lama dari penyimpanan browser
    const existingData = JSON.parse(localStorage.getItem('itilData')) || [];

    // 2. Siapkan data baru
    const newData = {
      id: Date.now(), // ID unik
      name: currentUser,
      date: new Date().toLocaleDateString(),
      scores: {
        strategy: parseInt(form.strategy),
        design: parseInt(form.design),
        transition: parseInt(form.transition),
        operation: parseInt(form.operation),
        csi: parseInt(form.csi),
      },
      // Hitung total skor otomatis
      total: parseInt(form.strategy) + parseInt(form.design) + parseInt(form.transition) + parseInt(form.operation) + parseInt(form.csi),
      notes: form.notes
    };

    // 3. Simpan kembali ke penyimpanan browser
    existingData.push(newData);
    localStorage.setItem('itilData', JSON.stringify(existingData));

    alert('Data berhasil dikirim! Terima kasih.');
    navigate('/'); // Kembali ke menu login
  };

  return (
    <div className="container">
      <div className="header-row">
        <h3>Halo, {currentUser}</h3>
        <button onClick={() => navigate('/')} className="btn-secondary">Logout</button>
      </div>
      
      <div className="card">
        <h2>Form Assessment ITIL</h2>
        <p>Mohon nilai tingkat kematangan (Maturity Level) infrastruktur TI saat ini (Skala 1-5).</p>
        
        <form onSubmit={handleSubmit}>
          <div className="form-grid">
            {/* Pertanyaan 1 */}
            <div className="form-group">
              <label>1. Service Strategy (Strategi Layanan)</label>
              <select name="strategy" value={form.strategy} onChange={handleChange} className="input-field">
                <option value="1">1 - Initial</option>
                <option value="2">2 - Repeatable</option>
                <option value="3">3 - Defined</option>
                <option value="4">4 - Managed</option>
                <option value="5">5 - Optimized</option>
              </select>
            </div>

            {/* Pertanyaan 2 */}
            <div className="form-group">
              <label>2. Service Design (Desain Layanan)</label>
              <select name="design" value={form.design} onChange={handleChange} className="input-field">
                <option value="1">1 - Initial</option>
                <option value="2">2 - Repeatable</option>
                <option value="3">3 - Defined</option>
                <option value="4">4 - Managed</option>
                <option value="5">5 - Optimized</option>
              </select>
            </div>

            {/* Pertanyaan 3 */}
            <div className="form-group">
              <label>3. Service Transition (Transisi Layanan)</label>
              <select name="transition" value={form.transition} onChange={handleChange} className="input-field">
                <option value="1">1 - Initial</option>
                <option value="2">2 - Repeatable</option>
                <option value="3">3 - Defined</option>
                <option value="4">4 - Managed</option>
                <option value="5">5 - Optimized</option>
              </select>
            </div>

            {/* Pertanyaan 4 */}
            <div className="form-group">
              <label>4. Service Operation (Operasional)</label>
              <select name="operation" value={form.operation} onChange={handleChange} className="input-field">
                <option value="1">1 - Initial</option>
                <option value="2">2 - Repeatable</option>
                <option value="3">3 - Defined</option>
                <option value="4">4 - Managed</option>
                <option value="5">5 - Optimized</option>
              </select>
            </div>

            {/* Pertanyaan 5 */}
            <div className="form-group">
              <label>5. CSI (Peningkatan Berkelanjutan)</label>
              <select name="csi" value={form.csi} onChange={handleChange} className="input-field">
                <option value="1">1 - Initial</option>
                <option value="2">2 - Repeatable</option>
                <option value="3">3 - Defined</option>
                <option value="4">4 - Managed</option>
                <option value="5">5 - Optimized</option>
              </select>
            </div>
          </div>

          <div className="form-group">
            <label>Catatan Tambahan (Opsional)</label>
            <textarea name="notes" value={form.notes} onChange={handleChange} className="input-field" rows="3"></textarea>
          </div>

          <button type="submit" className="btn-primary">Kirim Data</button>
        </form>
      </div>
    </div>
  );
}

export default EmployeeAssessment;