import { useState } from 'react';
import { Link } from 'react-router-dom';

function Signup() {
  // حالة (State) بتجمع كل بيانات الطالب اللي الباك اند محتاجها
  const [formData, setFormData] = useState({
    username: '',
    email: '',
    password: '',
    grade: 'الثالث الإعدادي', // القيمة الافتراضية حسب الموديل بتاعك
    department: ''
  });

  // دالة لتحديث أي حقل في الـ State لما الطالب يكتب فيه
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault(); // عشان الصفحة متعملش ريفريش
    console.log("بيانات التسجيل اللي هتروح للباك اند:", formData);
    // قدام هنستخدم axios هنا عشان نبعت الـ formData للـ Node.js
  };

  return (
    <div style={{ maxWidth: '400px', margin: '50px auto', textAlign: 'center' }}>
      <h2>إنشاء حساب طالب جديد</h2>
      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
        
        <input type="text" name="username" placeholder="اسم المستخدم" required onChange={handleChange} style={{ padding: '10px' }} />
        <input type="email" name="email" placeholder="البريد الإلكتروني" required onChange={handleChange} style={{ padding: '10px' }} />
        <input type="password" name="password" placeholder="كلمة المرور" required onChange={handleChange} style={{ padding: '10px' }} />
        
       {/* قائمة اختيار الصف الدراسي */}
<select name="grade" value={formData.grade} onChange={handleChange} style={{ padding: '10px' }}>
  <option value="الأول الإعدادي">الأول الإعدادي</option>
  <option value="الثاني الإعدادي">الثاني الإعدادي</option>
  <option value="الثالث الإعدادي">الثالث الإعدادي</option>
  <option value="الأول الثانوي">الأول الثانوي</option>
  <option value="الثاني الثانوي">الثاني الثانوي</option>
  <option value="الثالث الثانوي">الثالث الثانوي</option>
</select>

{/* الرندر الشرطي: القائمة دي مش هتظهر إلا لو الطالب اختار ثانوي */}
{formData.grade.includes('الثانوي') && (
  <select name="department" value={formData.department} onChange={handleChange} style={{ padding: '10px' }}>
    <option value="القسم العلمي">القسم العلمي</option>
    <option value="القسم الأدبي">القسم الأدبي</option>
  </select>
)}

        <button type="submit" style={{ padding: '10px', backgroundColor: '#4CAF50', color: 'white', border: 'none', cursor: 'pointer' }}>
          إنشاء حساب
        </button>
      </form>
      
      <p style={{ marginTop: '20px' }}>
        لديك حساب بالفعل؟ <Link to="/">تسجيل الدخول</Link>
      </p>
    </div>
  );
}

export default Signup;