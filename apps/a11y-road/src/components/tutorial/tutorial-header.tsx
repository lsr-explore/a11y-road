import { PlatformHeader } from '../layout/platform-header';
import { TutorialSearch } from './tutorial-search';

export const TutorialHeader = () => (
  <div className="z-30 bg-white dark:bg-gray-900 lg:sticky lg:top-0 print:hidden">
    <PlatformHeader />
    <div className="border-b border-gray-200 dark:border-gray-700 print:hidden">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-2">
        <TutorialSearch />
      </div>
    </div>
  </div>
);
