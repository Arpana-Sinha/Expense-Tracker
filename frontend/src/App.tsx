import { useState } from "react";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";

type Page = "login" | "register" | "dashboard";

function App() {
  const [page, setPage] = useState<Page>(
    localStorage.getItem("token") ? "dashboard" : "login"
  );

  return (
    <div className="app-root">
      <div className="app-shell">
        <header className="app-header">
          <h1 className="logo">💸 Expense Tracker</h1>
          {page === "dashboard" && (
            <span className="tag">Logged in</span>
          )}
        </header>

        <main className="app-main">
          {page === "login" && (
            <Login
              onLogin={() => setPage("dashboard")}
              goRegister={() => setPage("register")}
            />
          )}

          {page === "register" && (
            <Register goLogin={() => setPage("login")} />
          )}

          {page === "dashboard" && (
            <Dashboard
              logout={() => {
                localStorage.clear();
                setPage("login");
              }}
            />
          )}
        </main>

        <footer className="app-footer"></footer>
      </div>
    </div>
  );
}

export default App;
