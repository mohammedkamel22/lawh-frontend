function Flashcard({ question, answer, isFlipped, onFlip }) {
  return (
    <div 
      onClick={onFlip}
      style={{ 
        border: '2px solid #333', 
        padding: '40px', 
        cursor: 'pointer', 
        textAlign: 'center',
        width: '300px',
        height: '200px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontSize: '24px',
        backgroundColor: isFlipped ? '#1b7e26' : '#072b03' // تغيير اللون للتوضيح
      }}
    >
      {isFlipped ? answer : question}
    </div>
  );
}

export default Flashcard;