export function App() {
  return (
    <main
      style={{
        fontFamily: 'system-ui, sans-serif',
        display: 'grid',
        placeItems: 'center',
        minHeight: '100vh',
        background: '#0f172a',
        color: '#f8fafc',
      }}
    >
      <div style={{ textAlign: 'center' }}>
        <h1 style={{ fontSize: '2.5rem', margin: 0 }}>LIS — Phase 1 ✅</h1>
        <p style={{ opacity: 0.8, marginTop: '0.75rem' }}>
          Hematology Laboratory Information System (Prototype)
        </p>
        <p style={{ opacity: 0.6, marginTop: '0.25rem', fontSize: '0.875rem' }}>
          Monorepo scaffold ready. Auth + data layer land in Phase 2.
        </p>
      </div>
    </main>
  );
}
