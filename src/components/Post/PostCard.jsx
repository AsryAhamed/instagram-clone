/* eslint-disable react-hooks/purity */
import { useState } from "react";
import {
  AiOutlineHeart, AiFillHeart,
  AiOutlineComment, AiOutlineSend,
  AiOutlineMore,
} from "react-icons/ai";
import { BsBookmark, BsBookmarkFill } from "react-icons/bs";
import { BsThreeDots } from "react-icons/bs";
import { useApp } from "../../context/AppContext";
import Avatar from "../UI/Avatar";
import CommentSection from "./CommentSection";

const PostCard = ({ post }) => {
  const { toggleLike, toggleSave, savedPosts } = useApp();
  const [showComments, setShowComments] = useState(false);
  const [showMenu, setShowMenu] = useState(false);
  const isSaved = savedPosts.includes(post.id);

  return (
    <article className="bg-white dark:bg-ig-dark-card border border-ig-border dark:border-ig-dark-border rounded-xl overflow-hidden transition-all hover:shadow-md dark:hover:shadow-gray-900">
      {/* Header */}
      <div className="flex items-center justify-between px-4 py-3">
        <div className="flex items-center gap-3">
          // eslint-disable-next-line react-hooks/purity
          <Avatar src={post.user.avatar} size="sm" hasStory seen={Math.random() > 0.5} />
          <div>
            <p className="text-sm font-semibold leading-tight">{post.user.username}</p>
            <p className="text-xs text-ig-gray">{post.time}</p>
          </div>
        </div>
        <div className="relative">
          <button
            onClick={() => setShowMenu((p) => !p)}
            className="p-1 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-500"
          >
            <BsThreeDots size={18} />
          </button>
          {showMenu && (
            <div className="absolute right-0 top-8 bg-white dark:bg-ig-dark-card border border-ig-border dark:border-ig-dark-border rounded-xl shadow-lg z-10 w-40 overflow-hidden">
              {["Share", "Copy link", "Report", "Unfollow"].map((item) => (
                <button
                  key={item}
                  onClick={() => setShowMenu(false)}
                  className={`w-full text-left px-4 py-2.5 text-sm hover:bg-gray-50 dark:hover:bg-gray-800 ${item === "Report" ? "text-red-500" : ""}`}
                >
                  {item}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Image */}
      <div className="relative bg-black">
        <img
          src={post.image}
          alt={post.caption}
          className="w-full object-cover max-h-[500px]"
          loading="lazy"
          onDoubleClick={() => toggleLike(post.id)}
        />
      </div>

      {/* Actions */}
      <div className="px-4 py-2">
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center gap-3">
            <button
              onClick={() => toggleLike(post.id)}
              className={`transition-transform active:scale-125 ${post.liked ? "text-ig-red" : "text-gray-800 dark:text-gray-200 hover:text-ig-gray"}`}
            >
              {post.liked ? <AiFillHeart size={26} /> : <AiOutlineHeart size={26} />}
            </button>
            <button
              onClick={() => setShowComments((p) => !p)}
              className="text-gray-800 dark:text-gray-200 hover:text-ig-gray transition-colors"
            >
              <AiOutlineComment size={26} />
            </button>
            <button className="text-gray-800 dark:text-gray-200 hover:text-ig-gray transition-colors">
              <AiOutlineSend size={24} />
            </button>
          </div>
          <button
            onClick={() => toggleSave(post.id)}
            className={`transition-transform ${isSaved ? "text-black dark:text-white" : "text-gray-800 dark:text-gray-200 hover:text-ig-gray"}`}
          >
            {isSaved ? <BsBookmarkFill size={22} /> : <BsBookmark size={22} />}
          </button>
        </div>

        {/* Likes */}
        <p className="text-sm font-semibold mb-1">{post.likes.toLocaleString()} likes</p>

        {/* Caption */}
        {post.caption && (
          <p className="text-sm">
            <span className="font-semibold mr-1">{post.user.username}</span>
            {post.caption}
          </p>
        )}

        {/* View comments */}
        {post.comments.length > 0 && !showComments && (
          <button
            onClick={() => setShowComments(true)}
            className="text-sm text-ig-gray mt-1 hover:text-gray-600"
          >
            View all {post.comments.length} comments
          </button>
        )}
      </div>

      {/* Comment Section */}
      {showComments && (
        <CommentSection postId={post.id} comments={post.comments} />
      )}
      {!showComments && (
        <div className="border-t border-ig-border dark:border-ig-dark-border">
          <CommentSection postId={post.id} comments={[]} />
        </div>
      )}
    </article>
  );
};

export default PostCard;