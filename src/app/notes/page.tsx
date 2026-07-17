export default function NotesPage() {
  const notes = [
    { id: 1, title: "Belajar Next.js", content: "Pahami routing dan layout" },
    { id: 2, title: "Tugas 1", content: "Selesaikan assignment UI & routing" },
  ];

  return (
    <main className="min-h-screen bg-gray-100 p-6">
      <div className="mx-auto max-w-5xl">
        <h1 className="text-2xl font-bold mb-4">Notes</h1>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {notes.map((note) => (
            <div key={note.id} className="rounded-xl bg-white p-4 shadow">
              <h2 className="text-lg font-semibold">{note.title}</h2>
              <p className="text-gray-600">{note.content}</p>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}