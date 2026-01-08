import Notes from "./Notes";

export default function Dashboard() {
  return (
    <div className="min-h-screen p-6 bg-gray-100">
      <h1 className="text-2xl font-bold mb-4">AI Notes & Productivity App</h1>
      <Notes />
    </div>
  );
}