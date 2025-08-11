// src/pages/_app.tsx
import React from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import '../styles/globals.css';
import { AuthProvider } from '../contexts/AuthContext';  // 🔥 এখানে ইম্পোর্ট

export default function App({ Component, pageProps }: { Component: React.ElementType, pageProps: any }) {
  return (
    <AuthProvider>
      <div>
        <Header />
        <main>
          <Component {...pageProps} />
        </main>
        <Footer />
      </div>
    </AuthProvider>
  );
}
