import React, { useEffect } from 'react';
import { useRouter } from 'next/router';
import { useAuth } from '../context/auth';

export default function DashboardPage() {
  const { user, signout } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!user) router.replace('/auth/signin');
  }, [user, router]);

  if (!user) return <div style={{padding:20}}>Redirecting to sign in…</div>;

  return (
    <main style={{maxWidth:760,margin:'40px auto',padding:20}}>
      <h2>Dashboard</h2>
      <p>Welcome, <strong>{user.name || user.email}</strong></p>
      <div style={{marginTop:20}}>
        <button onClick={() => signout()} style={{padding:10,borderRadius:6}}>Sign out</button>
      </div>
    </main>
  );
}
