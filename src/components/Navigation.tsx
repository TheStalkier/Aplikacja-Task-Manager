'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import styles from './Navigation.module.css';

const menuItems = [
  { name: 'Dashboard', path: '/', icon: '🏠' },
  { name: 'Kalendarz', path: '/calendar', icon: '📅' },
  { name: 'Notatki', path: '/notes', icon: '📝' },
  { name: 'Wydatki', path: '/expenses', icon: '💰' },
  { name: 'Grupa', path: '/groups', icon: '👥' },
];

export default function Navigation() {
  const pathname = usePathname();

  return (
    <nav className={`glass ${styles.nav}`}>
      <div className={styles.logo}>US & OURS</div>
      
      <ul className={styles.menu}>
        {menuItems.map((item) => (
          <li key={item.path} className={styles.menuItem}>
            <Link 
              href={item.path} 
              className={`${styles.menuLink} ${pathname === item.path ? styles.active : ''}`}
            >
              <span style={{ marginRight: '1rem' }}>{item.icon}</span>
              <span className={styles.linkText}>{item.name}</span>
            </Link>
          </li>
        ))}
      </ul>
      
      <div className={styles.userCard}>
        <div className={styles.avatar}>D</div>
        <div className={styles.userInfo}>
          <div className={styles.userName}>Dawid</div>
          <div className={styles.userRole}>Studia & Praca</div>
        </div>
      </div>
    </nav>
  );
}
