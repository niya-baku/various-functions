// src/challenges/Challenge2_GitHubSearch/hooks/useGitHubSearchAxios.ts

import { useState, useCallback } from 'react';
import axios, { AxiosError } from 'axios';
import type { Repository, GitHubSearchResponse } from '../types/Repo';

/**
 * GitHub API検索（axios版）のカスタムフック
 */
export const useGitHubSearchAxios = () => {
  const [repositories, setRepositories] = useState<Repository[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const searchRepositories = useCallback(async (keyword: string) => {
    if (keyword.trim() === '') return;

    setIsLoading(true);
    setError(null);
    setRepositories([]); 

    const apiUrl = `https://api.github.com/search/repositories?q=${keyword}&per_page=10`;

    try {
      // 1. axiosでGETリクエスト。GitHubSearchResponse型を明示
      const response = await axios.get<GitHubSearchResponse>(apiUrl);
      
      // 2. axiosはステータスコード200番台以外を自動的にcatchに送るため、成功時のみの処理でOK
      setRepositories(response.data.items);
      
    } catch (err) {
      // 3. エラー処理
      if (axios.isAxiosError(err)) {
        // Axios固有のエラーハンドリング
        const axiosError = err as AxiosError;
        const status = axiosError.response?.status;
        const message = (axiosError.response?.data as { message?: string })?.message || axiosError.message;
        
        if (status) {
             setError(`検索に失敗しました (${status}): ${message}`);
        } else {
             setError('ネットワークエラーが発生しました。');
        }
      } else {
        // その他のエラー
        setError('不明なエラーが発生しました。');
      }
      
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