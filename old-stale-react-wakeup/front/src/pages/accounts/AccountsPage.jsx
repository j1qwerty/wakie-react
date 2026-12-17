import React, { useState, useEffect, useCallback } from 'react';
import { useApp } from '../../context/AppContext';
import { accountsApi, connectionApi } from '../../services/api';
import { Avatar, Button, Card, Input, Modal, Badge, PageLoader, EmptyState } from '../../components/ui';

export function AccountsPage() {
  const { 
    accounts, 
    activeAccount, 
    connected,
    config,
    setActiveAccount, 
    connect, 
    disconnect,
    refresh,
    fetchAccounts 
  } = useApp();
  
  const [loading, setLoading] = useState(false);
  const [showAddModal, setShowAddModal] = useState(false);
  const [newToken, setNewToken] = useState('');
  const [newUdid, setNewUdid] = useState('');

  const handleConnect = async () => {
    setLoading(true);
    try {
      const currentAccount = accounts.find(a => a.token === activeAccount);
      await connect(
        currentAccount?.token || activeAccount || config?.token,
        currentAccount?.udid || config?.udid
      );
    } catch (err) {
      console.error('Connection failed:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleDisconnect = async () => {
    setLoading(true);
    try {
      await disconnect();
    } catch (err) {
      console.error('Disconnect failed:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleSetActive = async (token) => {
    await setActiveAccount(token);
  };

  const handleDelete = async (token) => {
    if (!confirm('Are you sure you want to delete this account?')) return;
    
    try {
      await accountsApi.delete(token);
      refresh();
    } catch (err) {
      console.error('Failed to delete account:', err);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-bold text-gray-800">Accounts</h2>
        
        <div className="flex gap-2">
          {connected ? (
            <Button 
              variant="danger" 
              onClick={handleDisconnect}
              loading={loading}
            >
              Disconnect
            </Button>
          ) : (
            <Button 
              variant="success" 
              onClick={handleConnect}
              loading={loading}
            >
              Connect
            </Button>
          )}
        </div>
      </div>

      <Card>
        <div className="flex items-center gap-3 mb-4">
          <Badge variant={connected ? 'success' : 'default'}>
            {connected ? 'Connected' : 'Disconnected'}
          </Badge>
          <span className="text-sm text-gray-600">
            {connected 
              ? 'Currently connected to Wakie WebSocket' 
              : 'Not connected - click Connect to start tracking'
            }
          </span>
        </div>
        
        {config && (
          <div className="bg-gray-50 rounded p-3 text-sm">
            <p className="text-gray-600">
              Using token: <span className="font-mono text-xs">{config.token?.slice(0, 20)}...</span>
            </p>
          </div>
        )}
      </Card>

      <div>
        <h3 className="text-lg font-semibold text-gray-800 mb-3">
          Saved Accounts ({accounts.length})
        </h3>
        
        {accounts.length === 0 ? (
          <Card>
            <EmptyState
              title="No accounts"
              description="No saved accounts. Connect to add one."
            />
          </Card>
        ) : (
          <div className="space-y-3">
            {accounts.map((account) => (
              <Card key={account.token} className={`
                ${activeAccount === account.token ? 'ring-2 ring-blue-500' : ''}
              `}>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <Avatar 
                      src={account.avatar_url} 
                      name={account.name} 
                      size="lg" 
                    />
                    <div>
                      <h4 className="font-medium text-gray-900">{account.name}</h4>
                      <p className="text-xs text-gray-500 font-mono">
                        {account.token?.slice(0, 30)}...
                      </p>
                      {account.last_used && (
                        <p className="text-xs text-gray-400">
                          Last used: {new Date(account.last_used).toLocaleString()}
                        </p>
                      )}
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-2">
                    {activeAccount === account.token && (
                      <Badge variant="primary">Active</Badge>
                    )}
                    
                    {activeAccount !== account.token && (
                      <Button 
                        size="sm" 
                        variant="outline"
                        onClick={() => handleSetActive(account.token)}
                      >
                        Set Active
                      </Button>
                    )}
                    
                    <Button 
                      size="sm" 
                      variant="ghost"
                      onClick={() => handleDelete(account.token)}
                    >
                      <svg className="w-4 h-4 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                      </svg>
                    </Button>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        )}
      </div>

      <Card>
        <h3 className="font-semibold text-gray-800 mb-3">Add New Account</h3>
        <p className="text-sm text-gray-600 mb-4">
          To add a new account, you'll need to obtain the auth token and UDID from the mobile app or browser.
        </p>
        <div className="space-y-3">
          <Input
            label="Auth Token"
            placeholder="Enter auth token..."
            value={newToken}
            onChange={(e) => setNewToken(e.target.value)}
          />
          <Input
            label="UDID (Optional)"
            placeholder="Enter UDID..."
            value={newUdid}
            onChange={(e) => setNewUdid(e.target.value)}
          />
          <Button 
            variant="primary"
            disabled={!newToken}
            onClick={async () => {
              try {
                await accountsApi.add(newToken, newUdid, 'New Account');
                refresh();
                setNewToken('');
                setNewUdid('');
              } catch (err) {
                console.error('Failed to add account:', err);
                alert('Failed to add account: ' + err.message);
              }
            }}
          >
            Add Account
          </Button>
        </div>
      </Card>
    </div>
  );
}

export default AccountsPage;
