import { useEffect, useState } from 'react';
import { Outlet, useNavigate } from 'react-router-dom';
import { Sparkles, LogOut, X } from 'lucide-react';
import { ToastContainer } from 'react-toastify';
import { SideNav } from '../components/Nav/SideNav';
import { useAuth } from '@/services/auth/hooks/useAuth';
import { NotificationPanel } from '@/components/Notifications/NotificationPanel';
import NotificationBell from '@/components/Notifications/NotificationBell';
import { tokenStorage } from '@/services/auth/utils/token_storage.util';
import { socket } from '@/services/socket.io';
import { play_notification_sound } from '@/services/auth/utils/play_notification_sound';
import { getUnreadCount } from '@/services/notifications.service';
import { OfflineSyncManager } from '@/common/utils/OfflineSyncManager';

export default function AppLayout() {
  const [isNotificationOpen, setIsNotificationOpen] = useState<boolean>(false);
  // const [setIsAiModalOpen] = useState(false);
  const [isLoggingOut, setIsLoggingOut] = useState<boolean>(false);

  const [unreadCount, setUnreadCount] = useState<number>(0);

  const navigate = useNavigate();
  const { logout } = useAuth();

  const accessToken = tokenStorage.getAccessToken();

  const loadLatestCount = async (isMounted: boolean) => {
    try {
      if (isMounted) {
        const response = await getUnreadCount();

        if (response?.unread_count) {
          const unread_count = Number(response?.unread_count);

          setUnreadCount(unread_count);
        }
      }
    } catch (error) {
      console.error('Failed to fetch notification count:', error);
    }
  };

  useEffect(() => {
    if (!accessToken) socket.disconnect();

    socket.auth = { token: accessToken };

    socket.connect();

    return () => {
      socket.disconnect();
    };
  }, [accessToken]);

  useEffect(() => {
    let isMounted = true; // Prevents updating state if component unmounts mid-fetch

    // 1. Function to fetch the absolute latest count from the backend

    // Run immediately on mount

    async function fetchData() {
      await loadLatestCount(isMounted);
    }
    fetchData();

    // 2. Re-fetch from API whenever the tab becomes visible again
    const handleVisibilityChange = () => {
      if (document.visibilityState === 'visible') {
        loadLatestCount(isMounted);
      }
    };
    document.addEventListener('visibilitychange', handleVisibilityChange);

    // 3. Listen to live emitted events while the tab is actively open
    const handleNotificationEvent = ({
      unread_count,
    }: {
      unread_count: number;
    }) => {
      if (isMounted) {
        setUnreadCount(unread_count);
        play_notification_sound();
      }
    };
    socket.on('notification:new', handleNotificationEvent);

    // 4. Cleanup all listeners and flags on unmount
    return () => {
      isMounted = false;
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      socket.off('notification:new', handleNotificationEvent);
    };
  }, []); // Empty dependency array ensures listeners are only attached once

  const handleLogout = async () => {
    if (isLoggingOut) return;

    setIsLoggingOut(true);

    try {
      await logout();
      navigate('/login', { replace: true });
    } catch (error) {
      console.error('Logout failed:', error);
      setIsLoggingOut(false);
    }
  };

  return (
    <div className="flex h-screen bg-[#F7F6F0] text-slate-800 font-sans overflow-hidden antialiased">
      {/* 1. Navigation Sidebar */}
      <SideNav />
      <ToastContainer />

      {/* 2. Main Workspace Container */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden border-r border-slate-200/60">
        {/* Top Utility Bar */}
        <header className="flex items-center justify-between h-14 px-6 bg-[#F7F6F0] border-b border-slate-200/70 shrink-0 select-none">
          {/* Left Status & AI Copilot */}
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />

              <span className="text-xs font-bold text-slate-700">
                Live Inventory Sync
              </span>
            </div>

            <button
              // onClick={() => setIsAiModalOpen(true)}
              className="flex items-center gap-2 px-3 py-1 rounded-full bg-lime-300 hover:bg-lime-400 text-slate-900 border border-slate-900/10 text-xs font-bold transition-all shadow-2xs cursor-pointer"
            >
              <Sparkles className="w-3.5 h-3.5 text-slate-900" />
              <span>AI Copilot</span>
            </button>
          </div>

          {/* Right Header Controls */}
          <div className="flex items-center gap-2">
            {/* Activity & Notifications Trigger */}
            <button
              onClick={() => setIsNotificationOpen((previous) => !previous)}
              className={`
                relative flex items-center gap-2 px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer
                ${
                  isNotificationOpen
                    ? 'bg-slate-900 text-white shadow-sm'
                    : 'bg-white border border-slate-200/80 text-slate-700 hover:bg-[#EBEBE2]'
                }
              `}
              aria-label="Toggle Activity & Alerts Drawer"
              aria-expanded={isNotificationOpen}
            >
              {/* <span>Activity</span> */}

              <NotificationBell
                unreadCount={unreadCount}
                isNotificationOpen={isNotificationOpen}
              />
            </button>

            {/* Logout Button */}
            <button
              onClick={handleLogout}
              disabled={isLoggingOut}
              className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-white hover:bg-rose-50 text-slate-600 hover:text-rose-600 border border-slate-200/80 text-xs font-semibold transition-colors cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
              title="Logout Account"
            >
              <LogOut className="w-4 h-4" />

              <span className="hidden sm:inline">
                {isLoggingOut ? 'Logging out...' : 'Logout'}
              </span>
            </button>
          </div>
        </header>

        {/* Main Content Viewport */}
        <main className="flex-1 min-w-0 overflow-y-auto p-2">
          <div className="max-w-10xl mx-auto space-y-6">
            <OfflineSyncManager />
            <Outlet />
          </div>
        </main>
      </div>

      {/* 3. Slide-Out Activity Drawer */}
      <aside
        className={`
    fixed inset-y-0 right-0 z-50 w-80 bg-[#F7F6F0] border-l border-slate-200/80 shadow-2xl flex flex-col h-full
    transform transition-transform duration-300 ease-in-out
    xl:static xl:z-auto xl:shadow-none
    ${isNotificationOpen ? 'translate-x-0' : 'translate-x-full xl:hidden'}
  `}
      >
        {/* Header stays pinned at the top */}
        <div className="flex items-center justify-between p-6 pb-3 border-b border-slate-200/60 shrink-0">
          <div className="flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-emerald-600" />
            <h3 className="text-xs font-bold text-slate-900 uppercase tracking-wider">
              Activity & Alerts
            </h3>
          </div>

          <button
            onClick={() => setIsNotificationOpen(false)}
            className="p-1 rounded-lg hover:bg-slate-200/60 text-slate-500 hover:text-slate-800 transition-colors cursor-pointer"
            aria-label="Close activity drawer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Panel container takes remaining vertical height cleanly */}
        {isNotificationOpen && (
          <div className="flex-1 overflow-hidden p-6 pt-4">
            <NotificationPanel
              unreadCount={unreadCount}
              loadLatestCount={loadLatestCount}
            />
          </div>
        )}
      </aside>

      {/* 4. AI Copilot Modal */}
      {/* {isAiModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 backdrop-blur-xs p-4">
          <div className="w-full max-w-lg bg-[#F7F6F0] border border-slate-200 rounded-3xl p-6 shadow-2xl space-y-4 animate-in fade-in zoom-in-95 duration-150">
            <div className="flex items-center justify-between pb-2 border-b border-slate-200/60">
              <div className="flex items-center gap-2.5">
                <div className="p-2 rounded-xl bg-lime-300 text-slate-900">
                  <Puzzle className="w-4 h-4" />
                </div>

                <div>
                  <h3 className="text-sm font-bold text-slate-900">
                    AI Inventory Copilot
                  </h3>

                  <p className="text-[10px] text-slate-500">
                    Automated reordering & anomaly detection
                  </p>
                </div>
              </div>

              <button
                onClick={() => setIsAiModalOpen(false)}
                className="p-1.5 rounded-xl hover:bg-slate-200 text-slate-500 cursor-pointer"
                aria-label="Close AI Copilot"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-4 bg-white rounded-2xl border border-slate-200/80 space-y-2">
              <p className="text-xs font-medium text-slate-700">
                "3 products are approaching low stock thresholds. Would you like
                to generate purchase orders?"
              </p>

              <button className="flex items-center gap-2 px-3 py-1.5 bg-slate-900 text-white rounded-xl text-xs font-bold hover:bg-slate-800 transition-colors cursor-pointer">
                <span>Auto-generate PO</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      )} */}
    </div>
  );
}
