// src/challenges/Challenge2_GitHubSearch/types/Repo.ts

/**
 * リポジトリの所有者 (Owner) の情報
 * 必要な情報: login (ユーザー名)
 */
export type Owner = {
  login: string; 
};

/**
 * 検索結果の各リポジトリアイテムの型定義
 * 要件で必要な情報: name, owner, stargazers_count
 */
export type Repository = {
  id: number;
  name: string; // リポジトリ名
  owner: Owner; // 所有者情報 (上記で定義した型を使用)
  stargazers_count: number; // スター数
  // APIから取得されますが、今回は使わない可能性のあるキーも定義
  html_url: string; 
};

/**
 * GitHub Search APIからのレスポンス全体の型
 * (items配列を安全に取り出すために定義)
 */
export type GitHubSearchResponse = {
  total_count: number; // 合計ヒット数
  items: Repository[]; // リポジトリの配列
  message: string
};