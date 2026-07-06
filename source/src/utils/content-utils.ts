import { getCollection } from "astro:content";

export async function getSortedPosts() {
	const allCampaigns = await getCollection("campaigns");

	const sorted = allCampaigns.sort((a, b) => {
		const dateA = new Date(a.data.publishedDate);
		const dateB = new Date(b.data.publishedDate);
		return dateA > dateB ? -1 : 1;
	});

	return sorted;
}

export type Tag = {
	name: string;
	count: number;
};

export async function getTagList(): Promise<Tag[]> {
	const allCampaigns = await getCollection("campaigns");

	const countMap: { [key: string]: number } = {};
	allCampaigns.map((post) => {
		post.data.topics?.map((tag: string) => {
			if (!countMap[tag]) countMap[tag] = 0;
			countMap[tag]++;
		});
	});

	// sort tags
	const keys: string[] = Object.keys(countMap).sort((a, b) => {
		return a.toLowerCase().localeCompare(b.toLowerCase());
	});

	return keys.map((key) => ({ name: key, count: countMap[key] }));
}

export type Category = {
	name: string;
	count: number;
	url: string;
};

export async function getCategoryList(): Promise<Category[]> {
	const allCampaigns = await getCollection("campaigns");
	const count: { [key: string]: number } = {};
	allCampaigns.map((post) => {
		// Mock category based on priority or just use a default
        const categoryName = post.data.priority || "Standard";
		count[categoryName] = count[categoryName] ? count[categoryName] + 1 : 1;
	});

	const lst = Object.keys(count).sort((a, b) => {
		return a.toLowerCase().localeCompare(b.toLowerCase());
	});

	const ret: Category[] = [];
	for (const c of lst) {
		ret.push({
			name: c,
			count: count[c],
			url: `/category/${c.toLowerCase()}`,
		});
	}
	return ret;
}
