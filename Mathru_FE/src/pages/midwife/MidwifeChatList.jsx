import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import avatar from "../../assets/mother.png";

const MidwifeChatList = () => {
  const [chatUsers, setChatUsers] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchChats = async () => {
      const token = localStorage.getItem("token");
      const res = await fetch("http://localhost:5000/api/messages/chats", {
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await res.json();
      setChatUsers(data);
    };

    fetchChats();
  }, []);

  const formatTime = (timestamp) => {
    if (!timestamp) return "";
    const date = new Date(timestamp);
    return date.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
  };

  return (
    <div className="p-4 sm:p-6">
      <h2 className="text-xl font-bold mb-4">Mother Chat List</h2>
      <ul className="space-y-3">
        {chatUsers.map((user) => (
          <li
            key={user._id}
            onClick={() => navigate(`/midwife/chat/${user._id}`)}
            className="flex items-center justify-between p-4 bg-white rounded-xl shadow-sm hover:bg-pink-50 cursor-pointer transition"
          >
            {/* Left: Avatar + Name + Message */}
            <div className="flex items-center gap-4">
              <img
                src={avatar || { avatar }}
                alt="Avatar"
                className="w-12 h-12 rounded-full object-cover"
              />
              <div>
                <p className="font-semibold text-sm text-gray-800">
                  {user.name}
                </p>
                <p className="text-sm text-gray-500 truncate max-w-[200px]">
                  {user.latestMessage?.content || "Start conversation"}
                </p>
              </div>
            </div>

            {/* Right: Time + Unread */}
            <div className="text-right">
              <p className="text-xs text-gray-400">
                {formatTime(user.latestMessage?.createdAt)}
              </p>
              {user.unreadCount > 0 && (
                <div className="mt-1 bg-primary text-white text-[11px] font-bold px-2 py-0.5 rounded-full inline-block">
                  {user.unreadCount}
                </div>
              )}
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default MidwifeChatList;
