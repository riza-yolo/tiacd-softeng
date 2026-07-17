import Link from "next/link";

export default function HomePage() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-gray-100 px-4">
      <h1 className="text-4xl font-bold text-gray-800">OTI Academy</h1>
      <p className="mt-2 text-lg text-gray-600">Software Engineering</p>
      <p className="mt-4 text-center text-gray-500 max-w-md">
        Build your own productivity dashboard. Belajar membangun aplikasi web
        modern dari UI, API, database, authentication, hingga deployment.
      </p>
      <div className="mt-6 flex gap-4">
        <Link
          href="/dashboard"
          className="rounded bg-blue-600 px-4 py-2 text-white hover:bg-blue-700"
        >
          Open Dashboard
        </Link>
        <Link
          href="/notes"
          className="rounded bg-green-600 px-4 py-2 text-white hover:bg-green-700"
        >
          View Notes
        </Link>
      </div>
    </main>
  );
}