import React, { useEffect } from 'react';
import {
  Calculator,
  CheckCircle2,
  Image as ImageIcon,
  LayoutGrid,
  Menu,
  PanelLeftClose,
  PanelLeftOpen,
  Plus,
  Search,
  Trash2,
  Users,
  Wallet,
  X,
} from 'lucide-react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { BrandLockup } from './BrandMark';

interface NavbarProps {
  collapsed: boolean;
  onToggleCollapse: () => void;
  mobileOpen: boolean;
  setMobileOpen: React.Dispatch<React.SetStateAction<boolean>>;
}

export const Navbar: React.FC<NavbarProps> = ({
  collapsed,
  onToggleCollapse,
  mobileOpen,
  setMobileOpen,
}) => {
  const {
    role,
    selectedCitySlug,
    userPhone,
    credits,
    openAuthModal,
    logout,
    openSearch,
    briefs,
    deleteBrief,
  } = useApp();
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  const navItems =
    role === 'homeowner'
      ? [
          {
            id: 'designs',
            label: 'Designs',
            sub: 'Inspiration · room visualiser',
            to: location.pathname === '/' ? '/design-ideas' : '/',
            matchPrefix: ['/design-ideas'],
            isHomeExact: true,
            icon: ImageIcon,
          },
          {
            id: 'designers',
            label: 'Designers',
            sub: 'Find · compare · book',
            to: `/designers/${selectedCitySlug}`,
            matchPrefix: ['/designers'],
            icon: Users,
          },
          {
            id: 'estimates',
            label: 'Estimates',
            sub: 'Cost breakdown & AI',
            to: '/ai-interior-design',
            matchPrefix: ['/ai-interior-design', '/interior-cost-index'],
            icon: Calculator,
          },
          {
            id: 'bookings',
            label: 'Bookings',
            sub: 'Quotes, meetings and booking',
            to: '/form/compare-quotes',
            matchPrefix: ['/form/compare-quotes', '/book-visit', '/how-it-works', '/projects'],
            icon: LayoutGrid,
          },
        ]
      : [
          {
            id: 'leads',
            label: 'Matched Leads',
            sub: 'Pre-scoped homeowner briefs',
            to: '/guide/designer-leads',
            matchPrefix: ['/guide/designer-leads'],
            icon: Users,
          },
          {
            id: 'boq',
            label: 'AI Quotes & BOQ',
            sub: 'Room-wise rate card builder',
            to: '/guide/ai-quotes',
            matchPrefix: ['/guide/ai-quotes'],
            icon: Calculator,
          },
          {
            id: 'workspace',
            label: 'Studio Cockpit',
            sub: 'Sites, team & approvals',
            to: '/guide/studio-workspace',
            matchPrefix: ['/guide/studio-workspace', '/guide/designer-milestones'],
            icon: LayoutGrid,
          },
          {
            id: 'qc',
            label: 'Material QC',
            sub: '8 categories · 60+ brands',
            to: '/guide/designer-quality',
            matchPrefix: ['/guide/designer-quality', '/designer/register'],
            icon: ImageIcon,
          },
        ];

  const renderSidebarBody = (isMobile = false) => (
    <div className="flex flex-col h-full w-[252px] bg-[#FFFFFF] border-r border-[#EAE8E3] select-none">
      {/* Brand header */}
      <div className="flex items-center justify-between px-4 pt-4 pb-3 gap-2">
        <div className="min-w-0 flex-1">
          <BrandLockup
            onClick={() => {
              navigate('/');
              setMobileOpen(false);
            }}
          />
        </div>
        <button
          type="button"
          onClick={() => {
            if (isMobile) setMobileOpen(false);
            else onToggleCollapse();
          }}
          title="Toggle sidebar"
          aria-label="Toggle sidebar"
          className="p-1.5 rounded-lg text-[#6E6A64] hover:text-[#161616] hover:bg-[#F4F4F2] transition-colors cursor-pointer shrink-0"
        >
          {isMobile ? (
            <X className="w-4 h-4" />
          ) : (
            <PanelLeftClose className="w-4 h-4" />
          )}
        </button>
      </div>

      {/* New Project */}
      <div className="px-3.5 pb-2.5">
        <Link
          to={role === 'homeowner' ? '/ai-interior-design' : '/designer/register'}
          onClick={() => setMobileOpen(false)}
          className="w-full flex items-center gap-2 px-3.5 py-2.5 rounded-full border border-[#E5E2DC] bg-white hover:bg-[#FAF9F7] hover:border-[#D6D1C9] text-[13px] font-medium text-[#161616] transition-all cursor-pointer shadow-[0_1px_2px_rgba(0,0,0,0.03)]"
        >
          <Plus className="w-4 h-4 text-[#57534E]" />
          <span>{role === 'homeowner' ? 'New project' : 'List studio free'}</span>
        </Link>
      </div>

      {/* Search trigger */}
      <div className="px-3.5 pb-3">
        <button
          type="button"
          onClick={() => {
            setMobileOpen(false);
            openSearch();
          }}
          className="w-full flex items-center justify-between px-3 py-2 rounded-xl text-[13px] text-[#78716C] hover:bg-[#F7F6F3] transition-colors cursor-pointer"
        >
          <span className="flex items-center gap-2">
            <Search className="w-3.5 h-3.5 text-[#8A847D]" />
            <span>Search...</span>
          </span>
          <kbd className="font-mono-label text-[10px] px-1.5 py-0.5 rounded bg-[#F4F4F2] border border-[#E5E2DC] text-[#78716C]">
            ⌘ K
          </kbd>
        </button>
      </div>

      {/* Main Nav */}
      <nav className="px-2.5 space-y-1" aria-label="Primary">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive =
            (item.isHomeExact && location.pathname === '/') ||
            item.matchPrefix.some((p) => location.pathname.startsWith(p));
          return (
            <Link
              key={item.id}
              to={item.to}
              onClick={() => setMobileOpen(false)}
              className={`w-full flex items-start gap-3 px-3 py-2.5 rounded-xl text-left transition-colors ${
                isActive
                  ? 'bg-[#EFEFED] text-[#161616]'
                  : 'text-[#3D3A36] hover:bg-[#F7F6F3]'
              }`}
            >
              <Icon
                className={`w-[17px] h-[17px] mt-0.5 shrink-0 ${
                  isActive ? 'text-[#161616]' : 'text-[#6E6A64]'
                }`}
              />
              <div className="min-w-0 leading-tight">
                <div className="text-[13px] font-medium text-[#161616]">
                  {item.label}
                </div>
                <div className="text-[11px] text-[#78716C] mt-0.5 truncate">
                  {item.sub}
                </div>
              </div>
            </Link>
          );
        })}
      </nav>

      {/* Saved projects container */}
      <div className="flex-1 px-3.5 py-4 min-h-0 flex flex-col">
        {briefs.length === 0 ? (
          <div className="flex-1 rounded-2xl border border-[#EAE8E3] bg-[#FDFCFB] flex items-center justify-center px-5 text-center">
            <p className="text-[12px] leading-relaxed text-[#8A847D]">
              Your projects
              <br />
              will appear here
            </p>
          </div>
        ) : (
          <div className="flex-1 rounded-2xl border border-[#EAE8E3] bg-[#FDFCFB] p-2.5 overflow-y-auto space-y-1.5">
            <div className="font-mono-label text-[10px] uppercase tracking-wider text-[#8A847D] px-1.5 pb-1">
              Your projects ({briefs.length})
            </div>
            {briefs.map((proj) => (
              <div
                key={proj.id}
                className="group flex items-center justify-between gap-1.5 px-2.5 py-2 rounded-xl bg-white border border-[#EAE8E3] hover:border-[#C8543A]/40 transition-colors"
              >
                <button
                  type="button"
                  onClick={() => {
                    navigate('/projects');
                    setMobileOpen(false);
                  }}
                  className="min-w-0 flex-1 text-left cursor-pointer"
                >
                  <div className="text-[12px] font-medium text-[#161616] truncate">
                    {proj.projectName}
                  </div>
                  <div className="text-[10.5px] text-[#78716C] truncate">
                    {proj.budgetRangeLakhs} · {proj.city}
                  </div>
                </button>
                <button
                  type="button"
                  onClick={() => deleteBrief(proj.id)}
                  title="Remove project"
                  aria-label="Remove project"
                  className="opacity-0 group-hover:opacity-100 p-1 text-[#9A948C] hover:text-[#C8543A] transition-opacity cursor-pointer"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Bottom auth block */}
      <div className="px-3.5 pb-4 pt-1">
        {userPhone ? (
          <div className="rounded-xl border border-[#EAE8E3] bg-[#FAF9F7] px-3 py-2.5 flex items-center justify-between gap-2">
            <div className="min-w-0">
              <div className="flex items-center gap-1.5 text-[12px] font-medium text-[#161616]">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#15803D] shrink-0" />
                <span className="truncate">+91 {userPhone}</span>
              </div>
              <div className="text-[10.5px] text-[#78716C] flex items-center gap-1 mt-0.5">
                <Wallet className="w-3 h-3 text-[#C8543A]" />
                <span>₹{credits} AI credit · Synced</span>
              </div>
            </div>
            <button
              type="button"
              onClick={logout}
              className="text-[11px] font-medium text-[#C8543A] hover:underline cursor-pointer shrink-0"
            >
              Sign out
            </button>
          </div>
        ) : (
          <>
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                openAuthModal('Sign in to sync your designs across devices', 'login');
              }}
              className="w-full py-2.5 px-4 rounded-xl bg-[#C8543A] hover:bg-[#B2452D] text-white text-[13px] font-semibold transition-colors cursor-pointer shadow-xs"
            >
              Log in
            </button>
            <p className="text-[11px] leading-snug text-[#78716C] text-center mt-2.5 px-2">
              Sign in to sync your designs across devices
            </p>
          </>
        )}
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop persistent sidebar */}
      {!collapsed && (
        <aside className="hidden lg:block shrink-0 h-screen sticky top-0 z-30 no-print">
          {renderSidebarBody(false)}
        </aside>
      )}

      {/* Desktop collapsed floating restore button */}
      {collapsed && (
        <button
          type="button"
          onClick={onToggleCollapse}
          title="Expand sidebar"
          aria-label="Expand sidebar"
          className="hidden lg:flex fixed top-4 left-4 z-40 items-center justify-center w-9 h-9 rounded-xl bg-white border border-[#EAE8E3] shadow-sm text-[#57534E] hover:text-[#161616] hover:bg-[#FAF9F7] transition-colors cursor-pointer no-print"
        >
          <PanelLeftOpen className="w-4 h-4" />
        </button>
      )}

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex no-print">
          <div
            className="fixed inset-0 bg-black/40 backdrop-blur-[2px]"
            onClick={() => setMobileOpen(false)}
          />
          <div className="relative z-10 h-full">{renderSidebarBody(true)}</div>
        </div>
      )}
    </>
  );
};

export const TopHeader: React.FC<{ onOpenMobileMenu: () => void }> = ({
  onOpenMobileMenu,
}) => {
  const { userPhone, credits, openAuthModal } = useApp();
  const navigate = useNavigate();

  return (
    <header className="sticky top-0 z-20 bg-white/90 backdrop-blur-md border-b border-[#EAE8E3]/80 no-print">
      <div className="max-w-[1160px] mx-auto px-3.5 sm:px-10 lg:px-14 h-[60px] sm:h-[62px] flex items-center justify-between gap-2 sm:gap-4">
        <div className="flex items-center gap-2 sm:gap-3 min-w-0">
          <button
            type="button"
            onClick={onOpenMobileMenu}
            aria-label="Open navigation menu"
            className="lg:hidden p-1.5 -ml-1 rounded-lg text-[#3D3A36] hover:bg-[#F4F4F2] cursor-pointer shrink-0"
          >
            <Menu className="w-5 h-5" />
          </button>
          <BrandLockup compact onClick={() => navigate('/')} />
        </div>

        <div className="flex items-center gap-1.5 sm:gap-2.5 shrink-0">
          {userPhone ? (
            <button
              type="button"
              onClick={() => navigate('/projects')}
              className="px-3 sm:px-4 py-1 sm:py-1.5 rounded-full bg-[#FAF9F7] border border-[#E5E2DC] text-[12px] sm:text-[13px] font-medium text-[#161616] cursor-pointer"
            >
              ₹{credits} · +91 {userPhone}
            </button>
          ) : (
            <>
              <button
                type="button"
                onClick={() => openAuthModal(undefined, 'login')}
                className="px-3 sm:px-4 py-1 sm:py-1.5 rounded-full border border-[#D6D1C9] bg-white hover:bg-[#FAF9F7] text-[12px] sm:text-[13px] font-medium text-[#161616] transition-colors cursor-pointer"
              >
                Log in
              </button>
              <button
                type="button"
                onClick={() => openAuthModal(undefined, 'signup')}
                className="px-3 sm:px-4 py-1 sm:py-1.5 rounded-full bg-[#161616] hover:bg-[#2C2A27] text-white text-[12px] sm:text-[13px] font-medium transition-colors cursor-pointer"
              >
                Sign up
              </button>
            </>
          )}
        </div>
      </div>
    </header>
  );
};
