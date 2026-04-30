'use client';

import { useState, useEffect } from 'react';
import { supabase } from '@/lib/supabase';
import styles from './Calendar.module.css';

interface Event {
  id: string;
  day: number;
  time: string;
  title: string;
  user_name: string;
  group_id: string;
}

export default function CalendarPage() {
  const [showModal, setShowModal] = useState(false);
  const [loading, setLoading] = useState(true);
  const [groupId, setGroupId] = useState<string | null>(null);
  const [userName, setUserName] = useState('');
  const [events, setEvents] = useState<Event[]>([]);

  const [newEvent, setNewEvent] = useState({
    day: 30,
    time: '12:00',
    title: '',
  });

  const days = ['Pon', 'Wt', 'Śr', 'Czw', 'Pt', 'Sob', 'Ndz'];
  const calendarDays = Array.from({ length: 31 }, (_, i) => i + 1);

  useEffect(() => {
    init();
  }, []);

  const init = async () => {
    const { data: { user } } = await supabase.auth.getUser();
    if (user) {
      const gid = user.user_metadata?.group_id;
      setGroupId(gid);
      setUserName(user.user_metadata?.full_name || user.email?.split('@')[0] || 'Użytkownik');
      
      if (gid) {
        fetchEvents(gid);
      } else {
        // Fallback or message to join a group
        setLoading(false);
      }
    }
  };

  const fetchEvents = async (gid: string) => {
    try {
      const { data, error } = await supabase
        .from('events')
        .select('*')
        .eq('group_id', gid);
      
      if (error) throw error;
      setEvents(data || []);
    } catch (err) {
      console.error('Error fetching events:', err);
      // Fallback for demo if table doesn't exist
      setEvents([
        { id: '1', day: 12, time: '08:00', title: 'Praca', user_name: 'Dawid', group_id: gid },
        { id: '2', day: 12, time: '10:00', title: 'Egzamin', user_name: 'Ania', group_id: gid },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const handleAddEvent = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!groupId) {
      alert('Musisz najpierw dołączyć do grupy!');
      return;
    }

    const eventToAdd = {
      day: newEvent.day,
      time: newEvent.time,
      title: newEvent.title,
      user_name: userName,
      group_id: groupId,
    };

    try {
      const { data, error } = await supabase
        .from('events')
        .insert([eventToAdd])
        .select();
      
      if (error) throw error;
      setEvents([...events, data[0]]);
    } catch (err) {
      // Local fallback if table doesn't exist
      setEvents([...events, { ...eventToAdd, id: Math.random().toString(36).substr(2, 9) }]);
    }
    
    setShowModal(false);
    setNewEvent({ ...newEvent, title: '' });
  };

  if (loading) return <div>Ładowanie kalendarza...</div>;

  return (
    <div className={styles.calendarContainer}>
      <header className={styles.controls}>
        <div>
          <h1 className={styles.monthName}>Kwiecień 2026</h1>
          {!groupId && <p style={{ color: 'var(--accent)', fontSize: '0.8rem' }}>⚠️ Dołącz do grupy, aby zapisywać wydarzenia</p>}
        </div>
        <div style={{ display: 'flex', gap: '1rem' }}>
          <button className="btn btn-glass">Poprzedni</button>
          <button className="btn btn-glass">Następny</button>
          <button className="btn btn-primary" onClick={() => setShowModal(true)}>+ Dodaj wpis</button>
        </div>
      </header>

      <div className={styles.gridContainer}>
        <div className={styles.grid}>
          {days.map(day => (
            <div key={day} className={styles.dayHeader}>{day}</div>
          ))}
          
          {calendarDays.map(day => (
            <div key={day} className={`${styles.dayCell} ${day === 30 ? styles.today : ''}`}>
              <span className={styles.dayNumber}>{day}</span>
              
              {events.filter(e => e.day === day).map(event => (
                <div 
                  key={event.id} 
                  className={`${styles.event} ${event.user_name === 'Ania' ? styles.eventAnia : styles.eventDawid}`}
                >
                  {event.time} {event.title} ({event.user_name})
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>

      {showModal && (
        <div className={styles.modalBackdrop} onClick={() => setShowModal(false)}>
          <div className={`glass-card ${styles.modalContent}`} onClick={e => e.stopPropagation()}>
            <h2 className={styles.modalTitle}>Nowe Wydarzenie</h2>
            <form onSubmit={handleAddEvent}>
              <div className={styles.formGroup}>
                <label className={styles.label}>Tytuł</label>
                <input 
                  type="text" 
                  className="input-field" 
                  placeholder="Co robimy?"
                  value={newEvent.title}
                  onChange={e => setNewEvent({...newEvent, title: e.target.value})}
                  required
                  autoFocus
                />
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '1.5rem' }}>
                <div>
                  <label className={styles.label}>Dzień</label>
                  <input 
                    type="number" 
                    min="1" 
                    max="31"
                    className="input-field" 
                    value={newEvent.day}
                    onChange={e => setNewEvent({...newEvent, day: parseInt(e.target.value)})}
                    required
                  />
                </div>
                <div>
                  <label className={styles.label}>Godzina</label>
                  <input 
                    type="time" 
                    className="input-field" 
                    value={newEvent.time}
                    onChange={e => setNewEvent({...newEvent, time: e.target.value})}
                    required
                  />
                </div>
              </div>

              <div className={styles.formActions}>
                <button type="button" className="btn btn-glass" style={{ flex: 1 }} onClick={() => setShowModal(false)}>
                  Anuluj
                </button>
                <button type="submit" className="btn btn-primary" style={{ flex: 2 }}>
                  Dodaj Wydarzenie
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
