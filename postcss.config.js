import darkTone from "./scripts/darkTone.js";

export default {
  plugins: [(await import("tailwindcss")).default, (await import("autoprefixer")).default, darkTone()],
}
