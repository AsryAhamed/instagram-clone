import { createContext, useContext, useState } from "react";
// eslint-disable-next-line no-unused-vars
import { posts as initialPosts, currentUser, users } from "../data/mockData";

const AppContext = createContext();

export const AppProvider = ({ children }) => {
  const [posts, setPosts] = useState(initialPosts);
  const [followingUsers, setFollowingUsers] = useState(["u2", "u3", "u4"]);
  const [savedPosts, setSavedPosts] = useState(["p3"]);
  const [user, setUser] = useState(currentUser);

  const toggleLike = (postId) => {
    setPosts((prev) =>
      prev.map((p) =>
        p.id === postId
          ? { ...p, liked: !p.liked, likes: p.liked ? p.likes - 1 : p.likes + 1 }
          : p
      )
    );
  };

  const toggleSave = (postId) => {
    setSavedPosts((prev) =>
      prev.includes(postId) ? prev.filter((id) => id !== postId) : [...prev, postId]
    );
  };

  const addComment = (postId, text) => {
    const newComment = {
      id: `c${Date.now()}`,
      userId: "u1",
      user: { username: user.username, avatar: user.avatar },
      text,
      time: "Just now",
    };
    setPosts((prev) =>
      prev.map((p) =>
        p.id === postId ? { ...p, comments: [...p.comments, newComment] } : p
      )
    );
  };

  const toggleFollow = (userId) => {
    setFollowingUsers((prev) =>
      prev.includes(userId) ? prev.filter((id) => id !== userId) : [...prev, userId]
    );
  };

  const updateUser = (updates) => {
    setUser((prev) => ({ ...prev, ...updates }));
  };

  const addPost = (newPost) => {
    setPosts((prev) => [newPost, ...prev]);
  };

  return (
    <AppContext.Provider
      value={{
        posts, user, followingUsers, savedPosts,
        toggleLike, toggleSave, addComment, toggleFollow, updateUser, addPost,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

// eslint-disable-next-line react-refresh/only-export-components
export const useApp = () => useContext(AppContext);