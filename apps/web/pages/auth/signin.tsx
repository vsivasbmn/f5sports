import React, { useState } from 'react';
import { useRouter } from 'next/router';
import Button, { Input } from '../../../packages/ui/src';
import { useAuth } from '../../context/auth';

export default function SignInPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const router = useRouter();
  const { signin } = useAuth();

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError(null);
    try {
      const data = await import('../../../lib/firebaseClient').then(m => m.signInWithEmail(email, password));
      signin(data.token, data.user);
      router.push('/dashboard');
    } catch (err: any) {
      setError(err?.message || 'Sign-in failed');
    } finally {
      setLoading(false);
    }
  }

  async function handleGoogleSignIn() {
    setLoading(true);
    try {
      const data = await import('../../../lib/firebaseClient').then(m => m.signInWithGooglePopup());
      signin(data.token, data.user);
      router.push('/dashboard');
    } catch (err: any) {
      setError(err?.message || 'Google sign-in failed');
    } finally {
      setLoading(false);
    }
  }

  return (
    <main style={{maxWidth:480,margin:'60px auto',padding:20,border:'1px solid #eee',borderRadius:8}}>
      <h2>Sign in</h2>
      <form onSubmit={handleSubmit}>
        <Input label="Email" type="email" value={email} onChange={setEmail} placeholder="you@example.com" />
        <Input label="Password" type="password" value={password} onChange={setPassword} placeholder="••••••" />
        <div style={{display:'flex',gap:12}}>
          <Button>{loading ? 'Signing in...' : 'Sign in'}</Button>
          <button type="button" onClick={handleGoogleSignIn} style={{padding:10,borderRadius:6}}>Sign in with Google</button>
        </div>
        {error && <div style={{marginTop:12,color:'red'}}>{error}</div>}
      </form>
      <div style={{marginTop:16}}>
        <a href="/auth/signup">Don't have an account? Sign up</a>
      </div>
    </main>
  );
}
