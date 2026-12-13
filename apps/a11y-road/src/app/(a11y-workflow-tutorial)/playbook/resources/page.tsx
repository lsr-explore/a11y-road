import { playbookResourceGroups } from '@/data/playbook-resources';

export const metadata = {
  title: 'Accessibility Resources',
  description: 'Find the Accessibility Playbook’s references and further reading by topic.',
};

export default function ResourcesPage() {
  return (
    <>
      <h1>Accessibility Resources</h1>
      <p>Browse the Playbook’s references and further reading by topic.</p>
      {playbookResourceGroups.map(({ id, title, resources }) => (
        <section key={id} aria-labelledby={id}>
          <h2 id={id}>{title}</h2>
          <ul>
            {resources.map(({ href, label, description, creator }) => (
              <li key={href}>
                <a href={href}>{label}</a>
                <span className="block text-sm">Credit: {creator}</span>
                <span className="block">{description}</span>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </>
  );
}
