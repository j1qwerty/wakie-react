import React, { useState, useEffect, useCallback, useRef } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
import { chatsApi, profileApi } from '../../services/api';
import { Avatar, Button, Card, PageLoader, EmptyState } from '../../components/ui';
import { MessageBubble } from '../../components/chats';

export function ChatDetailPage() {
  const { chatId } = useParams();
  const navigate = useNavigate();
  const { refreshKey } = useApp();
  const [loading, setLoading] = useState(true);
  const [chat, setChat] = useState(null);
  const [messages, setMessages] = useState([]);
  const [selfUserId, setSelfUserId] = useState(null);
  const messagesEndRef = useRef(null);

  const fetchChatData = useCallback(async () => {
    if (!chatId) return;
    
    setLoading(true);
    try {
      const [msgData, chatsData] = await Promise.all([
        chatsApi.getMessages(chatId, { limit: 100 }),
        chatsApi.get({ limit: 100 }),
      ]);

      const msgs = msgData.messages || [];
      setMessages(msgs);
      
      const foundChat = (chatsData.chats || []).find(c => c.chat_id === chatId);
      setChat(foundChat);

      // Derive self user_id: any sender that is NOT the other person in this chat
      if (foundChat?.other_user_id) {
        const selfMsg = msgs.find(m => m.sender_id && m.sender_id !== foundChat.other_user_id);
        if (selfMsg) setSelfUserId(selfMsg.sender_id);
      }
    } catch (err) {
      console.error('Failed to fetch chat:', err);
    } finally {
      setLoading(false);
    }
  }, [chatId]);

  useEffect(() => {
    fetchChatData();
  }, [fetchChatData, refreshKey]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  if (loading) {
    return <PageLoader />;
  }

  if (!chat) {
    return (
      <EmptyState
        title="Chat not found"
        description="The chat you're looking for doesn't exist."
        action={
          <Button onClick={() => navigate('/chats')}>Back to Chats</Button>
        }
      />
    );
  }

  return (
    <div className="space-y-4">
      <Button variant="ghost" onClick={() => navigate('/chats')}>
        ← Back to Chats
      </Button>

      <Card>
        <div className="flex items-center gap-3">
          <Avatar src={chat.avatar_url} name={chat.other_name} size="lg" />
          <div>
            <h2 className="text-lg font-semibold text-gray-800">
              {chat.other_name || 'Unknown'}
            </h2>
            {chat.updated_at && (
              <p className="text-xs text-gray-500">
                Last activity: {new Date(chat.updated_at).toLocaleString()}
              </p>
            )}
          </div>
        </div>
      </Card>

      <Card className="h-[500px] overflow-y-auto">
        {messages.length === 0 ? (
          <EmptyState
            title="No messages"
            description="No messages found in this chat."
          />
        ) : (
          <div className="space-y-4">
            {messages.map((msg, index) => {
              const prevMsg = messages[index - 1];
              const showAvatar = !prevMsg || prevMsg.sender_id !== msg.sender_id;
              // isOwn: sender is not the other person in this chat
              const isOwn = selfUserId
                ? msg.sender_id === selfUserId
                : msg.sender_id !== chat.other_user_id;
              
              return (
                <MessageBubble
                  key={msg.message_id}
                  message={msg}
                  isOwn={isOwn}
                  showAvatar={showAvatar}
                />
              );
            })}
            <div ref={messagesEndRef} />
          </div>
        )}
      </Card>
    </div>
  );
}

export default ChatDetailPage;
