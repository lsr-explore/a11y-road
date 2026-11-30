import { initialTeamMembers } from '@/data/team-members';
import { TeamCard } from './team-card';

export const TeamGrid = () => (
  <section
    id="team"
    data-a11y-name="Provider directory"
    tabIndex={-1}
    aria-labelledby="team-heading"
    className="mx-auto max-w-7xl scroll-mt-40 px-4 py-16"
  >
    <h2
      id="team-heading"
      data-a11y-name="Team heading"
      className="text-3xl font-bold text-gray-900 dark:text-gray-100"
    >
      Meet the Team
    </h2>
    <p data-a11y-name="Team description" className="mb-8 mt-2 text-gray-600 dark:text-gray-300">
      Get to know the healthcare professionals dedicated to your well-being.
    </p>
    <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
      {initialTeamMembers.map((member) => (
        <TeamCard key={member.id} {...member} />
      ))}
    </div>
  </section>
);
