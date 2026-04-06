import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

const ChatPage = () => {
  const { otherUserId } = useParams(); // The user we're chatting with
  const [messages, setMessages] = useState([]);
  const [newMsg, setNewMsg] = useState("");
  const [loading, setLoading] = useState(true);

  const token = localStorage.getItem("token");
  const currentUser = JSON.parse(localStorage.getItem("user"));

  const fetchMessages = async () => {
    try {
      const res = await fetch(
        `http://localhost:5000/api/messages/${otherUserId}`,
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );
      const data = await res.json();
      setMessages(data);
    } catch (err) {
      console.error("Failed to fetch messages", err);
    } finally {
      setLoading(false);
    }
  };

  const sendMessage = async () => {
    if (!newMsg.trim()) return;
    const res = await fetch(`http://localhost:5000/api/messages`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ receiverId: otherUserId, content: newMsg }),
    });

    const data = await res.json();
    if (res.ok) {
      setMessages((prev) => [...prev, data.data]);
      setNewMsg("");
    }
  };

  const getUserIdFromToken = (token) => {
    if (!token) return null;
    const payload = token.split(".")[1];
    try {
      return JSON.parse(atob(payload)).id; // assuming you stored `id` in the JWT payload
    } catch (err) {
      console.error("Invalid token", err);
      return null;
    }
  };

  const currentUserId = getUserIdFromToken(token);

  useEffect(() => {
    fetchMessages();
  }, [otherUserId]);

  setTimeout(() => {
    const el = document.querySelector("#chat-scroll");
    el?.scrollTo(0, el.scrollHeight);
  }, 100);

  return (
    <div className=" bg-gray-100 max-h-screen">
      <h2 className="text-xl font-bold mb-4 text-center">Chat</h2>

      <div
        id="chat-scroll"
        className="bg-white rounded shadow p-4 h-[70vh] overflow-y-auto flex flex-col gap-2"
      >
        {loading ? (
          <p>Loading messages...</p>
        ) : messages.length === 0 ? (
          <p className="text-sm text-gray-500 text-center">No messages yet</p>
        ) : (
          messages.map((msg) => {
            const senderId = msg.sender?._id || msg.sender;
            const isCurrentUser = senderId === currentUserId;

            return (
              <div
                key={msg._id}
                className={`flex items-end gap-2 ${
                  isCurrentUser ? "justify-end" : "justify-start"
                }`}
              >
                {!isCurrentUser && (
                  <div className="w-8 h-8 rounded-full bg-gray-300 flex-shrink-0" />
                )}
                <div
                  className={`px-4 py-2 rounded-2xl text-sm max-w-[75%] shadow ${
                    isCurrentUser
                      ? "bg-primary text-white rounded-br-none"
                      : "bg-gray-100 text-gray-800 rounded-bl-none"
                  }`}
                >
                  <p className="break-words">{msg.content}</p>
                  <p className="text-[11px] text-gray-400 text-right mt-1">
                    {new Date(msg.createdAt).toLocaleTimeString([], {
                      hour: "2-digit",
                      minute: "2-digit",
                    })}
                  </p>
                </div>
              </div>
            );
          })
        )}
      </div>

      <div className="mt-4 flex gap-2 bg-white p-3 rounded-xl shadow">
        <input
          type="text"
          value={newMsg}
          onChange={(e) => setNewMsg(e.target.value)}
          className="flex-1 border border-gray-300 rounded-full px-4 py-2 text-sm focus:outline-none"
          placeholder="Message..."
        />
        <button
          onClick={sendMessage}
          className="bg-primary text-white rounded-full px-4 py-2 hover:bg-primary-dark"
        >
          Send
        </button>
      </div>
    </div>
  );
};

export default ChatPage;
