export type CaregiverPermission = 'VIEW_SUMMARY' | 'VIEW_TRANSACTIONS' | 'VIEW_REPORTS';

export const caregiverPermissionLabels: Record<CaregiverPermission, string> = {
  VIEW_SUMMARY: 'مشاهدهٔ خلاصهٔ مالی',
  VIEW_TRANSACTIONS: 'مشاهدهٔ تراکنش‌ها',
  VIEW_REPORTS: 'مشاهدهٔ گزارش‌ها',
};
