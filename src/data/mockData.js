export const currentUser = {
  id: "u1",
  username: "yourname",
  name: "Your Name",
  bio: "📸 Photography lover | 🌍 Traveler | ☕ Coffee addict",
  avatar: "https://i.pravatar.cc/150?img=12",
  posts: 42,
  followers: 1284,
  following: 356,
  website: "yourwebsite.com",
};

export const users = [
  { id: "u2", username: "alex.photo", name: "Alex Johnson", avatar: "https://i.pravatar.cc/150?img=3", followers: 8420, following: 312, bio: "📷 Street photographer", posts: 127 },
  { id: "u3", username: "sarah.art", name: "Sarah Williams", avatar: "https://i.pravatar.cc/150?img=5", followers: 15300, following: 220, bio: "🎨 Digital artist", posts: 89 },
  { id: "u4", username: "mike.travel", name: "Mike Chen", avatar: "https://i.pravatar.cc/150?img=8", followers: 22100, following: 180, bio: "✈️ World explorer", posts: 214 },
  { id: "u5", username: "emma.lifestyle", name: "Emma Davis", avatar: "https://i.pravatar.cc/150?img=9", followers: 5600, following: 490, bio: "🌸 Lifestyle blogger", posts: 63 },
  { id: "u6", username: "james.tech", name: "James Wilson", avatar: "https://i.pravatar.cc/150?img=11", followers: 3200, following: 275, bio: "💻 Tech enthusiast", posts: 38 },
];

export const posts = [
  {
    id: "p1",
    userId: "u2",
    user: users[0],
    image: "https://picsum.photos/seed/post1/600/600",
    caption: "Golden hour vibes 🌅 #photography #goldenhour #streetlife",
    likes: 842,
    comments: [
      { id: "c1", userId: "u3", user: users[1], text: "Stunning shot! 😍", time: "2h" },
      { id: "c2", userId: "u4", user: users[2], text: "Love the composition!", time: "1h" },
      { id: "c3", userId: "u1", user: { username: "yourname", avatar: "https://i.pravatar.cc/150?img=12" }, text: "This is incredible! 🔥", time: "45m" },
    ],
    time: "3 hours ago",
    liked: false,
    saved: false,
  },
  {
    id: "p2",
    userId: "u3",
    user: users[1],
    image: "https://picsum.photos/seed/post2/600/600",
    caption: "New digital artwork just dropped! What do you think? 🎨✨ #digitalart #illustration #creative",
    likes: 1203,
    comments: [
      { id: "c4", userId: "u2", user: users[0], text: "This is insane! 🤯", time: "1h" },
      { id: "c5", userId: "u5", user: users[3], text: "Your style is so unique!", time: "30m" },
    ],
    time: "5 hours ago",
    liked: true,
    saved: false,
  },
  {
    id: "p3",
    userId: "u4",
    user: users[2],
    image: "https://picsum.photos/seed/post3/600/750",
    caption: "Tokyo at night never gets old 🗼🌃 #tokyo #travel #japan #nightphotography",
    likes: 3421,
    comments: [
      { id: "c6", userId: "u3", user: users[1], text: "Dream destination! 🇯🇵", time: "4h" },
      { id: "c7", userId: "u6", user: users[4], text: "Adding this to my bucket list!", time: "2h" },
      { id: "c8", userId: "u2", user: users[0], text: "The neon lights are everything!", time: "1h" },
    ],
    time: "8 hours ago",
    liked: false,
    saved: true,
  },
  {
    id: "p4",
    userId: "u5",
    user: users[3],
    image: "https://picsum.photos/seed/post4/600/600",
    caption: "Sunday morning aesthetic ☕🌿 #lifestyle #morning #cozy #sundays",
    likes: 567,
    comments: [
      { id: "c9", userId: "u1", user: { username: "yourname", avatar: "https://i.pravatar.cc/150?img=12" }, text: "So cozy and warm! ☕", time: "20m" },
    ],
    time: "12 hours ago",
    liked: false,
    saved: false,
  },
  {
    id: "p5",
    userId: "u6",
    user: users[4],
    image: "https://picsum.photos/seed/post5/600/600",
    caption: "Just built my new mechanical keyboard! RGB is life 🖥️⌨️ #tech #mechanicalkeyboard #setup",
    likes: 289,
    comments: [],
    time: "1 day ago",
    liked: false,
    saved: false,
  },
];

export const stories = [
  { id: "s1", user: users[0], seen: false },
  { id: "s2", user: users[1], seen: false },
  { id: "s3", user: users[2], seen: true },
  { id: "s4", user: users[3], seen: false },
  { id: "s5", user: users[4], seen: true },
];

export const notifications = [
  { id: "n1", type: "like", user: users[0], post: posts[0], time: "2m", read: false },
  { id: "n2", type: "follow", user: users[1], time: "15m", read: false },
  { id: "n3", type: "comment", user: users[2], post: posts[2], comment: "Amazing shot! 🔥", time: "1h", read: false },
  { id: "n4", type: "like", user: users[3], post: posts[1], time: "2h", read: true },
  { id: "n5", type: "comment", user: users[4], post: posts[0], comment: "Love this!", time: "3h", read: true },
  { id: "n6", type: "follow", user: users[2], time: "5h", read: true },
  { id: "n7", type: "like", user: users[1], post: posts[3], time: "1d", read: true },
];

export const messages = [
  {
    id: "m1",
    user: users[0],
    lastMessage: "That photo was amazing! 😍",
    time: "2m",
    unread: 2,
    conversation: [
      { id: "msg1", from: "u2", text: "Hey! Loved your latest post!", time: "10:30 AM" },
      { id: "msg2", from: "u1", text: "Thank you so much! 😊", time: "10:32 AM" },
      { id: "msg3", from: "u2", text: "That photo was amazing! 😍", time: "10:35 AM" },
    ],
  },
  {
    id: "m2",
    user: users[1],
    lastMessage: "Can we collab on a project?",
    time: "1h",
    unread: 0,
    conversation: [
      { id: "msg4", from: "u3", text: "Hi! I love your style!", time: "Yesterday" },
      { id: "msg5", from: "u1", text: "Thanks! I love your art too!", time: "Yesterday" },
      { id: "msg6", from: "u3", text: "Can we collab on a project?", time: "Yesterday" },
    ],
  },
  {
    id: "m3",
    user: users[2],
    lastMessage: "Check out my Tokyo photos!",
    time: "3h",
    unread: 1,
    conversation: [
      { id: "msg7", from: "u4", text: "Just got back from Japan!", time: "3h ago" },
      { id: "msg8", from: "u4", text: "Check out my Tokyo photos!", time: "3h ago" },
    ],
  },
  {
    id: "m4",
    user: users[3],
    lastMessage: "Coffee date this weekend? ☕",
    time: "1d",
    unread: 0,
    conversation: [
      { id: "msg9", from: "u1", text: "Your lifestyle posts inspire me!", time: "1d ago" },
      { id: "msg10", from: "u5", text: "Coffee date this weekend? ☕", time: "1d ago" },
    ],
  },
];

export const explorePosts = [
  ...posts,
  { id: "ep1", user: users[0], image: "https://picsum.photos/seed/ex1/400/400", likes: 1200, comments: [], caption: "" },
  { id: "ep2", user: users[1], image: "https://picsum.photos/seed/ex2/400/500", likes: 890, comments: [], caption: "" },
  { id: "ep3", user: users[2], image: "https://picsum.photos/seed/ex3/400/400", likes: 3400, comments: [], caption: "" },
  { id: "ep4", user: users[3], image: "https://picsum.photos/seed/ex4/400/600", likes: 450, comments: [], caption: "" },
  { id: "ep5", user: users[4], image: "https://picsum.photos/seed/ex5/400/400", likes: 2100, comments: [], caption: "" },
  { id: "ep6", user: users[0], image: "https://picsum.photos/seed/ex6/400/400", likes: 670, comments: [], caption: "" },
  { id: "ep7", user: users[1], image: "https://picsum.photos/seed/ex7/400/400", likes: 1800, comments: [], caption: "" },
  { id: "ep8", user: users[2], image: "https://picsum.photos/seed/ex8/400/400", likes: 920, comments: [], caption: "" },
  { id: "ep9", user: users[3], image: "https://picsum.photos/seed/ex9/400/400", likes: 340, comments: [], caption: "" },
];

export const userPostsGrid = [
  { id: "up1", image: "https://picsum.photos/seed/up1/300/300", likes: 234, comments: 12 },
  { id: "up2", image: "https://picsum.photos/seed/up2/300/300", likes: 567, comments: 34 },
  { id: "up3", image: "https://picsum.photos/seed/up3/300/300", likes: 89, comments: 5 },
  { id: "up4", image: "https://picsum.photos/seed/up4/300/300", likes: 1200, comments: 67 },
  { id: "up5", image: "https://picsum.photos/seed/up5/300/300", likes: 345, comments: 23 },
  { id: "up6", image: "https://picsum.photos/seed/up6/300/300", likes: 678, comments: 45 },
  { id: "up7", image: "https://picsum.photos/seed/up7/300/300", likes: 123, comments: 8 },
  { id: "up8", image: "https://picsum.photos/seed/up8/300/300", likes: 456, comments: 29 },
  { id: "up9", image: "https://picsum.photos/seed/up9/300/300", likes: 789, comments: 56 },
];