import type {
	ExpressiveCodeConfig,
	LicenseConfig,
	NavBarConfig,
	ProfileConfig,
	SiteConfig,
} from "./types/config";

import { LinkPreset } from "./types/config";

export const siteConfig: SiteConfig = {
	title: "HOPE",
	subtitle: "Help Our People Excel",
	lang: "en", 
	themeColor: {
		hue: 250,
		fixed: false,
	},
	banner: {
		enable: false,
		src: "assets/images/demo-banner.png",
		position: "center",
		credit: {
			enable: false,
			text: "",
			url: "",
		},
	},
	toc: {
		enable: true,
		depth: 2,
	},
	favicon: [
		{
		  src: 'data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><text y=".9em" font-size="90">✠</text></svg>',
		}
	],
};

export const navBarConfig: NavBarConfig = {
	links: [
		LinkPreset.Home,
		{ name: "Get Help",       url: "/help/",          external: false },
		{ name: "Categories",    url: "/categories/",    external: false },
		{ name: "Resources",     url: "/resources/",     external: false },
		{ name: "Organizations", url: "/organizations/", external: false },
		{ name: "About",         url: "/about/",         external: false },
		{ name: "Tags",          url: "/tags/",          external: false },
		{ name: "Requests",      url: "/requests/",      external: false },
	],
};

export const profileConfig: ProfileConfig = {
	avatar: "assets/images/demo-avatar.png",
	name: "Arepo Desir",
	bio: "Solo trans developer building infrastructure for the most marginalized. Creator of HOPE.",
	links: [
		{
			name: "GitHub",
			icon: "fa6-brands:github",
			url: "https://github.com/ArepoDesir",
		},
		{
			name: "Twitter",
			icon: "fa6-brands:x-twitter",
			url: "https://x.com/whoisarepo",
		},
		{
			name: "Ko-fi",
			icon: "fa6-solid:mug-hot",
			url: "https://ko-fi.com/arepodesir",
		},
	],
};

export const licenseConfig: LicenseConfig = {
	enable: true,
	name: "CC BY-NC-SA 4.0",
	url: "https://creativecommons.org/licenses/by-nc-sa/4.0/",
};

export const expressiveCodeConfig: ExpressiveCodeConfig = {
	// Note: Some styles (such as background color) are being overridden, see the astro.config.mjs file.
	// Please select a dark theme, as this blog theme currently only supports dark background color
	theme: "github-dark",
};
