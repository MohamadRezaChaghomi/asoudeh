'use client';

import { FormEvent, useCallback, useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import axios from 'axios';
import { ArrowDownLeft, ArrowUpRight, ReceiptText } from 'lucide-react';
import { PageSkeleton } from '@/components/ui/PageSkeleton';
import { JalaliDatePicker } from '@/components/ui/JalaliDatePicker';
import { Select, type SelectOption } from '@/components/ui/Select';
import { TomanAmount } from '@/components/ui/TomanAmount';
import { api, ensureCsrfToken } from '@/lib/api/client';
import { getApiErrorMessage } from '@/lib/api/errorMessage';
import {
  formatJalaliDate,
  getJalaliParts,
  getTehranTodayIso,
} from '@/lib/jalaliDate';
import {
  formatTomanAmount,
  formatTomanAmountInputWithCaret,
  parseTomanAmount,
} from '@/lib/tomanAmount';
import type { CategoryType } from '@/types/category';
import type { TransactionType } from '@/types/transaction';

interface Category {
  id: string;
  name: string;
  type: CategoryType;
  isActive: boolean;
  isDefault: boolean;
}

interface Transaction {
  id: string;
  type: TransactionType;
  amount: number;
  categoryId: string;
  categoryName: string;
  date: string;
  note: string;
}

interface Pagination {
  page: number;
  pageSize: number;
  totalItems: number;
  totalPages: number;
}

interface PendingUndo {
  id: string;
  undoExpiresAt: string;
}

interface TransactionDraft {
  version: 1;
  type: TransactionType;
  amount: string;
  categoryId: string;
  date: string;
  note: string;
  step: 1 | 2 | 3;
}

type TransactionSortOption = 'date-desc' | 'date-asc' | 'amount-desc' | 'amount-asc';

interface TransactionFilters {
  search: string;
  sortBy: 'date' | 'amount';
  sortOrder: 'asc' | 'desc';
}

const DEFAULT_TRANSACTION_FILTERS: TransactionFilters = {
  search: '',
  sortBy: 'date',
  sortOrder: 'desc',
};

function isTransactionDraft(value: unknown): value is TransactionDraft {
  if (
    typeof value !== 'object' ||
    value === null ||
    !('version' in value) ||
    value.version !== 1 ||
    !('type' in value) ||
    (value.type !== 'income' && value.type !== 'expense') ||
    !('amount' in value) ||
    typeof value.amount !== 'string' ||
    !('categoryId' in value) ||
    typeof value.categoryId !== 'string' ||
    !('date' in value) ||
    typeof value.date !== 'string' ||
    !/^\d{4}-\d{2}-\d{2}$/.test(value.date) ||
    !('note' in value) ||
    typeof value.note !== 'string' ||
    !('step' in value) ||
    (value.step !== 1 && value.step !== 2 && value.step !== 3)
  ) {
    return false;
  }
  try {
    getJalaliParts(value.date);
    return value.date <= todayDate();
  } catch (error) {
    if (error instanceof RangeError) return false;
    throw error;
  }
}

function todayDate(): string {
  return getTehranTodayIso();
}

function formatInteger(amount: number): string {
  return new Intl.NumberFormat('fa-IR').format(amount);
}

export default function TransactionsPage() {
  const router = useRouter();
  const [userId, setUserId] = useState<string>();
  const [draftReady, setDraftReady] = useState(false);
  const [saveDraftLocally, setSaveDraftLocally] = useState(false);
  const [isOnline, setIsOnline] = useState(true);
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [pagination, setPagination] = useState<Pagination>({
    page: 1,
    pageSize: 20,
    totalItems: 0,
    totalPages: 0,
  });
  const [page, setPage] = useState(1);
  const [categories, setCategories] = useState<Category[]>([]);
  const [searchInput, setSearchInput] = useState('');
  const [sortOption, setSortOption] = useState<TransactionSortOption>('date-desc');
  const [filters, setFilters] = useState(DEFAULT_TRANSACTION_FILTERS);
  const [type, setType] = useState<TransactionType>('expense');
  const [amount, setAmount] = useState('');
  const [categoryId, setCategoryId] = useState('');
  const [date, setDate] = useState(todayDate);
  const [note, setNote] = useState('');
  const [editingId, setEditingId] = useState<string>();
  const [loading, setLoading] = useState(true);
  const [filtering, setFiltering] = useState(false);
  const [saving, setSaving] = useState(false);
  const [restoringId, setRestoringId] = useState<string>();
  const [pendingUndoItems, setPendingUndoItems] = useState<PendingUndo[]>([]);
  const [currentTime, setCurrentTime] = useState(Date.now());
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [error, setError] = useState('');
  const [fieldError, setFieldError] = useState<'amount' | 'category' | 'date' | null>(null);
  const [notice, setNotice] = useState('');

  const activeCategories = useMemo(
    () =>
      categories.filter(
        (category) =>
          category.isActive &&
          (category.type === type || category.type === 'both'),
      ),
    [categories, type],
  );
  const selectedCategory = categories.find((category) => category.id === categoryId);
  const canUseSelectedCategory =
    activeCategories.some((category) => category.id === categoryId) ||
    Boolean(
      editingId &&
        selectedCategory &&
        !selectedCategory.isActive &&
        (selectedCategory.type === type || selectedCategory.type === 'both'),
    );

  const loadData = useCallback(async (
    requestedPage = 1,
    requestedFilters: TransactionFilters = DEFAULT_TRANSACTION_FILTERS,
  ): Promise<void> => {
    const [transactionResponse, categoryResponse] = await Promise.all([
      api.get<{
        success: true;
        data: { transactions: Transaction[]; pagination: Pagination };
      }>('/transactions', {
        params: {
          page: requestedPage,
          pageSize: 20,
          sortBy: requestedFilters.sortBy,
          sortOrder: requestedFilters.sortOrder,
          ...(requestedFilters.search ? { search: requestedFilters.search } : {}),
        },
      }),
      api.get<{ success: true; data: { categories: Category[] } }>('/categories'),
    ]);
    const result = transactionResponse.data.data;
    const lastAvailablePage = Math.max(1, result.pagination.totalPages);
    if (requestedPage > lastAvailablePage) {
      setPage(lastAvailablePage);
      await loadData(lastAvailablePage, requestedFilters);
      return;
    }
    setPage(requestedPage);
    setTransactions(result.transactions);
    setPagination(result.pagination);
    setCategories(categoryResponse.data.data.categories);
  }, []);

  useEffect(() => {
    try {
      const storedItems = window.sessionStorage.getItem('asoudeh.transactionUndo.v1');
      if (!storedItems) return;
      const parsed: unknown = JSON.parse(storedItems);
      if (
        !Array.isArray(parsed) ||
        !parsed.every(
          (item) =>
            typeof item?.id === 'string' &&
            /^[0-9a-f]{24}$/i.test(item.id) &&
            typeof item?.undoExpiresAt === 'string' &&
            Number.isFinite(Date.parse(item.undoExpiresAt)),
        )
      ) {
        throw new SyntaxError('Invalid transaction undo state.');
      }
      setPendingUndoItems(
        parsed.filter((item: PendingUndo) => Date.parse(item.undoExpiresAt) > Date.now()),
      );
    } catch (storageError) {
      console.error('Unable to read pending transaction undo state.', storageError);
      setError('وضعیت بازگردانی تراکنش‌ها از حافظهٔ مرورگر خوانده نشد.');
    }
  }, []);

  useEffect(() => {
    if (!pendingUndoItems.length) return;
    const timer = window.setInterval(() => setCurrentTime(Date.now()), 1000);
    return () => window.clearInterval(timer);
  }, [pendingUndoItems.length]);

  useEffect(() => {
    const requestedType = new URLSearchParams(window.location.search).get('type');
    if (requestedType === 'income' || requestedType === 'expense') {
      setType(requestedType);
    }
  }, []);

  useEffect(() => {
    let active = true;

    async function initialize() {
      setLoading(true);
      try {
        let draftError = '';
        const profileResponse = await api.get<{
          success: true;
          data: { profile: { id: string } };
        }>('/me');
        if (!active) return;
        const currentUserId = profileResponse.data.data.profile.id;
        if (!/^[0-9a-f]{24}$/i.test(currentUserId)) {
          throw new Error('شناسهٔ حساب از سرور معتبر نیست.');
        }
        setUserId(currentUserId);
        try {
          const key = `asoudeh.transactionDraft.v1.${currentUserId}`;
          const storedDraft = window.sessionStorage.getItem(key);
          if (storedDraft) {
            const draft: unknown = JSON.parse(storedDraft);
            if (!isTransactionDraft(draft)) {
              window.sessionStorage.removeItem(key);
              draftError = 'پیش‌نویس ذخیره‌شده معتبر نبود و حذف شد.';
            } else {
              setType(draft.type);
              setAmount(draft.amount);
              setCategoryId(draft.categoryId);
              setDate(draft.date);
              setNote(draft.note);
              setStep(draft.step);
              setSaveDraftLocally(true);
              setNotice('پیش‌نویس محلی این حساب بازیابی شد؛ هنوز در سرور ثبت نشده است.');
            }
          }
        } catch (storageError) {
          console.error('Unable to restore the opted-in transaction draft.', storageError);
          draftError = 'خواندن پیش‌نویس محلی ممکن نشد؛ اطلاعات سرور همچنان در دسترس است.';
        }
        setDraftReady(true);
        await loadData();
        if (!active) return;
        if (draftError) setError(draftError);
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

    void initialize();
    return () => {
      active = false;
    };
  }, [loadData, router]);

  useEffect(() => {
    const updateOnline = () => setIsOnline(navigator.onLine);
    updateOnline();
    window.addEventListener('online', updateOnline);
    window.addEventListener('offline', updateOnline);
    return () => {
      window.removeEventListener('online', updateOnline);
      window.removeEventListener('offline', updateOnline);
    };
  }, []);

  useEffect(() => {
    if (!draftReady || !userId) return;
    const key = `asoudeh.transactionDraft.v1.${userId}`;
    try {
      if (saveDraftLocally && !editingId) {
        const draft: TransactionDraft = {
          version: 1,
          type,
          amount,
          categoryId,
          date,
          note,
          step,
        };
        window.sessionStorage.setItem(key, JSON.stringify(draft));
      } else {
        window.sessionStorage.removeItem(key);
      }
    } catch (storageError) {
      console.error('Unable to save the opted-in transaction draft.', storageError);
      setError('ذخیرهٔ پیش‌نویس در این نشست مرورگر ممکن نشد.');
    }
  }, [amount, categoryId, date, draftReady, editingId, note, saveDraftLocally, step, type, userId]);

  useEffect(() => {
    if (!activeCategories.some((category) => category.id === categoryId)) {
      const selectedCategory = categories.find((category) => category.id === categoryId);
      if (
        editingId &&
        selectedCategory &&
        !selectedCategory.isActive &&
        (selectedCategory.type === type || selectedCategory.type === 'both')
      ) {
        return;
      }
      setCategoryId(activeCategories[0]?.id ?? '');
    }
  }, [activeCategories, categories, categoryId, editingId, type]);

  function replacePendingUndoItems(items: PendingUndo[]) {
    setPendingUndoItems(items);
    try {
      if (items.length) {
        window.sessionStorage.setItem('asoudeh.transactionUndo.v1', JSON.stringify(items));
      } else {
        window.sessionStorage.removeItem('asoudeh.transactionUndo.v1');
      }
    } catch (storageError) {
      console.error('Unable to save pending transaction undo state.', storageError);
      setError('ذخیرهٔ مهلت بازگردانی در حافظهٔ مرورگر ممکن نشد.');
    }
  }

  useEffect(() => {
    const unexpiredItems = pendingUndoItems.filter(
      (item) => Date.parse(item.undoExpiresAt) > currentTime,
    );
    if (unexpiredItems.length !== pendingUndoItems.length) {
      replacePendingUndoItems(unexpiredItems);
    }
  }, [currentTime, pendingUndoItems]);

  function resetForm() {
    setEditingId(undefined);
    setType('expense');
    setAmount('');
    setCategoryId('');
    setDate(todayDate());
    setNote('');
    setStep(1);
    setSaveDraftLocally(false);
    setError('');
    setFieldError(null);
    setNotice('');
  }

  function startEditing(transaction: Transaction) {
    setSaveDraftLocally(false);
    setEditingId(transaction.id);
    setType(transaction.type);
    setAmount(formatTomanAmount(transaction.amount));
    setCategoryId(transaction.categoryId);
    setDate(transaction.date);
    setNote(transaction.note);
    setStep(1);
    setError('');
    setNotice('');
  }

  function validatedAmount(): number | undefined {
    setError('');
    setFieldError(null);
    const numericAmount = parseTomanAmount(amount);
    if (numericAmount === undefined) {
      setError('مبلغ باید عدد صحیح مثبت به تومان باشد.');
      setFieldError('amount');
      return undefined;
    }
    if (
      !Number.isSafeInteger(numericAmount) ||
      numericAmount < 1 ||
      numericAmount > 1_000_000_000_000
    ) {
      setError('مبلغ باید بین ۱ تا ۱٬۰۰۰٬۰۰۰٬۰۰۰٬۰۰۰ تومان باشد.');
      setFieldError('amount');
      return undefined;
    }
    return numericAmount;
  }

  function advanceStep() {
    setError('');
    setFieldError(null);
    if (step === 1) {
      if (validatedAmount() !== undefined) setStep(2);
      return;
    }
    if (!canUseSelectedCategory) {
      setError('برای این نوع تراکنش، دسته‌بندی فعالی انتخاب کنید.');
      setFieldError('category');
      return;
    }
    if (!/^\d{4}-\d{2}-\d{2}$/.test(date) || date > todayDate()) {
      setError('تاریخ انتخاب‌شده معتبر نیست.');
      setFieldError('date');
      return;
    }
    setStep(3);
  }

  async function saveTransaction(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError('');
    setFieldError(null);
    setNotice('');

    const numericAmount = validatedAmount();
    if (numericAmount === undefined || !categoryId) {
      if (!categoryId) {
        setError('برای این نوع تراکنش، دسته‌بندی فعالی وجود ندارد.');
        setFieldError('category');
      }
      return;
    }

    setSaving(true);
    try {
      await ensureCsrfToken();
      const isEditing = Boolean(editingId);
      const payload = {
        type,
        amount: numericAmount,
        categoryId,
        date,
        ...(note.trim() ? { note: note.trim() } : {}),
      };
      if (editingId) {
        await api.patch(`/transactions/${editingId}`, payload);
      } else {
        await api.post('/transactions', payload);
      }
      resetForm();
      const refreshPage = isEditing ? page : 1;
      if (!isEditing) {
        setPage(1);
      }
      try {
        await loadData(refreshPage, filters);
      } catch (refreshError) {
        if (axios.isAxiosError(refreshError) && refreshError.response?.status === 401) {
          router.replace('/login');
          return;
        }
        setError('تراکنش ذخیره شد، اما تازه‌سازی فهرست ممکن نشد. دوباره صفحه را بارگذاری کنید.');
        return;
      }
      setNotice(isEditing ? 'تراکنش ویرایش شد.' : 'تراکنش ثبت شد.');
    } catch (saveError) {
      if (axios.isAxiosError(saveError) && saveError.response?.status === 401) {
        router.replace('/login');
        return;
      }
      setError(getApiErrorMessage(saveError));
    } finally {
      setSaving(false);
    }
  }

  function handleFormSubmit(event: FormEvent<HTMLFormElement>) {
    if (step < 3) {
      event.preventDefault();
      advanceStep();
      return;
    }
    void saveTransaction(event);
  }

  async function updateTransactionFilters(nextFilters: TransactionFilters) {
    if (saving || filtering) return;
    setError('');
    setNotice('');
    setFiltering(true);
    try {
      await loadData(1, nextFilters);
      setFilters(nextFilters);
    } catch (filterError) {
      if (axios.isAxiosError(filterError) && filterError.response?.status === 401) {
        router.replace('/login');
        return;
      }
      setError(getApiErrorMessage(filterError));
    } finally {
      setFiltering(false);
    }
  }

  function handleFilterSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const sortBy = sortOption.startsWith('amount') ? 'amount' : 'date';
    const sortOrder = sortOption.endsWith('asc') ? 'asc' : 'desc';
    void updateTransactionFilters({
      search: searchInput.trim(),
      sortBy,
      sortOrder,
    });
  }

  function clearTransactionFilters() {
    setSearchInput('');
    setSortOption('date-desc');
    void updateTransactionFilters(DEFAULT_TRANSACTION_FILTERS);
  }

  async function removeTransaction(transaction: Transaction) {
    if (!window.confirm('این تراکنش حذف شود؟')) return;

    setError('');
    setNotice('');
    setSaving(true);
    try {
      await ensureCsrfToken();
      const response = await api.delete<{
        data: { deletedAt: string; undoExpiresAt: string };
      }>(`/transactions/${transaction.id}`);
      replacePendingUndoItems([
        ...pendingUndoItems.filter(({ id }) => id !== transaction.id),
        { id: transaction.id, undoExpiresAt: response.data.data.undoExpiresAt },
      ]);
      await loadData(page, filters);
      if (editingId === transaction.id) resetForm();
      setNotice('تراکنش حذف شد. تا ۱۰ ثانیه می‌توانید آن را بازگردانید.');
    } catch (deleteError) {
      if (axios.isAxiosError(deleteError) && deleteError.response?.status === 401) {
        router.replace('/login');
        return;
      }
      setError(getApiErrorMessage(deleteError));
    } finally {
      setSaving(false);
    }
  }

  async function restoreTransaction(item: PendingUndo) {
    if (Date.parse(item.undoExpiresAt) <= Date.now()) {
      replacePendingUndoItems(pendingUndoItems.filter(({ id }) => id !== item.id));
      setError('مهلت بازگردانی این تراکنش به پایان رسیده است.');
      return;
    }

    setError('');
    setNotice('');
    setSaving(true);
    setRestoringId(item.id);
    try {
      await ensureCsrfToken();
      await api.post(`/transactions/${item.id}/restore`);
      replacePendingUndoItems(pendingUndoItems.filter(({ id }) => id !== item.id));
      await loadData(page, filters);
      setNotice('تراکنش بازگردانده شد.');
    } catch (restoreError) {
      if (axios.isAxiosError(restoreError) && restoreError.response?.status === 401) {
        router.replace('/login');
        return;
      }
      if (axios.isAxiosError(restoreError) && restoreError.response?.status === 410) {
        replacePendingUndoItems(pendingUndoItems.filter(({ id }) => id !== item.id));
      }
      setError(getApiErrorMessage(restoreError));
    } finally {
      setRestoringId(undefined);
      setSaving(false);
    }
  }

  async function changePage(nextPage: number) {
    if (nextPage < 1 || nextPage > pagination.totalPages || saving) return;
    setError('');
    setLoading(true);
    try {
      await loadData(nextPage, filters);
    } catch (loadError) {
      if (axios.isAxiosError(loadError) && loadError.response?.status === 401) {
        router.replace('/login');
        return;
      }
      setError(getApiErrorMessage(loadError));
    } finally {
      setLoading(false);
    }
  }

  if (loading) {
    return (
      <main className="min-h-screen p-5 sm:p-6" id="main-content" tabIndex={-1}>
        <PageSkeleton label="در حال بارگذاری تراکنش‌ها…" variant="transactions" />
      </main>
    );
  }

  return (
    <main className="min-h-screen px-4 py-4 sm:p-5" id="main-content" tabIndex={-1}>
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-4 lg:grid-cols-[minmax(0,2fr)_minmax(18rem,1fr)]">
        <section className="app-panel order-2 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm lg:order-1 sm:p-5">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div>
              <p className="app-muted text-xs">مدیریت مالی</p>
              <h1 className="mt-1 text-xl font-bold text-asoudeh-navy sm:text-2xl">تراکنش‌ها</h1>
            </div>
            <Link className="inline-flex min-h-11 items-center rounded-lg border border-slate-300 px-3 text-sm font-medium" href="/categories">
              مدیریت دسته‌ها
            </Link>
          </div>

          {error && <p className="mt-4 rounded-lg bg-red-50 p-3 text-red-800" id={fieldError ? 'transaction-field-error' : undefined} role="alert">{error}</p>}
          {notice && <p className="mt-4 rounded-lg bg-emerald-50 p-3 text-emerald-800" role="status" aria-live="polite" aria-atomic="true">{notice}</p>}

          {pendingUndoItems.length > 0 && (
            <ul className="mt-4 space-y-2" aria-label="تراکنش‌های حذف‌شدهٔ قابل‌بازگردانی">
              {pendingUndoItems.map((item) => {
                const secondsRemaining = Math.max(
                  0,
                  Math.ceil((Date.parse(item.undoExpiresAt) - currentTime) / 1000),
                );
                return (
                  <li
                    className="flex flex-wrap items-center justify-between gap-3 rounded-lg bg-amber-50 p-3 text-amber-950"
                    key={item.id}
                    role="status"
                    aria-live="polite"
                    aria-atomic="true"
                  >
                    <span>برای بازگردانی {formatInteger(secondsRemaining)} ثانیه فرصت دارید.</span>
                    <button
                      className="rounded-lg border border-amber-700 px-3 py-2 font-medium disabled:opacity-50"
                      disabled={saving || restoringId === item.id || secondsRemaining === 0}
                      onClick={() => void restoreTransaction(item)}
                      type="button"
                    >
                      {restoringId === item.id ? 'در حال بازگردانی…' : 'بازگردانی'}
                    </button>
                  </li>
                );
              })}
            </ul>
          )}

          <h2 className="mt-5 text-lg font-bold text-asoudeh-navy">فهرست تراکنش‌ها</h2>
          <form
            aria-label="جست‌وجو و مرتب‌سازی تراکنش‌ها"
            className="transaction-filter-form mt-3 grid gap-3 rounded-xl border border-slate-200 bg-slate-50 p-3 sm:grid-cols-2"
            onSubmit={handleFilterSubmit}
            aria-busy={filtering}
          >
            <div>
              <label className="mb-1 block text-sm font-medium" htmlFor="transaction-search">
                جست‌وجو در توضیحات یا نام گروه مالی
              </label>
              <input
                className="min-h-11 w-full rounded-lg border border-slate-300 bg-transparent px-3 text-sm"
                id="transaction-search"
                maxLength={100}
                onChange={(event) => setSearchInput(event.target.value)}
                value={searchInput}
              />
            </div>
            <div>
              <label className="mb-1 block text-sm font-medium" htmlFor="transaction-sort">
                مرتب‌سازی فهرست
              </label>
              <Select
                className="min-h-11 text-sm"
                id="transaction-sort"
                onChange={(value) => {
                  if (
                    value === 'date-desc' ||
                    value === 'date-asc' ||
                    value === 'amount-desc' ||
                    value === 'amount-asc'
                  ) setSortOption(value);
                }}
                options={[
                  { value: 'date-desc', label: 'جدیدترین تاریخ' },
                  { value: 'date-asc', label: 'قدیمی‌ترین تاریخ' },
                  { value: 'amount-desc', label: 'بیشترین مبلغ' },
                  { value: 'amount-asc', label: 'کمترین مبلغ' },
                ]}
                value={sortOption}
              />
            </div>
            <div className="flex flex-wrap gap-2 sm:col-span-2 sm:justify-end">
              <button
                className="min-h-11 rounded-lg bg-asoudeh-navy px-4 text-sm font-medium text-white disabled:opacity-60"
                disabled={filtering || saving}
                type="submit"
              >
                {filtering ? 'در حال جست‌وجو…' : 'اعمال جست‌وجو'}
              </button>
              <button
                className="min-h-11 rounded-lg border border-slate-300 px-4 text-sm font-medium disabled:opacity-60"
                disabled={filtering || saving}
                onClick={clearTransactionFilters}
                type="button"
              >
                پاک‌کردن
              </button>
            </div>
          </form>
          {transactions.length === 0 ? (
            <div className="app-muted mt-3 flex flex-wrap items-center gap-3 rounded-xl bg-slate-50 p-3 sm:p-4">
              {!filters.search && (
                <div
                  aria-hidden="true"
                  className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-[var(--surface-muted)] text-[var(--info)]"
                  data-testid="empty-transactions-illustration"
                >
                  <ReceiptText size={26} strokeWidth={1.7} />
                </div>
              )}
              <p className="m-0 min-w-0 flex-1 text-sm leading-7">
                {filters.search
                  ? 'تراکنشی پیدا نشد؛ عبارت را تغییر دهید یا فیلترها را پاک کنید.'
                  : 'برای دیدن روند مالی، نخستین درآمد یا هزینه را ثبت کنید.'}
              </p>
              {!filters.search && (
                <a className="inline-flex min-h-11 items-center rounded-lg bg-asoudeh-navy px-3 text-sm font-medium text-white" href="#transaction-form">
                  ثبت نخستین تراکنش
                </a>
              )}
              <Link className="inline-flex min-h-11 items-center text-sm" href="/guide">
                راهنمای ثبت
              </Link>
            </div>
          ) : (
            <ul className="mt-3 space-y-2">
              {transactions.map((transaction) => (
                <li
                  className="rounded-xl border border-slate-200 p-3"
                  key={transaction.id}
                >
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <p className="text-sm font-semibold">{transaction.categoryName}</p>
                      <p className="app-muted mt-1 text-sm">
                        {formatJalaliDate(transaction.date, 'medium')}
                        {transaction.note ? ` · ${transaction.note}` : ''}
                      </p>
                    </div>
                    <p
                      className={`font-bold ${
                        transaction.type === 'income' ? 'text-emerald-700' : 'text-rose-700'
                      }`}
                    >
                      <TomanAmount
                        amount={transaction.amount}
                        sign={transaction.type === 'income' ? '+' : '−'}
                      />
                    </p>
                  </div>
                  <div className="mt-2 flex gap-2">
                    <button
                      className="min-h-11 rounded-lg border border-slate-300 px-3 text-sm font-medium"
                      disabled={saving}
                      onClick={() => startEditing(transaction)}
                      type="button"
                    >
                      ویرایش
                    </button>
                    <button
                      className="min-h-11 rounded-lg border border-rose-300 px-3 text-sm font-medium text-rose-800"
                      disabled={saving}
                      onClick={() => void removeTransaction(transaction)}
                      type="button"
                    >
                      حذف
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          )}
          {pagination.totalPages > 1 && (
            <nav
              aria-label="صفحه‌بندی تراکنش‌ها"
              className="mt-5 flex items-center justify-between gap-3"
              dir="rtl"
            >
              <button
                className="rounded-lg border border-slate-300 px-4 py-2 disabled:opacity-50"
                disabled={page <= 1 || loading}
                onClick={() => changePage(page - 1)}
                type="button"
              >
                قبلی
              </button>
              <span aria-live="polite">
                صفحهٔ {formatInteger(page)} از {formatInteger(pagination.totalPages)}
                {' · '}
                {formatInteger(pagination.totalItems)} تراکنش
              </span>
              <button
                className="rounded-lg border border-slate-300 px-4 py-2 disabled:opacity-50"
                disabled={page >= pagination.totalPages || loading}
                onClick={() => changePage(page + 1)}
                type="button"
              >
                بعدی
              </button>
            </nav>
          )}
        </section>

        <section className="app-panel order-1 h-fit rounded-2xl border border-slate-200 bg-white p-4 shadow-sm lg:order-2 sm:p-5" id="transaction-form">
          <h2 className="text-lg font-bold text-asoudeh-navy">
            {editingId ? 'ویرایش تراکنش' : 'ثبت تراکنش'}
          </h2>
          <ol className="mt-4 grid gap-2 text-sm sm:grid-cols-3" aria-label="مراحل ثبت تراکنش">
            {['مبلغ', 'دسته و تاریخ', 'بازبینی'].map((label, index) => (
              <li
                aria-current={step === index + 1 ? 'step' : undefined}
                className={`flex min-h-12 items-center gap-2 rounded-xl border px-2 py-1.5 sm:justify-center sm:gap-2 sm:px-2 ${
                  step === index + 1
                    ? 'border-[var(--brand-action)] bg-[var(--brand-action)] font-semibold text-[var(--text-on-action)]'
                    : 'border-[var(--border-soft)] bg-[var(--surface-muted)]'
                }`}
                key={label}
              >
                <span
                  className={`transaction-step-number ${
                    step === index + 1 ? 'transaction-step-number-active' : ''
                  }`}
                >
                  {formatInteger(index + 1)}
                </span>
                <span>{label}</span>
              </li>
            ))}
          </ol>
          <form className="mt-4 space-y-3" noValidate onSubmit={handleFormSubmit}>
            {!isOnline && (
              <p className="rounded-lg bg-amber-50 p-3 text-amber-950" role="status">
                اتصال اینترنت برقرار نیست. ثبت یا ویرایش تراکنش تا اتصال دوباره انجام نمی‌شود.
              </p>
            )}
            {step === 1 && (
              <>
                <fieldset className="choice-fieldset">
                  <legend>نوع تراکنش</legend>
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      aria-pressed={type === 'expense'}
                      className={`flex min-h-11 items-center justify-center gap-2 rounded-lg border px-3 text-sm font-semibold ${
                        type === 'expense'
                          ? 'border-[var(--brand-action)] bg-[var(--brand-action)] text-[var(--text-on-action)]'
                          : 'border-[var(--border-soft)] bg-[var(--surface)] text-[var(--text)]'
                      }`}
                      onClick={() => setType('expense')}
                      type="button"
                    >
                      <ArrowDownLeft aria-hidden="true" size={18} />
                      هزینه
                    </button>
                    <button
                      aria-pressed={type === 'income'}
                      className={`flex min-h-11 items-center justify-center gap-2 rounded-lg border px-3 text-sm font-semibold ${
                        type === 'income'
                          ? 'border-[var(--brand-action)] bg-[var(--brand-action)] text-[var(--text-on-action)]'
                          : 'border-[var(--border-soft)] bg-[var(--surface)] text-[var(--text)]'
                      }`}
                      onClick={() => setType('income')}
                      type="button"
                    >
                      <ArrowUpRight aria-hidden="true" size={18} />
                      درآمد
                    </button>
                  </div>
                </fieldset>
                <div>
                  <label className="mb-2 block font-medium" htmlFor="transactionAmount">
                    مبلغ
                  </label>
                  <div className="flex items-center gap-3 rounded-xl border border-[var(--border-strong)] bg-[var(--surface)] px-4 focus-within:border-[var(--focus)] focus-within:ring-2 focus-within:ring-[var(--focus)]">
                    <input
                      autoComplete="off"
                      className="min-h-11 min-w-0 flex-1 border-0 bg-transparent px-0 py-2 text-start text-2xl font-bold tabular-nums"
                      dir="ltr"
                      id="transactionAmount"
                      inputMode="numeric"
                      aria-label="مبلغ (تومان)"
                      aria-invalid={fieldError === 'amount'}
                      aria-describedby={fieldError === 'amount' ? 'transaction-field-error' : undefined}
                      onChange={(event) => {
                        const input = event.currentTarget;
                        const formatted = formatTomanAmountInputWithCaret(
                          input.value,
                          input.selectionStart,
                          input.selectionEnd,
                        );
                        setAmount(formatted.value);
                        setFieldError(null);
                        requestAnimationFrame(() => {
                          if (document.activeElement === input) {
                            input.setSelectionRange(formatted.selectionStart, formatted.selectionEnd);
                          }
                        });
                      }}
                      placeholder="۲۰۰٬۰۰۰"
                      required
                      value={amount}
                    />
                    <span className="app-muted shrink-0 font-semibold">تومان</span>
                  </div>
                  <p className="app-muted mt-1 text-xs">مبلغ را به تومان وارد کنید.</p>
                </div>
              </>
            )}
            {step === 2 && (
              <>
                <div>
                  <label className="mb-2 block font-medium" htmlFor="transactionCategory">
                    دسته‌بندی
                  </label>
                  <Select
                    disabled={!activeCategories.length}
                    id="transactionCategory"
                    aria-invalid={fieldError === 'category'}
                    aria-describedby={fieldError === 'category' ? 'transaction-field-error' : undefined}
                    onChange={(value) => {
                      setCategoryId(value);
                      setFieldError(null);
                    }}
                    options={(
                      activeCategories.length
                        ? activeCategories.map((category) => ({
                            value: category.id,
                            label: category.name,
                          }))
                        : [{ value: '', label: 'دستهٔ فعال موجود نیست' }]
                    ).concat(
                      editingId &&
                        categories.some(
                          (category) =>
                            category.id === categoryId &&
                            !category.isActive &&
                            (category.type === type || category.type === 'both'),
                        )
                        ? [{
                            value: categoryId,
                            label: `${categories.find((category) => category.id === categoryId)?.name} (غیرفعال؛ دستهٔ فعال انتخاب کنید)`,
                          }]
                        : [],
                    ) satisfies SelectOption[]}
                    required
                    value={categoryId}
                  />
                  {!activeCategories.length && (
                    <Link className="mt-2 inline-block text-sm text-asoudeh-teal" href="/categories">
                      ابتدا یک دسته‌بندی فعال ایجاد کنید
                    </Link>
                  )}
                </div>
                <div>
                  <p className="mb-2 block font-medium" id="transactionDateLabel">تاریخ شمسی</p>
                  <div
                    aria-describedby={fieldError === 'date' ? 'transaction-field-error' : undefined}
                    aria-labelledby="transactionDateLabel"
                    role="group"
                  >
                    <JalaliDatePicker
                      label="انتخاب تاریخ شمسی"
                      maxDate={todayDate()}
                      onChange={setDate}
                      value={date}
                    />
                  </div>
                  <p className="app-muted mt-2 text-sm" aria-labelledby="transactionDateLabel">
                    {formatJalaliDate(date, 'medium')}
                  </p>
                </div>
              </>
            )}
            {step === 3 && (
              <>
                <dl className="space-y-2 rounded-lg bg-slate-50 p-3 text-sm">
                  <div className="flex justify-between gap-3">
                    <dt className="app-muted">نوع</dt>
                    <dd>{type === 'income' ? 'درآمد' : 'هزینه'}</dd>
                  </div>
                  <div className="flex justify-between gap-3">
                    <dt className="app-muted">مبلغ</dt>
                    <dd className="font-semibold"><TomanAmount amount={parseTomanAmount(amount) ?? 0} /></dd>
                  </div>
                  <div className="flex justify-between gap-3">
                    <dt className="app-muted">دسته</dt>
                    <dd>{activeCategories.find((category) => category.id === categoryId)?.name ?? categories.find((category) => category.id === categoryId)?.name}</dd>
                  </div>
                  <div className="flex justify-between gap-3">
                    <dt className="app-muted">تاریخ</dt>
                    <dd>{formatJalaliDate(date, 'medium')}</dd>
                  </div>
                </dl>
                <div>
                  <label className="mb-2 block font-medium" htmlFor="transactionNote">
                    توضیح (اختیاری)
                  </label>
                  <textarea
                    className="w-full rounded-lg border border-slate-300 bg-transparent px-3 py-2 text-sm"
                    id="transactionNote"
                    maxLength={200}
                    onChange={(event) => setNote(event.target.value)}
                    rows={3}
                    value={note}
                  />
                </div>
              </>
            )}
            <div className="flex flex-wrap gap-3">
              {step > 1 && (
                <button
                  className="min-h-11 rounded-lg border border-slate-300 px-4 text-sm font-medium"
                  disabled={saving}
                  onClick={() => setStep((step - 1) as 1 | 2)}
                  type="button"
                >
                  بازگشت
                </button>
              )}
              {step < 3 ? (
                <button
                  className="min-h-11 rounded-lg bg-[var(--brand-action)] px-4 text-sm font-semibold text-[var(--text-on-action)] disabled:opacity-60"
                  disabled={saving || (step === 2 && !canUseSelectedCategory)}
                  onClick={(event) => {
                    event.preventDefault();
                    advanceStep();
                  }}
                  type="button"
                >
                  ادامه
                </button>
              ) : (
                <button
                  className="min-h-11 rounded-lg bg-[var(--brand-action)] px-4 text-sm font-semibold text-[var(--text-on-action)] disabled:opacity-60"
                  disabled={saving || !categoryId}
                  type="submit"
                >
                  {saving ? 'در حال ذخیره…' : editingId ? 'ذخیرهٔ تغییرات' : 'ثبت تراکنش'}
                </button>
              )}
              <button
                className="min-h-11 rounded-lg border border-[var(--border-strong)] px-4 text-sm font-medium"
                disabled={saving}
                onClick={resetForm}
                type="button"
              >
                {editingId ? 'انصراف از ویرایش' : 'انصراف'}
              </button>
            </div>
            {!editingId && (
              <div className="mt-4 border-t border-[var(--border-soft)] pt-3">
                <label
                  className="flex cursor-pointer items-center justify-between gap-4 rounded-lg px-2 py-2 text-sm"
                  htmlFor="saveTransactionDraft"
                >
                  <span className="font-medium">
                    ذخیرهٔ موقت این پیش‌نویس در نشست فعلی مرورگر
                  </span>
                  <input
                    checked={saveDraftLocally}
                    className="relative h-6 w-11 shrink-0 cursor-pointer appearance-none rounded-full bg-[var(--border)] transition-transform checked:bg-[var(--brand-action)] before:absolute before:start-1 before:top-1 before:size-4 before:rounded-full before:bg-[var(--surface)] before:transition-transform checked:before:-translate-x-5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--focus)]"
                    disabled={!userId}
                    id="saveTransactionDraft"
                    onChange={(event) => setSaveDraftLocally(event.target.checked)}
                    role="switch"
                    type="checkbox"
                  />
                </label>
                <p className="app-muted px-2 text-xs">
                  اختیاری و خاموش به‌طور پیش‌فرض؛ فقط در نشست فعلی و برای همین حساب ذخیره می‌شود.
                </p>
              </div>
            )}
          </form>
        </section>
      </div>
    </main>
  );
}
