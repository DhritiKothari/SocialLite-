SocialLite: Instagram-Inspired Web Application
SocialLite is a single-page application (SPA) replicating the core features of a social media feed and user profile. This project was built to demonstrate intermediate-level frontend development skills in React and Tailwind CSS.

🚀 Features
User Feed Page: Displays a scrollable feed of simulated posts with images, captions, interactive like buttons, and dynamic like counts.

Profile Section: Shows a detailed user profile (name, bio, stats) and a responsive 3-column grid of their uploaded posts.

Simple Navigation: Uses React component state for seamless routing between the Feed and Profile views.

Demo User Switching: A dropdown in the header allows switching between mock users to instantly view different profile data.

Responsiveness: Designed using Tailwind CSS for a mobile-first, adaptive layout.

🛠️ Tech Stack
Frontend: React (v18.2.0)

Styling: Tailwind CSS (v3.4.1)

Data: Local JavaScript Mock Data (src/data/mockData.js)

📦 File Structure
social-lite-app/
├── src/
│   ├── components/
│   │   ├── Post.jsx                # Single post item
│   │   ├── ProfileGridItem.jsx     # Post thumbnail for grid view
│   │   └── ProfileHeader.jsx       # User banner and stats
│   ├── data/
│   │   └── mockData.js             # User and post JSON data
│   ├── pages/
│   │   ├── FeedPage.jsx            # The main feed view
│   │   └── ProfileSection.jsx      # The user profile view
│   ├── App.jsx                     # Main component, containing Header and routing logic
│   ├── index.js                    # React DOM entry point
│   └── index.css                   # Tailwind base styles
├── package.json                    # Project dependencies and scripts
├── tailwind.config.js              # Tailwind configuration
└── .gitignore                      # Files/folders to ignore in Git

⚙️ Installation and Setup
Clone the repository:

git clone [repository-url]
cd social-lite-app

Install dependencies:
(Note: This installs packages like React and Tailwind, defined in package.json)

npm install

Run the application:

npm start

The application will launch automatically in your browser at http://localhost:3000.
