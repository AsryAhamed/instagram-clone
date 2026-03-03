const Avatar = ({ src, alt = "", size = "md", hasStory = false, seen = false, onClick }) => {
  const sizes = {
    xs: "w-7 h-7",
    sm: "w-8 h-8",
    md: "w-10 h-10",
    lg: "w-14 h-14",
    xl: "w-20 h-20",
    "2xl": "w-28 h-28",
    "3xl": "w-36 h-36",
  };

  return (
    <div
      className={`relative inline-flex shrink-0 ${onClick ? "cursor-pointer" : ""}`}
      onClick={onClick}
    >
      {hasStory && (
        <div
          className={`absolute inset-0 rounded-full p-[2px] ${
            seen ? "bg-gray-300 dark:bg-gray-600" : "story-ring"
          }`}
        >
          <div className="w-full h-full rounded-full bg-white dark:bg-ig-dark p-[2px]">
            <img
              src={src}
              alt={alt}
              className={`${sizes[size]} rounded-full object-cover w-full h-full`}
            />
          </div>
        </div>
      )}
      {!hasStory && (
        <img
          src={src}
          alt={alt}
          className={`${sizes[size]} rounded-full object-cover border border-gray-200 dark:border-ig-dark-border`}
        />
      )}
      {hasStory && <div className={`${sizes[size]}`} />}
    </div>
  );
};

export default Avatar;