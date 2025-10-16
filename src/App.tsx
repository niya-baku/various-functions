import reactLogo from "./assets/react.svg";
import "./App.css";
import { Link, Route, Routes } from "react-router-dom";
import { challenges } from "./lib/challenges";
import type { FC } from "react";
import TodoPage from "./pages/TodoPage";
import GithubSearchPage from "./pages/GIthubSearchPage";

const ChallengeList: FC = () => (
  <div>
    <div style={{ marginTop: "20px" }}>
      {challenges.map((challenge) => (
        <div key={challenge.id} style={{ marginBottom: "15px" }}>
          {/* Linkコンポーネントでページ遷移 */}
          <Link
            to={challenge.path}
            style={{
              fontSize: "1.2em",
              textDecoration: "none",
              color: "#0070f3",
            }}
          >
            {challenge.title} &rarr;
          </Link>
        </div>
      ))}
    </div>
  </div>
);

function App() {
  return (
    <>
      <div>
        <a href="https://react.dev" target="_blank">
          <img src={reactLogo} className="logo react" alt="React logo" />
        </a>
      </div>
      <h1>機能まとめ</h1>
      <div style={{ padding: "20px", maxWidth: "800px", margin: "0 auto" }}>
        <Routes>
          {/* / にアクセスすると 課題一覧 (ChallengeList) を表示 */}
          <Route path="/" element={<ChallengeList />} />
          <Route path="/todo" element={<TodoPage />} />
          <Route path="/github-search" element={<GithubSearchPage />} />
        </Routes>
      </div>
    </>
  );
}

export default App;
