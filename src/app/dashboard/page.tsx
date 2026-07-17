export default function DashboardPage() {
  return (
    <main className="min-h-screen bg-gray-100 p-6">
      <div className="mx-auto max-w-5xl">
        <h1 className="text-2xl font-bold mb-4">Dashboard</h1>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          <div className="rounded-xl bg-white p-6 shadow">
            <h2 className="text-sm font-semibold text-gray-500">Total Notes</h2>
            <p className="text-3xl font-bold">12</p>
          </div>
          <div className="rounded-xl bg-white p-6 shadow">
            <h2 className="text-sm font-semibold text-gray-500">Tasks</h2>
            <p className="text-3xl font-bold">8</p>
          </div>
          <div className="rounded-xl bg-white p-6 shadow">
            <h2 className="text-sm font-semibold text-gray-500">Projects</h2>
            <p className="text-3xl font-bold">3</p>
          </div>
        </div>
      </div>
    </main>
  );
}