'use client';

import { useState, useEffect } from 'react';
import { supabase } from '@/lib/supabase';
import styles from './Groups.module.css';

export default function GroupsPage() {
  const [group, setGroup] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [groupName, setGroupName] = useState('');
  const [inviteCode, setInviteCode] = useState('');

  useEffect(() => {
    fetchGroup();
  }, []);

  const fetchGroup = async () => {
    setLoading(true);
    const { data: { user } } = await supabase.auth.getUser();
    
    if (user) {
      // In a real app, we'd fetch from a 'profiles' table
      // For now, we'll check user metadata or a mock
      const userGroup = user.user_metadata?.group_id;
      if (userGroup) {
        // Fetch group details
        // const { data } = await supabase.from('groups').select('*').eq('id', userGroup).single();
        // setGroup(data);
        setGroup({ id: userGroup, name: user.user_metadata?.group_name || 'Wasza Rodzina', invite_code: 'XYZ123' });
      }
    }
    setLoading(false);
  };

  const handleCreateGroup = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    
    const newGroupId = Math.random().toString(36).substr(2, 9);
    const { data: { user } } = await supabase.auth.getUser();
    
    if (user) {
      await supabase.auth.updateUser({
        data: { group_id: newGroupId, group_name: groupName }
      });
      alert('Grupa utworzona!');
      fetchGroup();
    }
  };

  const handleJoinGroup = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    // Mock join logic
    const { data: { user } } = await supabase.auth.getUser();
    if (user) {
      await supabase.auth.updateUser({
        data: { group_id: 'joined_group_id', group_name: 'Rodzina Nowaka' }
      });
      alert('Dołączono do grupy!');
      fetchGroup();
    }
  };

  if (loading) return <div>Ładowanie...</div>;

  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <h1 className={styles.title}>Zarządzanie Grupą</h1>
        <p className={styles.subtitle}>Łączcie się w rodziny, aby wspólnie zarządzać czasem.</p>
      </header>

      {group ? (
        <div className={`glass-card ${styles.groupCard}`}>
          <h2 className={styles.groupName}>{group.name}</h2>
          <div className={styles.infoRow}>
            <span className={styles.label}>Kod zaproszenia:</span>
            <code className={styles.code}>{group.invite_code}</code>
          </div>
          <p className={styles.description}>
            Udostępnij ten kod swojej drugiej połówce lub członkom rodziny, aby mogli dołączyć do Twojego kalendarza.
          </p>
          
          <div className={styles.members}>
            <h3 className={styles.sectionTitle}>Członkowie</h3>
            <div className={styles.memberList}>
              <div className={styles.memberItem}>
                <div className={styles.avatar}>D</div>
                <span>Dawid (Ty)</span>
              </div>
              <div className={styles.memberItem}>
                <div className={styles.avatar} style={{ background: 'var(--secondary)' }}>A</div>
                <span>Ania</span>
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div className={styles.setupGrid}>
          <div className={`glass-card ${styles.actionCard}`}>
            <h3>Utwórz nową grupę</h3>
            <form onSubmit={handleCreateGroup}>
              <input 
                type="text" 
                className="input-field" 
                placeholder="Nazwa grupy (np. Nasz Dom)" 
                value={groupName}
                onChange={e => setGroupName(e.target.value)}
                required
              />
              <button type="submit" className="btn btn-primary" style={{ width: '100%', marginTop: '1rem' }}>
                Utwórz Grupę
              </button>
            </form>
          </div>

          <div className={`glass-card ${styles.actionCard}`}>
            <h3>Dołącz do istniejącej</h3>
            <form onSubmit={handleJoinGroup}>
              <input 
                type="text" 
                className="input-field" 
                placeholder="Kod zaproszenia" 
                value={inviteCode}
                onChange={e => setInviteCode(e.target.value)}
                required
              />
              <button type="submit" className="btn btn-glass" style={{ width: '100%', marginTop: '1rem' }}>
                Dołącz
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
