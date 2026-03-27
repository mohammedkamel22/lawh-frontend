import { useState } from 'react';

function ParentDashboard() {
  // بيانات مؤقتة بتطابق الباك اند (عشان نجرب بيها)
  const [childData] = useState({
    name: "أحمد",
    dailyTarget: 20,
    completed: 15,
    // إحصائيات التقييم اللي الطالب عملها وهو بيذاكر
    stats: { easy: 10, medium: 3, hard: 2 } 
  });

  const percentage = Math.round((childData.completed / childData.dailyTarget) * 100);

  return (
    <div style={{ maxWidth: '600px', margin: '50px auto', fontFamily: 'sans-serif' }}>
      <h2>👨‍👩‍👦 لوحة متابعة ولي الأمر</h2>
      <p>مرحباً بك، إليك تقرير أداء بطلنا: <strong>{childData.name}</strong></p>

      {/* كارت الإنجاز العام */}
      <div style={{ padding: '20px', border: '1px solid #ccc', borderRadius: '10px', backgroundColor: '#f9f9f9', marginBottom: '20px' }}>
        <h3>الإنجاز اليومي 🎯</h3>
        <div style={{ width: '100%', backgroundColor: '#e0e0e0', borderRadius: '10px', height: '20px', overflow: 'hidden', marginBottom: '10px' }}>
          <div style={{ width: `${percentage}%`, backgroundColor: '#4CAF50', height: '100%' }} />
        </div>
        <p>{percentage}% مكتمل ({childData.completed} من أصل {childData.dailyTarget} بطاقة)</p>
      </div>

      {/* كارت تحليل مستوى الصعوبة */}
      <div style={{ padding: '20px', border: '1px solid #ccc', borderRadius: '10px', backgroundColor: '#fff' }}>
        <h3>تحليل مستوى الصعوبة اليوم 📊</h3>
        <p style={{ color: '#555', fontSize: '14px' }}>يساعدك هذا التحليل على معرفة الأجزاء التي تحتاج لمراجعة إضافية.</p>
        
        <ul style={{ listStyleType: 'none', padding: 0 }}>
          <li style={{ padding: '10px 0', borderBottom: '1px solid #eee' }}>
            🟢 <strong>سهل:</strong> {childData.stats.easy} بطاقات
          </li>
          <li style={{ padding: '10px 0', borderBottom: '1px solid #eee' }}>
            🟡 <strong>متوسط:</strong> {childData.stats.medium} بطاقات
          </li>
          <li style={{ padding: '10px 0' }}>
            🔴 <strong>صعب:</strong> {childData.stats.hard} بطاقات (تحتاج مراجعة أكثر)
          </li>
        </ul>
      </div>
    </div>
  );
}

export default ParentDashboard;