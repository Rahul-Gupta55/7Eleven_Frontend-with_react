const StoreInfo = () => {
  return (
    <div className="page-container" style={{ maxWidth: '800px', margin: '0 auto', textAlign: 'left' }}>
      <h1 className="page-title" style={{ fontSize: '2.5rem', marginBottom: '1rem', color: 'var(--color-green)' }}>Find a Store</h1>
      <p style={{ marginBottom: '2rem' }}>Search for 7-Eleven locations near you for food, drinks, and fuel.</p>
      
      <div style={{ display: 'flex', gap: '1rem', marginBottom: '2rem' }}>
        <input 
          type="text" 
          placeholder="Enter Zip Code or City/State" 
          style={{ flex: 1, padding: '1rem', borderRadius: '4px', border: '1px solid var(--color-gray)', backgroundColor: '#222', color: 'white', fontSize: '1rem' }} 
        />
        <button className="btn btn-primary" style={{ padding: '0 2rem' }}>Search</button>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
        <div style={{ padding: '1.5rem', backgroundColor: '#111', border: '1px solid #333', borderRadius: '8px' }}>
          <h2 style={{ color: 'var(--color-orange)', marginBottom: '0.5rem' }}>7-Eleven Store #12345</h2>
          <p style={{ color: '#ccc', marginBottom: '1rem' }}>123 Main Street<br/>Anytown, USA 12345</p>
          <div style={{ display: 'flex', gap: '1rem' }}>
            <span style={{ backgroundColor: 'var(--color-green)', color: 'white', padding: '0.2rem 0.5rem', borderRadius: '4px', fontSize: '0.8rem' }}>Open 24/7</span>
            <span style={{ backgroundColor: '#333', color: 'white', padding: '0.2rem 0.5rem', borderRadius: '4px', fontSize: '0.8rem' }}>Fuel Available</span>
          </div>
        </div>

        <div style={{ padding: '1.5rem', backgroundColor: '#111', border: '1px solid #333', borderRadius: '8px' }}>
          <h2 style={{ color: 'var(--color-orange)', marginBottom: '0.5rem' }}>7-Eleven Store #67890</h2>
          <p style={{ color: '#ccc', marginBottom: '1rem' }}>456 Elm Street<br/>Otherville, USA 67890</p>
          <div style={{ display: 'flex', gap: '1rem' }}>
            <span style={{ backgroundColor: 'var(--color-green)', color: 'white', padding: '0.2rem 0.5rem', borderRadius: '4px', fontSize: '0.8rem' }}>Open 24/7</span>
            <span style={{ backgroundColor: '#333', color: 'white', padding: '0.2rem 0.5rem', borderRadius: '4px', fontSize: '0.8rem' }}>Car Wash</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StoreInfo;
