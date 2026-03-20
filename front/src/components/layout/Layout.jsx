import React from 'react';
import Header from './Header';
import TrafficPanel from '../traffic';

export function Layout({ children, showTraffic = true }) {
  return (
    <div className="min-h-screen bg-gray-100">
      <Header />
      <div className="flex">
        <main className="flex-1 p-4 overflow-auto max-w-4xl mx-auto w-full">
          {children}
        </main>
        {showTraffic && (
          <aside className="hidden lg:block w-96 border-l border-gray-200 h-[calc(100vh-64px)] sticky top-16">
            <TrafficPanel />
          </aside>
        )}
      </div>
    </div>
  );
}

export default Layout;
