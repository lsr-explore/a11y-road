import { act, fireEvent, render, renderHook, screen } from '@testing-library/react';
import { afterEach, expect, it, vi } from 'vitest';
import {
  A11yDemo,
  A11yModeProvider,
  ElementRegistryProvider,
  SidePanelProvider,
  useA11yMode,
  useElementRegistry,
  useSidePanel,
} from '../index';

afterEach(() => {
  vi.restoreAllMocks();
  sessionStorage.clear();
});

const ModeToggle = () => {
  const { toggle } = useA11yMode();
  return <button onClick={toggle}>Switch mode</button>;
};

// @trace flow=clinic.examples category=functionality
it('restores accessible mode, then persists switching back to broken mode', () => {
  sessionStorage.setItem('a11y-kit-mode', 'true');
  render(
    <A11yModeProvider>
      <ElementRegistryProvider>
        <ModeToggle />
        <A11yDemo
          instanceId="demo"
          label="Example"
          broken="Broken example"
          fixed="Accessible example"
        />
      </ElementRegistryProvider>
    </A11yModeProvider>,
  );

  expect(screen.getByText('Accessible example')).toBeInTheDocument();
  fireEvent.click(screen.getByRole('button', { name: 'Switch mode' }));
  expect(screen.getByText('Broken example')).toBeInTheDocument();
  expect(sessionStorage.getItem('a11y-kit-mode')).toBe('false');
});

// @trace flow=clinic.examples category=functionality
it('keeps forced broken mode without overwriting the stored preference', () => {
  sessionStorage.setItem('demo-mode', 'true');
  const { result } = renderHook(useA11yMode, {
    wrapper: ({ children }) => (
      <A11yModeProvider storageKey="demo-mode" forceBroken>
        {children}
      </A11yModeProvider>
    ),
  });
  act(() => result.current.toggle());

  expect(result.current.isAccessible).toBe(false);
  expect(sessionStorage.getItem('demo-mode')).toBe('true');
});

// @trace flow=clinic.examples category=functionality
it('defaults to broken mode outside a provider', () => {
  const { result } = renderHook(useA11yMode);
  act(() => result.current.toggle());
  expect(result.current.isAccessible).toBe(false);
});

// @trace flow=clinic.examples category=functionality
it('opens, closes, and toggles the side panel', () => {
  const { result } = renderHook(useSidePanel, { wrapper: SidePanelProvider });
  expect(result.current.isOpen).toBe(false);
  act(() => result.current.open());
  expect(result.current.isOpen).toBe(true);
  act(() => result.current.close());
  expect(result.current.isOpen).toBe(false);
  act(() => result.current.toggle());
  expect(result.current.isOpen).toBe(true);
});

// @trace flow=clinic.examples category=functionality
it('defaults to a closed side panel outside a provider', () => {
  const { result } = renderHook(useSidePanel);
  act(() => {
    result.current.open();
    result.current.toggle();
    result.current.close();
  });
  expect(result.current.isOpen).toBe(false);
});

// @trace flow=clinic.examples category=functionality
it('tracks duplicate instance IDs and can remove individual elements or an entire ID', () => {
  const { result } = renderHook(useElementRegistry, { wrapper: ElementRegistryProvider });
  const registry = result.current;
  const first = { instanceId: 'demo', label: 'First copy', ref: { current: null } };
  const second = { ...first, label: 'Second copy', ref: { current: null } };

  registry.unregister('missing', first.ref);
  registry.register(first);
  registry.register(second);
  expect(registry.getElement('demo')).toBe(first);
  expect(registry.getAllElements()).toEqual([first, second]);

  registry.unregister('demo', first.ref);
  expect(registry.getElement('demo')).toBe(second);
  registry.unregister('demo');
  expect(registry.getElement('demo')).toBeUndefined();
  expect(registry.getAllElements()).toEqual([]);
});

// @trace flow=clinic.examples category=functionality
it('requires an element registry provider', () => {
  expect(() => renderHook(useElementRegistry)).toThrow('ElementRegistryProvider');
});

// @trace flow=clinic.examples category=functionality
it('keeps the mode switch usable when the browser denies session storage', () => {
  vi.spyOn(window, 'sessionStorage', 'get').mockImplementation(() => {
    throw new DOMException('Storage blocked', 'SecurityError');
  });
  const { result } = renderHook(useA11yMode, { wrapper: A11yModeProvider });
  expect(result.current.isAccessible).toBe(false);
  act(() => result.current.toggle());
  expect(result.current.isAccessible).toBe(true);
  act(() => result.current.toggle());
  expect(result.current.isAccessible).toBe(false);
});

// @trace flow=clinic.examples category=functionality
it('restores the saved mode and allows changes when writes fail', () => {
  sessionStorage.setItem('a11y-kit-mode', 'true');
  vi.spyOn(Storage.prototype, 'setItem').mockImplementation(() => {
    throw new DOMException('Storage full', 'QuotaExceededError');
  });
  const { result } = renderHook(useA11yMode, { wrapper: A11yModeProvider });
  expect(result.current.isAccessible).toBe(true);
  act(() => result.current.toggle());
  expect(result.current.isAccessible).toBe(false);
});
