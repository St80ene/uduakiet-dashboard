import { UduaKietLogo } from '@/common/AppLogo';
import { useUnreadCount } from '@/hooks/useNotification.hook';
import { motion } from 'framer-motion';
import {
  TrendingUp,
  Package,
  AlertCircle,
  ShoppingCart,
  CheckCircle2,
  Activity,
} from 'lucide-react';

const ProductExperience = ({
  shouldReduceMotion,
  isAuthenticated,
}: {
  shouldReduceMotion: boolean | null;
  isAuthenticated: boolean;
}) => {
  const { data: unreadCount } = useUnreadCount(isAuthenticated);
  const chartData = [35, 50, 42, 68, 55, 75, 62, 88, 72, 94, 82, 100];

  return (
    <section className="relative hidden min-h-0 overflow-hidden lg:flex">
      <div className="absolute inset-0 bg-gradient-to-br from-[#030712] via-[#090d16] to-[#0f172a]" />

      <motion.div
        animate={
          shouldReduceMotion
            ? undefined
            : {
                x: [0, 40, 0],
                y: [0, -30, 0],
                scale: [1, 1.12, 1],
              }
        }
        transition={{
          duration: 14,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        className="absolute -left-32 -top-32 h-[500px] w-[500px] rounded-full bg-cyan-500/15 blur-[140px]"
      />

      <motion.div
        animate={
          shouldReduceMotion
            ? undefined
            : {
                x: [0, -35, 0],
                y: [0, 35, 0],
                scale: [1, 1.18, 1],
              }
        }
        transition={{
          duration: 16,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        className="absolute -bottom-32 right-0 h-[450px] w-[450px] rounded-full bg-indigo-600/15 blur-[140px]"
      />

      <div
        className="absolute inset-0 opacity-[0.05]"
        style={{
          backgroundImage:
            'linear-gradient(rgba(6, 182, 212, 0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(6, 182, 212, 0.5) 1px, transparent 1px)',
          backgroundSize: '40px 40px',
        }}
      />

      <div className="relative z-10 flex h-full w-full min-h-0 flex-col justify-between p-8 xl:p-12">
        {/* Logo */}
        <motion.div
          initial={shouldReduceMotion ? undefined : { opacity: 0, y: -10 }}
          animate={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="flex items-center gap-3"
        >
          <motion.div
            whileHover={
              shouldReduceMotion ? undefined : { rotate: 10, scale: 1.05 }
            }
            className="relative flex h-10 w-10 items-center justify-center rounded-xl border border-cyan-500/30 bg-cyan-500/10 text-cyan-400 shadow-[0_0_20px_rgba(6,182,212,0.3)] transition-colors"
          >
            <UduaKietLogo />
          </motion.div>
          <span className="text-xl font-bold tracking-wider text-white">
            UDUA<span className="text-cyan-400">KIET</span>
          </span>
        </motion.div>

        {/* Hero Content */}
        <div className="my-auto max-w-2xl py-8">
          <motion.div
            initial={
              shouldReduceMotion ? undefined : { opacity: 0, scale: 0.95 }
            }
            animate={shouldReduceMotion ? undefined : { opacity: 1, scale: 1 }}
            transition={{ duration: 0.45 }}
            className="mb-5 inline-flex items-center gap-2 rounded-full border border-cyan-500/20 bg-cyan-500/5 px-3.5 py-1 text-[11px] font-medium text-cyan-300 backdrop-blur-md"
          >
            <Activity
              size={unreadCount}
              className="animate-pulse text-cyan-400"
            />
            Live store tracking is active
          </motion.div>

          <motion.h2
            initial={shouldReduceMotion ? undefined : { opacity: 0, y: 15 }}
            animate={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.1 }}
            className="max-w-xl text-4xl font-extrabold leading-[1.08] tracking-tight text-white xl:text-5xl"
          >
            Manage your stock.
            <br />
            <span className="bg-gradient-to-r from-cyan-400 via-teal-300 to-indigo-400 bg-clip-text text-transparent">
              Without the headache.
            </span>
          </motion.h2>

          <motion.p
            initial={shouldReduceMotion ? undefined : { opacity: 0, y: 10 }}
            animate={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="mt-5 max-w-lg text-sm leading-6 text-slate-400 xl:text-base"
          >
            Keep track of items, catch low stock before it runs out, and easily
            manage customer orders all in one place.
          </motion.p>

          {/* Preview Card */}
          <motion.div
            initial={shouldReduceMotion ? undefined : { opacity: 0, y: 25 }}
            animate={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.3 }}
            whileHover={
              shouldReduceMotion
                ? undefined
                : { y: -6, transition: { duration: 0.3 } }
            }
            className="group relative mt-7 max-w-xl cursor-default"
          >
            <div className="absolute -inset-0.5 rounded-3xl bg-gradient-to-r from-cyan-500/30 to-indigo-500/30 opacity-40 blur-xl transition duration-500 group-hover:opacity-100" />

            <div className="relative rounded-2xl border border-white/10 bg-slate-900/60 p-4 shadow-2xl backdrop-blur-2xl transition-all duration-300 group-hover:border-cyan-500/30">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-[9px] font-medium tracking-widest text-cyan-400">
                    STORE OVERVIEW
                  </p>
                  <p className="mt-0.5 text-xs font-semibold text-white">
                    Today's Summary
                  </p>
                </div>
                <span className="flex items-center gap-1 rounded-md border border-cyan-500/20 bg-cyan-500/10 px-2 py-1 text-[10px] text-cyan-300 transition group-hover:bg-cyan-500/20">
                  Live <TrendingUp size={11} />
                </span>
              </div>

              {/* Metrics */}
              <div className="mt-4 grid grid-cols-3 gap-2">
                <motion.div
                  whileHover={
                    shouldReduceMotion ? undefined : { scale: 1.02, y: -2 }
                  }
                  className="rounded-xl border border-white/5 bg-black/40 p-3 transition-colors hover:border-cyan-500/20 hover:bg-white/[0.04]"
                >
                  <div className="flex items-center justify-between text-slate-400">
                    <span className="text-[9px]">Products</span>
                    <Package size={13} className="text-cyan-400" />
                  </div>
                  <p className="mt-1 text-lg font-bold text-white">1,248</p>
                </motion.div>

                <motion.div
                  whileHover={
                    shouldReduceMotion ? undefined : { scale: 1.02, y: -2 }
                  }
                  className="rounded-xl border border-white/5 bg-black/40 p-3 transition-colors hover:border-amber-500/20 hover:bg-white/[0.04]"
                >
                  <div className="flex items-center justify-between text-slate-400">
                    <span className="text-[9px]">Low Stock</span>
                    <AlertCircle size={13} className="text-amber-400" />
                  </div>
                  <p className="mt-1 text-lg font-bold text-amber-400">12</p>
                </motion.div>

                <motion.div
                  whileHover={
                    shouldReduceMotion ? undefined : { scale: 1.02, y: -2 }
                  }
                  className="rounded-xl border border-white/5 bg-black/40 p-3 transition-colors hover:border-emerald-500/20 hover:bg-white/[0.04]"
                >
                  <div className="flex items-center justify-between text-slate-400">
                    <span className="text-[9px]">Orders</span>
                    <ShoppingCart size={13} className="text-emerald-400" />
                  </div>
                  <p className="mt-1 text-lg font-bold text-white">84</p>
                </motion.div>
              </div>

              {/* Chart Graph */}
              <div className="mt-4">
                <div className="mb-2 flex items-center justify-between text-[9px] text-slate-400">
                  <span>SALES & STOCK ACTIVITY</span>
                  <span className="text-cyan-400">+12.4% this week</span>
                </div>
                <div className="flex h-12 items-end gap-1.5">
                  {chartData.map((height, index) => (
                    <motion.div
                      key={index}
                      initial={shouldReduceMotion ? undefined : { height: 0 }}
                      animate={
                        shouldReduceMotion
                          ? undefined
                          : { height: `${height}%` }
                      }
                      transition={{
                        duration: 0.6,
                        delay: index * 0.03,
                        ease: 'easeOut',
                      }}
                      className="group/bar relative flex-1 h-full flex items-end"
                    >
                      <div className="w-full rounded-t bg-gradient-to-t from-cyan-500/40 to-cyan-300 transition-all duration-300 group-hover/bar:bg-cyan-200 group-hover/bar:shadow-[0_0_12px_rgba(6,182,212,0.6)]" />
                    </motion.div>
                  ))}
                </div>
              </div>

              <div className="mt-4 flex items-center justify-between border-t border-white/5 pt-3 text-[9px] text-slate-400">
                <div className="flex items-center gap-1.5 text-emerald-400">
                  <CheckCircle2 size={12} />
                  All systems running smoothly
                </div>
                <span>Just updated</span>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between text-[10px] text-slate-500">
          <p>© {new Date().getFullYear()} UduaKiet</p>
          <p>Made for growing businesses</p>
        </div>
      </div>
    </section>
  );
};

export default ProductExperience;
