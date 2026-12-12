import { Link } from 'react-router-dom';
import { SearchX, Home } from 'lucide-react';

export const NotFoundPage = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-[#F7F6F0] px-6">
      <div className="max-w-md w-full text-center">
        <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-3xl bg-slate-200 text-slate-700">
          <SearchX size={38} />
        </div>

        <h1 className="text-6xl font-black text-slate-900">404</h1>

        <h2 className="mt-3 text-xl font-bold text-slate-800">
          Page not found
        </h2>

        <p className="mt-4 text-sm leading-6 text-slate-500">
          The page you're looking for doesn't exist or may have been moved.
        </p>

        <Link
          to="/"
          className="mt-8 inline-flex items-center gap-2 rounded-xl bg-slate-900 px-5 py-3 text-sm font-semibold text-white hover:bg-slate-800"
        >
          <Home size={16} />
          Return to Dashboard
        </Link>
      </div>
    </div>
  );
};
