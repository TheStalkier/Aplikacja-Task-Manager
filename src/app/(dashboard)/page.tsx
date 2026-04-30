import styles from './Dashboard.module.css';

export default function DashboardPage() {
  const today = new Date().toLocaleDateString('pl-PL', { 
    weekday: 'long', 
    year: 'numeric', 
    month: 'long', 
    day: 'numeric' 
  });

  return (
    <div>
      <header className={styles.header}>
        <h1 className={styles.welcome}>Cześć, Dawid! 👋</h1>
        <p className={styles.date}>{today}</p>
      </header>

      <div className={styles.grid}>
        {/* Calendar Preview */}
        <section className={`glass-card ${styles.card}`}>
          <div className={styles.cardHeader}>
            <h2 className={styles.cardTitle}>Plan na dziś</h2>
            <span className={`${styles.cardBadge} ${styles.badgePurple}`}>Kalendarz</span>
          </div>
          <div className={styles.listItem}>
            <span className={styles.time}>08:00</span>
            <span className={styles.task}>Praca (Dawid)</span>
          </div>
          <div className={styles.listItem}>
            <span className={styles.time}>09:00</span>
            <span className={styles.task}>Zajęcia na uczelni (Ania)</span>
          </div>
          <div className={styles.listItem}>
            <span className={styles.time}>18:00</span>
            <span className={styles.task}>Wspólne zakupy 🛒</span>
          </div>
        </section>

        {/* Notes Preview */}
        <section className={`glass-card ${styles.card}`}>
          <div className={styles.cardHeader}>
            <h2 className={styles.cardTitle}>Ostatnie notatki</h2>
            <span className={`${styles.cardBadge} ${styles.badgeBlue}`}>Notatki</span>
          </div>
          <div className={styles.listItem}>
            <span className={styles.task}>Lista zakupów na weekend</span>
          </div>
          <div className={styles.listItem}>
            <span className={styles.task}>Pamiętać o opłaceniu czesnego</span>
          </div>
          <div className={styles.listItem}>
            <span className={styles.task}>Pomysł na wakacje 🌴</span>
          </div>
        </section>

        {/* Expenses Preview */}
        <section className={`glass-card ${styles.card}`}>
          <div className={styles.cardHeader}>
            <h2 className={styles.cardTitle}>Wydatki (kwiecień)</h2>
            <span className={`${styles.cardBadge} ${styles.badgeRose}`}>Finanse</span>
          </div>
          <div style={{ fontSize: '2rem', fontWeight: '800', margin: '1rem 0' }}>
            2 450,00 zł
          </div>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>
            Pozostało z budżetu: <span style={{ color: '#4ade80' }}>1 550,00 zł</span>
          </p>
        </section>
      </div>
    </div>
  );
}
