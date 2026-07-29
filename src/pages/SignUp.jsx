import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'

function SignUp() {
  const navigate = useNavigate()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [name, setName] = useState('')
  const [activeField, setActiveField] = useState(null)

  const handleSubmit = (e) => {
    e.preventDefault()
  }

  const handleGoogleSignIn = () => {
  }

  return (
    <div className="signup-page">
      <button
        type="button"
        className="signup-back"
        onClick={() => navigate('/')}
        aria-label="Back to home"
      >
        <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
          <path
            d="M9.5 2.5L4.5 7L9.5 11.5"
            stroke="#161412"
            strokeWidth="1.25"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
        Back
      </button>

      <div className="signup-card">
        <div className="signup-header">
          <p className="eyebrow">Start Building</p>
          <h1 className="signup-title">
            Create your <em>account</em>
          </h1>
          <p className="signup-sub">
            Join Arcads and bring your AI-powered ad workflows to life.
          </p>
        </div>

        <form className="signup-form" onSubmit={handleSubmit}>
          <div className={`input-group ${activeField === 'name' ? 'input-group--active' : ''}`}>
            <label className="input-label" htmlFor="signup-name">Full name</label>
            <input
              id="signup-name"
              type="text"
              className="input-field"
              placeholder="Alex Johnson"
              value={name}
              onChange={(e) => setName(e.target.value)}
              onFocus={() => setActiveField('name')}
              onBlur={() => setActiveField(null)}
              required
            />
          </div>

          <div className={`input-group ${activeField === 'email' ? 'input-group--active' : ''}`}>
            <label className="input-label" htmlFor="signup-email">Email address</label>
            <input
              id="signup-email"
              type="email"
              className="input-field"
              placeholder="alex@company.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              onFocus={() => setActiveField('email')}
              onBlur={() => setActiveField(null)}
              required
            />
          </div>

          <div className={`input-group ${activeField === 'password' ? 'input-group--active' : ''}`}>
            <label className="input-label" htmlFor="signup-password">Password</label>
            <input
              id="signup-password"
              type="password"
              className="input-field"
              placeholder="Min. 8 characters"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              onFocus={() => setActiveField('password')}
              onBlur={() => setActiveField(null)}
              minLength={8}
              required
            />
          </div>

          <button type="submit" className="signup-submit-btn">Create account</button>
        </form>

        <div className="signup-divider">
          <span className="signup-divider-text">or continue with</span>
        </div>

        <button type="button" className="google-btn" onClick={handleGoogleSignIn}>
          <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
            <path d="M17.64 9.205c0-.639-.057-1.252-.164-1.841H9v3.481h4.844a4.14 4.14 0 01-1.796 2.716v2.259h2.908c1.702-1.567 2.684-3.875 2.684-6.615z" fill="#4285F4" />
            <path d="M9 18c2.43 0 4.467-.806 5.956-2.18l-2.908-2.259c-.806.54-1.837.86-3.048.86-2.344 0-4.328-1.584-5.036-3.711H.957v2.332A8.997 8.997 0 009 18z" fill="#34A853" />
            <path d="M3.964 10.71A5.41 5.41 0 013.682 9c0-.593.102-1.17.282-1.71V4.958H.957A8.996 8.996 0 000 9c0 1.452.348 2.827.957 4.042l3.007-2.332z" fill="#FBBC05" />
            <path d="M9 3.58c1.321 0 2.508.454 3.44 1.345l2.582-2.58C13.463.891 11.426 0 9 0A8.997 8.997 0 00.957 4.958L3.964 7.29C4.672 5.163 6.656 3.58 9 3.58z" fill="#EA4335" />
          </svg>
          Continue with Google
        </button>

        <p className="signup-footer">
          Already have an account?{' '}
          <Link to="/signin" className="signup-link">Sign in</Link>
        </p>
      </div>

      <p className="signup-terms">
        By creating an account, you agree to Arcads{' '}
        <a href="#" className="signup-link signup-link--muted">Terms of Service</a>{' '}
        and{' '}
        <a href="#" className="signup-link signup-link--muted">Privacy Policy</a>.
      </p>
    </div>
  )
}

export default SignUp
