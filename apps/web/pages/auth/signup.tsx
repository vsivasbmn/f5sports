import React, { useState } from 'react';
import { useRouter } from 'next/router';
import Button, { Input } from '../../../packages/ui/src';
import { useAuth } from '../../context/auth';

export default function SignUpPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const router = useRouter();
  const { signin } = useAuth();

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError(null);
    try {
      const data = await import('../../../lib/firebaseClient').then(m => m.signUpWithEmail(email, password));
      signin(data.token, data.user);
      router.push('/dashboard');
    } catch (err: any) {
      setError(err?.message || 'Sign-up failed');
    } finally {
      setLoading(false);
    }
  }

  return (
    <main style={{maxWidth:480,margin:'60px auto',padding:20,border:'1px solid #eee',borderRadius:8}}>
      <h2>Sign up</h2>
      <form onSubmit={handleSubmit}>
        <Input label="Full name" value={name} onChange={setName} placeholder="Jane Doe" />
        <Input label="Email" type="email" value={email} onChange={setEmail} placeholder="you@example.com" />
        <Input label="Password" type="password" value={password} onChange={setPassword} placeholder="••••••" />
        <div style={{marginTop:8}}>
          <Button>{loading ? 'Signing up...' : 'Create account'}</Button>
        </div>
        {error && <div style={{marginTop:12,color:'red'}}>{error}</div>}
      </form>
      <div style={{marginTop:16}}>
        <a href="/auth/signin">Already have an account? Sign in</a>
      </div>
    </main>
  );
}
