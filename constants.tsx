@import "tailwindcss";

@theme {
  --color-primary: #1a1a2e;
  --color-secondary: #16213e;
  --color-accent: #0f3460;
  --color-env-green: #4ade80;
  --color-env-dark: #166534;
  
  --font-sans: "Inter", ui-sans-serif, system-ui, sans-serif;
}

@layer base {
  body {
    @apply bg-[#0f0c29] text-white min-h-screen;
    background: linear-gradient(to bottom right, #0f0c29, #302b63, #24243e);
  }
}

@layer components {
  .glass-card {
    @apply bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl shadow-xl;
  }
  
  .glass-input {
    @apply bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl px-4 py-2 focus:outline-none focus:ring-2 focus:ring-env-green/50 transition-all;
  }

  .nav-link {
    @apply px-4 py-2 rounded-lg transition-all hover:bg-white/10 cursor-pointer;
  }
}
