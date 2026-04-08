import { useState } from "react";

export interface Assignment {
  id: string;
  title: string;
  deadline: string;
  submittedFile?: string;
  submittedDate?: string;
}

interface StudentDashboardProps {
  assignments: Assignment[];
  onSubmit: (id: string, fileName: string) => void;
  onLogout: () => void;
}

const getStatus = (a: Assignment): "Submitted" | "Late" | "Pending" => {
  if (a.submittedFile) return "Submitted";
  if (new Date(a.deadline) < new Date()) return "Late";
  return "Pending";
};

const statusColors: Record<string, string> = {
  Submitted: "bg-green-100 text-green-800 border-green-300",
  Late: "bg-red-100 text-red-800 border-red-300",
  Pending: "bg-yellow-100 text-yellow-800 border-yellow-300",
};

const StudentDashboard = ({ assignments, onSubmit, onLogout }: StudentDashboardProps) => {
  const [files, setFiles] = useState<Record<string, string>>({});

  const handleFileChange = (id: string, file: File | undefined) => {
    setFiles((prev) => ({ ...prev, [id]: file?.name || "" }));
  };

  return (
    <div className="min-h-screen bg-muted/30">
      <header className="bg-card border-b border-border px-6 py-4 flex items-center justify-between">
        <h1 className="text-xl font-bold text-foreground">Student Dashboard</h1>
        <button
          onClick={onLogout}
          className="text-sm bg-destructive text-destructive-foreground px-4 py-2 rounded-md hover:bg-destructive/90 transition-colors"
        >
          Logout
        </button>
      </header>

      <main className="max-w-3xl mx-auto p-6 space-y-4">
        {assignments.length === 0 && (
          <p className="text-muted-foreground text-center py-12">No assignments yet.</p>
        )}

        {assignments.map((a) => {
          const status = getStatus(a);
          return (
            <div key={a.id} className="bg-card border border-border rounded-xl p-5 space-y-3">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h2 className="font-semibold text-foreground text-lg">{a.title}</h2>
                  <p className="text-sm text-muted-foreground">
                    Deadline: {new Date(a.deadline).toLocaleDateString()}
                  </p>
                </div>
                <span className={`text-xs font-medium px-3 py-1 rounded-full border ${statusColors[status]}`}>
                  {status}
                </span>
              </div>

              {a.submittedFile ? (
                <div className="text-sm text-muted-foreground">
                  <span className="font-medium text-foreground">Submitted:</span>{" "}
                  {a.submittedFile} on {new Date(a.submittedDate!).toLocaleDateString()}
                </div>
              ) : (
                <div className="flex items-center gap-3">
                  <input
                    type="file"
                    onChange={(e) => handleFileChange(a.id, e.target.files?.[0])}
                    className="text-sm file:mr-3 file:rounded-md file:border-0 file:bg-primary file:text-primary-foreground file:px-3 file:py-1.5 file:text-xs file:font-medium file:cursor-pointer"
                  />
                  <button
                    onClick={() => {
                      if (files[a.id]) onSubmit(a.id, files[a.id]);
                    }}
                    disabled={!files[a.id]}
                    className="bg-primary text-primary-foreground text-sm px-4 py-1.5 rounded-md hover:bg-primary/90 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                  >
                    Submit
                  </button>
                </div>
              )}
            </div>
          );
        })}
      </main>
    </div>
  );
};

export default StudentDashboard;
