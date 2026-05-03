import { useNavigate } from 'react-router-dom';

const SignIn = () => {
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    // Simulate sign in/sign up success, then redirect to login
    navigate('/login');
  };

  return (
    <div className="page-container" style={{ maxWidth: '500px', margin: '0 auto', textAlign: 'left' }}>
      <h1 className="page-title" style={{ fontSize: '2.5rem', marginBottom: '1rem', color: 'var(--color-green)' }}>Create Account</h1>
      <p style={{ marginBottom: '2rem' }}>Fill in your details below to create a new 7REWARDS account.</p>
      
      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
          <label htmlFor="name" style={{ fontWeight: 'bold' }}>Full Name</label>
          <input type="text" id="name" required style={{ padding: '0.8rem', borderRadius: '4px', border: '1px solid var(--color-gray)', backgroundColor: '#222', color: 'white' }} />
        </div>
        
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
          <label htmlFor="email" style={{ fontWeight: 'bold' }}>Email Address</label>
          <input type="email" id="email" required style={{ padding: '0.8rem', borderRadius: '4px', border: '1px solid var(--color-gray)', backgroundColor: '#222', color: 'white' }} />
        </div>
        
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
          <label htmlFor="password" style={{ fontWeight: 'bold' }}>Password</label>
          <input type="password" id="password" required style={{ padding: '0.8rem', borderRadius: '4px', border: '1px solid var(--color-gray)', backgroundColor: '#222', color: 'white' }} />
        </div>
        
        <button type="submit" className="btn btn-primary" style={{ marginTop: '1rem', padding: '1rem', fontSize: '1.1rem' }}>
          Sign Up
        </button>
      </form>
      
      <div style={{ marginTop: '2rem', textAlign: 'center' }}>
        <p style={{ color: '#ccc' }}>
          Already have an account?{' '}
          <button 
            onClick={() => navigate('/login')} 
            style={{ background: 'none', border: 'none', color: 'var(--color-orange)', textDecoration: 'underline', cursor: 'pointer', fontSize: '1rem', padding: 0 }}
          >
            Log In here
          </button>
        </p>
      </div>
    </div>
  );
};

export default SignIn;
