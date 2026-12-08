import { fireEvent, render, screen } from '@testing-library/react';
import { afterEach, expect, it, vi } from 'vitest';
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSeparator,
  DropdownMenuShortcut,
  DropdownMenuSub,
  DropdownMenuSubContent,
  DropdownMenuSubTrigger,
  DropdownMenuTrigger,
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuIndicator,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectSeparator,
  SelectTrigger,
  SelectValue,
} from '../../index';

afterEach(() => vi.unstubAllGlobals());

it.each([false, true])('exposes dropdown commands and selection states (inset: %s)', (inset) => {
  const select = vi.fn();
  render(
    <DropdownMenu defaultOpen modal={false}>
      <DropdownMenuTrigger>Actions</DropdownMenuTrigger>
      <DropdownMenuContent>
        <DropdownMenuGroup>
          <DropdownMenuLabel inset={inset}>Actions</DropdownMenuLabel>
          <DropdownMenuItem inset={inset} onSelect={select}>
            Save <DropdownMenuShortcut>Ctrl+S</DropdownMenuShortcut>
          </DropdownMenuItem>
        </DropdownMenuGroup>
        <DropdownMenuSeparator />
        <DropdownMenuCheckboxItem checked>Show details</DropdownMenuCheckboxItem>
        <DropdownMenuRadioGroup value="name">
          <DropdownMenuRadioItem value="name">Sort by name</DropdownMenuRadioItem>
        </DropdownMenuRadioGroup>
        <DropdownMenuSub>
          <DropdownMenuSubTrigger inset={inset}>More</DropdownMenuSubTrigger>
          <DropdownMenuSubContent>
            <DropdownMenuItem>Duplicate</DropdownMenuItem>
          </DropdownMenuSubContent>
        </DropdownMenuSub>
      </DropdownMenuContent>
    </DropdownMenu>,
  );
  expect(
    screen.getByRole('menuitemcheckbox', { name: 'Show details', checked: true }),
  ).toBeTruthy();
  expect(screen.getByRole('menuitemradio', { name: 'Sort by name', checked: true })).toBeTruthy();
  expect(screen.getByRole('separator')).toBeTruthy();
  const more = screen.getByRole('menuitem', { name: 'More' });
  expect(more.classList.contains('pl-8')).toBe(inset);
  fireEvent.keyDown(more, { key: 'ArrowRight' });
  expect(screen.getByRole('menuitem', { name: 'Duplicate' })).toBeTruthy();
  fireEvent.click(screen.getByRole('menuitem', { name: 'Save Ctrl+S' }));
  expect(select).toHaveBeenCalledOnce();
});

it('opens a navigation group and exposes its destination', () => {
  vi.stubGlobal(
    'ResizeObserver',
    class {
      observe = vi.fn();
      unobserve = vi.fn();
      disconnect = vi.fn();
    },
  );
  render(
    <NavigationMenu aria-label="Site">
      <NavigationMenuList>
        <NavigationMenuItem value="resources">
          <NavigationMenuTrigger>Resources</NavigationMenuTrigger>
          <NavigationMenuContent>
            <NavigationMenuLink href="/guide">Guide</NavigationMenuLink>
          </NavigationMenuContent>
        </NavigationMenuItem>
        <NavigationMenuIndicator />
      </NavigationMenuList>
    </NavigationMenu>,
  );
  expect(screen.getByRole('navigation', { name: 'Site' })).toBeTruthy();
  const trigger = screen.getByRole('button', { name: 'Resources' });
  expect(trigger.getAttribute('aria-expanded')).toBe('false');
  fireEvent.click(trigger);
  expect(trigger.getAttribute('aria-expanded')).toBe('true');
  expect(screen.getByRole('link', { name: 'Guide' }).getAttribute('href')).toBe('/guide');
});

it.each([undefined, 'item-aligned'] as const)(
  'shows grouped select options and updates the value (%s)',
  (position) => {
    const change = vi.fn();
    const scrollIntoView = Object.getOwnPropertyDescriptor(HTMLElement.prototype, 'scrollIntoView');
    Object.defineProperty(HTMLElement.prototype, 'scrollIntoView', {
      configurable: true,
      value: vi.fn(),
    });
    try {
      render(
        <Select defaultValue="red" onValueChange={change}>
          <SelectTrigger aria-label="Color">
            <SelectValue />
          </SelectTrigger>
          <SelectContent position={position}>
            <SelectGroup>
              <SelectLabel>Colors</SelectLabel>
              <SelectItem value="red">Red</SelectItem>
              <SelectSeparator />
              <SelectItem value="blue">Blue</SelectItem>
            </SelectGroup>
          </SelectContent>
        </Select>,
      );
      const trigger = screen.getByRole('combobox', { name: 'Color' });
      expect(trigger.textContent).toBe('Red');
      fireEvent.keyDown(trigger, { key: 'Enter' });
      expect(screen.getByRole('group', { name: 'Colors' })).toBeTruthy();
      expect(screen.getByRole('option', { name: 'Red' }).getAttribute('data-state')).toBe(
        'checked',
      );
      fireEvent.click(screen.getByRole('option', { name: 'Blue' }));
      expect(change).toHaveBeenCalledWith('blue');
      expect(trigger.textContent).toBe('Blue');
      expect(screen.queryByRole('listbox')).toBeNull();
    } finally {
      if (scrollIntoView) {
        Object.defineProperty(HTMLElement.prototype, 'scrollIntoView', scrollIntoView);
      } else {
        Reflect.deleteProperty(HTMLElement.prototype, 'scrollIntoView');
      }
    }
  },
);
