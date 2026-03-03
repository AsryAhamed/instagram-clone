import { useState, useRef } from "react";
import { userPostsGrid } from "../data/mockData";
import { useApp } from "../context/AppContext";
import { AiOutlineHeart } from "react-icons/ai";
import { BsBookmark, BsPerson } from "react-icons/bs";
import { MdOutlineModeEditOutline, MdGridView } from "react-icons/md";
import Avatar from "../components/UI/Avatar";

const EditModal = ({ user, onSave, onClose }) => {
  const [form, setForm] = useState({
    name: user.name,
    username: user.username,
    bio: user.bio,
    website: user.website || "",
  });

  const fileRef = useRef();
  const [avatar, setAvatar] = useState(user.avatar);

  const handleFile = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (ev) => setAvatar(ev.target.result);
      reader.readAsDataURL(file);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-white dark:bg-ig-dark-card rounded-2xl w-full max-w-md shadow-2xl">
        <div className="flex items-center justify-between px-6 py-4 border-b border-ig-border dark:border-ig-dark-border">
          <button onClick={onClose} className="text-sm text-gray-500">
            Cancel
          </button>
          <h2 className="font-semibold">Edit profile</h2>
          <button
            onClick={() => onSave({ ...form, avatar })}
            className="text-sm font-semibold text-ig-blue"
          >
            Save
          </button>
        </div>

        <div className="p-6 space-y-4">
          {/* Avatar */}
          <div className="flex flex-col items-center gap-2">
            <img
              src={avatar}
              className="w-20 h-20 rounded-full object-cover"
              alt="avatar"
            />
            <button
              onClick={() => fileRef.current.click()}
              className="text-sm text-ig-blue font-semibold"
            >
              Change profile photo
            </button>
            <input
              ref={fileRef}
              type="file"
              accept="image/*"
              className="hidden"
              onChange={handleFile}
            />
          </div>

          {[
            { label: "Name", key: "name" },
            { label: "Username", key: "username" },
            { label: "Bio", key: "bio", multiline: true },
            { label: "Website", key: "website" },
          ].map(({ label, key, multiline }) => (
            <div key={key}>
              <label className="text-xs font-semibold text-ig-gray mb-1 block">
                {label}
              </label>

              {multiline ? (
                <textarea
                  value={form[key]}
                  onChange={(e) =>
                    setForm((p) => ({ ...p, [key]: e.target.value }))
                  }
                  className="w-full bg-gray-100 dark:bg-gray-800 px-3 py-2 rounded-xl text-sm resize-none outline-none focus:ring-2 focus:ring-ig-blue/30 h-20"
                />
              ) : (
                <input
                  value={form[key]}
                  onChange={(e) =>
                    setForm((p) => ({ ...p, [key]: e.target.value }))
                  }
                  className="w-full bg-gray-100 dark:bg-gray-800 px-3 py-2 rounded-xl text-sm outline-none focus:ring-2 focus:ring-ig-blue/30"
                />
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

const ProfilePage = () => {
  const { user, updateUser } = useApp();
  const [activeTab, setActiveTab] = useState("posts");
  const [showEdit, setShowEdit] = useState(false);

  const handleSave = (updates) => {
    updateUser(updates);
    setShowEdit(false);
  };

  const tabs = [
    { key: "posts", icon: <MdGridView size={18} />, label: "Posts" },
    { key: "saved", icon: <BsBookmark size={16} />, label: "Saved" },
    { key: "tagged", icon: <BsPerson size={18} />, label: "Tagged" },
  ];

  return (
    <div className="max-w-3xl mx-auto py-8 px-4">
      {/* Profile Header */}
      <div className="flex flex-col sm:flex-row items-center sm:items-start gap-8 mb-8">
        <Avatar src={user.avatar} size="3xl" />

        <div className="flex-1 text-center sm:text-left">
          <div className="flex flex-col sm:flex-row items-center gap-4 mb-4">
            <h1 className="text-xl font-light">{user.username}</h1>

            <button
              onClick={() => setShowEdit(true)}
              className="flex items-center gap-1.5 bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 px-4 py-1.5 rounded-xl text-sm font-semibold transition-colors"
            >
              <MdOutlineModeEditOutline size={16} />
              Edit profile
            </button>
          </div>

          <div className="flex justify-center sm:justify-start gap-6 mb-4">
            <div>
              <span className="font-semibold">{user.posts}</span>{" "}
              <span className="text-sm text-gray-600 dark:text-gray-400">
                posts
              </span>
            </div>

            <div>
              <span className="font-semibold">
                {user.followers.toLocaleString()}
              </span>{" "}
              <span className="text-sm text-gray-600 dark:text-gray-400">
                followers
              </span>
            </div>

            <div>
              <span className="font-semibold">{user.following}</span>{" "}
              <span className="text-sm text-gray-600 dark:text-gray-400">
                following
              </span>
            </div>
          </div>

          <div>
            <p className="font-semibold text-sm">{user.name}</p>
            <p className="text-sm text-gray-600 dark:text-gray-300 mt-0.5 whitespace-pre-line">
              {user.bio}
            </p>

            {user.website && (
              <a
                href={`https://${user.website}`}
                className="text-sm text-ig-blue font-semibold mt-0.5 block"
              >
                {user.website}
              </a>
            )}
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="border-t border-ig-border dark:border-ig-dark-border flex">
        {tabs.map(({ key, icon, label }) => (
          <button
            key={key}
            onClick={() => setActiveTab(key)}
            className={`flex-1 flex items-center justify-center gap-2 py-3 text-xs font-semibold tracking-wider uppercase transition-colors
              ${
                activeTab === key
                  ? "border-t-2 border-black dark:border-white text-black dark:text-white"
                  : "text-ig-gray hover:text-gray-600"
              }`}
          >
            {icon}
            <span className="hidden sm:inline">{label}</span>
          </button>
        ))}
      </div>

      {/* Posts Grid */}
      <div className="grid grid-cols-3 gap-1 mt-1">
        {userPostsGrid.map((post) => (
          <div
            key={post.id}
            className="relative group cursor-pointer aspect-square overflow-hidden bg-gray-100 dark:bg-gray-800"
          >
            <img
              src={post.image}
              alt=""
              className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
              loading="lazy"
            />

            <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-4 text-white font-semibold text-sm">
              <span className="flex items-center gap-1">
                <AiOutlineHeart size={20} className="fill-white" />
                {post.likes}
              </span>

              <span className="flex items-center gap-1">
                💬 {post.comments}
              </span>
            </div>
          </div>
        ))}
      </div>

      {showEdit && (
        <EditModal
          user={user}
          onSave={handleSave}
          onClose={() => setShowEdit(false)}
        />
      )}
    </div>
  );
};

export default ProfilePage;