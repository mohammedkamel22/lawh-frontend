import { BrowserRouter as Router, Routes, Route, Link, useNavigate } from 'react-router-dom';
import StudySession from './pages/StudySession';
import Login from './pages/Login'; 
import Signup from './pages/Signup';
import Dashboard from './pages/Dashboard';
import ParentDashboard from './pages/ParentDashboard';

// عملنا شريط التنقل في Component لوحده عشان نقدر نستخدم فيه useNavigate
function Navbar() {
  const navigate = useNavigate();

  const handleLogout = () => {
    // مستقبلاً: هنا هنمسح التوكن (Token) بتاع المستخدم من المتصفح
    alert("تم تسجيل الخروج بنجاح 👋");
    navigate('/'); // نرجعه لشاشة تسجيل الدخول
  };

  return (
    <nav style={{ padding: '15px', backgroundColor: '#2196F3', marginBottom: '20px', display: 'flex', gap: '15px', alignItems: 'center' }}>
      <Link to="/" style={{ textDecoration: 'none', color: '#333', fontWeight: 'bold' }}>دخول</Link>
      <Link to="/signup" style={{ textDecoration: 'none', color: '#333', fontWeight: 'bold' }}>إنشاء حساب</Link>
      <Link to="/dashboard" style={{ textDecoration: 'none', color: '#333', fontWeight: 'bold' }}>الطالب</Link>
      <Link to="/parent" style={{ textDecoration: 'none', color: '#333', fontWeight: 'bold' }}>ولي الأمر</Link>
      
      {/* زرار تسجيل الخروج أخد مسافة (marginRight: auto) عشان يروح في آخر الشريط */}
      <button 
        onClick={handleLogout} 
        style={{ marginRight: 'auto', padding: '8px 15px', backgroundColor: '#f44336', color: 'white', border: 'none', borderRadius: '5px', cursor: 'pointer' }}
      >
        تسجيل الخروج 🚪
      </button>
    </nav>
  );
}

function App() {
  return (
    <Router>
      <Navbar /> {/* ضفنا شريط التنقل هنا */}

      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/study" element={<StudySession />} />
        <Route path="/parent" element={<ParentDashboard />} /> 
      </Routes>
    </Router>
  );
}

export default App;