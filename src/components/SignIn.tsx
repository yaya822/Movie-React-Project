import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { auth } from '../firebase/FirebaseConfig'; // T-aked mn smiyat l-folder
import { GoogleAuthProvider, signInWithEmailAndPassword,signInWithPopup } from 'firebase/auth';
import './SignIn.css';

/* ── Icons ── */
const IconMail = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"
    strokeLinecap="round" strokeLinejoin="round" style={{ width: 15, height: 15 }}>
    <rect x="2" y="4" width="20" height="16" rx="2" />
    <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
  </svg>
);
const IconLock = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"
    strokeLinecap="round" strokeLinejoin="round" style={{ width: 15, height: 15 }}>
    <rect x="3" y="11" width="18" height="11" rx="2" />
    <path d="M7 11V7a5 5 0 0 1 10 0v4" />
  </svg>
);
const IconEyeOff = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"
    strokeLinecap="round" strokeLinejoin="round" style={{ width: 15, height: 15 }}>
    <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94" />
    <path d="M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19" />
    <line x1="1" y1="1" x2="23" y2="23" />
  </svg>
);
const IconEye = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"
    strokeLinecap="round" strokeLinejoin="round" style={{ width: 15, height: 15 }}>
    <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
    <circle cx="12" cy="12" r="3" />
  </svg>
);
const GoogleIcon = () => (
  <svg viewBox="0 0 24 24">
    <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
    <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
    <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
    <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
  </svg>
);
const DiscordIcon = () => (
  <svg viewBox="0 0 24 24" fill="#5865F2">
    <path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028c.462-.63.874-1.295 1.226-1.994a.076.076 0 0 0-.041-.106 13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.892.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.03z" />
  </svg>
);

export const SignIn = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPw, setShowPw] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);



  const handleSignIn=async(e:React.FormEvent)=>{
      e.preventDefault();
      setLoading(true);
      setError('');
      try{
        const userCredential=await signInWithEmailAndPassword(auth,email,password);
        const user=userCredential.user;

        console.log("user m-connecter:",user.uid);
        //console.log("bonjourrr");
        navigate('/');
      }catch(err:any){
        setLoading(false);
        if(err.code==="auth/invalid-credential"){
          setError("Email ou mot de passe Incorrect");
        }
        console.error(err.message);
      }
  }

   const handleGoogle = async (e) => {
  e.preventDefault();

  try {
    const provider = new GoogleAuthProvider();
    const result = await signInWithPopup(auth, provider);

    console.log(result.user); 

    navigate('/'); 
  } catch (error) {
    console.log(error);
  }
};

  return (
    <div className="signin-page">
      {/* Background */}
      <div className="signin-bg">
        <div className="signin-bg-grid" />
        <div className="signin-bg-orb signin-bg-orb-1" />
        <div className="signin-bg-orb signin-bg-orb-2" />
      </div>

      {/* Card */}
      <div className="signin-card">

        {/* Logo */}
        <div className="signin-logo">
          <div className="signin-logo-icon">🎮</div>
          <span className="signin-logo-name">EntertainHub</span>
        </div>

        {/* Heading */}
        <div className="signin-heading">
          <h1>Welcome <span>back!</span></h1>
          <p>Sign in to continue your entertainment journey</p>
        </div>

        {/* Form */}
        <div className="signin-form">
          {error && <div className="signin-error">{error}</div>}

          {/* Email */}
          <div className="signin-field">
            <label className="signin-label">Email</label>
            <div className="signin-input-wrap">
              <input
                className="signin-input"
                type="email"
                placeholder="you@example.com"
                value={email}
                onChange={e => setEmail(e.target.value)}
                onKeyDown={e => e.key === 'Enter' && handleSignIn(e)}
              />
              <span className="signin-input-icon"><IconMail /></span>
            </div>
          </div>

          {/* Password */}
          <div className="signin-field">
            <label className="signin-label">Password</label>
            <div className="signin-input-wrap">
              <input
                className="signin-input"
                type={showPw ? 'text' : 'password'}
                placeholder="••••••••"
                value={password}
                onChange={e => setPassword(e.target.value)}
                style={{ paddingRight: 38 }}
                onKeyDown={e => e.key === 'Enter' && handleSignIn(e)}
              />
              <span className="signin-input-icon"><IconLock /></span>
              <button className="signin-eye" onClick={() => setShowPw(v => !v)} type="button">
                {showPw ? <IconEyeOff /> : <IconEye />}
              </button>
            </div>
          </div>

          {/* Forgot */}
          <div className="signin-forgot-row">
            <button className="signin-forgot">Forgot password?</button>
          </div>

          {/* Submit */}
          <button className="signin-btn" onClick={handleSignIn} disabled={loading}>
            {loading ? 'Signing in…' : 'Sign In →'}
          </button>

          {/* Divider */}
          <div className="signin-divider">
            <div className="signin-divider-line" />
            <span className="signin-divider-text">or continue with</span>
            <div className="signin-divider-line" />
          </div>

          {/* Social */}
          <div className="signin-social">
            <button className="signin-social-btn" onClick={handleGoogle}><GoogleIcon /> Google</button>
            <button className="signin-social-btn"><DiscordIcon /> Discord</button>
          </div>
        </div>

        {/* Footer */}
        <div className="signin-footer">
          Don't have an account?{' '}
          <button onClick={() => navigate('/signup')}>Create one</button>
        </div>
      </div>
    </div>
  );
};
export default SignIn;