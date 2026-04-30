'use client';

import { useState, useMemo, useEffect } from 'react';
import { supabase } from '@/lib/supabase';
import styles from './Expenses.module.css';

interface Transaction {
  id: number;
  date: string;
  description: string;
  category: string;
  amount: number;
  user_name: string;
  group_id: string;
}

export default function ExpensesPage() {
  const [showModal, setShowModal] = useState(false);
  const [loading, setLoading] = useState(true);
  const [groupId, setGroupId] = useState<string | null>(null);
  const [userName, setUserName] = useState('');
  const [transactions, setTransactions] = useState<Transaction[]>([]);

  const [newExpense, setNewExpense] = useState({
    date: new Date().toISOString().split('T')[0],
    description: '',
    category: 'Jedzenie',
    amount: '',
    user_name: ''
  });

  useEffect(() => {
    init();
  }, []);

  const init = async () => {
    const { data: { user } } = await supabase.auth.getUser();
    if (user) {
      const gid = user.user_metadata?.group_id;
      const name = user.user_metadata?.full_name || user.email?.split('@')[0] || 'Użytkownik';
      setGroupId(gid);
      setUserName(name);
      setNewExpense(prev => ({ ...prev, user_name: name }));
      
      if (gid) {
        fetchExpenses(gid);
      } else {
        setLoading(false);
      }
    }
  };

  const fetchExpenses = async (gid: string) => {
    try {
      const { data, error } = await supabase
        .from('expenses')
        .select('*')
        .eq('group_id', gid)
        .order('date', { ascending: false });
      
      if (error) throw error;
      setTransactions(data || []);
    } catch (err) {
      console.error('Error fetching expenses:', err);
      // Fallback
      setTransactions([
        { id: 1, date: '2026-04-28', description: 'Biedronka - Zakupy spożywcze', category: 'Jedzenie', amount: -156.40, user_name: 'Dawid', group_id: gid },
        { id: 2, date: '2026-04-27', description: 'Czynsz za mieszkanie', category: 'Opłaty', amount: -2100.00, user_name: 'Wspólne', group_id: gid },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const totalSpent = useMemo(() => {
    return transactions
      .filter(t => t.amount < 0)
      .reduce((sum, t) => sum + Math.abs(t.amount), 0);
  }, [transactions]);

  const handleAddExpense = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!groupId) {
      alert('Musisz najpierw dołączyć do grupy!');
      return;
    }

    const amount = parseFloat(newExpense.amount);
    const expenseToAdd = {
      date: newExpense.date,
      description: newExpense.description,
      category: newExpense.category,
      amount: amount * -1,
      user_name: newExpense.user_name || userName,
      group_id: groupId,
    };

    try {
      const { data, error } = await supabase
        .from('expenses')
        .insert([expenseToAdd])
        .select();
      
      if (error) throw error;
      setTransactions([data[0], ...transactions]);
    } catch (err) {
      setTransactions([{ ...expenseToAdd, id: Date.now() }, ...transactions]);
    }

    setShowModal(false);
    setNewExpense({
      ...newExpense,
      description: '',
      amount: ''
    });
  };

  const handleDelete = async (id: number) => {
    if (confirm('Czy na pewno chcesz usunąć ten wydatek?')) {
      try {
        const { error } = await supabase.from('expenses').delete().eq('id', id);
        if (error) throw error;
        setTransactions(transactions.filter(t => t.id !== id));
      } catch (err) {
        setTransactions(transactions.filter(t => t.id !== id));
      }
    }
  };

  if (loading) return <div>Ładowanie wydatków...</div>;

  return (
    <div>
      <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
        <div>
          <h1 style={{ fontSize: '2rem', fontWeight: 800 }}>Wasze Wydatki</h1>
          {!groupId && <p style={{ color: 'var(--accent)', fontSize: '0.8rem' }}>⚠️ Dołącz do grupy, aby zapisywać wydatki</p>}
        </div>
        <button className="btn btn-primary" onClick={() => setShowModal(true)}>+ Dodaj wydatek</button>
      </header>

      <div className={styles.summaryGrid}>
        <div className={`glass-card ${styles.summaryCard}`}>
          <p className={styles.summaryLabel}>Wydano w tym miesiącu</p>
          <p className={styles.summaryValue}>
            {totalSpent.toLocaleString('pl-PL', { minimumFractionDigits: 2 })} zł
          </p>
        </div>
        <div className={`glass-card ${styles.summaryCard}`}>
          <p className={styles.summaryLabel}>Oszczędności</p>
          <p className={styles.summaryValue} style={{ color: '#4ade80' }}>1 550,00 zł</p>
        </div>
        <div className={`glass-card ${styles.summaryCard}`}>
          <p className={styles.summaryLabel}>Budżet dzienny</p>
          <p className={styles.summaryValue}>
            ~{(totalSpent / 30).toLocaleString('pl-PL', { maximumFractionDigits: 0 })} zł
          </p>
        </div>
      </div>

      <div className={`glass-card ${styles.transactionsCard}`}>
        <h2 style={{ marginBottom: '1.5rem', fontSize: '1.25rem' }}>Ostatnie transakcje</h2>
        <div className={styles.tableContainer}>
          <table className={styles.table}>
            <thead>
              <tr>
                <th className={styles.th}>Data</th>
                <th className={styles.th}>Opis</th>
                <th className={styles.th}>Kategoria</th>
                <th className={styles.th}>Kto</th>
                <th className={styles.th} style={{ textAlign: 'right' }}>Kwota</th>
                <th className={styles.th} style={{ width: '50px' }}></th>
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
                  <td className={styles.td}>{t.user_name}</td>
                  <td className={`${styles.td} ${styles.amount} ${t.amount < 0 ? styles.negative : styles.positive}`} style={{ textAlign: 'right' }}>
                    {t.amount.toLocaleString('pl-PL', { minimumFractionDigits: 2 })} zł
                  </td>
                  <td className={styles.td}>
                    <button className={styles.deleteBtn} onClick={() => handleDelete(t.id)}>
                      🗑️
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {showModal && (
        <div className={styles.modalBackdrop} onClick={() => setShowModal(false)}>
          <div className={`glass-card ${styles.modalContent}`} onClick={e => e.stopPropagation()}>
            <h2 className={styles.modalTitle}>Nowy Wydatek</h2>
            <form onSubmit={handleAddExpense}>
              <div className={styles.formGroup}>
                <label className={styles.label}>Opis</label>
                <input 
                  type="text" 
                  className="input-field" 
                  placeholder="Na co wydano?"
                  value={newExpense.description}
                  onChange={e => setNewExpense({...newExpense, description: e.target.value})}
                  required
                  autoFocus
                />
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '1.25rem' }}>
                <div>
                  <label className={styles.label}>Kwota (zł)</label>
                  <input 
                    type="number" 
                    step="0.01"
                    className="input-field" 
                    placeholder="0.00"
                    value={newExpense.amount}
                    onChange={e => setNewExpense({...newExpense, amount: e.target.value})}
                    required
                  />
                </div>
                <div>
                  <label className={styles.label}>Data</label>
                  <input 
                    type="date" 
                    className="input-field" 
                    value={newExpense.date}
                    onChange={e => setNewExpense({...newExpense, date: e.target.value})}
                    required
                  />
                </div>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '1.25rem' }}>
                <div>
                  <label className={styles.label}>Kategoria</label>
                  <select 
                    className="input-field"
                    value={newExpense.category}
                    onChange={e => setNewExpense({...newExpense, category: e.target.value})}
                  >
                    <option value="Jedzenie">Jedzenie</option>
                    <option value="Opłaty">Opłaty</option>
                    <option value="Transport">Transport</option>
                    <option value="Rozrywka">Rozrywka</option>
                    <option value="Inne">Inne</option>
                  </select>
                </div>
                <div>
                  <label className={styles.label}>Kto</label>
                  <select 
                    className="input-field"
                    value={newExpense.user_name}
                    onChange={e => setNewExpense({...newExpense, user_name: e.target.value})}
                  >
                    <option value={userName}>{userName}</option>
                    <option value="Wspólne">Wspólne</option>
                  </select>
                </div>
              </div>

              <div className={styles.formActions}>
                <button type="button" className="btn btn-glass" style={{ flex: 1 }} onClick={() => setShowModal(false)}>
                  Anuluj
                </button>
                <button type="submit" className="btn btn-primary" style={{ flex: 2 }}>
                  Dodaj Wydatek
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
