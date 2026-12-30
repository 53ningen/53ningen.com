// サイト全体で使う値
export const SITE = {
  title: 'ゴミ人間.com',
  description: 'ウェブ界隈でエンジニアとして労働活動に励んでいる @gomi_ningen 個人のブログです',
  author: '@gomi_ningen',
  gaId: 'G-M0TNP1QKB6', // Google Analytics 4 の測定 ID(G- で始まる)。空なら解析のタグを出さない
  perPage: 10,
  groupPerPage: 30, // タグとカテゴリの一覧
  oldPerPage: 10, // Next.js 版の一覧。古い URL の行き先を作るのに使う
  // パスだけの画像(![](uuid) など)の前に付ける置き場所。今のサイトと同じ。本番では static.53ningen.com にまとめる予定
  imageBase: 'https://pub-9ce75b40ff094086882b2335720d311a.r2.dev',
};
