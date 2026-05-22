import type { Meta, StoryObj } from '@storybook/react';
import Card from '../Card';
import { fn } from '@storybook/test';
import Tag from '../../Tag/Tag';
import { Primary as PrimaryTag } from '../../Tag/stories/Tag.stories';

const meta: Meta<typeof Card> = {
  title: 'Components/Card',
  component: Card,
  subcomponents: { Tag } as any,
  tags: ['autodocs'],
  args: { onClick: fn() },
};

export default meta;
type Story = StoryObj<typeof Card>;

export const Default: Story = {
  args: {
    label: 'Responsive Component Library',
    description: 'movie',
    tags: ['React', 'TypeScript', 'Storybook', 'SCSS'],
  },
};

export const ManyTags: Story = {
  args: {
    label: 'A Card with many tags to test wrapping logic',
    description: 'movie',
    tags: ['Web', 'Design', 'Frontend', 'UI', 'UX', 'Development', 'Mobile', 'Desktop'],
  },
};

export const CardWithSpecificTag: Story = {
  args: {
    ...Default.args,
    label: 'Card using Tag from Tag Story',
    tags: [PrimaryTag.args?.label as string],
  },
};