'use client';

import GlobalLayout from '@/components/layout/Sidebar/GlobalLayout';

interface AdminGlobalLayoutProps {
  children: React.ReactNode;
}

/**
 * AdminGlobalLayout - Layout alternativo para el admin que usa el sistema de doble sidebar
 * 
 * Uso:
 * En tu layout.tsx del admin, importa y usa este componente:
 * 
 * ```tsx
 * import AdminGlobalLayout from '@/components/admin/AdminGlobalLayout';
 * 
 * export default function AdminLayout({ children }) {
 *   return <AdminGlobalLayout>{children}</AdminGlobalLayout>;
 * }
 * ```
 */
export default function AdminGlobalLayout({ children }: AdminGlobalLayoutProps) {
  return (
    <GlobalLayout>
      {children}
    </GlobalLayout>
  );
}
