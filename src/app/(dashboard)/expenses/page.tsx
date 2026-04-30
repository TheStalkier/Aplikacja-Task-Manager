import styles from './Expenses.module.css';

const transactions = [
  { id: 1, date: '2026-04-28', description: 'Biedronka - Zakupy spożywcze', category: 'Jedzenie', amount: -156.40, user: 'Dawid' },
  { id: 2, date: '2026-04-27', description: 'Czynsz za mieszkanie', category: 'Opłaty', amount: -2100.00, user: 'Wspólne' },
  { id: 3, date: '2026-04-26', description: 'Paliwo', category: 'Transport', amount: -250.00, user: 'Ania' },
  { id: 4, date: '2026-04-25', description: 'Zwrot za pizzę', category: 'Inne', amount: 45.00, user: 'Dawid' },
];

export default function ExpensesPage() {
  return (
    <div>
      <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
        <h1 style={{ fontSize: '2rem', fontWeight: 800 }}>Wasze Wydatki</h1>
        <button className="btn btn-primary">+ Dodaj wydatek</button>
      </header>

      <div className={styles.summaryGrid}>
        <div className={`glass-card ${styles.summaryCard}`}>
          <p className={styles.summaryLabel}>Wydano w tym miesiącu</p>
          <p className={styles.summaryValue}>2 461,40 zł</p>
        </div>
        <div className={`glass-card ${styles.summaryCard}`}>
          <p className={styles.summaryLabel}>Oszczędności</p>
          <p className={styles.summaryValue} style={{ color: '#4ade80' }}>1 550,00 zł</p>
        </div>
        <div className={`glass-card ${styles.summaryCard}`}>
          <p className={styles.summaryLabel}>Budżet dzienny</p>
          <p className={styles.summaryValue}>~50,00 zł</p>
        </div>
      </div>

      <div className={`glass-card ${styles.transactionsCard}`}>
        <h2 style={{ marginBottom: '1.5rem', fontSize: '1.25rem' }}>Ostatnie transakcje</h2>
        <table className={styles.table}>
          <thead>
            <tr>
              <th className={styles.th}>Data</th>
              <th className={styles.th}>Opis</th>
              <th className={styles.th}>Kategoria</th>
              <th className={styles.th}>Kto</th>
              <th className={styles.th} style={{ textAlign: 'right' }}>Kwota</th>
            </tr>
          </thead>
          <tbody>
            {transactions.map(t => (
              <tr key={t.id}>
                <td className={styles.td}>{t.date}</td>
                <td className={styles.td}>{t.description}</td>
                <td className={styles.td}>
                  <span style={{ 
                    padding: '0.2rem 0.5rem', 
                    borderRadius: '4px', 
                    background: 'var(--glass-bg)',
                    fontSize: '0.8rem'
                  }}>
                    {t.category}
                  </span>
                </td>
                <td className={styles.td}>{t.user}</td>
                <td className={`${styles.td} ${styles.amount} ${t.amount < 0 ? styles.negative : styles.positive}`} style={{ textAlign: 'right' }}>
                  {t.amount.toLocaleString('pl-PL', { minimumFractionDigits: 2 })} zł
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
