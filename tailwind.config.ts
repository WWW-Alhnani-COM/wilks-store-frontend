import type { Config } from 'tailwindcss';
const config: Config = { content: ['./app/**/*.{js,ts,jsx,tsx,mdx}'], theme: { extend: { colors: { ink: '#38232A', rose: '#5A1425', blush: '#F0E5CF' } } }, plugins: [] };
export default config;
