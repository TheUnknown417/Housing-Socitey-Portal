# Installation Commands

Run these commands in order to set up the frontend:

```bash
# 1. Create Vite React app
npm create vite@latest frontend -- --template react

# 2. Navigate to frontend directory
cd frontend

# 3. Install dependencies
npm install

# 4. Install Tailwind CSS and dependencies
npm install -D tailwindcss postcss autoprefixer
npx tailwindcss init -p

# 5. Install shadcn/ui dependencies
npm install class-variance-authority clsx tailwind-merge

# 6. Install react-router-dom, axios, lucide-react, framer-motion
npm install react-router-dom axios lucide-react framer-motion

# 7. Initialize shadcn/ui (run this command)
npx shadcn-ui@latest init
# When prompted:
# - Would you like to use TypeScript? No
# - Which style would you like to use? Default
# - Which color would you like to use as base color? Slate
# - Where is your global CSS file? src/index.css
# - Would you like to use CSS variables for colors? Yes
# - Where is your tailwind.config.js located? tailwind.config.js
# - Configure the import alias for components? src/components
# - Configure the import alias for utils? src/lib/utils

# 8. Add shadcn/ui components (run these commands)
npx shadcn-ui@latest add button
npx shadcn-ui@latest add input
npx shadcn-ui@latest add card
npx shadcn-ui@latest add avatar
npx shadcn-ui@latest add dropdown-menu
npx shadcn-ui@latest add dialog
npx shadcn-ui@latest add select
npx shadcn-ui@latest add label
npx shadcn-ui@latest add table
npx shadcn-ui@latest add badge

# 9. Start development server
npm run dev
```








