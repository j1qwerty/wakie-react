import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AppProvider } from './context/AppContext';
import { Layout } from './components/layout';
import { FeedPage } from './pages/feed';
import { UsersPage, UserDetailPage } from './pages/users';
import { ChatsPage, ChatDetailPage } from './pages/chats';
import { AccountsPage } from './pages/accounts';
import { SettingsPage } from './pages/settings';
import { ExportPage } from './pages/export';
import { VisitorsPage } from './pages/visitors';
import { NotificationsPage } from './pages/notifications';
import { ScheduledPage } from './pages/scheduled';
import { ClubsPage } from './pages/clubs';
import { SearchPage } from './pages/search';
import { TopicDetailPage } from './pages/topics';

function App() {
  return (
    <BrowserRouter>
      <AppProvider>
        <Layout>
          <Routes>
            <Route path="/" element={<FeedPage />} />
            <Route path="/users" element={<UsersPage initialSection="users" />} />
            <Route path="/users/:userId" element={<UserDetailPage />} />
            <Route path="/chats" element={<ChatsPage />} />
            <Route path="/chats/:chatId" element={<ChatDetailPage />} />
            <Route path="/faves" element={<UsersPage initialSection="faves" />} />
            <Route path="/notifications" element={<NotificationsPage />} />
            <Route path="/scheduled" element={<ScheduledPage />} />
            <Route path="/watch" element={<UsersPage initialSection="watch" />} />
            <Route path="/clubs" element={<ClubsPage />} />
            <Route path="/discover" element={<Navigate to="/clubs" replace />} />
            <Route path="/search" element={<SearchPage />} />
            <Route path="/topic/:topicId" element={<TopicDetailPage />} />
            <Route path="/visitors" element={<VisitorsPage />} />
            <Route path="/accounts" element={<AccountsPage />} />
            <Route path="/settings" element={<SettingsPage />} />
            <Route path="/export" element={<ExportPage />} />
          </Routes>
        </Layout>
      </AppProvider>
    </BrowserRouter>
  );
}

export default App;
