const fs = require('node:fs');
const path = require('node:path');
const { createRequire } = require('node:module');
const http = require('node:http');

const root = path.resolve(__dirname, '../..');
const frontend = path.join(root, 'frontend');
const requireFrontend = createRequire(path.join(frontend, 'package.json'));
const { chromium } = requireFrontend('@playwright/test');
const outputDirectory = path.join(root, 'docs', 'screenshots');
const baseUrl = process.env.SCREENSHOT_BASE_URL || 'http://127.0.0.1:3000';
const seniorId = '64b000000000000000000024';

const profile = {
  id: '64b000000000000000000099',
  displayName: 'مریم آسوده',
  phone: '09121234567',
  birthYear: 1348,
  initialBalance: 3_500_000,
};

const categories = [
  { id: 'cat-food', name: 'خوراک', type: 'expense', icon: 'wallet', isActive: true, isDefault: true },
  { id: 'cat-health', name: 'درمان', type: 'expense', icon: 'heart', isActive: true, isDefault: false },
  { id: 'cat-bills', name: 'قبض‌ها', type: 'expense', icon: 'wallet', isActive: true, isDefault: false },
  { id: 'cat-salary', name: 'حقوق', type: 'income', icon: 'wallet', isActive: true, isDefault: true },
];

const transactions = [
  {
    id: 'tx-1',
    type: 'expense',
    amount: 285_000,
    categoryId: 'cat-health',
    categoryName: 'درمان',
    date: '2026-11-30',
    note: 'خرید داروهای ماهانه',
  },
  {
    id: 'tx-2',
    type: 'expense',
    amount: 640_000,
    categoryId: 'cat-food',
    categoryName: 'خوراک',
    date: '2026-11-28',
    note: 'خرید هفتگی خانه',
  },
  {
    id: 'tx-3',
    type: 'income',
    amount: 12_500_000,
    categoryId: 'cat-salary',
    categoryName: 'حقوق',
    date: '2026-11-25',
    note: 'حقوق بازنشستگی',
  },
];

const budget = {
  id: 'budget-1',
  categoryId: 'cat-food',
  categoryName: 'خوراک',
  categoryIcon: 'wallet',
  categoryIsActive: true,
  monthKey: '10-1405',
  limitAmount: 2_000_000,
  spentAmount: '1450000',
  remainingAmount: '550000',
  percentageUsed: 72.5,
  status: 'normal',
};

const reminders = [
  {
    id: 'reminder-1',
    title: 'تهیه داروی فشار خون',
    date: '2026-12-04',
    nextDueDate: '2026-12-04',
    recurrence: 'monthly',
    amount: 320_000,
    isActive: true,
    isCompleted: false,
  },
  {
    id: 'reminder-2',
    title: 'پرداخت قبض برق',
    date: '2026-12-12',
    nextDueDate: '2026-12-12',
    recurrence: 'none',
    amount: 185_000,
    isActive: true,
    isCompleted: false,
  },
];

function fixtureFor(pathname, fontScale, highContrast) {
  if (pathname.endsWith('/auth/csrf')) return { csrfToken: 'screenshot-csrf-token' };
  if (pathname.endsWith('/auth/activity')) return { active: true };
  if (pathname.endsWith('/auth/refresh')) return { refreshed: true };
  if (pathname.endsWith('/me')) {
    return {
      profile: {
        ...profile,
        accessibilitySettings: { fontScale, highContrast },
      },
    };
  }
  if (pathname.endsWith('/dashboard')) {
    return {
      period: {
        calendar: 'jalali',
        year: 1405,
        month: 10,
        startDate: '2026-11-22',
        endDateExclusive: '2026-12-22',
      },
      balance: {
        initialBalance: profile.initialBalance,
        income: '12500000',
        expenses: '1875000',
        remaining: '14125000',
      },
      recentTransactions: transactions.slice(0, 3),
      upcomingReminders: reminders,
    };
  }
  if (pathname.endsWith('/transactions')) {
    return {
      transactions,
      pagination: { page: 1, pageSize: 20, totalItems: 18, totalPages: 1 },
    };
  }
  if (pathname.endsWith('/categories')) return { categories };
  if (pathname.endsWith('/budgets')) {
    return {
      monthKey: '10-1405',
      period: { startDate: '2026-11-22', endDateExclusive: '2026-12-22' },
      budgets: [budget],
    };
  }
  if (pathname.endsWith('/reports/monthly')) {
    return {
      report: {
        monthKey: '10-1405',
        period: { startDate: '2026-11-22', endDateExclusive: '2026-12-22' },
        totals: { income: '12500000', expenses: '1875000', transactionCount: 18 },
        comparison: {
          previousMonthKey: '09-1405',
          previousExpenses: '2100000',
          expenseChange: '-225000',
          expenseChangePercentage: -10.7,
        },
        expensesByCategory: [
          {
            categoryId: 'cat-food',
            categoryName: 'خوراک',
            categoryIcon: 'wallet',
            amount: '980000',
            sharePercentage: 52.3,
          },
          {
            categoryId: 'cat-health',
            categoryName: 'درمان',
            categoryIcon: 'heart',
            amount: '565000',
            sharePercentage: 30.1,
          },
          {
            categoryId: 'cat-bills',
            categoryName: 'قبض‌ها',
            categoryIcon: 'wallet',
            amount: '330000',
            sharePercentage: 17.6,
          },
        ],
      },
    };
  }
  if (pathname.endsWith('/reminders')) return { monthKey: '10-1405', reminders };
  if (pathname.endsWith('/caregiver/links')) {
    return {
      links: [{
        id: 'link-1',
        seniorId: profile.id,
        caregiverPhone: '09120000002',
        caregiverName: 'علی آسوده',
        status: 'active',
        permissions: ['VIEW_SUMMARY', 'VIEW_REPORTS'],
      }],
    };
  }
  if (pathname.endsWith('/caregiver/invitations')) {
    return {
      invitations: [{
        id: 'invitation-1',
        seniorId: profile.id,
        caregiverPhone: '09120000003',
        seniorName: 'مریم آسوده',
        status: 'pending',
        permissions: ['VIEW_SUMMARY'],
      }],
    };
  }
  if (pathname.endsWith('/caregiver/seniors')) {
    return {
      seniors: [{
        seniorId,
        seniorName: 'مریم آسوده',
        permissions: ['VIEW_SUMMARY', 'VIEW_TRANSACTIONS', 'VIEW_REPORTS'],
      }],
    };
  }
  if (pathname.endsWith(`/caregiver/seniors/${seniorId}/summary`)) {
    return {
      summary: {
        period: { monthKey: '10-1405' },
        balance: {
          initialBalance: profile.initialBalance,
          income: '12500000',
          expenses: '1875000',
          remaining: '14125000',
        },
      },
    };
  }
  if (pathname.endsWith(`/caregiver/seniors/${seniorId}/transactions`)) return { transactions };
  if (pathname.endsWith(`/caregiver/seniors/${seniorId}/reports/monthly`)) {
    return {
      report: {
        monthKey: '10-1405',
        totals: { income: '12500000', expenses: '1875000', transactionCount: 18 },
        expensesByCategory: [
          {
            categoryId: 'cat-food',
            categoryName: 'خوراک',
            amount: '980000',
            sharePercentage: 52.3,
          },
        ],
      },
    };
  }
  if (pathname.endsWith('/assistant/status')) return { available: false };
  return null;
}

async function installMocks(page, { fontScale = 1, highContrast = false } = {}) {
  await page.route('**/api/v1/**', async (route) => {
    const url = new URL(route.request().url());
    const data = fixtureFor(url.pathname.replace(/\/+$/, ''), fontScale, highContrast);
    if (data === null) {
      await route.fulfill({ status: 404, json: { success: false } });
      return;
    }
    await route.fulfill({ json: { success: true, data } });
  });
}

async function capture(browser, spec, viewport, outputName) {
  const context = await browser.newContext({
    viewport,
    deviceScaleFactor: 1,
    isMobile: viewport.width < 500,
    hasTouch: viewport.width < 500,
    colorScheme: spec.theme === 'dark' ? 'dark' : 'light',
  });
  const page = await context.newPage();
  await installMocks(page, spec.preferences);
  if (spec.theme) {
    await page.addInitScript((theme) => localStorage.setItem('asoudeh.theme', theme), spec.theme);
  }

  if (spec.otp) {
    await page.goto(`${baseUrl}/login`, { waitUntil: 'networkidle' });
    await page.evaluate(() => {
      sessionStorage.setItem(
        'asoudeh.pendingOtp',
        JSON.stringify({
          phone: '09121234567',
          resendAvailableAt: Date.now() + 60_000,
          step: 'code',
        }),
      );
    });
    await page.goto(`${baseUrl}/verify-otp`, { waitUntil: 'networkidle' });
  } else if (spec.assistant) {
    await page.goto(`${baseUrl}/dashboard`, { waitUntil: 'networkidle' });
    await page.getByRole('button', { name: 'بازکردن راهنمای آسوده' }).click();
  } else if (spec.transactionForm) {
    await page.goto(`${baseUrl}/transactions`, { waitUntil: 'networkidle' });
    await page.getByRole('heading', { name: 'ثبت تراکنش' }).waitFor({ state: 'visible' });
  } else {
    await page.goto(`${baseUrl}${spec.path}`, { waitUntil: 'networkidle' });
  }

  await page.locator('main').waitFor({ state: 'visible', timeout: 15_000 }).catch(() => undefined);
  await page.addStyleTag({ content: 'nextjs-portal { display: none !important; }' });
  await page.screenshot({
    path: path.join(outputDirectory, outputName),
    animations: 'disabled',
    caret: 'hide',
  });
  await context.close();
}

async function main() {
  fs.mkdirSync(outputDirectory, { recursive: true });
  const response = await fetch(baseUrl);
  if (!response.ok) throw new Error(`Frontend returned HTTP ${response.status} at ${baseUrl}`);

  const browser = await chromium.launch({ headless: true });
  const viewports = [
    { suffix: 'desktop', viewport: { width: 1440, height: 900 } },
    { suffix: 'mobile', viewport: { width: 390, height: 844 } },
  ];
  const screens = [
    { name: '01-login', path: '/login' },
    { name: '02-otp', otp: true },
    { name: '03-dashboard', path: '/dashboard' },
    { name: '04-transaction-form', path: '/transactions', transactionForm: true },
    { name: '05-transactions', path: '/transactions' },
    { name: '06-categories', path: '/categories' },
    { name: '07-budgets', path: '/budgets' },
    { name: '08-reports', path: '/reports' },
    { name: '09-reminders', path: '/reminders' },
    { name: '10-caregiver', path: '/caregiver' },
    { name: '11-caregiver-senior-view', path: `/caregiver/${seniorId}` },
    { name: '12-profile-settings', path: '/settings' },
    { name: '13-assistant', assistant: true },
    { name: '14-offline-page', path: '/offline.html' },
  ];

  try {
    for (const screen of screens) {
      for (const item of viewports) {
        const filename = `${screen.name}-${item.suffix}.png`;
        await capture(browser, screen, item.viewport, filename);
        console.log(`Captured ${filename}`);
      }
    }

    const dashboardVariants = [
      { name: '03a-dashboard-text-default', preferences: { fontScale: 1, highContrast: false } },
      { name: '03b-dashboard-text-largest', preferences: { fontScale: 1.5, highContrast: false } },
      { name: '03c-dashboard-high-contrast', preferences: { fontScale: 1, highContrast: true } },
      {
        name: '03d-dashboard-dark-theme',
        preferences: { fontScale: 1, highContrast: false },
        theme: 'dark',
      },
    ];
    for (const variant of dashboardVariants) {
      for (const item of viewports) {
        const filename = `${variant.name}-${item.suffix}.png`;
        await capture(
          browser,
          { ...variant, path: '/dashboard' },
          item.viewport,
          filename,
        );
        console.log(`Captured ${filename}`);
      }
    }
  } finally {
    await browser.close();
  }
}

function serveMockApi() {
  const port = Number(process.env.SCREENSHOT_API_PORT || 5000);
  const server = http.createServer((request, response) => {
    const origin = request.headers.origin;
    response.setHeader('Access-Control-Allow-Origin', origin || '*');
    response.setHeader('Access-Control-Allow-Credentials', 'true');
    response.setHeader('Access-Control-Allow-Methods', 'GET,POST,PATCH,DELETE,OPTIONS');
    response.setHeader('Access-Control-Allow-Headers', 'Content-Type,X-CSRF-Token');
    response.setHeader('Vary', 'Origin');
    if (request.method === 'OPTIONS') {
      response.writeHead(204).end();
      return;
    }

    const pathname = new URL(request.url, `http://127.0.0.1:${port}`).pathname.replace(/\/+$/, '');
    const data = fixtureFor(pathname, 1, false);
    response.setHeader('Content-Type', 'application/json');
    response.writeHead(data === null ? 404 : 200);
    response.end(JSON.stringify(
      data === null ? { success: false } : { success: true, data },
    ));
  });
  server.listen(port, '127.0.0.1', () => {
    console.log(`Mock API listening at http://127.0.0.1:${port}/api/v1`);
  });
}

if (process.argv[2] === '--mock-api') {
  serveMockApi();
} else {
  main().catch((error) => {
    console.error(error);
    process.exitCode = 1;
  });
}
