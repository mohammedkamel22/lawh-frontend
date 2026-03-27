import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate(); // أداة عشان ننقل الطالب لشاشة تانية برمجياً بعد ما يسجل

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("محاولة تسجيل دخول بـ:", email, password);
    // مؤقتاً: هنعتبر إنه سجل دخول بنجاح ونوديه لشاشة لوحة التحكم
    navigate('/dashboard'); 
  };

  return (
    <div style={{ maxWidth: '400px', margin: '50px auto', textAlign: 'center' }}>
      <h2>تسجيل الدخول</h2>
      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
        
        <input 
          type="email" 
          placeholder="البريد الإلكتروني" 
          required 
          value={email}
          onChange={(e) => setEmail(e.target.value)} 
          style={{ padding: '10px' }} 
        />
        
        <input 
          type="password" 
          placeholder="كلمة المرور" 
          required 
          value={password}
          onChange={(e) => setPassword(e.target.value)} 
          style={{ padding: '10px' }} 
        />

        <button type="submit" style={{ padding: '10px', backgroundColor: '#2196F3', color: 'white', border: 'none', cursor: 'pointer' }}>
          دخول
        </button>
      </form>

      <p style={{ marginTop: '20px' }}>
        ليس لديك حساب؟ <Link to="/signup">إنشاء حساب جديد</Link>
      </p>
    </div>
  );
}

export default Login;