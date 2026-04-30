'use client';

import { useState } from 'react';
import Link from 'next/link';
import styles from './login.module.css';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    // Supabase auth logic will go here
    setTimeout(() => setIsLoading(false), 1000);
  };

  return (
    <div className={styles.loginPage}>
      <div className={`glass-card ${styles.loginCard}`}>
        <h1 className={styles.title}>Witajcie!</h1>
        <p className={styles.subtitle}>Zaloguj się, aby zarządzać Waszym wspólnym czasem.</p>
        
        <form onSubmit={handleSubmit}>
          <div className="input-group">
            <label className="input-label">Email</label>
            <input 
              type="email" 
              className="input-field" 
              placeholder="twoj@email.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>
          
          <div className="input-group">
            <label className="input-label">Hasło</label>
            <input 
              type="password" 
              className="input-field" 
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>
          
          <button type="submit" className="btn btn-primary" style={{ width: '100%' }} disabled={isLoading}>
            {isLoading ? 'Logowanie...' : 'Zaloguj się'}
          </button>
        </form>
        
        <div className={styles.footer}>
          Nie masz jeszcze konta? <Link href="/register" className={styles.footerLink}>Zarejestruj się</Link>
        </div>
      </div>
    </div>
  );
}
