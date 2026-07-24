export enum Categories {
    MARQUEE = 1,
    ALL_ROUNDERS = 2,
    BATTERS = 3,
    FAST_BOWLERS = 4,
    WICKET_KEEPERS = 5,
    SPIN_BOWLERS = 6,
    ICONS = 7
}

interface CategoryConfig {
    name: string;
    rating: number;
}

export const CategoriesMap: Record<Categories, CategoryConfig> = {
    [Categories.MARQUEE]:        { name: "MARQUEE",        rating: 93 },
    [Categories.ALL_ROUNDERS]:   { name: "ALL ROUNDERS",   rating: 90 },
    [Categories.BATTERS]:        { name: "BATTERS",        rating: 90 },
    [Categories.FAST_BOWLERS]:   { name: "FAST BOWLERS",   rating: 90 },
    [Categories.WICKET_KEEPERS]: { name: "WICKET KEEPERS", rating: 90 },
    [Categories.SPIN_BOWLERS]:   { name: "SPIN BOWLERS",   rating: 90 },
    [Categories.ICONS]:          { name: "ICONS",          rating: 93 }
};