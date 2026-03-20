import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { exportApi } from '../../services/api';
import { Button, Card, Input, Select, Badge } from '../../components/ui';

export function ExportPage() {
  const { stats } = useApp();
  const [exportType, setExportType] = useState('topics');
  const [fromDate, setFromDate] = useState('');
  const [toDate, setToDate] = useState('');
  const [format, setFormat] = useState('json');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);

  const handleExport = async () => {
    if (!fromDate || !toDate) {
      alert('Please select date range');
      return;
    }

    setLoading(true);
    setResult(null);

    try {
      const data = await exportApi.export(exportType, fromDate, toDate, null, format);
      setResult(data);
    } catch (err) {
      console.error('Export failed:', err);
      setResult({ error: err.message });
    } finally {
      setLoading(false);
    }
  };

  const exportTypes = [
    { value: 'topics', label: 'Topics', count: stats.total_topics },
    { value: 'users', label: 'Users', count: stats.users_count },
    { value: 'chats', label: 'Chats', count: 0 },
    { value: 'messages', label: 'Messages', count: 0 },
  ];

  const formats = [
    { value: 'json', label: 'JSON' },
    { value: 'csv', label: 'CSV' },
  ];

  const today = new Date().toISOString().split('T')[0];
  const thirtyDaysAgo = new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0];

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-bold text-gray-800">Export Data</h2>
        <p className="text-sm text-gray-600 mt-1">
          Export your tracked data with date filtering
        </p>
      </div>

      <Card>
        <div className="space-y-4">
          <Select
            label="Data Type"
            options={exportTypes.map(t => ({ 
              value: t.value, 
              label: `${t.label} (${t.count})` 
            }))}
            value={exportType}
            onChange={(e) => setExportType(e.target.value)}
          />

          <div className="grid grid-cols-2 gap-4">
            <Input
              label="From Date"
              type="date"
              value={fromDate || thirtyDaysAgo}
              onChange={(e) => setFromDate(e.target.value)}
              max={today}
            />
            <Input
              label="To Date"
              type="date"
              value={toDate || today}
              onChange={(e) => setToDate(e.target.value)}
              max={today}
            />
          </div>

          <Select
            label="Format"
            options={formats}
            value={format}
            onChange={(e) => setFormat(e.target.value)}
          />

          <Button 
            variant="primary"
            onClick={handleExport}
            loading={loading}
            className="w-full"
          >
            Export {exportType.charAt(0).toUpperCase() + exportType.slice(1)}
          </Button>

          {result && (
            <div className={`p-4 rounded-lg ${result.error ? 'bg-red-50' : 'bg-green-50'}`}>
              {result.error ? (
                <p className="text-red-600">{result.error}</p>
              ) : (
                <>
                  <p className="text-green-600 font-medium">Export successful!</p>
                  <p className="text-sm text-gray-600 mt-1">
                    Exported {result.count} {exportType} to {result.path}
                  </p>
                  <Badge variant="success" className="mt-2">
                    {result.format?.toUpperCase()}
                  </Badge>
                </>
              )}
            </div>
          )}
        </div>
      </Card>

      <Card>
        <h3 className="font-semibold text-gray-800 mb-3">Current Statistics</h3>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          <div className="bg-gray-50 rounded p-3">
            <p className="text-2xl font-bold text-gray-800">{stats.total_topics}</p>
            <p className="text-sm text-gray-500">Total Topics</p>
          </div>
          <div className="bg-gray-50 rounded p-3">
            <p className="text-2xl font-bold text-gray-800">{stats.live_topics}</p>
            <p className="text-sm text-gray-500">Live Feed</p>
          </div>
          <div className="bg-gray-50 rounded p-3">
            <p className="text-2xl font-bold text-gray-800">{stats.personal_topics}</p>
            <p className="text-sm text-gray-500">Personal Feed</p>
          </div>
          <div className="bg-gray-50 rounded p-3">
            <p className="text-2xl font-bold text-gray-800">{stats.my_topics}</p>
            <p className="text-sm text-gray-500">My Topics</p>
          </div>
          <div className="bg-gray-50 rounded p-3">
            <p className="text-2xl font-bold text-gray-800">{stats.users_count}</p>
            <p className="text-sm text-gray-500">Users</p>
          </div>
          <div className="bg-gray-50 rounded p-3">
            <p className="text-2xl font-bold text-gray-800">{stats.stored_visitors}</p>
            <p className="text-sm text-gray-500">Visitors</p>
          </div>
        </div>
      </Card>
    </div>
  );
}

export default ExportPage;
