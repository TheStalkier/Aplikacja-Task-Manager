import styles from './Calendar.module.css';

export default function CalendarPage() {
  const days = ['Pon', 'Wt', 'Śr', 'Czw', 'Pt', 'Sob', 'Ndz'];
  
  // Static mock data for demonstration
  const calendarDays = Array.from({ length: 31 }, (_, i) => i + 1);

  return (
    <div className={styles.calendarContainer}>
      <header className={styles.controls}>
        <h1 className={styles.monthName}>Kwiecień 2026</h1>
        <div style={{ display: 'flex', gap: '1rem' }}>
          <button className="btn btn-glass">Poprzedni</button>
          <button className="btn btn-glass">Następny</button>
          <button className="btn btn-primary">+ Dodaj wpis</button>
        </div>
      </header>

      <div className={styles.grid}>
        {days.map(day => (
          <div key={day} className={styles.dayHeader}>{day}</div>
        ))}
        
        {calendarDays.map(day => (
          <div key={day} className={`${styles.dayCell} ${day === 30 ? styles.today : ''}`}>
            <span className={styles.dayNumber}>{day}</span>
            
            {day === 12 && (
              <div className={`${styles.event} ${styles.eventDawid}`}>
                08:00 Praca
              </div>
            )}
            
            {day === 12 && (
              <div className={`${styles.event} ${styles.eventAnia}`}>
                10:00 Egzamin
              </div>
            )}

            {day === 15 && (
              <div className={`${styles.event} ${styles.eventDawid}`}>
                19:00 Siłownia
              </div>
            )}
            
            {day === 30 && (
              <div className={`${styles.event} ${styles.eventDawid}`}>
                20:00 Kolacja 🥂
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
