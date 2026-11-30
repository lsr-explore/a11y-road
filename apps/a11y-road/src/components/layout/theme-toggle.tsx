'use client';

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuTrigger,
} from '@a11y-road/a11y-ui';
import { ChevronDown, Monitor, Moon, Sun } from 'lucide-react';
import { useSyncExternalStore } from 'react';
import { themeChangeEvent, themeStorageKey } from './theme-preference';

const options = {
  light: { label: 'Light', icon: Sun },
  dark: { label: 'Dark', icon: Moon },
  system: { label: 'System', icon: Monitor },
};

const getPreference = () => {
  const theme = document.documentElement.dataset.theme;
  return theme === 'light' || theme === 'dark' ? theme : 'system';
};

const getServerPreference = () => 'system' as const;

const subscribe = (onChange: () => void) => {
  window.addEventListener(themeChangeEvent, onChange);
  return () => window.removeEventListener(themeChangeEvent, onChange);
};

const setPreference = (theme: string) => {
  document.documentElement.dataset.theme = theme;
  try {
    localStorage.setItem(themeStorageKey, theme);
  } catch {
    // The selection still works for the current page when storage is unavailable.
  }
  window.dispatchEvent(new Event(themeChangeEvent));
};

export const ThemeToggle = () => {
  const theme = useSyncExternalStore(subscribe, getPreference, getServerPreference);
  const { label, icon: Icon } = options[theme];

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <button
          type="button"
          aria-label={`Theme: ${label}`}
          className="inline-flex min-h-9 shrink-0 items-center gap-1.5 rounded-md px-2 text-sm font-medium text-gray-700 hover:bg-gray-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700 dark:text-gray-200 dark:hover:bg-gray-800 dark:focus-visible:outline-teal-300"
        >
          <Icon aria-hidden="true" className="h-4 w-4" />
          {label}
          <ChevronDown aria-hidden="true" className="h-3 w-3" />
        </button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="border-border">
        <DropdownMenuRadioGroup
          aria-label="Color theme"
          value={theme}
          onValueChange={setPreference}
        >
          {Object.entries(options).map(([value, { label: optionLabel, icon: OptionIcon }]) => (
            <DropdownMenuRadioItem
              key={value}
              value={value}
              className="gap-2 focus:outline focus:outline-2 focus:-outline-offset-2 focus:outline-ring"
            >
              <OptionIcon aria-hidden="true" className="h-4 w-4" />
              {optionLabel}
            </DropdownMenuRadioItem>
          ))}
        </DropdownMenuRadioGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  );
};
