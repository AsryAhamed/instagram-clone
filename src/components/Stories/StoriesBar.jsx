import { stories } from "../../data/mockData";
import { useApp } from "../../context/AppContext";
import Avatar from "../UI/Avatar";
import { AiOutlinePlusCircle } from "react-icons/ai";

const StoriesBar = () => {
  const { user } = useApp();

  return (
    <div className="bg-white dark:bg-ig-dark-card border border-ig-border dark:border-ig-dark-border rounded-xl p-4 mb-4">
      <div className="flex gap-4 overflow-x-auto scrollbar-hide">
        {/* Your Story */}
        <div className="flex flex-col items-center gap-1 cursor-pointer shrink-0">
          <div className="relative">
            <Avatar src={user.avatar} size="lg" />
            <div className="absolute bottom-0 right-0 bg-ig-blue text-white rounded-full w-5 h-5 flex items-center justify-center border-2 border-white dark:border-ig-dark-card">
              <span className="text-xs font-bold">+</span>
            </div>
          </div>
          <span className="text-xs text-gray-500 dark:text-gray-400 truncate w-14 text-center">Your story</span>
        </div>

        {/* Stories */}
        {stories.map((story) => (
          <div key={story.id} className="flex flex-col items-center gap-1 cursor-pointer shrink-0">
            <Avatar
              src={story.user.avatar}
              size="lg"
              hasStory
              seen={story.seen}
            />
            <span className="text-xs text-gray-500 dark:text-gray-400 truncate w-14 text-center">
              {story.user.username}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default StoriesBar;