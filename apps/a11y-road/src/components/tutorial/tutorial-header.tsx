import { PlatformHeader } from '../layout/platform-header';
import { TutorialSearch } from './tutorial-search';

export const TutorialHeader = () => (
  <div className="requires-js z-30 bg-white dark:bg-gray-900 lg:sticky lg:top-0 print:hidden">
    <PlatformHeader contentWidth="full" />
    <div className="border-b border-gray-200 dark:border-gray-700 print:hidden">
      <div className="flex px-4 py-2">
        <TutorialSearch />
      </div>
    </div>
  </div>
);
