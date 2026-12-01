'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useParams, useRouter } from 'next/navigation';
import axios from 'axios';
import {
  ArrowDownLeft,
  ArrowUpRight,
  CalendarDays,
  ChartNoAxesCombined,
  ShieldCheck,
  WalletCards,
} from 'lucide-react';
import { api } from '@/lib/api/client';
import { getApiErrorMessage } from '@/lib/api/errorMessage';
import {
  formatJalaliDate,
  formatJalaliMonth,
  getCurrentJalaliMonthKey,
} from '@/lib/jalaliDate';
import { TomanAmount } from '@/components/ui/TomanAmount';

type Permission = 'VIEW_SUMMARY' | 'VIEW_TRANSACTIONS' | 'VIEW_REPORTS';

const permissionLabels: Record<Permission, string> = {
  VIEW_SUMMARY: 'خلاصهٔ مالی',
  VIEW_TRANSACTIONS: 'تراکنش‌ها',
  VIEW_REPORTS: 'گزارش‌ها',
};

const demoNoteLabels: Record<string, string> = {
  'release-demo:monthly-income': 'واریز درآمد ماهانه',
  'release-demo:grocery-expense': 'خرید روزانه',
  'release-demo:pharmacy-expense': 'خرید دارو و درمان',
  'تراکنش آزمایشی انتشار': 'تراکنش نمونه',
};

function getCategoryLabel(categoryName: string): string {
  return categoryName.replace(/\s+آزمایشی$/, '');
}

function getTransactionNote(note: string): string {
  return demoNoteLabels[note] ?? (note.startsWith('release-demo:') ? 'تراکنش نمونه' : note);
}

function formatMonth(monthKey: string): string {
  try {
    const formattedMonth = formatJalaliMonth(monthKey);
    const match = /^([۰-۹]{4})\s+(.+)$/.exec(formattedMonth);
    return match ? `${match[2]} ${match[1]}` : formattedMonth;
  } catch (error) {
    if (error instanceof RangeError) return monthKey;
    throw error;
  }
}

interface AccessibleSenior {
  seniorId: string;
  seniorName: string;
  permissions: Permission[];
}

interface SeniorSummary {
  period: { monthKey: string };
  balance: {
    initialBalance: number;
    income: string;
    expenses: string;
    remaining: string;
  };
}

interface SeniorTransaction {
  id: string;
  type: 'income' | 'expense';
  amount: number;
  categoryName: string;
  date: string;
  note: string;
}

interface SeniorReport {
  monthKey: string;
  totals: { income: string; expenses: string; transactionCount: number };
  expensesByCategory: Array<{
    categoryId: string;
    categoryName: string;
    amount: string;
    sharePercentage: number;
  }>;
}

export default function CaregiverSeniorPage() {
  const { seniorId } = useParams<{ seniorId: string }>();
  const router = useRouter();
  const [senior, setSenior] = useState<AccessibleSenior>();
  const [summary, setSummary] = useState<SeniorSummary>();
  const [transactions, setTransactions] = useState<SeniorTransaction[]>([]);
  const [report, setReport] = useState<SeniorReport>();
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let active = true;
    async function load() {
      setLoading(true);
      setError('');
      try {
        const list = await api.get<{ success: true; data: { seniors: AccessibleSenior[] } }>(
          '/caregiver/seniors',
        );
        const allowedSenior = list.data.data.seniors.find((item) => item.seniorId === seniorId);
        if (!allowedSenior) {
          setError('دسترسی فعالی به این حساب ندارید.');
          return;
        }
        if (active) setSenior(allowedSenior);
        const requests: Promise<void>[] = [];
        if (allowedSenior.permissions.includes('VIEW_SUMMARY')) {
          requests.push(
            api.get<{ success: true; data: { summary: SeniorSummary } }>(
              `/caregiver/seniors/${seniorId}/summary`,
            ).then((response) => {
              if (active) setSummary(response.data.data.summary);
            }),
          );
        }
        if (allowedSenior.permissions.includes('VIEW_TRANSACTIONS')) {
          requests.push(
            api.get<{
              success: true;
              data: { transactions: SeniorTransaction[] };
            }>(`/caregiver/seniors/${seniorId}/transactions`, {
              params: { page: 1, pageSize: 20 },
            }).then((response) => {
              if (active) setTransactions(response.data.data.transactions);
            }),
          );
        }
        if (allowedSenior.permissions.includes('VIEW_REPORTS')) {
          requests.push(
            api.get<{ success: true; data: { report: SeniorReport } }>(
              `/caregiver/seniors/${seniorId}/reports/monthly`,
              { params: { month: getCurrentJalaliMonthKey() } },
            ).then((response) => {
              if (active) setReport(response.data.data.report);
            }),
          );
        }
        await Promise.all(requests);
      } catch (loadError) {
        if (!active) return;
        if (axios.isAxiosError(loadError) && loadError.response?.status === 401) {
          router.replace('/login');
          return;
        }
        setError(getApiErrorMessage(loadError));
      } finally {
        if (active) setLoading(false);
      }
    }
    void load();
    return () => {
      active = false;
    };
  }, [router, seniorId]);

  return (
    <main className="min-h-screen p-5 sm:p-6" id="main-content" tabIndex={-1}>
      <div className="mx-auto max-w-5xl space-y-6">
        <header className="relative overflow-hidden rounded-3xl bg-gradient-to-l from-asoudeh-navy to-slate-700 p-6 text-white shadow-lg sm:p-8">
          <div className="relative z-10 flex flex-wrap items-center justify-between gap-5">
            <div>
              <p className="flex items-center gap-2 text-sm text-slate-200">
                <ShieldCheck aria-hidden="true" size={18} />
                نمای امن و فقط‌خواندنی
              </p>
              <h1 className="mt-2 text-2xl font-bold sm:text-3xl">
                {senior?.seniorName ?? 'گزارش حساب'}
              </h1>
              <p className="mt-2 text-sm text-slate-200">
                اطلاعات این صفحه فقط برای مشاهده و بر اساس دسترسی‌های شماست.
              </p>
            </div>
            <Link
              className="rounded-xl border border-white/30 bg-white/10 px-4 py-2.5 font-medium transition hover:bg-white/20"
              href="/caregiver"
            >
              بازگشت به مدیریت مراقب
            </Link>
          </div>
        </header>

        {loading && <p aria-busy="true" className="app-panel rounded-2xl p-6" role="status">در حال بارگذاری اطلاعات مجاز…</p>}
        {error && <p className="rounded-lg bg-red-50 p-4 text-red-800" role="alert">{error}</p>}
        {!loading && senior && (
          <>
            <section
              aria-label="دسترسی‌های این حساب"
              className="app-panel flex flex-wrap items-center gap-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm"
            >
              <span className="flex items-center gap-2 font-semibold text-asoudeh-navy">
                <ShieldCheck aria-hidden="true" className="text-emerald-700" size={20} />
                دسترسی‌های شما
              </span>
              {senior.permissions.map((permission) => (
                <span
                  className="rounded-full bg-emerald-50 px-3 py-1.5 text-sm font-medium text-emerald-800"
                  key={permission}
                >
                  {permissionLabels[permission]}
                </span>
              ))}
            </section>
            {summary && (
              <section aria-label="خلاصهٔ مالی" className="space-y-4">
                <div className="flex items-center gap-2">
                  <WalletCards aria-hidden="true" className="text-asoudeh-navy" size={22} />
                  <h2 className="text-xl font-bold text-asoudeh-navy">
                    خلاصهٔ مالی <span className="app-muted text-base font-normal">· {formatMonth(summary.period.monthKey)}</span>
                  </h2>
                </div>
                <dl className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                  {[
                    { label: 'موجودی اولیه', amount: summary.balance.initialBalance, tone: 'text-asoudeh-navy' },
                    { label: 'درآمد این ماه', amount: summary.balance.income, tone: 'text-emerald-700' },
                    { label: 'هزینه این ماه', amount: summary.balance.expenses, tone: 'text-rose-700' },
                    { label: 'باقی‌مانده', amount: summary.balance.remaining, tone: 'text-asoudeh-navy' },
                  ].map((item) => (
                    <div className="app-panel rounded-2xl border border-slate-200 bg-white p-4 shadow-sm" key={item.label}>
                      <dt className="app-muted text-sm">{item.label}</dt>
                      <dd className={`mt-2 text-lg font-bold ${item.tone}`}>
                        <TomanAmount amount={item.amount} />
                      </dd>
                    </div>
                  ))}
                </dl>
              </section>
            )}

            {report && (
              <section aria-label="گزارش ماهانه" className="app-panel rounded-3xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <p className="app-muted flex items-center gap-2 text-sm">
                      <ChartNoAxesCombined aria-hidden="true" size={17} />
                      گزارش ماهانه
                    </p>
                    <h2 className="mt-1 text-xl font-bold text-asoudeh-navy sm:text-2xl">{formatMonth(report.monthKey)}</h2>
                  </div>
                  <span className="flex items-center gap-2 rounded-full bg-slate-100 px-3 py-1.5 text-sm text-slate-700">
                    <CalendarDays aria-hidden="true" size={16} />
                    {new Intl.NumberFormat('fa-IR').format(report.totals.transactionCount)} تراکنش
                  </span>
                </div>
                <div className="mt-5 grid gap-3 sm:grid-cols-2">
                  <div className="rounded-2xl bg-emerald-50 p-4">
                    <p className="flex items-center gap-2 text-sm text-emerald-800">
                      <ArrowDownLeft aria-hidden="true" size={18} /> مجموع درآمد
                    </p>
                    <p className="mt-2 text-xl font-bold text-emerald-800">
                      <TomanAmount amount={report.totals.income} />
                    </p>
                  </div>
                  <div className="rounded-2xl bg-rose-50 p-4">
                    <p className="flex items-center gap-2 text-sm text-rose-800">
                      <ArrowUpRight aria-hidden="true" size={18} /> مجموع هزینه
                    </p>
                    <p className="mt-2 text-xl font-bold text-rose-800">
                      <TomanAmount amount={report.totals.expenses} />
                    </p>
                  </div>
                </div>
                <h3 className="mt-6 font-semibold text-asoudeh-navy">هزینه‌ها به تفکیک دسته</h3>
                {report.expensesByCategory.length ? (
                  <ul aria-label="هزینه‌ها به تفکیک دسته" className="mt-2 divide-y divide-slate-100">
                    {report.expensesByCategory.map((item) => (
                      <li className="py-3" key={item.categoryId}>
                        <div className="flex flex-wrap justify-between gap-2">
                          <span className="font-medium">{getCategoryLabel(item.categoryName)}</span>
                          <span className="font-semibold"><TomanAmount amount={item.amount} /></span>
                        </div>
                        <div className="mt-2 flex items-center gap-3">
                          <div
                            aria-label={`سهم ${getCategoryLabel(item.categoryName)}`}
                            aria-valuemax={100}
                            aria-valuemin={0}
                            aria-valuenow={Math.min(100, Math.max(0, item.sharePercentage))}
                            className="h-2 flex-1 overflow-hidden rounded-full bg-slate-100"
                            role="progressbar"
                          >
                            <div
                              className="h-full rounded-full bg-emerald-600"
                              style={{ width: `${Math.min(100, Math.max(0, item.sharePercentage))}%` }}
                            />
                          </div>
                          <span className="app-muted min-w-12 text-left text-sm">
                            {new Intl.NumberFormat('fa-IR').format(item.sharePercentage)}٪
                          </span>
                        </div>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="app-muted mt-3 rounded-xl bg-slate-50 p-4">برای این ماه هزینه‌ای ثبت نشده است.</p>
                )}
              </section>
            )}

            {senior.permissions.includes('VIEW_TRANSACTIONS') && (
              <section aria-label="تراکنش‌های اخیر" className="app-panel rounded-3xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
                <h2 className="text-xl font-bold text-asoudeh-navy">تراکنش‌های اخیر</h2>
                {transactions.length ? (
                  <ul className="mt-3 divide-y divide-slate-100">
                    {transactions.map((transaction) => (
                      <li className="flex flex-wrap items-center justify-between gap-3 py-4" key={transaction.id}>
                        <div className="flex min-w-0 items-center gap-3">
                          <span className={`flex size-10 shrink-0 items-center justify-center rounded-full ${transaction.type === 'income' ? 'bg-emerald-50 text-emerald-700' : 'bg-rose-50 text-rose-700'}`}>
                            {transaction.type === 'income'
                              ? <ArrowDownLeft aria-hidden="true" size={20} />
                              : <ArrowUpRight aria-hidden="true" size={20} />}
                          </span>
                          <div className="min-w-0">
                            <p className="font-semibold">{getCategoryLabel(transaction.categoryName)}</p>
                            <p className="app-muted mt-1 text-sm">
                              {formatJalaliDate(transaction.date.slice(0, 10), 'long')}
                              {transaction.note && ` · ${getTransactionNote(transaction.note)}`}
                            </p>
                          </div>
                        </div>
                        <p className={`font-semibold ${transaction.type === 'income' ? 'text-emerald-700' : 'text-rose-700'}`}>
                          <span className="sr-only">{transaction.type === 'income' ? 'درآمد: ' : 'هزینه: '}</span>
                          <TomanAmount amount={transaction.amount} sign={transaction.type === 'income' ? '+' : '−'} />
                        </p>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="app-muted mt-3">تراکنشی برای نمایش وجود ندارد.</p>
                )}
              </section>
            )}
          </>
        )}
      </div>
    </main>
  );
}
