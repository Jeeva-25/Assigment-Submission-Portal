import { useState } from "react";
import type { Assignment } from "./StudentDashboard";

interface TeacherDashboardProps {
  assignments: Assignment[];
  onAddAssignment: (title: string, deadline: string) => void;
  onLogout: () => void;
}

const TeacherDashboard = ({ assignments, onAddAssignment, onLogout }: TeacherDashboardProps) => {
  const [title, setTitle] = useState("");
  const [deadline, setDeadline] = useState("");

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !deadline) return;
    onAddAssignment(title.trim(), deadline);
    setTitle("");
    setDeadline("");
  };

  return (
    <div className="min-h-screen bg-muted/30">
      <header className="bg-card border-b border-border px-6 py-4 flex items-center justify-between">
        <h1 className="text-xl font-bold text-foreground">Teacher Dashboard</h1>
        <button
          onClick={onLogout}
          className="text-sm bg-destructive text-destructive-foreground px-4 py-2 rounded-md hover:bg-destructive/90 transition-colors"
        >
          Logout
        </button>
      </header>

      <main className="max-w-4xl mx-auto p-6 space-y-8">
        {/* Add Assignment Form */}
        <div className="bg-card border border-border rounded-xl p-6">
          <h2 className="text-lg font-semibold text-foreground mb-4">Add New Assignment</h2>
          <form onSubmit={handleAdd} className="flex flex-col sm:flex-row gap-3">
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Assignment title"
              className="flex-1 rounded-md border border-input bg-background px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
              required
            />
            <input
              type="date"
              value={deadline}
              onChange={(e) => setDeadline(e.target.value)}
              className="rounded-md border border-input bg-background px-3 py-2 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
              required
            />
            <button
              type="submit"
              className="bg-primary text-primary-foreground text-sm px-6 py-2 rounded-md hover:bg-primary/90 transition-colors font-medium"
            >
              Add
            </button>
          </form>
        </div>

        {/* Assignments Table */}
        <div className="bg-card border border-border rounded-xl overflow-hidden">
          <h2 className="text-lg font-semibold text-foreground p-6 pb-4">All Assignments</h2>
          {assignments.length === 0 ? (
            <p className="text-muted-foreground text-center py-8">No assignments created yet.</p>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-t border-border bg-muted/50">
                    <th className="text-left px-6 py-3 font-medium text-muted-foreground">Title</th>
                    <th className="text-left px-6 py-3 font-medium text-muted-foreground">Deadline</th>
                    <th className="text-left px-6 py-3 font-medium text-muted-foreground">Submission</th>
                  </tr>
                </thead>
                <tbody>
                  {assignments.map((a) => (
                    <tr key={a.id} className="border-t border-border">
                      <td className="px-6 py-3 text-foreground">{a.title}</td>
                      <td className="px-6 py-3 text-foreground">
                        {new Date(a.deadline).toLocaleDateString()}
                      </td>
                      <td className="px-6 py-3">
                        {a.submittedFile ? (
                          <span className="text-green-700">
                            {a.submittedFile}{" "}
                            <span className="text-muted-foreground">
                              ({new Date(a.submittedDate!).toLocaleDateString()})
                            </span>
                          </span>
                        ) : (
                          <span className="text-muted-foreground">—</span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </main>
    </div>
  );
};

export default TeacherDashboard;
