import { useAuth } from '@/services/auth/hooks/useAuth';
import {
  AlertCircle,
  ArrowRight,
  Check,
  Eye,
  EyeOff,
  LockKeyhole,
  Mail,
  ShieldCheck,
  Box,
  X,
} from 'lucide-react';
import { type FormEvent, useState, useMemo } from 'react';
import { Navigate, useNavigate } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import SplashScreen from '@/common/SplashScreen';
import ProductExperience from './ProductExperience';
import { getDefaultRoute } from '@/services/auth/utils/getDefaultRoute';

const pageVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.05,
    },
  },
};

const itemVariants = {
  hidden: {
    opacity: 0,
    y: 16,
    scale: 0.98,
  },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.5,
      ease: [0.16, 1, 0.3, 1],
    },
  } as const,
};

export default function Login() {
  const navigate = useNavigate();
  const shouldReduceMotion = useReducedMotion();
  const { login, isAuthenticated, isLoading, user } = useAuth();

  // For testing purposes, you can use the following credentials to log in:
  /**
   * superadmin.ohs@uduakiet.com,
   * admin.ohs@uduakiet.com,
   * manager.ohs@uduakiet.com,
   * cashier.ohs@uduakiet.com,
   * Test@123!#
   */
  const [email, setEmail] = useState('manager.ohs@uduakiet.com');
  const [password, setPassword] = useState('Test@123!#');
  const [showPassword, setShowPassword] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState('');

  // Password Validation Criteria Checks
  const criteria = useMemo(() => {
    return {
      length: password.length >= 8,
      uppercase: /[A-Z]/.test(password),
      lowercase: /[a-z]/.test(password),
      number: /[0-9]/.test(password),
      symbol: /[^A-Za-z0-9]/.test(password),
    };
  }, [password]);

  const passwordStrength = useMemo(() => {
    const passedCount = Object.values(criteria).filter(Boolean).length;
    if (passedCount === 5)
      return { label: 'Very Strong', color: 'bg-emerald-500 text-emerald-400' };
    if (passedCount >= 3)
      return { label: 'Good', color: 'bg-amber-500 text-amber-400' };
    return { label: 'Weak', color: 'bg-red-500 text-red-400' };
  }, [criteria]);

  if (isLoading) {
    return <SplashScreen />;
  }

  if (isAuthenticated) {
    const default_route = getDefaultRoute(user);

    return <Navigate to={default_route} replace />;
  }

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    setError('');
    setIsSubmitting(true);

    try {
      const { role } = await login(email, password);
      const default_route = getDefaultRoute({ role });
      navigate(default_route, { replace: true });
    } catch (error) {
      setError(
        error instanceof Error ? error.message : 'Invalid email or password',
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <main className="min-h-screen overflow-hidden bg-[#030712] text-slate-100">
      <div className="grid min-h-screen lg:h-screen lg:grid-cols-[1.15fr_0.85fr]">
        {/* =====================================================
            LEFT — PRODUCT EXPERIENCE
        ====================================================== */}

        <ProductExperience
          isAuthenticated={isAuthenticated}
          shouldReduceMotion={shouldReduceMotion}
        />
        {/* =====================================================
            RIGHT — LOGIN FORM
        ====================================================== */}
        <section className="flex min-h-screen items-center justify-center bg-[#050b14] px-5 py-8 sm:px-8 lg:h-screen lg:min-h-0">
          <motion.div
            variants={pageVariants}
            initial="hidden"
            animate="visible"
            className="w-full max-w-[400px] rounded-3xl border border-white/10 bg-slate-900/40 p-8 shadow-2xl backdrop-blur-xl"
          >
            {/* Mobile Logo */}
            <motion.div
              variants={itemVariants}
              className="mb-8 flex items-center gap-3 lg:hidden"
            >
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-cyan-500/10 text-cyan-400 border border-cyan-500/30">
                <Box size={18} />
              </div>
              <span className="text-xl font-bold text-white">Udua-Kiet</span>
            </motion.div>

            {/* Header */}
            <motion.div variants={itemVariants} className="mb-6">
              <p className="mb-2 text-[11px] font-bold tracking-[0.16em] text-cyan-400">
                WELCOME BACK
              </p>
              <h1 className="text-2xl font-bold tracking-tight text-white">
                Sign in to your account
              </h1>
              <p className="mt-1.5 text-sm text-slate-400">
                Enter your details to access your inventory and products.
              </p>
            </motion.div>

            {/* Error Message */}
            {error && (
              <motion.div
                initial={{ opacity: 0, height: 0, scale: 0.95 }}
                animate={{ opacity: 1, height: 'auto', scale: 1 }}
                exit={{ opacity: 0, height: 0 }}
                className="mb-5 flex gap-3 overflow-hidden rounded-xl border border-red-500/20 bg-red-500/10 p-3.5 text-red-400"
                role="alert"
              >
                <AlertCircle size={18} className="mt-0.5 shrink-0" />
                <div>
                  <p className="text-sm font-semibold">Unable to sign in</p>
                  <p className="mt-0.5 text-xs text-red-300">{error}</p>
                </div>
              </motion.div>
            )}

            {/* Form */}
            <motion.form
              variants={itemVariants}
              onSubmit={handleSubmit}
              className="space-y-4"
            >
              <motion.div variants={itemVariants}>
                <label
                  htmlFor="email"
                  className="mb-1.5 block text-xs font-medium text-slate-300"
                >
                  Email address
                </label>
                <div className="relative">
                  <Mail
                    size={17}
                    className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-500 transition-colors"
                  />
                  <input
                    id="email"
                    type="text"
                    value={email}
                    onChange={(event) => setEmail(event.target.value)}
                    placeholder="you@example.com"
                    required
                    className="h-11 w-full rounded-xl border border-white/10 bg-black/40 pl-10 pr-4 text-sm text-white placeholder-slate-600 shadow-inner outline-none transition-all duration-300 hover:border-white/20 focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/20"
                  />
                </div>
              </motion.div>

              <motion.div variants={itemVariants}>
                <div className="mb-1.5 flex items-center justify-between">
                  <label
                    htmlFor="password"
                    className="text-xs font-medium text-slate-300"
                  >
                    Password
                  </label>
                  <button
                    type="button"
                    onClick={() => {}}
                    className="text-xs text-cyan-400 transition hover:text-cyan-300 hover:underline"
                  >
                    Forgot password?
                  </button>
                </div>
                <div className="relative">
                  <LockKeyhole
                    size={17}
                    className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-500"
                  />
                  <input
                    id="password"
                    type={showPassword ? 'text' : 'password'}
                    value={password}
                    onChange={(event) => setPassword(event.target.value)}
                    placeholder="Enter your password"
                    required
                    autoComplete="current-password"
                    className="h-11 w-full rounded-xl border border-white/10 bg-black/40 pl-10 pr-12 text-sm text-white placeholder-slate-600 shadow-inner outline-none transition-all duration-300 hover:border-white/20 focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/20"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((current) => !current)}
                    aria-label={
                      showPassword ? 'Hide password' : 'Show password'
                    }
                    className="absolute right-0 top-0 flex h-11 w-11 cursor-pointer items-center justify-center text-slate-500 transition hover:text-slate-300"
                  >
                    {showPassword ? <EyeOff size={17} /> : <Eye size={17} />}
                  </button>
                </div>

                {/* Password Criteria Checklist */}
                {password.length > 0 && (
                  <motion.div
                    initial={{ opacity: 0, y: -4 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mt-3 rounded-xl border border-white/5 bg-black/30 p-3 space-y-2 text-xs"
                  >
                    <div className="flex justify-between items-center mb-1 pb-2 border-b border-white/5">
                      <span className="text-slate-400 text-[10px]">
                        Password strength:
                      </span>
                      <span
                        className={`font-semibold text-[10px] ${passwordStrength.color.split(' ')[1]}`}
                      >
                        {passwordStrength.label}
                      </span>
                    </div>

                    <ul className="grid grid-cols-1 gap-1.5 text-[11px]">
                      <li
                        className={`flex items-center gap-2 transition-colors ${criteria.length ? 'text-emerald-400' : 'text-slate-500'}`}
                      >
                        <span
                          className={`flex h-4 w-4 items-center justify-center rounded-full text-[10px] ${criteria.length ? 'bg-emerald-500/20 text-emerald-400' : 'bg-white/5 text-slate-500'}`}
                        >
                          {criteria.length ? (
                            <Check size={10} />
                          ) : (
                            <X size={10} />
                          )}
                        </span>
                        Minimum 8 characters
                      </li>
                      <li
                        className={`flex items-center gap-2 transition-colors ${criteria.uppercase ? 'text-emerald-400' : 'text-slate-500'}`}
                      >
                        <span
                          className={`flex h-4 w-4 items-center justify-center rounded-full text-[10px] ${criteria.uppercase ? 'bg-emerald-500/20 text-emerald-400' : 'bg-white/5 text-slate-500'}`}
                        >
                          {criteria.uppercase ? (
                            <Check size={10} />
                          ) : (
                            <X size={10} />
                          )}
                        </span>
                        At least one uppercase letter
                      </li>
                      <li
                        className={`flex items-center gap-2 transition-colors ${criteria.lowercase ? 'text-emerald-400' : 'text-slate-500'}`}
                      >
                        <span
                          className={`flex h-4 w-4 items-center justify-center rounded-full text-[10px] ${criteria.lowercase ? 'bg-emerald-500/20 text-emerald-400' : 'bg-white/5 text-slate-500'}`}
                        >
                          {criteria.lowercase ? (
                            <Check size={10} />
                          ) : (
                            <X size={10} />
                          )}
                        </span>
                        At least one lowercase letter
                      </li>
                      <li
                        className={`flex items-center gap-2 transition-colors ${criteria.number ? 'text-emerald-400' : 'text-slate-500'}`}
                      >
                        <span
                          className={`flex h-4 w-4 items-center justify-center rounded-full text-[10px] ${criteria.number ? 'bg-emerald-500/20 text-emerald-400' : 'bg-white/5 text-slate-500'}`}
                        >
                          {criteria.number ? (
                            <Check size={10} />
                          ) : (
                            <X size={10} />
                          )}
                        </span>
                        At least one number
                      </li>
                      <li
                        className={`flex items-center gap-2 transition-colors ${criteria.symbol ? 'text-emerald-400' : 'text-slate-500'}`}
                      >
                        <span
                          className={`flex h-4 w-4 items-center justify-center rounded-full text-[10px] ${criteria.symbol ? 'bg-emerald-500/20 text-emerald-400' : 'bg-white/5 text-slate-500'}`}
                        >
                          {criteria.symbol ? (
                            <Check size={10} />
                          ) : (
                            <X size={10} />
                          )}
                        </span>
                        At least one special character
                      </li>
                    </ul>
                  </motion.div>
                )}
              </motion.div>

              {/* Submit Button */}
              <motion.div variants={itemVariants}>
                <motion.button
                  type="submit"
                  disabled={isSubmitting}
                  whileHover={
                    isSubmitting || shouldReduceMotion
                      ? undefined
                      : {
                          scale: 1.015,
                          filter: 'brightness(1.05)',
                          transition: { duration: 0.2 },
                        }
                  }
                  whileTap={
                    isSubmitting || shouldReduceMotion
                      ? undefined
                      : { scale: 0.98 }
                  }
                  className="flex h-11 w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-cyan-500 to-indigo-600 text-sm font-semibold text-white shadow-lg shadow-cyan-500/20 transition-all focus:outline-none focus:ring-2 focus:ring-cyan-500/40 disabled:opacity-60"
                >
                  {isSubmitting ? (
                    <>
                      <motion.div
                        animate={
                          shouldReduceMotion ? undefined : { rotate: 360 }
                        }
                        transition={{
                          duration: 0.8,
                          repeat: Infinity,
                          ease: 'linear',
                        }}
                        className="h-4 w-4 rounded-full border-2 border-white/30 border-t-white"
                      />
                      Signing you in...
                    </>
                  ) : (
                    <>
                      Sign in
                      <motion.span
                        animate={
                          shouldReduceMotion ? undefined : { x: [0, 3, 0] }
                        }
                        transition={{
                          duration: 1.5,
                          repeat: Infinity,
                          ease: 'easeInOut',
                        }}
                      >
                        <ArrowRight size={16} />
                      </motion.span>
                    </>
                  )}
                </motion.button>
              </motion.div>
            </motion.form>

            {/* Security Badge */}
            <motion.div
              variants={itemVariants}
              className="mt-6 flex items-center justify-center gap-1.5 text-[10px] text-slate-500"
            >
              <ShieldCheck size={13} className="text-cyan-400" />
              Your connection is secure and private
            </motion.div>
          </motion.div>
        </section>
      </div>
    </main>
  );
}
