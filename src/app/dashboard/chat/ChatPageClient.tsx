"use client";

import { useState, useEffect } from "react";
import { Search, MoreVertical, Paperclip, Smile, Send, MessageSquare, Plus, Hash, Building, Users, FolderKanban, X } from "lucide-react";
import Image from "next/image";

interface ChatPageClientProps {
  currentUser?: any;
  allUsers?: any[];
  teams?: any[];
  projects?: any[];
  initialGroups?: any[];
}

export function ChatPageClient({ currentUser, allUsers = [], teams = [], projects = [], initialGroups = [] }: ChatPageClientProps) {
  const [activeChat, setActiveChat] = useState<any>(null); // { id, name, type: 'company'|'project'|'team'|'direct'|'group' }
  const [messages, setMessages] = useState<any[]>([]);
  const [newMessage, setNewMessage] = useState("");
  const [isSending, setIsSending] = useState(false);
  const [groups, setGroups] = useState(initialGroups);

  // Group creation state
  const [isCreatingGroup, setIsCreatingGroup] = useState(false);
  const [newGroupName, setNewGroupName] = useState("");
  const [selectedMembers, setSelectedMembers] = useState<string[]>([]);

  // Filter contacts based on role
  const contacts = allUsers.filter(u => u.id !== currentUser?.id).filter(u => {
    if (currentUser?.role === "employee") {
      return u.role === "admin" || u.role === "manager";
    }
    return true;
  });

  const getAvatarUrl = (seed: string) => `https://api.dicebear.com/7.x/avataaars/svg?seed=${seed}&backgroundColor=e0e7ff`;

  const fetchMessages = async (chat: any) => {
    if (!chat) return;
    try {
      const url = chat.type === "company" 
        ? `/api/messages?type=company` 
        : `/api/messages?type=${chat.type}&id=${chat.id}`;
      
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
    setMessages([]);
    fetchMessages(chat);
  };

  const handleSendMessage = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!newMessage.trim() || !activeChat || isSending) return;

    setIsSending(true);
    try {
      const body = {
        type: activeChat.type,
        id: activeChat.type === "company" ? undefined : activeChat.id,
        content: newMessage
      };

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

  const handleCreateGroup = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newGroupName.trim()) return;

    try {
      const res = await fetch("/api/chat-groups", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: newGroupName, memberIds: selectedMembers })
      });
      const data = await res.json();
      if (data.group) {
        setGroups([data.group, ...groups]);
        setIsCreatingGroup(false);
        setNewGroupName("");
        setSelectedMembers([]);
        handleSelectChat({ ...data.group, type: "group" });
      }
    } catch (e) {
      console.error(e);
    }
  };

  // Grouped Navigation Items
  const navSections = [
    {
      title: "Company",
      icon: <Building className="h-4 w-4 mr-2 text-stone-400" />,
      items: [
        { id: "general", name: "General Workspace", type: "company", icon: <Hash className="h-4 w-4 text-indigo-500" /> }
      ]
    },
    {
      title: "Projects",
      icon: <FolderKanban className="h-4 w-4 mr-2 text-stone-400" />,
      items: projects.map(p => ({ ...p, type: "project", icon: <Hash className="h-4 w-4 text-emerald-500" /> }))
    },
    {
      title: "Teams",
      icon: <Users className="h-4 w-4 mr-2 text-stone-400" />,
      items: teams.map(t => ({ ...t, type: "team", icon: <Hash className="h-4 w-4 text-blue-500" /> }))
    },
    {
      title: "Direct Messages",
      icon: <Smile className="h-4 w-4 mr-2 text-stone-400" />,
      items: contacts.map(c => ({ ...c, type: "direct", avatar: true }))
    },
    {
      title: "Groups",
      icon: <MessageSquare className="h-4 w-4 mr-2 text-stone-400" />,
      items: groups.map(g => ({ ...g, type: "group", icon: <Hash className="h-4 w-4 text-purple-500" /> }))
    }
  ];

  return (
    <div className="flex h-full w-full bg-white relative">
      
      {/* Sidebar: Chat List */}
      <div className="w-[280px] flex-shrink-0 border-r border-stone-200 flex flex-col bg-stone-50/50">
        <div className="p-4 border-b border-stone-200 bg-white flex items-center justify-between shrink-0 h-[72px]">
          <h1 className="text-xl font-bold text-stone-900 tracking-tight">Messages</h1>
          <button 
            onClick={() => setIsCreatingGroup(true)}
            className="h-8 w-8 rounded-full bg-indigo-50 flex items-center justify-center text-indigo-600 hover:bg-indigo-100 transition-colors"
          >
            <Plus className="h-5 w-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-3 space-y-6 custom-scrollbar">
          {navSections.map((section, idx) => (
            <div key={idx} className="space-y-1">
              <div className="flex items-center text-xs font-bold text-stone-400 uppercase tracking-wider mb-2 px-2">
                {section.icon}
                {section.title}
              </div>
              
              {section.items.length === 0 ? (
                <div className="px-2 py-1 text-xs text-stone-400 italic">None</div>
              ) : (
                section.items.map((item) => (
                  <button
                    key={item.id}
                    onClick={() => handleSelectChat(item)}
                    className={`w-full flex items-center p-2 rounded-lg text-left transition-colors ${
                      activeChat?.id === item.id && activeChat?.type === item.type
                        ? "bg-indigo-50 text-indigo-700 font-bold" 
                        : "hover:bg-stone-100 text-stone-600 font-medium"
                    }`}
                  >
                    {item.avatar ? (
                      <Image 
                        src={getAvatarUrl(item.name)} 
                        alt={item.name} 
                        width={24} 
                        height={24} 
                        className="rounded-full mr-3 border border-stone-200"
                        unoptimized
                      />
                    ) : (
                      <div className="mr-3 shrink-0">{item.icon}</div>
                    )}
                    <span className="truncate text-sm">{item.name}</span>
                  </button>
                ))
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Main Area: Active Chat */}
      <div className="flex-1 flex flex-col bg-white">
        {activeChat ? (
          <>
            <div className="h-[72px] px-6 border-b border-stone-200 flex items-center justify-between shrink-0 bg-white">
              <div className="flex items-center space-x-3">
                {activeChat.avatar ? (
                  <Image 
                    src={getAvatarUrl(activeChat.name)} 
                    alt={activeChat.name} 
                    width={40} 
                    height={40} 
                    className="rounded-full ring-1 ring-stone-200"
                    unoptimized
                  />
                ) : (
                  <div className="h-10 w-10 rounded-xl bg-stone-100 flex items-center justify-center text-stone-500">
                    <Hash className="h-5 w-5" />
                  </div>
                )}
                <div>
                  <h2 className="text-base font-bold text-stone-900">{activeChat.name}</h2>
                  <p className="text-xs text-stone-500 capitalize">{activeChat.type} Chat</p>
                </div>
              </div>
              <div className="flex items-center space-x-4 text-stone-400">
                <button className="hover:text-stone-600 transition-colors"><Search className="h-5 w-5" /></button>
                <button className="hover:text-stone-600 transition-colors"><MoreVertical className="h-5 w-5" /></button>
              </div>
            </div>

            <div className="flex-1 overflow-y-auto p-6 space-y-6 bg-stone-50/30 custom-scrollbar flex flex-col">
              {messages.length === 0 ? (
                <div className="flex-1 flex flex-col items-center justify-center text-stone-400">
                  <MessageSquare className="h-12 w-12 mb-4 text-stone-200" />
                  <p className="text-sm font-medium">This is the beginning of the chat.</p>
                </div>
              ) : messages.map((msg, idx) => {
                const isMe = msg.sender_id === currentUser?.id;
                return (
                  <div key={idx} className={`flex flex-col ${isMe ? 'items-end' : 'items-start'}`}>
                    <div className="flex items-end space-x-2 max-w-[75%]">
                      {!isMe && (
                        <div className="shrink-0 mb-5">
                          <Image 
                            src={getAvatarUrl(msg.sender?.name || 'User')} 
                            alt="Avatar" 
                            width={28} 
                            height={28} 
                            className="rounded-full bg-stone-200"
                            unoptimized
                          />
                        </div>
                      )}
                      <div>
                        {!isMe && msg.sender && <div className="text-[11px] font-bold text-stone-500 mb-1.5 ml-1">{msg.sender.name}</div>}
                        <div className={`px-5 py-3 text-[14px] shadow-sm leading-relaxed ${isMe ? 'bg-indigo-600 text-white rounded-2xl rounded-br-sm' : 'bg-white border border-stone-200 text-stone-800 rounded-2xl rounded-bl-sm'}`}>
                          {msg.content}
                        </div>
                        <div className={`text-[10px] font-medium text-stone-400 mt-1.5 ${isMe ? 'text-right mr-1' : 'ml-1'}`}>
                          {new Date(msg.created_at).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="p-4 bg-white border-t border-stone-200 shrink-0">
              <form onSubmit={handleSendMessage} className="relative flex items-center bg-stone-50 border border-stone-200 rounded-xl p-1.5 focus-within:ring-2 focus-within:ring-indigo-500/20 focus-within:border-indigo-500 transition-all">
                <button type="button" className="p-2 text-stone-400 hover:text-stone-600 transition-colors">
                  <Paperclip className="h-5 w-5" />
                </button>
                <input 
                  type="text" 
                  value={newMessage}
                  onChange={(e) => setNewMessage(e.target.value)}
                  placeholder={`Message ${activeChat.name}...`} 
                  className="flex-1 bg-transparent px-3 py-2 text-sm text-stone-700 placeholder-stone-400 focus:outline-none"
                />
                <button type="button" className="p-2 text-stone-400 hover:text-stone-600 transition-colors mr-1">
                  <Smile className="h-5 w-5" />
                </button>
                <button 
                  type="submit" 
                  disabled={isSending || !newMessage.trim()}
                  className="h-10 w-10 rounded-lg bg-indigo-600 hover:bg-indigo-700 disabled:bg-indigo-300 disabled:cursor-not-allowed text-white flex items-center justify-center transition-colors shadow-sm"
                >
                  <Send className="h-4 w-4 ml-0.5" />
                </button>
              </form>
            </div>
          </>
        ) : (
          <div className="h-full flex flex-col items-center justify-center text-stone-400 bg-stone-50/50">
            <div className="h-24 w-24 rounded-full bg-stone-100 flex items-center justify-center mb-6">
              <MessageSquare className="h-10 w-10 text-stone-300" />
            </div>
            <h3 className="text-xl font-bold text-stone-900 mb-2">Revotic TMS Communication</h3>
            <p className="text-sm font-medium text-stone-500">Select a channel or conversation to start chatting</p>
          </div>
        )}
      </div>

      {/* Create Group Modal overlay */}
      {isCreatingGroup && (
        <div className="absolute inset-0 bg-stone-900/20 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl shadow-xl w-full max-w-md overflow-hidden">
            <div className="p-6 border-b border-stone-100 flex items-center justify-between">
              <h3 className="text-lg font-bold text-stone-900">Create New Group</h3>
              <button onClick={() => setIsCreatingGroup(false)} className="text-stone-400 hover:text-stone-600">
                <X className="h-5 w-5" />
              </button>
            </div>
            
            <form onSubmit={handleCreateGroup} className="p-6">
              <div className="mb-6">
                <label className="block text-sm font-bold text-stone-700 mb-2">Group Name</label>
                <input 
                  type="text" 
                  autoFocus
                  required
                  value={newGroupName}
                  onChange={(e) => setNewGroupName(e.target.value)}
                  placeholder="e.g. Design Team Planning" 
                  className="w-full px-4 py-2 bg-stone-50 border border-stone-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 text-sm"
                />
              </div>

              <div className="mb-8">
                <label className="block text-sm font-bold text-stone-700 mb-2">Select Members</label>
                <div className="max-h-48 overflow-y-auto space-y-2 border border-stone-100 rounded-lg p-2 bg-stone-50">
                  {contacts.map(contact => (
                    <label key={contact.id} className="flex items-center p-2 rounded hover:bg-stone-100 cursor-pointer">
                      <input 
                        type="checkbox" 
                        className="mr-3 rounded text-indigo-600 focus:ring-indigo-500"
                        checked={selectedMembers.includes(contact.id)}
                        onChange={(e) => {
                          if (e.target.checked) setSelectedMembers([...selectedMembers, contact.id]);
                          else setSelectedMembers(selectedMembers.filter(id => id !== contact.id));
                        }}
                      />
                      <Image 
                        src={getAvatarUrl(contact.name)} 
                        alt={contact.name} 
                        width={24} 
                        height={24} 
                        className="rounded-full mr-3 bg-white"
                        unoptimized
                      />
                      <span className="text-sm font-medium text-stone-700">{contact.name}</span>
                    </label>
                  ))}
                </div>
              </div>

              <div className="flex justify-end space-x-3">
                <button 
                  type="button" 
                  onClick={() => setIsCreatingGroup(false)}
                  className="px-4 py-2 text-sm font-bold text-stone-600 hover:bg-stone-100 rounded-lg transition-colors"
                >
                  Cancel
                </button>
                <button 
                  type="submit" 
                  disabled={!newGroupName.trim()}
                  className="px-4 py-2 text-sm font-bold text-white bg-indigo-600 hover:bg-indigo-700 rounded-lg transition-colors disabled:opacity-50"
                >
                  Create Group
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Global styles for custom scrollbar within this component scope */}
      <style dangerouslySetInnerHTML={{__html: `
        .custom-scrollbar::-webkit-scrollbar { width: 6px; }
        .custom-scrollbar::-webkit-scrollbar-track { background: transparent; }
        .custom-scrollbar::-webkit-scrollbar-thumb { background: #e7e5e4; border-radius: 10px; }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover { background: #d6d3d1; }
      `}} />
    </div>
  );
}
