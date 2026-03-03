import { useApp } from "../context/AppContext";
import PostCard from "../components/Post/PostCard";
import StoriesBar from "../components/Stories/StoriesBar";
import Avatar from "../components/UI/Avatar";
import { users } from "../data/mockData";

const SuggestedUser = ({ user }) => {
  const { followingUsers, toggleFollow } = useApp();
  const isFollowing = followingUsers.includes(user.id);

  return (
    <div className="flex items-center justify-between">
      <div className="flex items-center gap-2">
        <Avatar src={user.avatar} size="sm" />
        <div>
          <p className="text-sm font-semibold leading-tight">{user.username}</p>
          <p className="text-xs text-ig-gray truncate max-w-[100px]">Suggested for you</p>
        </div>
      </div>
      <button
        onClick={() => toggleFollow(user.id)}
        className={`text-xs font-semibold transition-colors ${
          isFollowing ? "text-gray-500 dark:text-gray-400" : "text-ig-blue hover:text-blue-700"
        }`}
      >
        {isFollowing ? "Following" : "Follow"}
      </button>
    </div>
  );
};

const HomePage = () => {
  const { posts, user } = useApp();

  return (
    <div className="flex gap-8 justify-center max-w-5xl mx-auto py-8 px-4">
      {/* Feed */}
      <div className="w-full max-w-[470px]">
        <StoriesBar />
        <div className="space-y-4">
          {posts.map((post) => (
            <PostCard key={post.id} post={post} />
          ))}
        </div>
      </div>

      {/* Sidebar Right */}
      <div className="hidden lg:block w-80 shrink-0 pt-2">
        {/* Current User */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <Avatar src={user.avatar} size="md" />
            <div>
              <p className="text-sm font-semibold">{user.username}</p>
              <p className="text-xs text-ig-gray">{user.name}</p>
            </div>
          </div>
          <button className="text-xs font-semibold text-ig-blue hover:text-blue-700">Switch</button>
        </div>

        {/* Suggested */}
        <div>
          <div className="flex items-center justify-between mb-3">
            <p className="text-sm font-semibold text-ig-gray">Suggested for you</p>
            <button className="text-xs font-semibold hover:text-gray-500">See All</button>
          </div>
          <div className="space-y-3">
            {users.slice(0, 5).map((u) => (
              <SuggestedUser key={u.id} user={u} />
            ))}
          </div>
        </div>

        <p className="text-xs text-ig-gray mt-8 leading-relaxed">
          About · Help · Press · API · Jobs · Privacy · Terms · Locations ·{" "}
          Language
          <br />
          <br />© 2024 Instagram Clone
        </p>
      </div>
    </div>
  );
};

export default HomePage;