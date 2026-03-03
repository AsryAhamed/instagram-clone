import { useState } from "react";
import { AiOutlineHeart, AiFillHeart } from "react-icons/ai";
import { BsEmojiSmile } from "react-icons/bs";
import { useApp } from "../../context/AppContext";
import Avatar from "../UI/Avatar";

const EMOJIS = ["😍", "🔥", "💯", "👏", "😂", "❤️", "✨", "🙌"];

const CommentSection = ({ postId, comments }) => {
  const { addComment, user } = useApp();
  const [text, setText] = useState("");
  const [showEmojis, setShowEmojis] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (text.trim()) {
      addComment(postId, text.trim());
      setText("");
    }
  };

  return (
    <div className="border-t border-ig-border dark:border-ig-dark-border">
      {/* Comments List */}
      {comments.length > 0 && (
        <div className="px-4 py-2 max-h-40 overflow-y-auto space-y-2">
          {comments.map((comment) => (
            <div key={comment.id} className="flex items-start gap-2">
              <Avatar src={comment.user.avatar} size="xs" />
              <div className="flex-1 min-w-0">
                <span className="text-xs font-semibold mr-1">{comment.user.username}</span>
                <span className="text-xs text-gray-700 dark:text-gray-300">{comment.text}</span>
                <p className="text-xs text-ig-gray mt-0.5">{comment.time}</p>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Input */}
      <div className="px-4 py-3 flex items-center gap-2 relative">
        <Avatar src={user.avatar} size="xs" />
        <div className="flex-1 relative">
          <input
            type="text"
            value={text}
            onChange={(e) => setText(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleSubmit(e)}
            placeholder="Add a comment..."
            className="w-full text-sm bg-transparent outline-none text-gray-800 dark:text-gray-200 placeholder-ig-gray pr-16"
          />
          <div className="absolute right-0 top-1/2 -translate-y-1/2 flex items-center gap-1">
            <button
              type="button"
              onClick={() => setShowEmojis((p) => !p)}
              className="text-ig-gray hover:text-gray-600 dark:hover:text-gray-300"
            >
              <BsEmojiSmile size={16} />
            </button>
            {text.trim() && (
              <button
                onClick={handleSubmit}
                className="text-ig-blue font-semibold text-xs hover:text-blue-700"
              >
                Post
              </button>
            )}
          </div>
        </div>

        {/* Emoji Picker */}
        {showEmojis && (
          <div className="absolute bottom-12 left-4 bg-white dark:bg-ig-dark-card border border-ig-border dark:border-ig-dark-border rounded-xl p-2 flex gap-1 shadow-lg z-10">
            {EMOJIS.map((e) => (
              <button
                key={e}
                className="text-lg hover:scale-125 transition-transform"
                onClick={() => { setText((p) => p + e); setShowEmojis(false); }}
              >
                {e}
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default CommentSection;