import { useState, useEffect, useRef } from 'react';
import { trafficApi } from '../../services/api';

export default function TrafficPanel({ autoRefresh = true, maxItems = 100 }) {
    const [logs, setLogs] = useState([]);
    const [filter, setFilter] = useState('All');
    const [isPaused, setIsPaused] = useState(false);
    const containerRef = useRef(null);

    useEffect(() => {
        fetchTraffic();

        if (autoRefresh && !isPaused) {
            const interval = setInterval(fetchTraffic, 2000);
            return () => clearInterval(interval);
        }
    }, [filter, isPaused]);

    const fetchTraffic = async () => {
        try {
            const type = filter === 'All' ? null : filter;
            const data = await trafficApi.get(type);
            if (data.logs) {
                // Also accept "Sent" and "Received" from backend
                const normalized = data.logs.map(log => ({
                    ...log,
                    type: log.type?.toLowerCase() === 'sent' ? 'sent' :
                        log.type?.toLowerCase() === 'received' ? 'received' :
                            log.type?.toLowerCase() || log.type
                }));
                setLogs(normalized.slice(-maxItems));
            }
        } catch (error) {
            console.error('Failed to fetch traffic:', error);
        }
    };

    const getTypeColor = (type) => {
        const t = type?.toLowerCase();
        switch (t) {
            case 'sent':
                return 'text-blue-600 bg-blue-50';
            case 'received':
                return 'text-purple-600 bg-purple-50';
            default:
                return 'text-gray-600 bg-gray-50';
        }
    };

    const getActionColor = (action) => {
        if (!action) return 'text-gray-500';
        if (action.includes('login') || action.includes('auth')) return 'text-green-600';
        if (action.includes('feed') || action.includes('topic')) return 'text-blue-600';
        if (action.includes('chat') || action.includes('message')) return 'text-orange-600';
        if (action.includes('like') || action.includes('reaction')) return 'text-pink-600';
        if (action.includes('comment')) return 'text-indigo-600';
        if (action.includes('user')) return 'text-teal-600';
        return 'text-gray-700';
    };

    const formatContent = (content) => {
        if (!content) return '';
        try {
            // Content is already parsed from backend, but handle nested strings
            if (typeof content === 'string') {
                const parsed = JSON.parse(content);
                return JSON.stringify(parsed, null, 2);
            }
            return JSON.stringify(content, null, 2);
        } catch {
            return String(content);
        }
    };

    return (
        <div className="flex flex-col h-full bg-white border-l border-gray-200">
            {/* Header */}
            <div className="flex items-center justify-between px-3 py-2 border-b border-gray-200 bg-gray-50">
                <h3 className="font-semibold text-gray-800 text-sm">WebSocket Traffic</h3>
                <div className="flex items-center gap-2">
                    <select
                        value={filter}
                        onChange={(e) => setFilter(e.target.value)}
                        className="text-xs border border-gray-300 rounded px-2 py-1 bg-white"
                    >
                        <option value="All">All</option>
                        <option value="sent">Sent</option>
                        <option value="received">Received</option>
                    </select>
                    <button
                        onClick={() => setIsPaused(!isPaused)}
                        className={`text-xs px-2 py-1 rounded ${isPaused
                            ? 'bg-green-100 text-green-700 hover:bg-green-200'
                            : 'bg-yellow-100 text-yellow-700 hover:bg-yellow-200'
                            }`}
                    >
                        {isPaused ? '▶ Resume' : '⏸ Pause'}
                    </button>
                    <button
                        onClick={fetchTraffic}
                        className="text-xs px-2 py-1 rounded bg-gray-200 text-gray-700 hover:bg-gray-300"
                    >
                        ↻
                    </button>
                </div>
            </div>

            {/* Traffic List */}
            <div
                ref={containerRef}
                className="flex-1 overflow-y-auto p-2 space-y-2"
            >
                {logs.length === 0 ? (
                    <div className="text-center text-gray-500 text-sm py-8">
                        No traffic yet. Connect to see WebSocket messages.
                    </div>
                ) : (
                    logs.map((log, index) => (
                        <div
                            key={log.id || index}
                            className={`rounded border p-2 text-xs ${getTypeColor(log.type)}`}
                        >
                            <div className="flex items-center justify-between mb-1">
                                <span className={`font-medium ${log.type === 'sent' ? 'text-blue-700' : 'text-purple-700'}`}>
                                    {log.type === 'sent' ? '➤ SENT' : '◄ RECEIVED'}
                                </span>
                                <span className="text-gray-400 text-[10px]">
                                    {log.timestamp ? new Date(log.timestamp).toLocaleTimeString() : ''}
                                </span>
                            </div>

                            {log.action && (
                                <div className={`font-semibold mb-1 ${getActionColor(log.action)}`}>
                                    {log.action}
                                </div>
                            )}

                            {log.request_id && (
                                <div className="text-gray-500 mb-1 truncate">
                                    ID: {log.request_id}
                                </div>
                            )}

                            {log.content && (
                                <pre className="mt-1 p-1 bg-white/50 rounded overflow-x-auto text-[10px] whitespace-pre-wrap break-all max-h-24 overflow-y-auto">
                                    {formatContent(log.content)}
                                </pre>
                            )}
                        </div>
                    ))
                )}
            </div>

            {/* Footer */}
            <div className="px-3 py-2 border-t border-gray-200 bg-gray-50 text-xs text-gray-500">
                {logs.length} messages
            </div>
        </div>
    );
}
