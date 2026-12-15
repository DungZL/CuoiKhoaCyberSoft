import React from 'react';
import { Outlet } from 'react-router-dom';
import { AuthModal } from '../components/AuthModal';
import { SiteFooter } from '../components/SiteFooter';
import { SiteHeader } from '../components/SiteHeader';

export const HomeTemplate: React.FC = () => {
  return (
    <div className="app-shell">
      <SiteHeader />

      <main className="site-main">
        <Outlet />
      </main>

      <SiteFooter />

      <AuthModal />
    </div>
  );
};
