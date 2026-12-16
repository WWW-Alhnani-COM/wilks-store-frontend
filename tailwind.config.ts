import type { Config } from 'tailwindcss';
const config: Config = { content: ['./app/**/*.{js,ts,jsx,tsx,mdx}'], theme: { extend: { colors: { ink: '#292323', rose: '#b76e79', blush: '#f8eeee' } } }, plugins: [] };
export default config;
