// data/mockData.js

export const users = [
  {
    id: 1,
    username: "wanderer_lisa",
    name: "Lisa Chen",
    bio: "Adventure seeker 🗺️. Coffee addict ☕. Sharing views from the road.",
    profilePicURL: "https://via.placeholder.com/150/0000FF/FFFFFF?text=Lisa", // Placeholder image
  },
  {
    id: 2,
    username: "chef_max",
    name: "Max Bakes",
    bio: "From flour to fire. Home baker and foodie. 🥐🍪",
    profilePicURL: "https://via.placeholder.com/150/FF0000/FFFFFF?text=Max", // Placeholder image
  },
];

export const posts = [
  {
    id: 101,
    userId: 1, // Lisa's post
    username: "wanderer_lisa",
    imageURL: "https://via.placeholder.com/600/29007F/FFFFFF?text=Mountain+View",
    caption: "The air up here is just different. Worth the hike! #travel #mountains",
    likes: 452,
    timestamp: "2 hours ago",
  },
  {
    id: 102,
    userId: 2, // Max's post
    username: "chef_max",
    imageURL: "https://via.placeholder.com/600/D32F2F/FFFFFF?text=Fresh+Bake",
    caption: "Just pulled this sourdough out of the oven. Smells incredible! 🍞 #baking #sourdough",
    likes: 810,
    timestamp: "5 hours ago",
  },
  {
    id: 103,
    userId: 1, // Lisa's post
    username: "wanderer_lisa",
    imageURL: "https://via.placeholder.com/600/00796B/FFFFFF?text=Beach+Sunset",
    caption: "Chasing sunsets is my favorite hobby. Perfect end to the day. 🌅",
    likes: 67,
    timestamp: "1 day ago",
  },
  // Add more posts for richer feed...
];