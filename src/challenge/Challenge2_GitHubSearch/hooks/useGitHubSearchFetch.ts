// src/challenges/Challenge2_GitHubSearch/hooks/useGitHubSearchFetch.ts

import { useState, useCallback } from 'react';
import type { Repository, GitHubSearchResponse } from '../types/Repo';

/**
 * GitHub API検索（fetch版）のカスタムフック
 */
export const useGitHubSearchFetch = () => {
  const [repositories, setRepositories] = useState<Repository[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  
  const searchRepositories = useCallback(async (keyword: string) => {
    if (keyword.trim() === '') return;

    setIsLoading(true);
    setError(null);

    const apiUrl = `https://api.github.com/search/repositories?q=${keyword}&per_page=10`;

    try {
      const response = await fetch(apiUrl);
      const responseData: GitHubSearchResponse | { message?: string } = await response.json(); 

      if (response.ok) {
        // 成功の場合
        setRepositories((responseData as GitHubSearchResponse).items);
      } else {
        // 失敗の場合: エラーメッセージを表示するために throw
        const errorMessage = responseData.message || response.statusText;
        throw new Error(`検索に失敗しました (${response.status}): ${errorMessage}`);
      }
      
    } catch (err) {
      // ネットワークエラー、または上記でthrowされたエラーを捕捉
      const errorMessage = err instanceof Error ? err.message : 'ネットワーク接続に問題があります。';
      setError(errorMessage);
      setRepositories([]); // エラー時はリストをクリア
    } finally {
      setIsLoading(false);
    }
  }, []);

  return { 
    repositories, 
    isLoading, 
    error, 
    searchRepositories 
  };
};