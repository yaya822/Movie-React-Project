import { useState, useEffect } from 'react';
import { Icon } from './Icon';
import './Header.css';
import {useNavigate} from "react-router-dom" ;
import { onAuthStateChanged, signOut } from 'firebase/auth';
import { auth } from '../firebase/FirebaseConfig';

export const Header = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const navigate=useNavigate();
  const [user, setUser] = useState<any>(null);
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (u) => {
      setUser(u);
    });
    return unsubscribe;
  }, []);

  const handleSignOut = async () => {
    try {
      await signOut(auth);
      // onAuthStateChanged will update the UI; navigate home afterwards
      navigate('/');
    } catch (err) {
      console.error('Sign out error', err);
    }
  };

  
 
  const scrollToSection = (id: string) => {
    if (window.location.pathname !== "/") {
      // Si on est pas sur Home, on navigate d'abord
      navigate("/");
      setTimeout(() => {
        document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
      }, 100); // Attend que la page charge
    } else {
      // Si on est déjà sur Home, scroll directement
      document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    }
  };
  return (
    <header className="header">
      <div className="header-content">
        <div className="logo">
          <Icon icon="fa-gamepad" size="lg" className="logo-icon" />
          <span className="logo-text" onClick={()=>navigate("/")}>EntertainHub</span>
        </div>

        <nav className={`nav ${mobileMenuOpen ? 'open' : ''}`}>
          <a href="#home" onClick={()=>navigate("/")}>Home</a>
          <a href="#games" onClick={ ()=>scrollToSection("games")}>Games</a>
          <a href="#movies" onClick={ ()=>scrollToSection("movies")}>Movies</a>
          <a href="#animes" onClick={ ()=>scrollToSection("animes")}>Animes</a>
          <a href="#contact" onClick={ ()=>scrollToSection("contact")}>Contact</a>
        </nav>

        <div className="header-actions">
          {user ? (
            // When signed in show greeting with the user's display name or email prefix and a sign out button
            <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
              <div className="header-greeting">Hello {user.displayName || (user.email && user.email.split('@')[0])}</div>
              <button className="btn btn-secondary" onClick={handleSignOut}>Sign Out</button>
            </div>
          ) : (
            <>
              <button className="btn btn-secondary"  onClick={()=>navigate("/signin")} >Sign In</button>
              <button className="btn btn-primary" onClick={()=>navigate("/signup")}>Sign Up</button>
            </>
          )}
        </div>

        <button 
          className={`hamburger ${mobileMenuOpen ? 'open' : ''}`}
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          <span></span>
          <span></span>
          <span></span>
        </button>
      </div>
    </header>
  );
};
