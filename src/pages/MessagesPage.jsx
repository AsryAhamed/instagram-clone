import { useState } from "react";
import { messages } from "../data/mockData";
import Avatar from "../components/UI/Avatar";
import { AiOutlineSend, AiOutlineArrowLeft } from "react-icons/ai";
import { useApp } from "../context/AppContext";
import { BsCameraVideo, BsTelephone } from "react-icons/bs";

const MessagesPage = () => {
  const { user } = useApp();
  const [conversations, setConversations] = useState(messages);
  const [active, setActive] = useState(null);
  const [newMsg, setNewMsg] = useState("");

  const sendMessage = () => {
    if (!newMsg.trim() || !active) return;
    const msg = { id: `msg${Date.now()}`, from: "u1", text: newMsg.trim(), time: "Just now" };
    setConversations((prev) =>
      prev.map((c) =>
        c.id === active.id
          ? { ...c, conversation: [...c.conversation, msg], lastMessage: newMsg.trim(), unread: 0 }
          : c
      )
    );
    setActive((prev) => ({
      ...prev,
      conversation: [...prev.conversation, msg],
      lastMessage: newMsg.trim(),
    }));
    setNewMsg("");
  };

  return (
    <div className="max-w-4xl mx-auto h-[calc(100vh-80px)] flex bg-white dark:bg-ig-dark-card border border-ig-border dark:border-ig-dark-border rounded-2xl overflow-hidden shadow-sm">
      {/* Sidebar */}
      <div className={`w-full sm:w-80 border-r border-ig-border dark:border-ig-dark-border flex flex-col ${active ? "hidden sm:flex" : "flex"}`}>
        <div className="px-4 py-4 border-b border-ig-border dark:border-ig-dark-border">
          <h2 className="font-bold text-base">{user.username}</h2>
          <p className="text-xs text-ig-gray">Messages</p>
        </div>
        <div className="flex-1 overflow-y-auto">
          {conversations.map((conv) => (
            <button
              key={conv.id}
              onClick={() => setActive(conv)}
              className={`w-full flex items-center gap-3 px-4 py-3 hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors ${active?.id === conv.id ? "bg-gray-50 dark:bg-gray-800" : ""}`}
            >
              <Avatar src={conv.user.avatar} size="md" />
              <div className="flex-1 min-w-0 text-left">
                <div className="flex justify-between items-center">
                  <p className={`text-sm ${conv.unread ? "font-bold" : "font-semibold"}`}>{conv.user.username}</p>
                  <span className="text-xs text-ig-gray">{conv.time}</span>
                </div>
                <p className={`text-xs truncate ${conv.unread ? "text-gray-900 dark:text-gray-100 font-medium" : "text-ig-gray"}`}>
                  {conv.lastMessage}
                </p>
              </div>
              {conv.unread > 0 && (
                <span className="w-5 h-5 bg-ig-blue rounded-full text-xs text-white flex items-center justify-center shrink-0">
                  {conv.unread}
                </span>
              )}
            </button>
          ))}
        </div>
      </div>

      {/* Chat Window */}
      {active ? (
        <div className="flex-1 flex flex-col">
          <div className="flex items-center gap-3 px-4 py-3 border-b border-ig-border dark:border-ig-dark-border">
            <button onClick={() => setActive(null)} className="sm:hidden p-1">
              <AiOutlineArrowLeft size={20} />
            </button>
            <Avatar src={active.user.avatar} size="sm" />
            <div className="flex-1">
              <p className="font-semibold text-sm">{active.user.username}</p>
              <p className="text-xs text-green-500">Active now</p>
            </div>
            <div className="flex items-center gap-3 text-gray-700 dark:text-gray-300">
              <button className="hover:text-black dark:hover:text-white"><BsTelephone size={20} /></button>
              <button className="hover:text-black dark:hover:text-white"><BsCameraVideo size={22} /></button>
            </div>
          </div>
          <div className="flex-1 overflow-y-auto p-4 space-y-3">
            {active.conversation.map((msg) => (
              <div key={msg.id} className={`flex ${msg.from === "u1" ? "justify-end" : "justify-start"}`}>
                <div className={`max-w-xs px-4 py-2 rounded-2xl text-sm ${
                  msg.from === "u1"
                    ? "bg-ig-blue text-white rounded-br-sm"
                    : "bg-gray-100 dark:bg-gray-800 text-gray-900 dark:text-gray-100 rounded-bl-sm"
                }`}>
                  {msg.text}
                  <p className={`text-xs mt-1 ${msg.from === "u1" ? "text-blue-100" : "text-ig-gray"}`}>{msg.time}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="px-4 py-3 border-t border-ig-border dark:border-ig-dark-border flex items-center gap-2">
            <input
              type="text"
              value={newMsg}
              onChange={(e) => setNewMsg(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && sendMessage()}
              placeholder="Message..."
              className="flex-1 bg-gray-100 dark:bg-gray-800 px-4 py-2.5 rounded-full text-sm outline-none"
            />
            <button
              onClick={sendMessage}
              disabled={!newMsg.trim()}
              className="p-2 text-ig-blue disabled:text-ig-gray transition-colors"
            >
              <AiOutlineSend size={22} />
            </button>
          </div>
        </div>
      ) : (
        <div className="flex-1 hidden sm:flex items-center justify-center flex-col gap-3 text-center">
          <div className="w-20 h-20 rounded-full border-2 border-black dark:border-white flex items-center justify-center">
            <AiOutlineSend size={36} className="rotate-[-30deg]" />
          </div>
          <h3 className="font-semibold text-xl">Your messages</h3>
          <p className="text-sm text-ig-gray">Send private photos and messages to a friend</p>
          <button className="bg-ig-blue text-white px-4 py-2 rounded-xl text-sm font-semibold">
            Send message
          </button>
        </div>
      )}
    </div>
  );
};

export default MessagesPage;