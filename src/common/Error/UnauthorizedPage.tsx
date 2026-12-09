import { Link, useNavigate } from 'react-router-dom';
import { ShieldAlert, ArrowLeft, Home } from 'lucide-react';

export const UnauthorizedPage = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#F7F6F0] px-6">
      <div className="max-w-md w-full text-center">
        <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-3xl bg-amber-100 text-amber-700">
          <ShieldAlert size={38} />
        </div>

        <p className="text-sm font-bold uppercase tracking-widest text-amber-700">
          Access Restricted
        </p>

        <h1 className="mt-3 text-3xl font-bold text-slate-900">
          You don't have permission
        </h1>

        <p className="mt-4 text-sm leading-6 text-slate-500">
          Your account doesn't have the required permissions to access this
          page. Contact your business administrator if you believe this is a
          mistake.
        </p>

        <div className="mt-8 flex justify-center gap-3">
          <button
            onClick={() => navigate(-1)}
            className="flex items-center gap-2 rounded-xl border border-slate-300 px-4 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-100"
          >
            <ArrowLeft size={16} />
            Go Back
          </button>

          <Link
            to="/"
            className="flex items-center gap-2 rounded-xl bg-slate-900 px-4 py-2.5 text-sm font-semibold text-white hover:bg-slate-800"
          >
            <Home size={16} />
            Home
          </Link>
        </div>
      </div>
    </div>
  );
};
