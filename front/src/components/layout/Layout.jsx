import React from 'react';
import Header from './Header';
import Sidebar from './Sidebar';
import { useApp } from '../../context/AppContext';
import { TrafficPanel } from '../traffic';

export function Layout({ children }) {
  const { wsTrafficEnabled } = useApp();
  return (
    <div className="min-h-screen bg-gray-100">
      <Header />
      <div className="flex">
        <div className="hidden lg:block shrink-0">
          <Sidebar />
        </div>
        <main className={`flex-1 p-4 min-w-0 ${wsTrafficEnabled ? 'max-w-none' : 'max-w-4xl mx-auto'} w-full`}>
          {children}
        </main>
        {wsTrafficEnabled && (
          <aside className="hidden xl:flex flex-col shrink-0 w-[390px] h-[calc(100vh-57px)] sticky top-[57px] border-l border-gray-200">
            <TrafficPanel />
          </aside>
        )}
      </div>
    </div>
  );
}

export default Layout;
