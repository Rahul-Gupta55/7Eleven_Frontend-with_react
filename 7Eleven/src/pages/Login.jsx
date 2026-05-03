import { useNavigate } from 'react-router-dom';

const Login = () => {
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    // Simulate login success, redirect to home
    alert('Logged in successfully!');
    navigate('/');
  };

  return (
    <div className="page-container" style={{ maxWidth: '500px', margin: '0 auto', textAlign: 'left' }}>
      <h1 className="page-title" style={{ fontSize: '2.5rem', marginBottom: '1rem', color: 'var(--color-orange)' }}>Welcome Back</h1>
      <p style={{ marginBottom: '2rem' }}>Please log in to your account.</p>
      
      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
          <label htmlFor="login-email" style={{ fontWeight: 'bold' }}>Email Address</label>
          <input type="email" id="login-email" required style={{ padding: '0.8rem', borderRadius: '4px', border: '1px solid var(--color-gray)', backgroundColor: '#222', color: 'white' }} />
        </div>
        
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
          <label htmlFor="login-password" style={{ fontWeight: 'bold' }}>Password</label>
          <input type="password" id="login-password" required style={{ padding: '0.8rem', borderRadius: '4px', border: '1px solid var(--color-gray)', backgroundColor: '#222', color: 'white' }} />
        </div>
        
        <button type="submit" className="btn btn-primary" style={{ marginTop: '1rem', padding: '1rem', fontSize: '1.1rem' }}>
          Log In
        </button>
      </form>

      <div style={{ marginTop: '2rem', textAlign: 'center' }}>
        <p style={{ color: '#ccc' }}>
          Don't have an account?{' '}
          <button 
            onClick={() => navigate('/signin')} 
            style={{ background: 'none', border: 'none', color: 'var(--color-green)', textDecoration: 'underline', cursor: 'pointer', fontSize: '1rem', padding: 0 }}
          >
            Create one here
          </button>
        </p>
      </div>
    </div>
  );
};

export default Login;
