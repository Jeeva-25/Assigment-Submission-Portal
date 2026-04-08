import { useState } from "react";

interface LoginPageProps {
  onLogin: (role: "student" | "teacher") => void;
}

const LoginPage = ({ onLogin }: LoginPageProps) => {
  const [tab, setTab] = useState<"student" | "teacher">("student");
  const [email, setEmail] = useState("");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    if (tab === "student") {
      if (email === "student@gmail.com" && password === "1234") {
        onLogin("student");
      } else {
        setError("Invalid student credentials");
      }
    } else {
      if (username === "admin" && password === "1234") {
        onLogin("teacher");
      } else {
        setError("Invalid teacher credentials");
      }
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-muted/30">
      <div className="w-full max-w-md bg-card border border-border rounded-2xl shadow-lg p-8">
        <h1 className="text-2xl font-bold text-center text-foreground mb-6">
          Assignment Submission Portal
        </h1>

        <div className="flex mb-6 rounded-lg overflow-hidden border border-border">
          <button
            onClick={() => { setTab("student"); setError(""); }}
            className={`flex-1 py-2.5 text-sm font-medium transition-colors ${
              tab === "student"
                ? "bg-primary text-primary-foreground"
                : "bg-muted text-muted-foreground hover:bg-muted/80"
            }`}
          >
            Student
          </button>
          <button
            onClick={() => { setTab("teacher"); setError(""); }}
            className={`flex-1 py-2.5 text-sm font-medium transition-colors ${
              tab === "teacher"
                ? "bg-primary text-primary-foreground"
                : "bg-muted text-muted-foreground hover:bg-muted/80"
            }`}
          >
            Teacher
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          {tab === "student" ? (
            <div>
              <label className="block text-sm font-medium text-foreground mb-1">Email</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="student@gmail.com"
                className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
                required
              />
            </div>
          ) : (
            <div>
              <label className="block text-sm font-medium text-foreground mb-1">Username</label>
              <input
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="admin"
                className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
                required
              />
            </div>
          )}

          <div>
            <label className="block text-sm font-medium text-foreground mb-1">Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••"
              className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
              required
            />
          </div>

          {error && (
            <p className="text-sm text-destructive font-medium">{error}</p>
          )}

          <button
            type="submit"
            className="w-full bg-primary text-primary-foreground rounded-md py-2.5 text-sm font-medium hover:bg-primary/90 transition-colors"
          >
            Login as {tab === "student" ? "Student" : "Teacher"}
          </button>
        </form>
      </div>
    </div>
  );
};

export default LoginPage;
