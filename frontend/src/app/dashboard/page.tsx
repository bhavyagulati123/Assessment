"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "../../context/AuthContext";

type Task = {
  _id: string;
  title: string;
  description?: string;
  completed: boolean;
  createdAt: string;
};

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

export default function DashboardPage() {
  const router = useRouter();
  const { token, user, loading, logout, setUser } = useAuth();
  const [profileName, setProfileName] = useState("");
  const [profileBio, setProfileBio] = useState("");
  const [profileMessage, setProfileMessage] = useState<string | null>(null);
  const [tasks, setTasks] = useState<Task[]>([]);
  const [taskTitle, setTaskTitle] = useState("");
  const [taskDescription, setTaskDescription] = useState("");
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("all");
  const [taskError, setTaskError] = useState<string | null>(null);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editTitle, setEditTitle] = useState("");
  const [editDescription, setEditDescription] = useState("");
  const [isLoadingTasks, setIsLoadingTasks] = useState(false);

  const authHeader = useMemo(
    () => ({
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
    }),
    [token]
  );

  useEffect(() => {
    if (!loading && !token) {
      router.push("/login");
    }
  }, [loading, token, router]);

  useEffect(() => {
    if (user) {
      setProfileName(user.name);
      setProfileBio(user.bio || "");
    }
  }, [user]);

  const fetchProfile = async () => {
    if (!token) return;
    const res = await fetch(`${API_URL}/api/profile`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    if (res.ok) {
      const data = await res.json();
      setUser(data);
      localStorage.setItem("user", JSON.stringify(data));
    }
  };

  const fetchTasks = async () => {
    if (!token) return;
    setIsLoadingTasks(true);
    const params = new URLSearchParams();
    if (search.trim()) params.set("search", search.trim());
    if (status !== "all") params.set("status", status);
    const res = await fetch(`${API_URL}/api/tasks?${params.toString()}`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    const data = await res.json();
    if (res.ok) {
      setTasks(data);
    }
    setIsLoadingTasks(false);
  };

  useEffect(() => {
    fetchProfile();
    fetchTasks();
  }, [token]);

  useEffect(() => {
    const timer = setTimeout(() => {
      fetchTasks();
    }, 400);
    return () => clearTimeout(timer);
  }, [search, status]);

  const handleProfileSave = async () => {
    setProfileMessage(null);
    if (profileName.trim().length < 2) {
      setProfileMessage("Name must be at least 2 characters.");
      return;
    }

    const res = await fetch(`${API_URL}/api/profile`, {
      method: "PUT",
      headers: authHeader,
      body: JSON.stringify({
        name: profileName.trim(),
        bio: profileBio.trim(),
      }),
    });
    const data = await res.json();
    if (!res.ok) {
      setProfileMessage(data.message || "Failed to update profile.");
      return;
    }
    setUser(data);
    localStorage.setItem("user", JSON.stringify(data));
    setProfileMessage("Profile updated.");
  };

  const handleCreateTask = async (event: React.FormEvent) => {
    event.preventDefault();
    setTaskError(null);
    if (!taskTitle.trim()) {
      setTaskError("Task title is required.");
      return;
    }

    const res = await fetch(`${API_URL}/api/tasks`, {
      method: "POST",
      headers: authHeader,
      body: JSON.stringify({
        title: taskTitle.trim(),
        description: taskDescription.trim(),
      }),
    });
    const data = await res.json();
    if (!res.ok) {
      setTaskError(data.message || "Failed to create task.");
      return;
    }
    setTaskTitle("");
    setTaskDescription("");
    setTasks((prev) => [data, ...prev]);
  };

  const handleToggle = async (task: Task) => {
    const res = await fetch(`${API_URL}/api/tasks/${task._id}`, {
      method: "PUT",
      headers: authHeader,
      body: JSON.stringify({ completed: !task.completed }),
    });
    const data = await res.json();
    if (res.ok) {
      setTasks((prev) => prev.map((item) => (item._id === data._id ? data : item)));
    }
  };

  const handleDelete = async (id: string) => {
    await fetch(`${API_URL}/api/tasks/${id}`, {
      method: "DELETE",
      headers: { Authorization: `Bearer ${token}` },
    });
    setTasks((prev) => prev.filter((task) => task._id !== id));
  };

  const startEdit = (task: Task) => {
    setEditingId(task._id);
    setEditTitle(task.title);
    setEditDescription(task.description || "");
  };

  const submitEdit = async () => {
    if (!editingId) return;
    if (!editTitle.trim()) {
      setTaskError("Task title is required.");
      return;
    }
    const res = await fetch(`${API_URL}/api/tasks/${editingId}`, {
      method: "PUT",
      headers: authHeader,
      body: JSON.stringify({
        title: editTitle.trim(),
        description: editDescription.trim(),
      }),
    });
    const data = await res.json();
    if (res.ok) {
      setTasks((prev) => prev.map((item) => (item._id === data._id ? data : item)));
      setEditingId(null);
    } else {
      setTaskError(data.message || "Failed to update task.");
    }
  };

  if (loading || !token) {
    return <div className="app-shell" />;
  }

  return (
    <div className="app-shell">
      <main className="mx-auto flex min-h-screen max-w-6xl flex-col gap-8 px-6 py-10">
        <header className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-[#6d6a63]">
              Dashboard
            </p>
            <h1 className="font-display text-3xl">Welcome, {user?.name}</h1>
          </div>
          <button
            onClick={() => {
              logout();
              router.push("/login");
            }}
            className="rounded-full border border-[#1d1d1b] px-5 py-2 text-sm font-semibold hover:bg-[#1d1d1b] hover:text-white"
          >
            Logout
          </button>
        </header>

        <section className="grid gap-6 lg:grid-cols-[1.1fr_1.4fr]">
          <div className="glass rounded-3xl border border-white/60 p-6 shadow-[0_25px_60px_rgba(32,24,20,0.12)]">
            <h2 className="text-lg font-semibold">Profile</h2>
            <p className="text-sm text-[#6d6a63]">
              Update your details and keep everything in sync.
            </p>
            <div className="mt-4 space-y-4">
              <div>
                <label className="text-sm font-medium">Name</label>
                <input
                  value={profileName}
                  onChange={(event) => setProfileName(event.target.value)}
                  className="mt-2 w-full rounded-xl border border-[#e3ddd5] bg-white px-4 py-3 text-sm focus:border-[#ef7a4d] focus:outline-none"
                />
              </div>
              <div>
                <label className="text-sm font-medium">Bio</label>
                <textarea
                  value={profileBio}
                  onChange={(event) => setProfileBio(event.target.value)}
                  rows={4}
                  className="mt-2 w-full rounded-xl border border-[#e3ddd5] bg-white px-4 py-3 text-sm focus:border-[#ef7a4d] focus:outline-none"
                />
              </div>
              {profileMessage ? (
                <p className="rounded-lg bg-[#f6f1ea] px-4 py-2 text-sm text-[#6d6a63]">
                  {profileMessage}
                </p>
              ) : null}
              <button
                onClick={handleProfileSave}
                className="rounded-full bg-[#1d1d1b] px-5 py-2 text-sm font-semibold text-white hover:bg-black"
              >
                Save profile
              </button>
            </div>
          </div>

          <div className="glass rounded-3xl border border-white/60 p-6 shadow-[0_25px_60px_rgba(32,24,20,0.12)]">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="text-lg font-semibold">Tasks</h2>
                <p className="text-sm text-[#6d6a63]">
                  Create, filter, and manage your workload.
                </p>
              </div>
              <div className="flex flex-wrap gap-3">
                <input
                  value={search}
                  onChange={(event) => setSearch(event.target.value)}
                  placeholder="Search tasks..."
                  className="rounded-full border border-[#e3ddd5] bg-white px-4 py-2 text-sm"
                />
                <select
                  value={status}
                  onChange={(event) => setStatus(event.target.value)}
                  className="rounded-full border border-[#e3ddd5] bg-white px-4 py-2 text-sm"
                >
                  <option value="all">All</option>
                  <option value="completed">Completed</option>
                  <option value="pending">Pending</option>
                </select>
              </div>
            </div>

            <form onSubmit={handleCreateTask} className="mt-6 grid gap-3">
              <input
                value={taskTitle}
                onChange={(event) => setTaskTitle(event.target.value)}
                placeholder="New task title"
                className="rounded-xl border border-[#e3ddd5] bg-white px-4 py-3 text-sm"
              />
              <textarea
                value={taskDescription}
                onChange={(event) => setTaskDescription(event.target.value)}
                placeholder="Optional description"
                rows={2}
                className="rounded-xl border border-[#e3ddd5] bg-white px-4 py-3 text-sm"
              />
              {taskError ? (
                <p className="rounded-lg bg-red-50 px-4 py-2 text-sm text-red-700">
                  {taskError}
                </p>
              ) : null}
              <button
                type="submit"
                className="rounded-full bg-[#ef7a4d] px-5 py-2 text-sm font-semibold text-white hover:bg-[#d85f32]"
              >
                Add task
              </button>
            </form>

            <div className="mt-6 space-y-3">
              {isLoadingTasks ? (
                <p className="text-sm text-[#6d6a63]">Loading tasks...</p>
              ) : tasks.length === 0 ? (
                <p className="text-sm text-[#6d6a63]">No tasks yet.</p>
              ) : null}
              {tasks.map((task) => (
                <div
                  key={task._id}
                  className="rounded-2xl border border-[#f0e8dd] bg-white p-4"
                >
                  {editingId === task._id ? (
                    <div className="space-y-3">
                      <input
                        value={editTitle}
                        onChange={(event) => setEditTitle(event.target.value)}
                        className="w-full rounded-xl border border-[#e3ddd5] px-3 py-2 text-sm"
                      />
                      <textarea
                        value={editDescription}
                        onChange={(event) => setEditDescription(event.target.value)}
                        rows={2}
                        className="w-full rounded-xl border border-[#e3ddd5] px-3 py-2 text-sm"
                      />
                      <div className="flex flex-wrap gap-2">
                        <button
                          type="button"
                          onClick={submitEdit}
                          className="rounded-full bg-[#1d1d1b] px-4 py-2 text-xs font-semibold text-white"
                        >
                          Save
                        </button>
                        <button
                          type="button"
                          onClick={() => setEditingId(null)}
                          className="rounded-full border border-[#1d1d1b] px-4 py-2 text-xs font-semibold"
                        >
                          Cancel
                        </button>
                      </div>
                    </div>
                  ) : (
                    <div className="flex flex-wrap items-start justify-between gap-4">
                      <div>
                        <p className="text-sm font-semibold">{task.title}</p>
                        {task.description ? (
                          <p className="text-xs text-[#6d6a63]">
                            {task.description}
                          </p>
                        ) : null}
                      </div>
                      <div className="flex flex-wrap gap-2">
                        <button
                          onClick={() => handleToggle(task)}
                          className={`rounded-full px-4 py-2 text-xs font-semibold ${
                            task.completed
                              ? "bg-[#1d1d1b] text-white"
                              : "border border-[#1d1d1b]"
                          }`}
                        >
                          {task.completed ? "Completed" : "Mark done"}
                        </button>
                        <button
                          onClick={() => startEdit(task)}
                          className="rounded-full border border-[#e3ddd5] px-4 py-2 text-xs font-semibold"
                        >
                          Edit
                        </button>
                        <button
                          onClick={() => handleDelete(task._id)}
                          className="rounded-full border border-red-200 px-4 py-2 text-xs font-semibold text-red-600"
                        >
                          Delete
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
