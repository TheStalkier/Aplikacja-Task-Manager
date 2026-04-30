import Navigation from '@/components/Navigation';

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div style={{ display: 'flex', minHeight: '100vh' }}>
      <Navigation />
      <main style={{ 
        flex: 1, 
        marginLeft: '300px', 
        padding: '2rem 3rem',
        width: 'calc(100% - 300px)'
      }}>
        {children}
      </main>
    </div>
  );
}
