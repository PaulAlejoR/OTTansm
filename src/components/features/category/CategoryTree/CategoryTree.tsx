/**
 * CategoryTree Component
 * Árbol de navegación jerárquico de categorías
 */

'use client';

import React, { useState, useCallback } from 'react';
import Image from 'next/image';
import { cn } from '@/lib/utils';
import type { CategoryTreeNode } from '@/types/category.types';

// ============================================================================
// TIPOS
// ============================================================================

export interface CategoryTreeProps {
  tree: CategoryTreeNode[];
  selectedId?: string;
  expandedIds?: string[];
  onSelect?: (node: CategoryTreeNode) => void;
  onExpand?: (id: string, expanded: boolean) => void;
  showVideoCount?: boolean;
  showIcons?: boolean;
  collapsible?: boolean;
  maxDepth?: number;
  className?: string;
}

export interface CategoryTreeNodeProps {
  node: CategoryTreeNode;
  depth: number;
  selectedId?: string;
  expandedIds: Set<string>;
  onSelect?: (node: CategoryTreeNode) => void;
  onToggle: (id: string) => void;
  showVideoCount?: boolean;
  showIcons?: boolean;
  collapsible?: boolean;
  maxDepth: number;
}

// ============================================================================
// ICONS
// ============================================================================

function ChevronIcon({ expanded, className }: { expanded: boolean; className?: string }) {
  return (
    <svg
      className={cn(
        'h-4 w-4 transition-transform duration-200',
        expanded && 'rotate-90',
        className
      )}
      fill="none"
      stroke="currentColor"
      viewBox="0 0 24 24"
    >
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
    </svg>
  );
}

function FolderIcon({ open, className }: { open?: boolean; className?: string }) {
  if (open) {
    return (
      <svg className={cn('h-5 w-5', className)} fill="currentColor" viewBox="0 0 20 20">
        <path
          fillRule="evenodd"
          d="M2 6a2 2 0 012-2h4l2 2h4a2 2 0 012 2v1H2V6zm0 3v5a2 2 0 002 2h12a2 2 0 002-2V9H2z"
          clipRule="evenodd"
        />
      </svg>
    );
  }
  return (
    <svg className={cn('h-5 w-5', className)} fill="currentColor" viewBox="0 0 20 20">
      <path d="M2 6a2 2 0 012-2h5l2 2h5a2 2 0 012 2v6a2 2 0 01-2 2H4a2 2 0 01-2-2V6z" />
    </svg>
  );
}

// ============================================================================
// TREE NODE COMPONENT
// ============================================================================

function TreeNode({
  node,
  depth,
  selectedId,
  expandedIds,
  onSelect,
  onToggle,
  showVideoCount,
  showIcons,
  collapsible,
  maxDepth,
}: CategoryTreeNodeProps) {
  const isSelected = selectedId === node.id;
  const isExpanded = expandedIds.has(node.id);
  const hasChildren = node.children.length > 0;
  const canExpand = hasChildren && depth < maxDepth;

  const handleToggle = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (canExpand) {
      onToggle(node.id);
    }
  };

  const handleSelect = () => {
    onSelect?.(node);
  };

  return (
    <li>
      <div
        className={cn(
          'flex cursor-pointer items-center gap-2 rounded-lg px-2 py-1.5',
          'transition-colors hover:bg-gray-800/60',
          isSelected && 'bg-primary-600/20 text-primary-400'
        )}
        style={{ paddingLeft: `${depth * 16 + 8}px` }}
      >
        {/* Botón expand/collapse */}
        {collapsible && (
          <button
            type="button"
            onClick={handleToggle}
            className={cn(
              'rounded p-0.5 transition-colors hover:bg-gray-700',
              !canExpand && 'invisible'
            )}
            aria-label={isExpanded ? 'Colapsar' : 'Expandir'}
          >
            <ChevronIcon expanded={isExpanded} className="text-gray-400" />
          </button>
        )}

        {/* Icono */}
        {showIcons && (
          <span className="flex-shrink-0">
            {node.iconUrl ? (
              <Image src={node.iconUrl} alt="" width={20} height={20} className="rounded" />
            ) : (
              <FolderIcon
                open={isExpanded}
                className={cn('text-gray-400', isSelected && 'text-primary-400')}
              />
            )}
          </span>
        )}

        {/* Nombre como botón */}
        <button
          type="button"
          onClick={handleSelect}
          className="flex-1 truncate text-left text-sm font-medium"
        >
          {node.name}
        </button>

        {/* Video count */}
        {showVideoCount && 'videoCount' in node && node.videoCount !== undefined ? (
          <span className="text-xs text-gray-500 tabular-nums">{String(node.videoCount)}</span>
        ) : null}
      </div>

      {/* Hijos */}
      {canExpand && isExpanded && (
        <ul className="mt-0.5">
          {node.children.map((child) => (
            <TreeNode
              key={child.id}
              node={child}
              depth={depth + 1}
              selectedId={selectedId}
              expandedIds={expandedIds}
              onSelect={onSelect}
              onToggle={onToggle}
              showVideoCount={showVideoCount}
              showIcons={showIcons}
              collapsible={collapsible}
              maxDepth={maxDepth}
            />
          ))}
        </ul>
      )}
    </li>
  );
}

// ============================================================================
// MAIN COMPONENT
// ============================================================================

export function CategoryTree({
  tree,
  selectedId,
  expandedIds: controlledExpandedIds,
  onSelect,
  onExpand,
  showVideoCount = true,
  showIcons = true,
  collapsible = true,
  maxDepth = 10,
  className,
}: CategoryTreeProps) {
  // Estado interno para expanded (controlado o no controlado)
  const [internalExpanded, setInternalExpanded] = useState<Set<string>>(
    new Set(controlledExpandedIds)
  );

  const expandedIds = controlledExpandedIds ? new Set(controlledExpandedIds) : internalExpanded;

  const handleToggle = useCallback(
    (id: string) => {
      const newExpanded = new Set(expandedIds);
      const isExpanding = !newExpanded.has(id);

      if (isExpanding) {
        newExpanded.add(id);
      } else {
        newExpanded.delete(id);
      }

      if (controlledExpandedIds) {
        onExpand?.(id, isExpanding);
      } else {
        setInternalExpanded(newExpanded);
      }
    },
    [expandedIds, controlledExpandedIds, onExpand]
  );

  if (!tree || tree.length === 0) {
    return (
      <div className="py-4 text-center text-sm text-gray-500">No hay categorías disponibles</div>
    );
  }

  return (
    <nav className={cn('py-2', className)}>
      <ul className="grid auto-cols-max grid-flow-col grid-rows-5 space-y-0.5 gap-x-12 gap-y-1">
        {tree.map((node) => (
          <TreeNode
            key={node.id}
            node={node}
            depth={0}
            selectedId={selectedId}
            expandedIds={expandedIds}
            onSelect={onSelect}
            onToggle={handleToggle}
            showVideoCount={showVideoCount}
            showIcons={showIcons}
            collapsible={collapsible}
            maxDepth={maxDepth}
          />
        ))}
      </ul>
    </nav>
  );
}

// ============================================================================
// SKELETON
// ============================================================================

const TREE_SKELETON_WIDTHS = [70, 85, 60, 90, 75, 80];

export function CategoryTreeSkeleton({ count = 6 }: { count?: number }) {
  return (
    <div className="space-y-1 py-2">
      {Array.from({ length: count }).map((_, i) => (
        <div
          key={i}
          className="flex items-center gap-2 px-3 py-2"
          style={{ paddingLeft: `${(i % 3) * 16 + 12}px` }}
        >
          <div className="h-4 w-4 animate-pulse rounded bg-gray-700" />
          <div className="h-5 w-5 animate-pulse rounded bg-gray-700" />
          <div
            className="h-4 animate-pulse rounded bg-gray-700"
            style={{ width: `${TREE_SKELETON_WIDTHS[i % TREE_SKELETON_WIDTHS.length]}%` }}
          />
        </div>
      ))}
    </div>
  );
}

export default CategoryTree;
