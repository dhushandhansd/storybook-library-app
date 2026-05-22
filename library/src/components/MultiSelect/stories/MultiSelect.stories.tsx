import type { Meta, StoryObj } from '@storybook/react';
import MultiSelect from '../MultiSelect';

const meta: Meta<typeof MultiSelect> = {
  title: 'Components/MultiSelect',
  component: MultiSelect,
  tags: ['autodocs'],
  parameters: {
    layout: 'centered',
  },
  argTypes: {
    options: {
      description: 'The list of predefined tags available in the dropdown',
    },
  },
};

export default meta;
type Story = StoryObj<typeof MultiSelect>;

export const Default: Story = {
  args: {
    placeholder: 'Search or add tags...',
    options: ['React', 'TypeScript', 'Node.js', 'Storybook', 'Vite', 'SCSS', 'Tailwind'],
  },
};