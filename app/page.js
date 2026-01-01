import Link from 'next/link';

export default function Home() {
  return (
    <main>
      <div className="login-container">
        <div className="login-card">
          <h1>GlamGrid Login</h1>
          <input type="text" placeholder="Salon Name or Email" />
          <input type="password" placeholder="Password" />
          <button>Login</button>
          <p>
            Don't have an account? <Link href="/signup">Sign Up</Link>
          </p>
        </div>
      </div>
    </main>
  );
}

