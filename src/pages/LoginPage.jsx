// src/pages/LoginPage.jsx
import { useState } from 'react';
import { useNavigate } from 'react-router-dom'; // Yönlendirme için
import { auth } from '../firebaseConfig.js';
import { signInWithEmailAndPassword } from 'firebase/auth';

function LoginPage() {
  const navigate = useNavigate(); // Sayfa yönlendiricisi
  const [email, setEmail] = useState('admin@diyetisyen.com');
  const [password, setPassword] = useState('password123');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false); // Yükleniyor durumu

  const handleLogin = (e) => {
    e.preventDefault();
    setError('');
    setLoading(true); // Yükleniyor...

    signInWithEmailAndPassword(auth, email, password)
      .then((userCredential) => {
        return userCredential.user.getIdToken();
      })
      .then((idToken) => {
        // BAŞARILI! Token'ı tarayıcının hafızasına kaydet
        localStorage.setItem('adminToken', idToken);
        
        // Yüklenmeyi durdur ve /dashboard'a yönlendir
        setLoading(false);
        navigate('/dashboard');
      })
      .catch((err) => {
        setError("Giriş hatası: " + err.message);
        setLoading(false); // Yüklenmeyi durdur
      });
  };

  return (
    <div className="login-container">
      <h2>Admin Paneli Giriş</h2>
      <form onSubmit={handleLogin}>
        <div className="form-group">
          <label>E-posta:</label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>
        <div className="form-group">
          <label>Şifre:</label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </div>
        
        {/* Buton, yükleniyorsa devre dışı kalır */}
        <button type="submit" disabled={loading}>
          {loading ? 'Giriş Yapılıyor...' : 'Giriş Yap'}
          
        </button>
      </form>
      
      {error && <p className="error-message">{error}</p>}
    </div>
  );
}

export default LoginPage;