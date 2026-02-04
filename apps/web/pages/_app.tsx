import React from 'react';
import type { AppProps } from 'next/app';
import { AuthProvider } from '../context/auth';

export default function App({ Component, pageProps }: AppProps) {
  return (
    <AuthProvider>
      <Component {...pageProps} />
    </AuthProvider>
  );
}
