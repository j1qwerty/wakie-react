import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { AppProvider } from './context/AppContext';
import { Layout } from './components/layout';
import { FeedPage } from './pages/feed';
import { UsersPage, UserDetailPage } from './pages/users';
import { ChatsPage, ChatDetailPage } from './pages/chats';
import { AccountsPage } from './pages/accounts';
import { SettingsPage } from './pages/settings';
import { ExportPage } from './pages/export';
import { VisitorsPage } from './pages/visitors';
import { FavesPage } from './pages/faves';
import { NotificationsPage } from './pages/notifications';
import { ScheduledPage } from './pages/scheduled';
import { WatchPage } from './pages/watch';
import { ClubsPage } from './pages/clubs';
import { DiscoverPage } from './pages/discover';
import { SearchPage } from './pages/search';
import { TopicDetailPage } from './pages/topics';
import { PageLoader } from './components/ui';

function App() {
  return (
    <BrowserRouter>
      <AppProvider>
        <Layout>
          <Routes>
            <Route path="/" element={<FeedPage />} />
            <Route path="/users" element={<UsersPage />} />
            <Route path="/users/:userId" element={<UserDetailPage />} />
            <Route path="/chats" element={<ChatsPage />} />
            <Route path="/chats/:chatId" element={<ChatDetailPage />} />
            <Route path="/faves" element={<FavesPage />} />
            <Route path="/notifications" element={<NotificationsPage />} />
            <Route path="/scheduled" element={<ScheduledPage />} />
            <Route path="/watch" element={<WatchPage />} />
            <Route path="/clubs" element={<ClubsPage />} />
            <Route path="/discover" element={<DiscoverPage />} />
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
