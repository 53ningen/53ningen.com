// アイコンの線画(24×24)。使うのは components/Icon.astro
// カテゴリのアイコンは、カテゴリの名前をそのまま鍵にする。無ければ folder になる
export const icons: Record<string, string> = {
  article: '<rect x="4" y="3" width="16" height="18" rx="2" /><path d="M8 8h8M8 12h8M8 16h5" />',
  docs: '<path d="M12 6.5C10 5 7 4.5 3 4.5v14c4 0 7 .5 9 2 2-1.5 5-2 9-2v-14c-4 0-7 .5-9 2zM12 6.5v14" />',
  tag: '<path d="M3 11.5V4a1 1 0 0 1 1-1h7.5L21 12.5 12.5 21z" /><circle cx="7.8" cy="7.8" r="1.3" />',
  search: '<circle cx="10.5" cy="10.5" r="6.5" /><path d="m15.5 15.5 5 5" />',
  github: '<path d="M9 19.5c-4.5 1.4-4.5-2.5-6-3M15 22v-3.9a3.4 3.4 0 0 0-.9-2.6c3.1-.4 6.4-1.5 6.4-7a5.4 5.4 0 0 0-1.5-3.7 5 5 0 0 0-.1-3.8s-1.2-.3-3.9 1.5a13.4 13.4 0 0 0-7 0C5.3.7 4.1 1 4.1 1A5 5 0 0 0 4 4.8a5.4 5.4 0 0 0-1.5 3.7c0 5.5 3.3 6.6 6.4 7a3.4 3.4 0 0 0-.9 2.6V22" />',
  rss: '<path d="M5 11a8 8 0 0 1 8 8M5 5a14 14 0 0 1 14 14" /><circle cx="6" cy="18" r="1.2" />',
  privacy: '<path d="M12 3 5 6v5c0 5 3 8 7 10 4-2 7-5 7-10V6z" /><path d="m9 12 2 2 4-4" />',
  pin: '<path d="M9 3h6l-1 7 4 4H6l4-4zM12 14v7" />',
  published: '<rect x="4" y="5" width="16" height="16" rx="2" /><path d="M4 10h16M8 3v4M16 3v4" />',
  updated: '<path d="M20 11a8 8 0 1 0-2 6M20 5v6h-6" />',
  left: '<path d="M19 12H5M11 6l-6 6 6 6" />',
  right: '<path d="M5 12h14M13 6l6 6-6 6" />',
  all: '<rect x="4" y="4" width="6.5" height="6.5" rx="1" /><rect x="13.5" y="4" width="6.5" height="6.5" rx="1" /><rect x="4" y="13.5" width="6.5" height="6.5" rx="1" /><rect x="13.5" y="13.5" width="6.5" height="6.5" rx="1" />',
  Programming: '<path d="m8 7-5 5 5 5M16 7l5 5-5 5M13.5 5l-3 14" />',
  Travel: '<rect x="4" y="8" width="16" height="12" rx="2" /><path d="M9 8V4.5h6V8M8.5 8v12M15.5 8v12" />',
  Event: '<path d="M3 7h18v3.5a1.5 1.5 0 0 0 0 3V17H3v-3.5a1.5 1.5 0 0 0 0-3zM14.5 7v2M14.5 11v2M14.5 15v2" />',
  Anime: '<rect x="3" y="7" width="18" height="13" rx="2" /><path d="m8 3 4 4 4-4M10.5 11v5l4-2.5z" />',
  Physics: '<circle cx="12" cy="12" r="1.2" /><ellipse cx="12" cy="12" rx="9.5" ry="3.8" /><ellipse cx="12" cy="12" rx="9.5" ry="3.8" transform="rotate(60 12 12)" /><ellipse cx="12" cy="12" rx="9.5" ry="3.8" transform="rotate(120 12 12)" />',
  folder: '<path d="M3 6h6l2 2h10v11H3z" />', // 専用のアイコンが無いカテゴリ
};
export const categoryIcon = (name: string) => (name in icons ? name : 'folder');
