const sharedConfig = require("@repo/tailwind-config/tailwind");

module.exports = {
  ...sharedConfig,
  content: [
    `src/**/*.{js,ts,jsx,tsx}`,
  ],
};