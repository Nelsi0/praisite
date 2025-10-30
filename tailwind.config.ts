import type { Config } from "tailwindcss";

export default {
	darkMode: ["class"],
	content: [
		"./pages/**/*.{ts,tsx}",
		"./components/**/*.{ts,tsx}",
		"./app/**/*.{ts,tsx}",
		"./src/**/*.{ts,tsx}",
	],
	prefix: "",
	theme: {
		container: {
			center: true,
			padding: '2rem',
			screens: {
				'2xl': '1400px'
			}
		},
		extend: {
			colors: {
				// PRAI Tech Brand Colors - Define with proper color scales
				midnight: {
					DEFAULT: 'hsl(210 40% 7%)',
					50: 'hsl(210 40% 95%)',
					100: 'hsl(210 40% 90%)',
					200: 'hsl(210 40% 80%)',
					300: 'hsl(210 40% 70%)',
					400: 'hsl(210 40% 60%)',
					500: 'hsl(210 40% 50%)',
					600: 'hsl(210 40% 40%)',
					700: 'hsl(210 40% 30%)',
					800: 'hsl(210 40% 15%)',
					900: 'hsl(210 40% 7%)',
				},
				lime: {
					DEFAULT: 'hsl(84 96% 63%)',
					50: 'hsl(84 96% 95%)',
					100: 'hsl(84 96% 88%)',
					200: 'hsl(84 96% 80%)',
					300: 'hsl(84 80% 70%)',
					400: 'hsl(84 96% 63%)',
					500: 'hsl(84 96% 55%)',
					600: 'hsl(84 96% 45%)',
					700: 'hsl(84 96% 35%)',
					800: 'hsl(84 96% 25%)',
					900: 'hsl(84 96% 15%)',
				},
				royal: {
					DEFAULT: 'hsl(235 100% 57%)',
					50: 'hsl(235 100% 95%)',
					100: 'hsl(235 100% 88%)',
					200: 'hsl(235 100% 80%)',
					300: 'hsl(235 80% 70%)',
					400: 'hsl(235 100% 65%)',
					500: 'hsl(235 100% 57%)',
					600: 'hsl(235 100% 50%)',
					700: 'hsl(235 100% 42%)',
					800: 'hsl(235 100% 35%)',
					900: 'hsl(235 100% 25%)',
				},
				slate: {
					DEFAULT: 'hsl(218 14% 53%)',
					50: 'hsl(218 14% 95%)',
					100: 'hsl(218 14% 88%)',
					200: 'hsl(218 14% 80%)',
					300: 'hsl(218 14% 70%)',
					400: 'hsl(218 14% 60%)',
					500: 'hsl(218 14% 53%)',
					600: 'hsl(218 14% 45%)',
					700: 'hsl(218 14% 35%)',
					800: 'hsl(218 14% 25%)',
					900: 'hsl(218 14% 15%)',
				},
				
				// Component tokens
				border: 'hsl(var(--border))',
				input: 'hsl(var(--input))',
				ring: 'hsl(var(--ring))',
				background: 'hsl(var(--background))',
				foreground: 'hsl(var(--foreground))',
				primary: {
					DEFAULT: 'hsl(var(--primary))',
					foreground: 'hsl(var(--primary-foreground))'
				},
				secondary: {
					DEFAULT: 'hsl(var(--secondary))',
					foreground: 'hsl(var(--secondary-foreground))'
				},
				destructive: {
					DEFAULT: 'hsl(var(--destructive))',
					foreground: 'hsl(var(--destructive-foreground))'
				},
				muted: {
					DEFAULT: 'hsl(var(--muted))',
					foreground: 'hsl(var(--muted-foreground))'
				},
				accent: {
					DEFAULT: 'hsl(var(--accent))',
					foreground: 'hsl(var(--accent-foreground))'
				},
				popover: {
					DEFAULT: 'hsl(var(--popover))',
					foreground: 'hsl(var(--popover-foreground))'
				},
				card: {
					DEFAULT: 'hsl(var(--card))',
					foreground: 'hsl(var(--card-foreground))'
				}
			},
		fontFamily: {
			sans: ['Excon', 'Inter', 'system-ui', 'sans-serif'],
			display: ['Clash Display', 'Excon', 'Inter', 'system-ui', 'sans-serif'],
			mono: ['Space Mono', 'ui-monospace', 'SFMono-Regular', 'Courier New', 'monospace'],
		},
			backgroundImage: {
				'gradient-midnight': 'var(--gradient-midnight)',
				'gradient-lime': 'var(--gradient-lime)',
				'gradient-royal': 'var(--gradient-royal)',
				'gradient-data-flow': 'var(--gradient-data-flow)',
			},
			boxShadow: {
				'glow': 'var(--shadow-glow)',
				'glow-hover': 'var(--shadow-glow-hover)',
				'royal-glow': 'var(--shadow-royal-glow)',
				'card': 'var(--shadow-card)',
			},
			borderRadius: {
				lg: 'var(--radius)',
				md: 'calc(var(--radius) - 2px)',
				sm: 'calc(var(--radius) - 4px)'
			},
			keyframes: {
				'accordion-down': {
					from: { height: '0', opacity: '0' },
					to: { height: 'var(--radix-accordion-content-height)', opacity: '1' }
				},
				'accordion-up': {
					from: { height: 'var(--radix-accordion-content-height)', opacity: '1' },
					to: { height: '0', opacity: '0' }
				},
				'fade-in': {
					'0%': { opacity: '0', transform: 'translateY(10px)' },
					'100%': { opacity: '1', transform: 'translateY(0)' }
				},
				'fade-out': {
					'0%': { opacity: '1', transform: 'translateY(0)' },
					'100%': { opacity: '0', transform: 'translateY(10px)' }
				},
				'scale-in': {
					'0%': { transform: 'scale(0.95)', opacity: '0' },
					'100%': { transform: 'scale(1)', opacity: '1' }
				},
				'scale-out': {
					from: { transform: 'scale(1)', opacity: '1' },
					to: { transform: 'scale(0.95)', opacity: '0' }
				},
				'slide-in-right': {
					'0%': { transform: 'translateX(100%)' },
					'100%': { transform: 'translateX(0)' }
				},
				'slide-out-right': {
					'0%': { transform: 'translateX(0)' },
					'100%': { transform: 'translateX(100%)' }
				}
			},
			animation: {
				'accordion-down': 'accordion-down 0.2s ease-out',
				'accordion-up': 'accordion-up 0.2s ease-out',
				'fade-in': 'fade-in 0.3s ease-out',
				'fade-out': 'fade-out 0.3s ease-out',
				'scale-in': 'scale-in 0.2s ease-out',
				'scale-out': 'scale-out 0.2s ease-out',
				'slide-in-right': 'slide-in-right 0.3s ease-out',
				'slide-out-right': 'slide-out-right 0.3s ease-out',
				'enter': 'fade-in 0.3s ease-out, scale-in 0.2s ease-out',
				'exit': 'fade-out 0.3s ease-out, scale-out 0.2s ease-out'
			}
		}
	},
	plugins: [require("tailwindcss-animate")],
} satisfies Config;
