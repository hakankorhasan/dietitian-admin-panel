// src/App.jsx
import { Routes, Route, Navigate } from 'react-router-dom';
import LoginPage from './pages/LoginPage';
import DashboardPage from './pages/DashboardPage';
import './App.css'; // Temizlediğimiz CSS dosyasını import et

function App() {
  
  // TODO: Buraya Firebase'den "giriş yapılmış mı?" kontrolü eklenecek.
  // const [user] = useAuthState(auth);
  // Şimdilik test için manuel olarak ayarlayalım:
  const isAuthenticated = false; // Bunu 'true' yaparsan direkt Dashboard'a gider

  return (
    <Routes>
      
      {/* /login adresine gidersen LoginPage'i göster */}
      <Route path="/login" element={<LoginPage />} />
      
      {/* /dashboard adresine gidersen DashboardPage'i göster */}
      <Route path="/dashboard" element={<DashboardPage />} />

      {/* Ana adrese (/) gidersen:
          Eğer giriş yapılmışsa (isAuthenticated) -> /dashboard'a yönlendir
          Eğer giriş yapılmamışsa -> /login'e yönlendir
      */}
      <Route 
        path="/" 
        element={isAuthenticated ? <Navigate to="/dashboard" /> : <Navigate to="/login" />} 
      />

    </Routes>
  );
}

export default App;