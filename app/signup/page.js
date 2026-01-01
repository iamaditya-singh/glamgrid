import Link from 'next/link';

export default function Signup() {
  return (
    <main>
      <div className="login-container">
        <div className="login-card">
          <h1>GlamGrid Sign Up</h1>
          <input type="text" placeholder="Salon Name" />
          <input type="email" placeholder="Email" />
          <input type="password" placeholder="Password" />
          <input type="password" placeholder="Confirm Password" />
          <button>Sign Up</button>
          <p>
            Already have an account? <Link href="/">Login</Link>
          </p>
        </div>
      </div>
    </main>
  );
}
