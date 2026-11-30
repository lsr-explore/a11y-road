import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { TeamCard } from './team-card';

const sampleMember = {
  id: '1',
  name: 'Dr. Sarah Chen',
  role: 'physician' as const,
  specialty: 'Internal Medicine',
  location: 'Seattle, WA',
  education: 'University of Washington School of Medicine',
  clinicalInterests: 'Preventive care, chronic disease management',
  personalInterests: 'Hiking, photography',
  photoUrl: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=400&h=300&fit=crop',
};

const meta: Meta<typeof TeamCard> = {
  title: 'Demo/TeamCard',
  component: TeamCard,
  parameters: {
    layout: 'centered',
  },
};

export default meta;
type Story = StoryObj<typeof TeamCard>;

export const Provider: Story = { args: sampleMember };
