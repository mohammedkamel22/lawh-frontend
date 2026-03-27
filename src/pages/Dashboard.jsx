import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';

function Dashboard() {
  // 1. جهزنا State فاضية عشان نحط فيها البيانات لما تيجي من الباك اند
  const [studyPlan, setStudyPlan] = useState({ dailyQuota: 0, completedCards: 0 });
  
  // State جديدة عشان نعرف إحنا لسه بنحمل البيانات ولا خلصنا
  const [isLoading, setIsLoading] = useState(true);

  // 2. استخدام useEffect عشان نكلم الباك اند مرة واحدة بس
  useEffect(() => {
    // دالة بتجيب البيانات
    const fetchData = async () => {
      try {
        // ده شكل الكود الحقيقي اللي هيكلم الـ Node.js (هنفعله لما نظبط الباك اند)
        // const response = await axios.get('http://localhost:5000/api/plan');
        // setStudyPlan(response.data);

        // مؤقتاً: هنعمل محاكاة (Simulation) كأننا بنكلم باك اند وبياخد ثانية عشان يرد
        setTimeout(() => {
          setStudyPlan({ dailyQuota: 20, completedCards: 15 });
          setIsLoading(false); // كده التحميل خلص
        }, 1000);

      } catch (error) {
        console.error("حصل خطأ:", error);
      }
    };

    fetchData(); // بنشغل الدالة
  }, []); // القوسين الفاضيين [] دول سر اللعبة: معناهم "نفذ الكود ده مرة واحدة بس أول ما الشاشة تفتح"

  const percentage = studyPlan.dailyQuota > 0 
    ? Math.round((studyPlan.completedCards / studyPlan.dailyQuota) * 100) 
    : 0;

  // ... (باقي كود الشاشة اللي كتبناه المرة اللي فاتت)
  return (
    <div style={{ maxWidth: '600px', margin: '50px auto', fontFamily: 'sans-serif' }}>
      <h2>أهلاً بك 👋</h2>

      {/* لو لسه بنحمل، اعرض الرسالة دي */}
      {isLoading && <h3 style={{ textAlign: 'center', color: '#888' }}>جاري تحميل بياناتك... ⏳</h3>}

      {/* لو التحميل خلص (!isLoading)، اعرض شريط التقدم */}
      {!isLoading && (
        <div style={{ padding: '20px', border: '1px solid #ccc', borderRadius: '10px' }}>
          <p>أنجزت {studyPlan.completedCards} من أصل {studyPlan.dailyQuota} بطاقة</p>
          <div style={{ width: '100%', backgroundColor: '#e0e0e0', borderRadius: '10px', height: '20px' }}>
            <div style={{ width: `${percentage}%`, backgroundColor: '#4CAF50', height: '100%' }} />
          </div>
        </div>
      )}

      <div style={{ marginTop: '30px', textAlign: 'center' }}>
        <Link to="/study" style={{ padding: '10px 20px', backgroundColor: '#ff9800', color: 'white', textDecoration: 'none', borderRadius: '5px' }}>
          ابدأ المذاكرة الآن 🚀
        </Link>
      </div>
    </div>
  );
}

export default Dashboard;