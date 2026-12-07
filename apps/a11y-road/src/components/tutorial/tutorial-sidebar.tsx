'use client';

import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarMenuSub,
  SidebarMenuSubButton,
  SidebarMenuSubItem,
} from '@a11y-road/a11y-ui';
import Link from 'next/link';
import { newTabLinkProps } from '@/components/layout/learning-resource-links';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import {
  foundationGroups,
  type TutorialPage,
  tutorialPages,
  tutorialPhases,
} from '@/data/tutorial-navigation';

const PLAYBOOK_HREF = '/tutorial';

const toGroupId = (group: string) =>
  `tutorial-nav-${group.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`;

export const TutorialSidebar = () => {
  const pathname = usePathname();
  const [expandedSlugs, setExpandedSlugs] = useState<Set<string>>(new Set());

  // Auto-expand when navigating to a child page
  useEffect(() => {
    for (const page of tutorialPages) {
      if (!page.children) continue;
      const href = `/tutorial/${page.slug}`;
      const isOnParentOrChild =
        pathname === href || page.children.some((child) => pathname === `${href}/${child.slug}`);
      if (isOnParentOrChild) {
        setExpandedSlugs((prev) => {
          if (prev.has(page.slug)) return prev;
          const next = new Set(prev);
          next.add(page.slug);
          return next;
        });
      }
    }
  }, [pathname]);

  const toggleExpanded = (slug: string) => {
    setExpandedSlugs((prev) => {
      const next = new Set(prev);
      if (next.has(slug)) {
        next.delete(slug);
      } else {
        next.add(slug);
      }
      return next;
    });
  };

  const renderPages = (pages: TutorialPage[]) =>
    pages.map((page) => (
      <TutorialNavItem
        key={page.slug}
        page={page}
        pathname={pathname}
        isExpanded={expandedSlugs.has(page.slug)}
        onToggle={() => toggleExpanded(page.slug)}
      />
    ));

  const isPlaybookCurrent = pathname === PLAYBOOK_HREF;

  return (
    <Sidebar aria-label="Tutorial navigation">
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupContent>
            <SidebarMenu>
              <SidebarMenuItem>
                <SidebarMenuButton asChild isActive={isPlaybookCurrent}>
                  <Link
                    href={PLAYBOOK_HREF}
                    {...newTabLinkProps}
                    aria-current={isPlaybookCurrent ? 'page' : undefined}
                    className="font-semibold"
                  >
                    Accessibility Playbook
                  </Link>
                </SidebarMenuButton>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>

        {tutorialPhases.map((phase) => {
          const phasePages = tutorialPages.filter((page) => page.phase === phase.id);
          const hasSubGroups = phasePages.some((page) => page.group);
          // A phase with a single page lists that page and its sub-pages directly,
          // without an extra expand/collapse level.
          const singlePage = phasePages.length === 1 ? phasePages[0] : undefined;

          let phaseContent: React.ReactNode;
          if (hasSubGroups) {
            phaseContent = foundationGroups.map((group) => (
              <div key={group} className="mt-1">
                <SidebarGroupLabel asChild className="h-6 pl-4">
                  <h3 id={toGroupId(group)}>{group}</h3>
                </SidebarGroupLabel>
                <SidebarMenu aria-labelledby={toGroupId(group)}>
                  {renderPages(phasePages.filter((page) => page.group === group))}
                </SidebarMenu>
              </div>
            ));
          } else if (singlePage) {
            phaseContent = (
              <SidebarMenu>
                <FlatPageItems page={singlePage} pathname={pathname} />
              </SidebarMenu>
            );
          } else {
            phaseContent = <SidebarMenu>{renderPages(phasePages)}</SidebarMenu>;
          }

          return (
            <SidebarGroup key={phase.id}>
              <SidebarGroupLabel asChild className="text-sm font-semibold text-sidebar-foreground">
                <h2>
                  {phase.number}. {phase.title}
                </h2>
              </SidebarGroupLabel>
              <SidebarGroupContent>{phaseContent}</SidebarGroupContent>
            </SidebarGroup>
          );
        })}
      </SidebarContent>
    </Sidebar>
  );
};

interface TutorialNavItemProps {
  page: TutorialPage;
  pathname: string;
  isExpanded: boolean;
  onToggle: () => void;
}

const TutorialNavItem = ({ page, pathname, isExpanded, onToggle }: TutorialNavItemProps) => {
  const href = `/tutorial/${page.slug}`;
  const isCurrent = pathname === href;
  const isChildActive =
    page.children?.some((child) => pathname === `${href}/${child.slug}`) ?? false;

  return (
    <SidebarMenuItem>
      <SidebarMenuButton
        asChild
        isActive={isCurrent || isChildActive}
        onClick={
          page.children
            ? (event) => {
                event.preventDefault();
                onToggle();
              }
            : undefined
        }
      >
        {page.children ? (
          <button
            type="button"
            aria-expanded={isExpanded}
            aria-label={`${isExpanded ? 'Collapse' : 'Expand'} ${page.title} sub-pages`}
          >
            <ChevronIcon isExpanded={isExpanded} />
            <span>{page.title}</span>
          </button>
        ) : (
          <Link href={href} {...newTabLinkProps} aria-current={isCurrent ? 'page' : undefined}>
            {page.title}
          </Link>
        )}
      </SidebarMenuButton>

      {page.children && isExpanded && (
        <SidebarMenuSub>
          <SidebarMenuSubItem key={`${page.slug}-parent`}>
            <SidebarMenuSubButton asChild isActive={isCurrent}>
              <Link href={href} {...newTabLinkProps} aria-current={isCurrent ? 'page' : undefined}>
                Overview
              </Link>
            </SidebarMenuSubButton>
          </SidebarMenuSubItem>
          {page.children.map((child) => {
            const childHref = `${href}/${child.slug}`;
            const isChildCurrent = pathname === childHref;

            return (
              <SidebarMenuSubItem key={child.slug}>
                <SidebarMenuSubButton asChild isActive={isChildCurrent}>
                  <Link
                    href={childHref}
                    {...newTabLinkProps}
                    aria-current={isChildCurrent ? 'page' : undefined}
                  >
                    {child.title}
                  </Link>
                </SidebarMenuSubButton>
              </SidebarMenuSubItem>
            );
          })}
        </SidebarMenuSub>
      )}
    </SidebarMenuItem>
  );
};

interface FlatPageItemsProps {
  page: TutorialPage;
  pathname: string;
}

const FlatPageItems = ({ page, pathname }: FlatPageItemsProps) => {
  const href = `/tutorial/${page.slug}`;
  const links = [
    { href, title: page.title },
    ...(page.children ?? []).map((child) => ({
      href: `${href}/${child.slug}`,
      title: child.title,
    })),
  ];

  return links.map((link) => {
    const isCurrent = pathname === link.href;
    return (
      <SidebarMenuItem key={link.href}>
        <SidebarMenuButton asChild isActive={isCurrent}>
          <Link href={link.href} {...newTabLinkProps} aria-current={isCurrent ? 'page' : undefined}>
            {link.title}
          </Link>
        </SidebarMenuButton>
      </SidebarMenuItem>
    );
  });
};

const ChevronIcon = ({ isExpanded }: { isExpanded: boolean }) => (
  <svg
    className={`h-4 w-4 shrink-0 transition-transform ${isExpanded ? 'rotate-90' : ''}`}
    fill="currentColor"
    viewBox="0 0 20 20"
    aria-hidden="true"
  >
    <path
      fillRule="evenodd"
      d="M7.21 14.77a.75.75 0 01.02-1.06L11.168 10 7.23 6.29a.75.75 0 111.04-1.08l4.5 4.25a.75.75 0 010 1.08l-4.5 4.25a.75.75 0 01-1.06-.02z"
      clipRule="evenodd"
    />
  </svg>
);
