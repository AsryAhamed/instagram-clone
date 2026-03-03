import { useState } from "react";
import { AiOutlineSearch, AiOutlineClose } from "react-icons/ai";
import { AiFillHeart } from "react-icons/ai";
import { AiOutlineComment } from "react-icons/ai";
import { explorePosts, users } from "../data/mockData";
import Avatar from "../components/UI/Avatar";
import { useApp } from "../context/AppContext";

const ExplorePage = () => {
  const [query, setQuery] = useState("");
  const [searchResults, setSearchResults] = useState([]);
  const { toggleFollow, followingUsers } = useApp();

  const handleSearch = (val) => {
    setQuery(val);
    if (val.trim()) {
      setSearchResults(users.filter((u) => u.username.toLowerCase().includes(val.toLowerCase())));
    } else {
      setSearchResults([]);
    }
  };

  return (
    <div className="max-w-3xl mx-auto py-8 px-4">
      {/* Search Bar */}
      <div className="relative mb-6">
        <AiOutlineSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-ig-gray" size={20} />
        <input
          type="text"
          value={query}
          onChange={(e) => handleSearch(e.target.value)}
          placeholder="Search users..."
          className="w-full pl-12 pr-10 py-3 bg-gray-100 dark:bg-gray-800 rounded-xl text-sm outline-none focus:ring-2 focus:ring-ig-blue/30 transition"
        />
        {query && (
          <button
            onClick={() => handleSearch("")}
            className="absolute right-4 top-1/2 -translate-y-1/2 text-ig-gray"
          >
            <AiOutlineClose size={16} />
          </button>
        )}
      </div>

      {/* Search Results */}
      {searchResults.length > 0 && (
        <div className="bg-white dark:bg-ig-dark-card border border-ig-border dark:border-ig-dark-border rounded-xl mb-6 overflow-hidden">
          {searchResults.map((user) => (
            <div key={user.id} className="flex items-center justify-between px-4 py-3 hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors">
              <div className="flex items-center gap-3">
                <Avatar src={user.avatar} size="md" />
                <div>
                  <p className="text-sm font-semibold">{user.username}</p>
                  <p className="text-xs text-ig-gray">{user.name} · {user.followers.toLocaleString()} followers</p>
                </div>
              </div>
              <button
                onClick={() => toggleFollow(user.id)}
                className={`text-xs font-semibold px-4 py-1.5 rounded-full transition-colors ${
                  followingUsers.includes(user.id)
                    ? "bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-400"
                    : "bg-ig-blue text-white hover:bg-blue-600"
                }`}
              >
                {followingUsers.includes(user.id) ? "Following" : "Follow"}
              </button>
            </div>
          ))}
        </div>
      )}

      {/* Explore Grid */}
      <div className="grid grid-cols-3 gap-1">
        {explorePosts.map((post, i) => (
          <div
            key={post.id}
            className={`relative group cursor-pointer overflow-hidden bg-gray-100 dark:bg-gray-800
              ${i % 7 === 0 ? "col-span-2 row-span-2" : ""}`}
            style={{ aspectRatio: "1" }}
          >
            <img
              src={post.image}
              alt=""
              className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-6 text-white font-semibold">
              <span className="flex items-center gap-1.5">
                <AiFillHeart size={22} />
                {post.likes?.toLocaleString()}
              </span>
              <span className="flex items-center gap-1.5">
                <AiOutlineComment size={22} />
                {post.comments?.length || 0}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ExplorePage;