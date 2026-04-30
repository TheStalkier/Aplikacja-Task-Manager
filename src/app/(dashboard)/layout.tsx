'use client';

import Navigation from '@/components/Navigation';

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="dashboard-layout">
      <Navigation />
      <main className="dashboard-main">
        {children}
      </main>
      
      <style jsx global>{`
        .dashboard-layout {
          display: flex;
          min-height: 100vh;
        }
        .dashboard-main {
          flex: 1;
          margin-left: 300px;
          padding: 2rem 3rem;
          width: calc(100% - 300px);
          transition: var(--transition);
        }
        @media (max-width: 1024px) {
          .dashboard-main {
            margin-left: 100px;
            width: calc(100% - 100px);
            padding: 2rem;
          }
        }
        @media (max-width: 768px) {
          .dashboard-main {
            margin-left: 0;
            width: 100%;
            padding: 1.5rem;
            padding-bottom: 100px; /* Space for bottom nav */
          }
        }
      `}</style>
    </div>
  );
}
