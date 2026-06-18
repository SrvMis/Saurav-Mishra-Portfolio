/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { Suspense, lazy } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { ThemeProvider } from './components/ThemeProvider';
import Layout from './components/Layout';
import Home from './pages/Home';
import Contact from './pages/Contact';
import ResumeChatbot from './components/ResumeChatbot';

const AdminDashboard = lazy(() => import('./pages/Admin'));
const Resume = lazy(() => import('./pages/Resume'));

export default function App() {
  return (
    <ThemeProvider defaultTheme="dark" storageKey="saurav-theme">
      <Router>
        <Layout>
          <Suspense fallback={
            <div className="flex items-center justify-center min-h-screen">
              <div className="w-8 h-8 border-4 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
            </div>
          }>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/resume" element={<Resume />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="/admin" element={<AdminDashboard />} />
            </Routes>
          </Suspense>
          <ResumeChatbot />
        </Layout>
      </Router>
    </ThemeProvider>
  );
}

