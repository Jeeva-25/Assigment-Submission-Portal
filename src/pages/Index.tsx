import { useState, useEffect } from "react";
import LoginPage from "@/components/LoginPage";
import StudentDashboard from "@/components/StudentDashboard";
import TeacherDashboard from "@/components/TeacherDashboard";
import type { Assignment } from "@/components/StudentDashboard";

const STORAGE_KEY = "asp_assignments";
const ROLE_KEY = "asp_role";

const loadAssignments = (): Assignment[] => {
  try {
    const data = localStorage.getItem(STORAGE_KEY);
    return data ? JSON.parse(data) : [];
  } catch {
    return [];
  }
};

const Index = () => {
  const [role, setRole] = useState<"student" | "teacher" | null>(
    () => (localStorage.getItem(ROLE_KEY) as "student" | "teacher") || null
  );
  const [assignments, setAssignments] = useState<Assignment[]>(loadAssignments);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(assignments));
  }, [assignments]);

  const handleLogin = (r: "student" | "teacher") => {
    setRole(r);
    localStorage.setItem(ROLE_KEY, r);
  };

  const handleLogout = () => {
    setRole(null);
    localStorage.removeItem(ROLE_KEY);
  };

  const handleAddAssignment = (title: string, deadline: string) => {
    setAssignments((prev) => [
      ...prev,
      { id: crypto.randomUUID(), title, deadline },
    ]);
  };

  const handleSubmit = (id: string, fileName: string) => {
    setAssignments((prev) =>
      prev.map((a) =>
        a.id === id
          ? { ...a, submittedFile: fileName, submittedDate: new Date().toISOString() }
          : a
      )
    );
  };

  if (!role) return <LoginPage onLogin={handleLogin} />;

  if (role === "student") {
    return (
      <StudentDashboard
        assignments={assignments}
        onSubmit={handleSubmit}
        onLogout={handleLogout}
      />
    );
  }

  return (
    <TeacherDashboard
      assignments={assignments}
      onAddAssignment={handleAddAssignment}
      onLogout={handleLogout}
    />
  );
};

export default Index;
