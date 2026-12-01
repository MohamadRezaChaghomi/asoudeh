'use client';

import { useEffect, useRef, useState, type ReactNode } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  BadgeDollarSign,
  ChartNoAxesCombined,
  CircleUserRound,
  HandCoins,
  LayoutDashboard,
  Menu,
  PiggyBank,
  Settings,
  Volume2,
  VolumeX,
  UsersRound,
  WalletCards,
  X,
} from 'lucide-react';
import { BrandLogo } from '@/components/brand/BrandLogo';
import { AssistantWidget } from '@/components/assistant/AssistantWidget';
import { ThemeToggle } from '@/components/ui/ThemeToggle';
import { rememberPublicReturnPath } from '@/lib/auth/sessionHint';
import { cn } from '@/lib/utils/cn';

const navigation = [
  { href: '/dashboard', label: 'نمای کلی', icon: LayoutDashboard },
  { href: '/transactions', label: 'تراکنش‌ها', icon: WalletCards },
  { href: '/categories', label: 'دسته‌ها', icon: BadgeDollarSign },
  { href: '/budgets', label: 'بودجه‌ها', icon: PiggyBank },
  { href: '/reminders', label: 'یادآورها', icon: HandCoins },
  { href: '/reports', label: 'گزارش‌ها', icon: ChartNoAxesCombined },
  { href: '/caregiver', label: 'همراهان', icon: UsersRound },
  { href: '/settings', label: 'تنظیمات', icon: Settings },
];

export function AppShell({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [isMobileNavigationOpen, setIsMobileNavigationOpen] = useState(false);
  const [speechMessage, setSpeechMessage] = useState('');
  const mobileMenuButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    setIsMobileNavigationOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!isMobileNavigationOpen) return;

    const navigation = document.getElementById('mobile-navigation');
    const getFocusable = () =>
      navigation?.querySelectorAll<HTMLElement>('a[href], button:not([disabled])');
    getFocusable()?.[0]?.focus();

    function manageNavigationKeys(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        event.preventDefault();
        setIsMobileNavigationOpen(false);
        mobileMenuButtonRef.current?.focus();
        return;
      }
      if (event.key !== 'Tab') return;

      const focusable = getFocusable();
      if (!focusable?.length) {
        event.preventDefault();
        return;
      }
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }

    window.addEventListener('keydown', manageNavigationKeys);
    return () => window.removeEventListener('keydown', manageNavigationKeys);
  }, [isMobileNavigationOpen]);

  useEffect(() => {
    if (!('speechSynthesis' in window)) return;
    window.speechSynthesis.cancel();
    setIsSpeaking(false);
    setSpeechMessage('');
    return () => window.speechSynthesis.cancel();
  }, [pathname]);

  function togglePageSpeech() {
    if (!('speechSynthesis' in window) || typeof SpeechSynthesisUtterance === 'undefined') {
      setSpeechMessage('خواندن صوتی در این مرورگر پشتیبانی نمی‌شود؛ از صفحه‌خوان سیستم استفاده کنید.');
      return;
    }

    if (isSpeaking) {
      window.speechSynthesis.cancel();
      setIsSpeaking(false);
      setSpeechMessage('خواندن متن متوقف شد.');
      return;
    }

    const voice = window.speechSynthesis
      .getVoices()
      .find(({ lang }) => /^fa(?:-|$)/i.test(lang));
    if (!voice) {
      setSpeechMessage('صدای فارسی در مرورگر یا سیستم شما در دسترس نیست.');
      return;
    }

    const text = document.querySelector<HTMLElement>('.app-content')?.innerText.trim();
    if (!text) {
      setSpeechMessage('متنی برای خواندن در این صفحه پیدا نشد.');
      return;
    }

    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = voice.lang || 'fa-IR';
    utterance.voice = voice;
    utterance.onend = () => {
      setIsSpeaking(false);
      setSpeechMessage('خواندن متن صفحه تمام شد.');
    };
    utterance.onerror = () => {
      setIsSpeaking(false);
      setSpeechMessage('خواندن متن ممکن نشد؛ از صفحه‌خوان سیستم استفاده کنید.');
    };

    try {
      window.speechSynthesis.cancel();
      window.speechSynthesis.speak(utterance);
    } catch {
      setSpeechMessage('خواندن متن ممکن نشد؛ از صفحه‌خوان سیستم استفاده کنید.');
      return;
    }
    setIsSpeaking(true);
    setSpeechMessage('خواندن متن صفحه آغاز شد.');
  }

  return (
    <div className="app-shell">
      <aside className="app-sidebar" aria-label="ناوبری اصلی">
        <div className="sidebar-brand">
          <Link className="app-brand brand-link" href="/dashboard" aria-label="آسوده، نمای کلی">
            <BrandLogo alt="" showWordmark size="sidebar" />
          </Link>
        </div>

        <p className="sidebar-eyebrow">منوی اصلی</p>
        <nav className="sidebar-nav">
          {navigation.map(({ href, label, icon: Icon }) => {
            const active = pathname === href || pathname.startsWith(`${href}/`);
            return (
              <Link
                aria-current={active ? 'page' : undefined}
                className={cn('sidebar-link', active && 'is-active')}
                href={href}
                key={href}
              >
                <Icon aria-hidden="true" size={19} strokeWidth={1.8} />
                <span>{label}</span>
              </Link>
            );
          })}
        </nav>
        <nav aria-label="راهنمای آسوده" className="sidebar-public-links">
          <Link href="/guide" onClick={() => rememberPublicReturnPath(pathname)}>
            راهنمای استفاده
          </Link>
          <Link href="/faq" onClick={() => rememberPublicReturnPath(pathname)}>
            سؤالات متداول
          </Link>
          <Link href="/about" onClick={() => rememberPublicReturnPath(pathname)}>
            درباره آسوده
          </Link>
        </nav>

        <div className="sidebar-note">
          <CircleUserRound aria-hidden="true" className="sidebar-note-icon" size={18} />
          <p>اطلاعات مالی شما خصوصی و فقط در اختیار خودتان است.</p>
        </div>
      </aside>

      <div className="app-workspace">
        <header className="app-topbar">
          <div className="topbar-heading">
            <div className="topbar-context">
              <span className="topbar-kicker">فضای شخصی</span>
              <span className="topbar-divider" aria-hidden="true" />
              <span className="topbar-current">
                {navigation.find(({ href }) => pathname === href || pathname.startsWith(`${href}/`))
                  ?.label ?? 'آسوده'}
              </span>
            </div>
            <Link
              aria-label="آسوده، نمای کلی"
              className="app-topbar-brand brand-link"
              href="/dashboard"
            >
              <BrandLogo alt="" showWordmark size="mobile" />
            </Link>
          </div>
          <ThemeToggle />
          <button
            aria-describedby="page-reader-help"
            aria-pressed={isSpeaking}
            className="theme-toggle"
            onClick={togglePageSpeech}
            type="button"
          >
            {isSpeaking ? (
              <VolumeX aria-hidden="true" size={18} />
            ) : (
              <Volume2 aria-hidden="true" size={18} />
            )}
            <span>{isSpeaking ? 'توقف خواندن' : 'خواندن متن صفحه'}</span>
          </button>
          <button
            aria-controls="mobile-navigation"
            aria-expanded={isMobileNavigationOpen}
            aria-label={isMobileNavigationOpen ? 'بستن ناوبری' : 'بازکردن ناوبری'}
            className="mobile-menu-toggle"
            onClick={() => setIsMobileNavigationOpen((open) => !open)}
            ref={mobileMenuButtonRef}
            type="button"
          >
            {isMobileNavigationOpen ? <X aria-hidden="true" size={19} /> : <Menu aria-hidden="true" size={19} />}
          </button>
          <p className="sr-only" id="page-reader-status" aria-atomic="true" aria-live="polite">
            {speechMessage}
          </p>
          <span className="sr-only" id="page-reader-help">
            متن قابل مشاهده با صدای فارسی سیستم خوانده می‌شود؛ اگر از صفحه‌خوان استفاده می‌کنید،
            هم‌زمانی گفتار ممکن است باعث دوبارخوانی شود.
          </span>
        </header>

        <div className="app-content" dir="rtl">{children}</div>
      </div>

      {isMobileNavigationOpen && (
        <button
          aria-label="بستن ناوبری"
          className="mobile-nav-backdrop"
          onClick={() => {
            setIsMobileNavigationOpen(false);
            mobileMenuButtonRef.current?.focus();
          }}
          type="button"
        />
      )}

      <nav
        aria-hidden={!isMobileNavigationOpen}
        aria-label="ناوبری اصلی"
        className={cn('mobile-nav', isMobileNavigationOpen && 'is-open')}
        hidden={!isMobileNavigationOpen}
        id="mobile-navigation"
      >
        {navigation.map(({ href, label, icon: Icon }) => {
          const active = pathname === href || pathname.startsWith(`${href}/`);
          return (
            <Link
              aria-current={active ? 'page' : undefined}
              className={cn('mobile-nav-link', active && 'is-active')}
              href={href}
              key={href}
            >
              <Icon aria-hidden="true" size={20} strokeWidth={1.8} />
              <span>{label}</span>
            </Link>
          );
        })}
        <Link
          className="mobile-nav-link mobile-nav-public-link"
          href="/guide"
          onClick={() => rememberPublicReturnPath(pathname)}
        >
          <span>راهنمای استفاده</span>
        </Link>
        <Link
          className="mobile-nav-link mobile-nav-public-link"
          href="/faq"
          onClick={() => rememberPublicReturnPath(pathname)}
        >
          <span>سؤالات متداول</span>
        </Link>
      </nav>
      <AssistantWidget />
    </div>
  );
}
