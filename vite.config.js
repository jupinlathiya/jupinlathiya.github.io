import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";

// https://vitejs.dev/config/
export default defineConfig({
  base: "./",
  plugins: [react()],
  server: {
    port: 3001, // Change this to your desired port
    host: "0.0.0.0", // Change to 'localhost' or specific IP address if needed
  },
  assetsInclude: ["**/*.JPG"],
});
