'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

const THEME = {
  primary: '#6366f1',
  light: '#eef2ff',
  hover: '#e0e7ff',
};

// ==================== ICONOS PEQUEÑOS ====================
const ChevronRightIcon = ({ className = "h-4 w-4" }: { className?: string }) => (
  <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
  </svg>
);

const CloseIcon = ({ className = "h-5 w-5" }: { className?: string }) => (
  <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
  </svg>
);

const PlusIcon = ({ className = "h-5 w-5" }: { className?: string }) => (
  <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
  </svg>
);

// ==================== TIPOS ====================
export interface SubMenuItem {
  name: string;
  href: string;
  icon?: React.ComponentType<{ className?: string }>;
}

export interface SubMenuSection {
  title?: string;
  items: SubMenuItem[];
  action?: {
    label: string;
    href: string;
  };
}

// ==================== COMPONENTE ====================
interface SecondarySidebarProps {
  categoryId: string;
  categoryName: string;
  sections: SubMenuSection[];
  onClose: () => void;
}

export default function SecondarySidebar({
  categoryId,
  categoryName,
  sections,
  onClose,
}: SecondarySidebarProps) {
  const pathname = usePathname();

  const isActive = (href: string) => {
    if (href === '/') return pathname === '/';
    return pathname === href || pathname.startsWith(href + '/');
  };

  return (
    <aside className="h-full w-64 bg-white border-r border-gray-200 flex flex-col shadow-sm">
      {/* Header */}
      <div className="h-16 flex items-center justify-between px-4 border-b border-gray-200">
        <h2 className="text-base font-semibold text-gray-900 truncate">
          {categoryName}
        </h2>
        <button
          onClick={(e) => {
            e.stopPropagation();
            onClose();
          }}
          className="p-1.5 rounded-lg hover:bg-gray-100 text-gray-500 hover:text-gray-700 transition-colors"
          aria-label="Cerrar panel"
          type="button"
        >
          <CloseIcon />
        </button>
      </div>

      {/* Navigation */}
      <nav className="flex-1 overflow-y-auto py-4">
        {sections.map((section, sectionIndex) => (
          <div key={sectionIndex} className="mb-6">
            {/* Section Title */}
            {section.title && (
              <h3 className="px-4 mb-2 text-xs font-semibold text-gray-500 uppercase tracking-wider">
                {section.title}
              </h3>
            )}

            {/* Section Items */}
            <ul className="space-y-1 px-2">
              {section.items.map((item) => {
                const active = isActive(item.href);
                const ItemIcon = item.icon;
                
                return (
                  <li key={item.name}>
                    <Link
                      href={item.href}
                      className={`group flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all duration-200 relative ${
                        active 
                          ? 'text-white shadow-sm' 
                          : 'text-gray-700 hover:bg-gray-50 hover:text-gray-900'
                      }`}
                      style={active ? {
                        backgroundColor: THEME.primary,
                      } : {}}
                    >
                      {ItemIcon ? (
                        <ItemIcon className="h-4 w-4 flex-shrink-0" />
                      ) : (
                        <ChevronRightIcon className="h-4 w-4 flex-shrink-0 text-gray-400" />
                      )}
                      <span className="text-sm font-medium truncate flex-1">
                        {item.name}
                      </span>
                    </Link>
                  </li>
                );
              })}
            </ul>

            {/* Section Action Button */}
            {section.action && (
              <div className="px-2 mt-2">
                <Link
                  href={section.action.href}
                  className="flex items-center gap-2 px-3 py-2 rounded-xl text-sm font-medium transition-all duration-200 hover:shadow-sm"
                  style={{ 
                    color: THEME.primary,
                    backgroundColor: `${THEME.primary}10`,
                    border: `1px solid ${THEME.primary}30`
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.backgroundColor = `${THEME.primary}20`;
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.backgroundColor = `${THEME.primary}10`;
                  }}
                >
                  <PlusIcon className="h-4 w-4" />
                  <span>{section.action.label}</span>
                </Link>
              </div>
            )}
          </div>
        ))}
      </nav>
    </aside>
  );
}