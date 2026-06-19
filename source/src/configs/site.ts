/**
 * HOPE Site Configuration
 * Centralized config for Navbar, Categories, Tags, and Theme
 * Source: LIFT_TO_MVP.edn :: f_navbar, f_minicard
 */

export interface NavLink {
  name: string;
  url: string;
  icon?: string;
  external?: boolean;
}

export interface SocialLink {
  name: string;
  url: string;
  icon: string;
}

export interface CategoryConfig {
  name: string;
  icon: string;
  color: string;
}

export interface TagConfig {
  name: string;
  count?: number;
}

export const navLinks: NavLink[] = [
  { name: "Home",          url: "/",              icon: "fa6-solid:house" },
  { name: "Get Help",      url: "/help/",          icon: "fa6-solid:hand-holding-heart" },
  { name: "Categories",   url: "/categories/",    icon: "fa6-solid:table-cells" },
  { name: "Resources",    url: "/resources/",     icon: "fa6-solid:book-open" },
  { name: "Organizations",url: "/orgs/", icon: "fa6-solid:building-columns" },
  { name: "About",        url: "/about/",         icon: "fa6-solid:circle-info" },
  { name: "Tags",         url: "/tags/",          icon: "fa6-solid:tags" },
  { name: "Requests",     url: "/requests/",      icon: "fa6-solid:inbox" },
  { name: "Profile",      url: "/profile/",       icon: "fa6-solid:user" },
];

export const socialLinks: SocialLink[] = [
  { name: "GitHub", url: "https://github.com/ArepoDesir", icon: "fa6-brands:github" },
  { name: "Twitter/X", url: "https://x.com/whoisarepo", icon: "fa6-brands:x-twitter" },
  { name: "Instagram", url: "https://instagram.com/whoisarepo", icon: "fa6-brands:instagram" },
  { name: "LinkedIn", url: "https://linkedin.com/in/arepodesir", icon: "fa6-brands:linkedin" },
  { name: "Bluesky", url: "https://bsky.app/profile/whoisarepo.bsky.social", icon: "fa6-brands:bluesky" },
  { name: "Mastodon", url: "https://mastodon.social/@arepo", icon: "fa6-brands:mastodon" },
  { name: "Discord", url: "https://discord.gg/hope", icon: "fa6-brands:discord" },
  { name: "Ko-fi", url: "https://ko-fi.com/arepodesir", icon: "fa6-solid:mug-hot" },
];

export const categories: CategoryConfig[] = [
  { name: "Medical", icon: "fa6-solid:heart-pulse", color: "#e74c3c" },
  { name: "Housing", icon: "fa6-solid:house-chimney", color: "#3498db" },
  { name: "Legal", icon: "fa6-solid:scale-balanced", color: "#9b59b6" },
  { name: "Education", icon: "fa6-solid:graduation-cap", color: "#2ecc71" },
  { name: "Food", icon: "fa6-solid:utensils", color: "#e67e22" },
  { name: "Emergency", icon: "fa6-solid:triangle-exclamation", color: "#e74c3c" },
  { name: "Mental Health", icon: "fa6-solid:brain", color: "#1abc9c" },
  { name: "Transportation", icon: "fa6-solid:car", color: "#f39c12" },
  { name: "Utilities", icon: "fa6-solid:plug", color: "#8e44ad" },
  { name: "Community", icon: "fa6-solid:users", color: "#e84393" },
  { name: "Pets & Animals", icon: "fa6-solid:paw", color: "#d35400" },
  { name: "Accessibility", icon: "fa6-solid:wheelchair", color: "#2980b9" },
];

export const tags: TagConfig[] = [
  { name: "Surgery" },
  { name: "Evacuation" },
  { name: "Rent Assistance" },
  { name: "Groceries" },
  { name: "Service Dog" },
  { name: "Wheelchair" },
  { name: "Prescriptions" },
  { name: "Therapy" },
  { name: "Immigration" },
  { name: "Disaster Relief" },
  { name: "Funeral" },
  { name: "Utility Bills" }
];

export const theme = {
  name: "SKEUOMORPHIC_STYLE",
  fonts: {
    serif: "'Libre Baskerville', serif",
    sans: "'Inter', sans-serif",
    mono: "'JetBrains Mono Variable', monospace",
  },
  colors: {
    primary: "#8C3F23",
    secondary: "#2E4032",
    accent: "#D4A574",
    bg: "#1B1E1C",
    text: "#E8E4D9",
  },
} as const;

export const siteInfo = {
  name: "HOPE",
  fullName: "Help Other People Exist",
  version: "0.1.0-mach",
  tagline: "Helping Other People Exist",
  author: "Arepo Desir",
  repo: "https://github.com/ArepoDesir/hope",
  license: "MIT-Functional",
} as const;
