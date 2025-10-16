// src/challenges/Challenge2_GitHubSearch/GitHubSearch.tsx

import React, { useState, type FC } from "react";
// ★★★ カスタムフックをインポート（今回はaxios版を使用） ★★★
//import { useGitHubSearchAxios } from "../challenge/Challenge2_GitHubSearch/hooks/useGitHubSearchAxios";
import { useGitHubSearchFetch } from "../challenge/Challenge2_GitHubSearch/hooks/useGitHubSearchFetch";

const GitHubSearch: FC = () => {
  // 検索キーワードの状態だけをローカルで持つ
  const [searchKeyword, setSearchKeyword] = useState("");

  // ★★★ カスタムフックからすべてのロジックと状態を取得 ★★★
  const {
    repositories,
    isLoading,
    error,
    searchRepositories, // API通信ロジック
  } = useGitHubSearchFetch(); // useGitHubSearchFetch() に切り替え可能

  /**
   * フォーム送信時の処理: カスタムフックの関数を呼び出すだけ
   */
  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    searchRepositories(searchKeyword);
  };

  return (
    <div style={{ maxWidth: "600px", margin: "0 auto" }}>
      {/* 検索フォームは変更なし */}
      <form
        onSubmit={handleSearch}
        style={{ display: "flex", marginBottom: "20px" }}
      >
        <input
          type="text"
          value={searchKeyword}
          onChange={(e) => setSearchKeyword(e.target.value)}
          placeholder="GitHubリポジトリを検索 (例: react, next.js)"
          style={{ padding: "10px", flexGrow: 1, marginRight: "10px" }}
        />
        <button
          type="submit"
          // isLoading, error, searchKeywordの状態はカスタムフックから取得
          disabled={isLoading || searchKeyword.trim() === ""}
          style={{ padding: "10px 15px" }}
        >
          {isLoading ? "検索中..." : "検索"}
        </button>
      </form>

      {/* ローディング表示 */}
      {isLoading && <p>検索中...</p>}

      {/* エラー表示 */}
      {error && <p style={{ color: "red" }}>エラー: {error}</p>}

      {/* 検索結果の表示 (ロジックは変更なし) */}
      {!isLoading && !error && repositories.length > 0 && (
        <>
          <h3>検索結果 ({repositories.length} 件表示)</h3>
          <ul style={{ listStyle: "none", padding: 0 }}>
            {repositories.map((repo) => (
              <li
                key={repo.id}
                style={{
                  border: "1px solid #eee",
                  padding: "15px",
                  marginBottom: "10px",
                }}
              >
                <h4 style={{ margin: "0 0 5px 0" }}>{repo.name}</h4>
                <p style={{ margin: "0" }}>所有者: {repo.owner.login}</p>
                <p style={{ margin: "5px 0 0 0" }}>
                  ⭐ スター数: {repo.stargazers_count}
                </p>
              </li>
            ))}
          </ul>
        </>
      )}

      {/* 初期状態または検索結果ゼロの場合 (このロジックは残します) */}
      {!isLoading &&
        !error &&
        repositories.length === 0 &&
        searchKeyword.trim() !== "" && (
          <p>該当するリポジトリは見つかりませんでした。</p>
        )}
      {!isLoading &&
        !error &&
        repositories.length === 0 &&
        searchKeyword.trim() === "" && (
          <p>検索キーワードを入力してください。</p>
        )}
    </div>
  );
};

export default GitHubSearch;
