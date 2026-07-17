import Link from "next/link";

export function Navbar() {
  return (
    <nav className="border-b bg-gray-800">
      <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-4">
        <Link href="/" className="font-bold text-white">
          OTI Dashboard
        </Link>
        <div className="flex gap-4 text-sm text-white">
          <Link href="/" className="hover:text-gray-300">Home</Link>
          <Link href="/dashboard" className="hover:text-gray-300">Dashboard</Link>
          <Link href="/notes" className="hover:text-gray-300">Notes</Link>
        </div>
      </div>
    </nav>
  );
}