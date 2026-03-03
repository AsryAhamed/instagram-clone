import { useState } from "react";
import { notifications } from "../data/mockData";
import Avatar from "../components/UI/Avatar";
import { useApp } from "../context/AppContext";

const NotificationsPage = () => {
  const [notifs, setNotifs] = useState(notifications);
  const { toggleFollow, followingUsers } = useApp();

  const markAllRead = () => setNotifs((prev) => prev.map((n) => ({ ...n, read: true })));

  const getNotifText = (n) => {
    if (n.type === "like") return "liked your photo.";
    if (n.type === "comment") return `commented: "${n.comment}"`;
    if (n.type === "follow") return "started following you.";
    return "";
  };

  const unread = notifs.filter((n) => !n.read);
  const read = notifs.filter((n) => n.read);

  return (
    <div className="max-w-lg mx-auto py-8 px-4">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-xl font-bold">Notifications</h1>
        {unread.length > 0 && (
          <button onClick={markAllRead} className="text-sm text-ig-blue font-semibold">
            Mark all as read
          </button>
        )}
      </div>

      {/* Unread */}
      {unread.length > 0 && (
        <div className="mb-6">
          <h2 className="text-sm font-semibold text-ig-gray mb-3">New</h2>
          <div className="space-y-1">
            {unread.map((n) => (
              <NotifItem key={n.id} n={n} text={getNotifText(n)} followingUsers={followingUsers} toggleFollow={toggleFollow} />
            ))}
          </div>
        </div>
      )}

      {/* Read */}
      {read.length > 0 && (
        <div>
          <h2 className="text-sm font-semibold text-ig-gray mb-3">Earlier</h2>
          <div className="space-y-1">
            {read.map((n) => (
              <NotifItem key={n.id} n={n} text={getNotifText(n)} followingUsers={followingUsers} toggleFollow={toggleFollow} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

const NotifItem = ({ n, text, followingUsers, toggleFollow }) => (
  <div className={`flex items-center gap-3 p-3 rounded-xl transition-colors hover:bg-gray-50 dark:hover:bg-gray-800 ${!n.read ? "bg-blue-50/50 dark:bg-blue-900/10" : ""}`}>
    <Avatar src={n.user.avatar} size="md" />
    <div className="flex-1 min-w-0">
      <p className="text-sm">
        <span className="font-semibold">{n.user.username}</span>{" "}
        <span className="text-gray-600 dark:text-gray-400">{text}</span>{" "}
        <span className="text-ig-gray text-xs">{n.time}</span>
      </p>
    </div>
    {n.type === "follow" ? (
      <button
        onClick={() => toggleFollow(n.user.id)}
        className={`text-xs font-semibold px-4 py-1.5 rounded-full transition-colors shrink-0 ${
          followingUsers.includes(n.user.id)
            ? "bg-gray-100 dark:bg-gray-700 text-gray-600"
            : "bg-ig-blue text-white hover:bg-blue-600"
        }`}
      >
        {followingUsers.includes(n.user.id) ? "Following" : "Follow"}
      </button>
    ) : n.post ? (
      <img src={n.post.image} className="w-12 h-12 rounded-lg object-cover shrink-0" />
    ) : null}
  </div>
);

export default NotificationsPage;