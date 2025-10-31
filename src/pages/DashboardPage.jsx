// src/pages/DashboardPage.jsx
import { useState, useEffect } from 'react';
import axios from 'axios'; // API istekleri için axios'u import et
import { useNavigate } from 'react-router-dom';

// Backend API'mizin ana adresi
const API_URL = 'http://localhost:8000/api/v1';

function DashboardPage() {
  const navigate = useNavigate();
  const [pendingList, setPendingList] = useState([]); // Onay bekleyenlerin listesi
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);

  // Bu fonksiyon, hafızadaki (localStorage) token'ı alıp
  // API isteklerine eklemek için bir "header" (başlık) oluşturur
  const getAuthHeader = () => {
    const token = localStorage.getItem('adminToken');
    return {
      headers: {
        'Authorization': `Bearer ${token}`
      }
    };
  };

  const fetchPendingList = () => {
    setLoading(true);
    setError('');

    axios.get(`${API_URL}/admin/pending-list`, getAuthHeader())
      .then(response => {
        setPendingList(response.data.data);
        setLoading(false);
      })
      .catch(err => {
        console.error('Veri çekme hatası:', err);
        setError('Veri çekilemedi. Token süresi dolmuş olabilir.');
        setLoading(false);
        if (err.response && (err.response.status === 401 || err.response.status === 403)) {
          handleLogout();
        }
      });
  };

  // Bu 'useEffect', sayfa İLK AÇILDIĞINDA sadece 1 kez çalışır
  useEffect(() => {
    fetchPendingList();
  }, []); // [] -> "sadece 1 kez çalış" demek

  // --- DÜĞME FONKSİYONLARI ---

  const handleApprove = (dietitianId) => {
    if (!window.confirm('Bu diyetisyeni onaylamak istediğinizden emin misiniz?')) {
      return;
    }
    
    axios.post(`${API_URL}/admin/approve/${dietitianId}`, {}, getAuthHeader())
      .then(response => {
        alert('Diyetisyen başarıyla onaylandı!');
        fetchPendingList(); 
      })
      .catch(err => {
        console.error('Onaylama hatası:', err);
        alert('Hata: ' + err.response.data.message);
      });
  };
  
  // Reddet Düğmesi (Sizin için /reject rotasını da ekledim)
  const handleReject = (dietitianId) => {
    if (!window.confirm('Bu diyetisyeni reddetmek istediğinizden emin misiniz?')) {
      return;
    }
    
    axios.post(`${API_URL}/admin/reject/${dietitianId}`, {}, getAuthHeader())
      .then(response => {
        alert('Diyetisyen başarıyla reddedildi!');
        // Listeyi yenile
        fetchPendingList();
      })
      .catch(err => {
        console.error('Reddetme hatası:', err);
        alert('Hata: ' + err.response.data.message);
      });
  };

  // Çıkış Yap Fonksiyonu
  const handleLogout = () => {
    localStorage.removeItem('adminToken'); // Token'ı sil
    navigate('/login'); // Login'e yönlendir
  };

  // --- GÖRÜNÜM (RENDER) ---
  
  if (loading) {
    return <div>Veriler yükleniyor...</div>;
  }

  if (error) {
    return <div><p style={{color: 'red'}}>{error}</p><button onClick={handleLogout}>Tekrar Giriş Yap</button></div>;
  }

  return (
    <div style={{ width: '90%' }}>
      <h1>Onay Bekleyen Diyetisyenler</h1>
      <button onClick={handleLogout} style={{ position: 'absolute', top: '20px', right: '20px' }}>
        Çıkış Yap
      </button>
      
      {pendingList.length === 0 ? (
        <p>Onay bekleyen diyetisyen bulunmamaktadır.</p>
      ) : (
        <table border="1" style={{ width: '100%', borderCollapse: 'collapse' }}>
          <thead>
            <tr>
              <th>İsim</th>
              <th>Soyisim</th>
              <th>E-posta</th>
              <th>Belge</th>
              <th>Eylemler</th>
            </tr>
          </thead>
          <tbody>
            {/* Listeyi (array) 'map' fonksiyonu ile dönüp her biri için bir tablo satırı (tr) oluştur */}
            {pendingList.map(dietitian => (
              <tr key={dietitian.dietitian_id}>
                <td>{dietitian.first_name}</td>
                <td>{dietitian.last_name}</td>
                <td>{dietitian.email}</td>
                <td>
                  <a href={dietitian.verification_document_url} target="_blank" rel="noopener noreferrer">
                    Belgeyi Görüntüle
                  </a>
                </td>
                <td>
                  <button 
                    onClick={() => handleApprove(dietitian.dietitian_id)} 
                    style={{ backgroundColor: '#4CAF50', marginRight: '5px' }}
                  >
                    Onayla
                  </button>
                  <button 
                    onClick={() => handleReject(dietitian.dietitian_id)}
                    style={{ backgroundColor: '#f44336' }}
                  >
                    Reddet
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default DashboardPage;