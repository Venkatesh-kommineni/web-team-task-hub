import { useState } from 'react';
import type { FormEvent } from 'react';
import './Login.css';
import { useNavigate } from 'react-router-dom';


function Login() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const navigate = useNavigate()

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    console.log('Login attempt', { email, password })
    navigate('/dashboard')
  }

  return (
    <div className="login-page">
      <div className="card">
        <div className="header">
          <h1>Welcome back</h1>
          <p>Sign in to continue</p>
        </div>

        <form onSubmit={handleSubmit}>
          <label>
            <span>Enter email</span>
            <input
              type="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              placeholder="Enter email"
            />
          </label>

          <label>
            <span>Enter password</span>
            <input
              type="password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              placeholder="Enter password"
            />
          </label>

          <button type="submit">Login</button>
        </form>
      </div>
    </div>
  )
}

export default Login
