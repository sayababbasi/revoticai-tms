"use client";

import { useState, useEffect } from "react";
import { Search, MoreVertical, Paperclip, Smile, Send, X } from "lucide-react";
import Image from "next/image";

interface ChatPanelProps {
  currentUser?: any;
  allUsers?: any[];
  teams?: any[];
}

export function ChatPanel({ currentUser, allUsers = [], teams = [] }: ChatPanelProps) {
  const [activeTab, setActiveTab] = useState("all");
  const [activeChat, setActiveChat] = useState<any>(null);
  const [messages, setMessages] = useState<any[]>([]);
  const [newMessage, setNewMessage] = useState("");
  const [isSending, setIsSending] = useState(false);

  // Filter contacts based on role
  const contacts = allUsers.filter(u => u.id !== currentUser?.id).filter(u => {
    if (currentUser?.role === "employee") {
      return u.role === "admin" || u.role === "manager";
    }
    return true;
  });

  const getAvatarUrl = (seed: string) => {
    return `https://api.dicebear.com/7.x/avataaars/svg?seed=${seed}&backgroundColor=e0e7ff`;
  };

  const getInitialsColor = (name: string) => {
    if (name.includes("Development")) return "bg-indigo-500";
    if (name.includes("Design")) return "bg-blue-400";
    if (name.includes("Marketing")) return "bg-amber-400";
    if (name.includes("Sales")) return "bg-emerald-500";
    if (name.includes("Management")) return "bg-purple-500";
    return "bg-stone-400";
  };

  const getInitials = (name: string) => {
    return name.split(' ').map(n => n[0]).join('').substring(0, 2).toUpperCase();
  };

  const allConversations = [
    ...teams.map(t => ({ ...t, isGroup: true, initials: getInitials(t.name), color: getInitialsColor(t.name) })),
    ...contacts.map(c => ({ ...c, isGroup: false }))
  ];

  const displayConversations = allConversations.filter(c => {
    if (activeTab === "direct") return !c.isGroup;
    if (activeTab === "groups") return c.isGroup;
    return true;
  });

  const fetchMessages = async (chat: any) => {
    try {
      const url = chat.isGroup ? `/api/messages?teamId=${chat.id}` : `/api/messages?with=${chat.id}`;
      const res = await fetch(url);
      const data = await res.json();
      if (data.messages) {
        setMessages(data.messages);
      }
    } catch (e) {
      console.error(e);
    }
  };

  const handleSelectChat = (chat: any) => {
    setActiveChat(chat);
    fetchMessages(chat);
  };

  const handleSendMessage = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!newMessage.trim() || !activeChat || isSending) return;

    setIsSending(true);
    try {
      const body = activeChat.isGroup 
        ? { team_id: activeChat.id, content: newMessage }
        : { receiver_id: activeChat.id, content: newMessage };

      const res = await fetch("/api/messages", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body)
      });
      
      const data = await res.json();
      if (data.message) {
        setMessages([...messages, data.message]);
        setNewMessage("");
      }
    } catch (e) {
      console.error(e);
    } finally {
      setIsSending(false);
    }
  };

  return (
    <div className="w-[320px] bg-white border-l border-stone-200 h-full flex flex-col shrink-0">
      
      {/* Header */}
      <div className="p-6 pb-4 flex-shrink-0 border-b border-stone-100">
        <div className="flex items-center justify-between mb-5">
          <h2 className="text-[17px] font-bold text-stone-900 tracking-tight">Team Chat</h2>
          <div className="flex items-center space-x-3 text-stone-400">
            <button className="hover:text-stone-600 transition-colors"><Search className="h-4.5 w-4.5" /></button>
            <button className="hover:text-stone-600 transition-colors"><MoreVertical className="h-4.5 w-4.5" /></button>
          </div>
        </div>

        {/* Tabs */}
        {!activeChat && (
          <div className="flex items-center space-x-2">
            {["All", "Direct", "Groups"].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab.toLowerCase())}
                className={`px-4 py-1.5 rounded-full text-xs font-bold transition-all ${
                  activeTab === tab.toLowerCase()
                    ? "bg-indigo-50 text-indigo-600 border border-indigo-100" 
                    : "bg-white text-stone-500 hover:bg-stone-50 border border-transparent"
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        )}
        
        {activeChat && (
          <div className="flex items-center justify-between bg-stone-50 p-2 rounded-lg">
            <span className="text-sm font-bold text-stone-900 truncate pr-2">{activeChat.name}</span>
            <button onClick={() => setActiveChat(null)} className="text-stone-400 hover:text-stone-900">
              <X className="h-4 w-4" />
            </button>
          </div>
        )}
      </div>

      {/* Chat List / Messages Area */}
      <div className="flex-1 overflow-y-auto px-4 py-4 space-y-1">
        {!activeChat ? (
          // Conversation List
          displayConversations.map((chat) => (
            <div 
              key={chat.id} 
              onClick={() => handleSelectChat(chat)}
              className="flex items-center justify-between p-3 rounded-xl cursor-pointer hover:bg-stone-50 transition-colors group"
            >
              <div className="flex items-center space-x-3 overflow-hidden">
                <div className="relative shrink-0">
                  {chat.isGroup ? (
                    <div className={`h-10 w-10 rounded-full flex items-center justify-center text-white font-bold text-sm tracking-wide ${chat.color}`}>
                      {chat.initials}
                    </div>
                  ) : (
                    <Image 
                      src={getAvatarUrl(chat.name)} 
                      alt={chat.name} 
                      width={40} 
                      height={40} 
                      className="rounded-full bg-stone-100 object-cover"
                      unoptimized
                    />
                  )}
                </div>
                <div className="truncate">
                  <div className="font-bold text-stone-900 text-sm truncate">{chat.name}</div>
                  <div className="text-xs truncate text-stone-500 capitalize">{chat.isGroup ? "Team" : chat.role}</div>
                </div>
              </div>
            </div>
          ))
        ) : (
          // Active Chat Messages
          <div className="space-y-4 flex flex-col justify-end min-h-full">
            {messages.length === 0 ? (
              <div className="text-center text-stone-500 text-xs py-8">No messages yet. Say hi!</div>
            ) : messages.map((msg, idx) => {
              const isMe = msg.sender_id === currentUser?.id;
              return (
                <div key={idx} className={`flex flex-col ${isMe ? 'items-end' : 'items-start'}`}>
                  <div className={`px-4 py-2 rounded-2xl max-w-[85%] text-sm ${isMe ? 'bg-indigo-600 text-white rounded-br-sm' : 'bg-stone-100 text-stone-900 rounded-bl-sm'}`}>
                    {!isMe && msg.sender && <div className="text-[10px] font-bold text-stone-500 mb-1">{msg.sender.name}</div>}
                    {msg.content}
                  </div>
                  <span className="text-[9px] text-stone-400 mt-1 px-1">
                    {new Date(msg.created_at).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}
                  </span>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Message Input */}
      {activeChat && (
        <form onSubmit={handleSendMessage} className="p-4 border-t border-stone-100 bg-white shrink-0">
          <div className="relative border border-stone-200 rounded-xl bg-white shadow-xs focus-within:border-indigo-500 focus-within:ring-1 focus-within:ring-indigo-500 transition-all flex flex-col justify-between p-3">
            <input 
              type="text" 
              value={newMessage}
              onChange={(e) => setNewMessage(e.target.value)}
              placeholder="Type a message..." 
              className="w-full text-sm text-stone-700 placeholder-stone-400 focus:outline-none bg-transparent mb-2"
            />
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2 text-stone-400">
                <button type="button" className="hover:text-stone-600"><Smile className="h-4.5 w-4.5" /></button>
                <button type="button" className="hover:text-stone-600"><Paperclip className="h-4.5 w-4.5" /></button>
              </div>
              <button 
                type="submit" 
                disabled={isSending || !newMessage.trim()}
                className="h-7 w-7 rounded-lg bg-indigo-600 hover:bg-indigo-700 disabled:bg-indigo-300 disabled:cursor-not-allowed text-white flex items-center justify-center transition-colors shadow-sm"
              >
                <Send className="h-3.5 w-3.5 -ml-0.5" />
              </button>
            </div>
          </div>
        </form>
      )}

    </div>
  );
}
