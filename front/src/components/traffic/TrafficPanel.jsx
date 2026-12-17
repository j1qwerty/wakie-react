import { useState, useEffect, useRef } from 'react';
import { trafficApi } from '../../services/api';

export default function TrafficPanel({ autoRefresh = true, maxItems = 100 }) {
    const [logs, setLogs] = useState([]);
    const [filter, setFilter] = useState('All');
    const [viewTab, setViewTab] = useState('all');
    const [isPaused, setIsPaused] = useState(false);
    const [selectedLogs, setSelectedLogs] = useState(new Set());
    const [copySuccess, setCopySuccess] = useState('');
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
                setLogs(normalized.slice(0, maxItems));
            }
        } catch (error) {
            console.error('Failed to fetch traffic:', error);
        }
    };

    // Determine feature type from action
    const getFeatureType = (action) => {
        if (!action) return 'unknown';
        const a = action.toLowerCase();
        if (a.includes('chat') || a.includes('message')) return 'chat';
        if (a.includes('feed.get') || a.includes('feed.live')) return 'feed_live';
        if (a.includes('feed.personal') || a.includes('personal')) return 'feed_personal';
        if (a.includes('feed.my') || a.includes('user_topic') || a.includes('my_topic')) return 'my_topics';
        return 'other';
    };

    const featureLabel = (action) => ({
        chat: 'Chat', feed_live: 'Live feed', feed_personal: 'Personal feed', my_topics: 'My Topics', other: 'Other / system', unknown: 'Other / system',
    }[getFeatureType(action)]);
    const visibleLogs = viewTab === 'all'
        ? logs
        : [...logs].sort((a, b) => featureLabel(a.action).localeCompare(featureLabel(b.action)));

    // Feature-based border colors
    const getFeatureBorderColor = (action) => {
        const type = getFeatureType(action);
        switch (type) {
            case 'chat':
                return 'border-green-500 ring-1 ring-green-200';
            case 'feed_live':
                return 'border-red-500 ring-1 ring-red-200';
            case 'feed_personal':
                return 'border-orange-500 ring-1 ring-orange-200';
            case 'my_topics':
                return 'border-yellow-500 ring-1 ring-yellow-200';
            default:
                return 'border-gray-300';
        }
    };

    // Feature badge
    const getFeatureBadge = (action) => {
        const type = getFeatureType(action);
        if (type === 'unknown' || type === 'other') return null;

        const badges = {
            chat: { label: '💬 Chat', color: 'bg-green-100 text-green-700' },
            feed_live: { label: '🔴 Live', color: 'bg-red-100 text-red-700' },
            feed_personal: { label: '🟠 Personal', color: 'bg-orange-100 text-orange-700' },
            my_topics: { label: '🟡 My Topics', color: 'bg-yellow-100 text-yellow-700' },
        };

        const badge = badges[type];
        return (
            <span className={`text-[10px] px-1.5 py-0.5 rounded-full ${badge.color} font-medium`}>
                {badge.label}
            </span>
        );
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
            if (typeof content === 'string') {
                const parsed = JSON.parse(content);
                return JSON.stringify(parsed, null, 2);
            }
            return JSON.stringify(content, null, 2);
        } catch {
            return String(content);
        }
    };

    const toggleSelect = (index) => {
        const newSelected = new Set(selectedLogs);
        if (newSelected.has(index)) {
            newSelected.delete(index);
        } else {
            newSelected.add(index);
        }
        setSelectedLogs(newSelected);
    };

    const selectAll = () => {
        if (selectedLogs.size === logs.length) {
            setSelectedLogs(new Set());
        } else {
            setSelectedLogs(new Set(logs.map((_, i) => i)));
        }
    };

    const copySelected = async () => {
        const selectedData = logs.filter((_, i) => selectedLogs.has(i));
        const text = selectedData.map(log => {
            let str = `=== ${log.type?.toUpperCase()} - ${log.action || 'Unknown'} ===\n`;
            str += `ID: ${log.request_id || 'N/A'}\n`;
            str += `${formatContent(log.content)}`;
            return str;
        }).join('\n\n');

        try {
            await navigator.clipboard.writeText(text);
            setCopySuccess('Copied!');
            setTimeout(() => setCopySuccess(''), 2000);
        } catch (err) {
            setCopySuccess('Failed!');
            setTimeout(() => setCopySuccess(''), 2000);
        }
    };

    const copyOne = async (log) => {
        try {
            const text = `=== ${log.type?.toUpperCase()} - ${log.action || 'Unknown'} ===\nID: ${log.request_id || 'N/A'}\n${formatContent(log.content)}`;
            await navigator.clipboard.writeText(text);
            setCopySuccess('Copied!');
            setTimeout(() => setCopySuccess(''), 1500);
        } catch (err) {
            setCopySuccess('Failed!');
            setTimeout(() => setCopySuccess(''), 1500);
        }
    };

    return (
        <div className="flex flex-col h-full bg-white border-l border-gray-200">
            {/* Header */}
            <div className="flex items-center justify-between px-3 py-2 border-b border-gray-200 bg-gray-50 flex-wrap gap-2">
                <h3 className="font-semibold text-gray-800 text-sm">WebSocket Traffic</h3>
                <div className="flex items-center gap-2 flex-wrap">
                    <div className="inline-flex rounded border border-gray-300 overflow-hidden">
                        <button onClick={() => setViewTab('all')} className={`text-xs px-2 py-1 ${viewTab === 'all' ? 'bg-blue-600 text-white' : 'bg-white text-gray-600'}`}>All data</button>
                        <button onClick={() => setViewTab('categories')} className={`text-xs px-2 py-1 ${viewTab === 'categories' ? 'bg-blue-600 text-white' : 'bg-white text-gray-600'}`}>Color categories</button>
                    </div>
                    {selectedLogs.size > 0 && (
                        <>
                            <button
                                onClick={copySelected}
                                className="text-xs px-2 py-1 rounded bg-blue-100 text-blue-700 hover:bg-blue-200 font-medium"
                            >
                                📋 Copy ({selectedLogs.size})
                            </button>
                            <button
                                onClick={() => setSelectedLogs(new Set())}
                                className="text-xs px-2 py-1 rounded bg-gray-200 text-gray-700 hover:bg-gray-300"
                            >
                                ✕ Clear
                            </button>
                        </>
                    )}
                    <select
                        value={filter}
                        onChange={(e) => setFilter(e.target.value)}
                        className="text-xs border border-gray-300 rounded px-2 py-1 bg-white"
                    >
                        <option value="All">All</option>
                        <option value="sent">Sent</option>
                        <option value="received">Received</option>
                        <option value="system">System</option>
                        <option value="error">Errors</option>
                        <option value="push">Push events</option>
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

            {/* Copy success toast */}
            {copySuccess && (
                <div className="fixed top-20 right-4 z-50 bg-green-600 text-white px-4 py-2 rounded-lg shadow-lg">
                    {copySuccess}
                </div>
            )}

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
                    <>
                        {/* Select All */}
                        <div className="flex items-center gap-2 mb-2">
                            <input
                                type="checkbox"
                                checked={selectedLogs.size === logs.length && logs.length > 0}
                                onChange={selectAll}
                                className="w-4 h-4"
                            />
                            <span className="text-xs text-gray-600">
                                Select All ({logs.length})
                            </span>
                        </div>

                        {visibleLogs.map((log, index) => (
                            <div
                                key={log.id || index}
                                className={`rounded border p-2 text-xs ${getTypeColor(log.type)} ${getFeatureBorderColor(log.action)} ${selectedLogs.has(index) ? 'ring-2 ring-blue-400' : ''}`}
                            >
                                <div className="flex items-center justify-between mb-1 gap-2">
                                    <div className="flex items-center gap-2">
                                        <input
                                            type="checkbox"
                                            checked={selectedLogs.has(index)}
                                            onChange={() => toggleSelect(index)}
                                            className="w-4 h-4"
                                        />
                                        <span className={`font-medium ${log.type === 'sent' ? 'text-blue-700' : 'text-purple-700'}`}>
                                            {log.type === 'sent' ? '➤ SENT' : '◄ RECEIVED'}
                                        </span>
                                        {getFeatureBadge(log.action)}
                                        <span className="text-[10px] px-1.5 py-0.5 rounded bg-white/70 text-gray-600">{log.type?.toUpperCase()}</span>
                                    </div>
                                    <div className="flex items-center gap-1">
                                        <span className="text-gray-400 text-[10px]">
                                            {log.timestamp ? new Date(log.timestamp).toLocaleTimeString([], { hour12: false }) : log.time || ''}
                                            {Number.isFinite(log.latency_ms) && <span className="ml-1">· {log.latency_ms} ms</span>}
                                        </span>
                                        <button
                                            onClick={() => copyOne(log)}
                                            className="text-gray-400 hover:text-blue-600 p-1"
                                            title="Copy this"
                                        >
                                            📋
                                        </button>
                                    </div>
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
                        ))}
                    </>
                )}
            </div>

            {/* Footer */}
            <div className="px-3 py-2 border-t border-gray-200 bg-gray-50 text-xs text-gray-500 flex justify-between">
                <span>{logs.length} messages</span>
                <span>{selectedLogs.size} selected</span>
            </div>

            {/* Feature Legend */}
            <div className="px-3 py-2 border-t border-gray-200 bg-gray-50 text-[10px] flex flex-wrap gap-2">
                <span className="flex items-center gap-1">
                    <span className="w-2 h-2 rounded-full bg-green-500"></span> Chat
                </span>
                <span className="flex items-center gap-1">
                    <span className="w-2 h-2 rounded-full bg-red-500"></span> Live
                </span>
                <span className="flex items-center gap-1">
                    <span className="w-2 h-2 rounded-full bg-orange-500"></span> Personal
                </span>
                <span className="flex items-center gap-1">
                    <span className="w-2 h-2 rounded-full bg-yellow-500"></span> My Topics
                </span>
            </div>
        </div>
    );
}
