import type { Config } from "tailwindcss";
const config: Config = { content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"], theme: { extend: { colors: { ink: "#24211f", sand: "#f5f1eb", rose: "#b77a70", gold: "#bd9d68" }, fontFamily: { display: ["var(--font-display)"], body: ["var(--font-body)"] } } }, plugins: [] };
export default config;
