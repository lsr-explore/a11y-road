import { act, fireEvent, render, renderHook, screen } from '@testing-library/react';
import { renderToString } from 'react-dom/server';
import { afterEach, beforeEach, expect, it, vi } from 'vitest';
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupAction,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarInput,
  SidebarInset,
  SidebarMenu,
  SidebarMenuAction,
  SidebarMenuBadge,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarMenuSkeleton,
  SidebarMenuSub,
  SidebarMenuSubButton,
  SidebarMenuSubItem,
  SidebarProvider,
  SidebarRail,
  SidebarSeparator,
  SidebarTrigger,
  useIsMobile,
  useSidebar,
} from '../../index';

let mediaQuery: EventTarget;

beforeEach(() => {
  mediaQuery = new EventTarget();
  vi.stubGlobal(
    'matchMedia',
    vi.fn(() => mediaQuery),
  );
  vi.stubGlobal('innerWidth', 1024);
});

afterEach(() => {
  vi.unstubAllGlobals();
  document.cookie = 'sidebar_state=; path=/; max-age=0';
});

it('subscribes to the mobile breakpoint and unsubscribes on unmount', () => {
  const removeListener = vi.spyOn(mediaQuery, 'removeEventListener');
  const { result, unmount } = renderHook(useIsMobile);
  expect(window.matchMedia).toHaveBeenCalledWith('(max-width: 767px)');
  expect(result.current).toBe(false);

  vi.stubGlobal('innerWidth', 767);
  act(() => mediaQuery.dispatchEvent(new Event('change')));
  expect(result.current).toBe(true);

  unmount();
  expect(removeListener).toHaveBeenCalledWith('change', expect.any(Function));
});

const MobileStatus = () => <span>{useIsMobile() ? 'Mobile' : 'Desktop'}</span>;

it('uses a desktop snapshot during server rendering', () => {
  vi.stubGlobal('innerWidth', 500);
  expect(renderToString(<MobileStatus />)).toBe('<span>Desktop</span>');
});

it('requires a sidebar provider for context consumers', () => {
  expect(() => renderHook(useSidebar)).toThrow('SidebarProvider');
});

it('toggles desktop state from the trigger, rail, and keyboard shortcut', () => {
  const onClick = vi.fn();
  render(
    <SidebarProvider>
      <SidebarTrigger onClick={onClick} />
      <Sidebar collapsible="icon" aria-label="Desktop sidebar">
        <p>Navigation</p>
      </Sidebar>
      <SidebarRail aria-label="Toggle from rail" />
    </SidebarProvider>,
  );
  const sidebar = screen.getByLabelText('Desktop sidebar');
  expect(sidebar.getAttribute('data-state')).toBe('expanded');
  fireEvent.keyDown(window, { key: 'b' });
  expect(sidebar.getAttribute('data-state')).toBe('expanded');

  fireEvent.click(screen.getByRole('button', { name: 'Toggle Sidebar' }));
  expect(onClick).toHaveBeenCalledOnce();
  expect(sidebar.getAttribute('data-collapsible')).toBe('icon');
  expect(document.cookie).toContain('sidebar_state=false');

  fireEvent.keyDown(window, { key: 'b', ctrlKey: true });
  expect(sidebar.getAttribute('data-state')).toBe('expanded');
  fireEvent.keyDown(window, { key: 'b', metaKey: true });
  expect(sidebar.getAttribute('data-state')).toBe('collapsed');
  fireEvent.click(screen.getByRole('button', { name: 'Toggle from rail' }));
  expect(sidebar.getAttribute('data-state')).toBe('expanded');
});

it('keeps controlled state and renders a noncollapsible sidebar independently', () => {
  const onOpenChange = vi.fn();
  const { result } = renderHook(useSidebar, {
    wrapper: ({ children }) => (
      <SidebarProvider open={false} onOpenChange={onOpenChange}>
        <Sidebar collapsible="none" aria-label="Static sidebar">
          Always visible
        </Sidebar>
        {children}
      </SidebarProvider>
    ),
  });

  expect(result.current.open).toBe(false);
  act(() => result.current.setOpen(true));
  expect(onOpenChange).toHaveBeenCalledWith(true);
  expect(result.current.open).toBe(false);
  expect(screen.getByLabelText('Static sidebar').textContent).toBe('Always visible');
});

it('opens mobile navigation as a named dialog and dismisses it', () => {
  vi.stubGlobal('innerWidth', 600);
  render(
    <SidebarProvider>
      <SidebarTrigger />
      <Sidebar side="right">
        <SidebarMenuButton tooltip={{ children: 'Navigation help' }}>Overview</SidebarMenuButton>
      </Sidebar>
    </SidebarProvider>,
  );
  expect(screen.queryByRole('dialog')).toBeNull();
  fireEvent.click(screen.getByRole('button', { name: 'Toggle Sidebar' }));
  expect(
    screen.getByRole('dialog', { name: 'Sidebar', description: 'Displays the mobile sidebar.' }),
  ).toBeTruthy();
  expect(screen.getByRole('button', { name: 'Overview' })).toBeTruthy();
  fireEvent.click(screen.getByRole('button', { name: 'Close' }));
  expect(screen.queryByRole('dialog')).toBeNull();
});

it('composes sidebar layout and menu elements while preserving native roles', () => {
  render(
    <SidebarProvider defaultOpen={false}>
      <Sidebar variant="floating" collapsible="icon" aria-label="Navigation sidebar">
        <SidebarHeader>
          <SidebarInput aria-label="Filter navigation" />
        </SidebarHeader>
        <SidebarSeparator decorative={false} />
        <SidebarContent>
          <SidebarGroup>
            <SidebarGroupLabel>Main</SidebarGroupLabel>
            <SidebarGroupLabel asChild>
              <h2>Reports</h2>
            </SidebarGroupLabel>
            <SidebarGroupAction>Add report</SidebarGroupAction>
            <SidebarGroupAction asChild>
              <a href="#new">New report</a>
            </SidebarGroupAction>
            <SidebarGroupContent>
              <SidebarMenu>
                <SidebarMenuItem>
                  <SidebarMenuButton tooltip="Open overview">Overview</SidebarMenuButton>
                  <SidebarMenuButton asChild isActive>
                    <a href="#reports">Reports list</a>
                  </SidebarMenuButton>
                  <SidebarMenuAction showOnHover>Pin reports</SidebarMenuAction>
                  <SidebarMenuAction asChild>
                    <a href="#manage">Manage reports</a>
                  </SidebarMenuAction>
                  <SidebarMenuBadge>3</SidebarMenuBadge>
                  <SidebarMenuSub>
                    <SidebarMenuSubItem>
                      <SidebarMenuSubButton href="/weekly" size="sm" isActive>
                        Weekly
                      </SidebarMenuSubButton>
                      <SidebarMenuSubButton asChild>
                        <a href="#monthly">Monthly</a>
                      </SidebarMenuSubButton>
                    </SidebarMenuSubItem>
                  </SidebarMenuSub>
                </SidebarMenuItem>
              </SidebarMenu>
              <SidebarMenuSkeleton showIcon data-testid="loading-with-icon" />
              <SidebarMenuSkeleton data-testid="loading-without-icon" />
            </SidebarGroupContent>
          </SidebarGroup>
        </SidebarContent>
        <SidebarFooter>End of navigation</SidebarFooter>
      </Sidebar>
      <SidebarInset>Report body</SidebarInset>
    </SidebarProvider>,
  );

  expect(screen.getByLabelText('Navigation sidebar').getAttribute('data-variant')).toBe('floating');
  expect(screen.getByRole('textbox', { name: 'Filter navigation' })).toBeTruthy();
  expect(screen.getByRole('separator')).toBeTruthy();
  expect(screen.getByRole('heading', { name: 'Reports' })).toBeTruthy();
  expect(screen.getByRole('button', { name: 'Add report' })).toBeTruthy();
  expect(screen.getByRole('link', { name: 'New report' }).getAttribute('href')).toBe('#new');
  expect(screen.getByRole('link', { name: 'Reports list' }).getAttribute('data-active')).toBe(
    'true',
  );
  expect(screen.getByRole('button', { name: 'Pin reports' })).toBeTruthy();
  expect(screen.getByRole('link', { name: 'Manage reports' }).getAttribute('href')).toBe('#manage');
  expect(screen.getByText('3').getAttribute('data-sidebar')).toBe('menu-badge');
  expect(screen.getByRole('link', { name: 'Weekly' }).getAttribute('data-size')).toBe('sm');
  expect(screen.getByRole('link', { name: 'Monthly' }).getAttribute('href')).toBe('#monthly');
  expect(
    screen.getByTestId('loading-with-icon').querySelector('[data-sidebar="menu-skeleton-icon"]'),
  ).not.toBeNull();
  expect(
    screen.getByTestId('loading-without-icon').querySelector('[data-sidebar="menu-skeleton-icon"]'),
  ).toBeNull();
  expect(screen.getByText('End of navigation')).toBeTruthy();
  expect(screen.getByRole('main').textContent).toBe('Report body');

  fireEvent.focus(screen.getByRole('button', { name: 'Overview' }));
  expect(screen.getByRole('tooltip').textContent).toBe('Open overview');
});
