import React from 'react';
import Header from './Header';
import Sidebar from './Sidebar';

export function Layout({ children }) {
  return (
    <div className="min-h-screen bg-gray-100">
      <Header />
      <div className="flex">
        <div className="hidden lg:block shrink-0">
          <Sidebar />
        </div>
        <main className="flex-1 p-4 min-w-0 max-w-4xl mx-auto w-full">
          {children}
        </main>
      </div>
    </div>
  );
}

export default Layout;
