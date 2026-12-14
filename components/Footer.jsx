
export default function Footer() {
  return (
    <footer className="border-t border-slate-800 bg-slate-950 px-6 py-10">
      <div className="mx-auto max-w-6xl text-center">
        <h2 className="text-xl font-bold text-white">
          Revotech Global Technologies
        </h2>

        <p className="mt-2 text-sm text-gray-400">
          Innovative Digital Solutions for a Connected World.
        </p>

        <p className="mt-4 text-xs text-gray-500">
          © {new Date().getFullYear()} Revotech Global Technologies.
          All rights reserved.
        </p>
      </div>
    </footer>
  );
}
