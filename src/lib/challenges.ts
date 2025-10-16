

export type Challenge = {
  id: number
  title: string
  path: string
}

export const challenges: Challenge[] = [
  { id: 1, title: '機能1: 動的なTODOリストアプリ', path: '/todo' },
  { id: 2, title: '機能2: GitHubリポジトリ検索', path: '/github-search' },
]