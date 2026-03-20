import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
import { Badge, Avatar } from '../ui';

export function Header() {
  const { connected, mode, activeAccount, accounts } = useApp();
  
  const currentAccount = accounts.find(a => a.token === activeAccount);

  return (
    <header className="bg-white shadow-sm border-b border-gray-200">
      <div className="px-4 py-3 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <h1 className="text-xl font-bold text-gray-800">Wakie Tracker</h1>
          <Badge variant={connected ? 'success' : 'default'}>
            {connected ? 'Online' : 'Offline'}
          </Badge>
          <Badge variant={mode === 'online' ? 'primary' : 'warning'}>
            {mode === 'online' ? 'Live' : 'Local'}
          </Badge>
        </div>
        
        <div className="flex items-center gap-3">
          {currentAccount && (
            <div className="flex items-center gap-2">
              <Avatar 
                src={currentAccount.avatar_url} 
                name={currentAccount.name} 
                size="sm" 
              />
              <span className="text-sm text-gray-700">{currentAccount.name}</span>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}

export default Header;
