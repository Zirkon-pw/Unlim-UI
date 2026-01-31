import type { Meta, StoryObj } from '@storybook/react';
import { Button } from './Button';

const meta: Meta<typeof Button> = {
  title: 'Components/Button',
  component: Button,
  // Добавляем параметры, чтобы Storybook точно распознал CSF
  parameters: {
    layout: 'centered',
  },
  argTypes: {
    disabled: { control: 'boolean' },
    hidden: { control: 'boolean' },
    children: { control: 'text' },
  },
};

// ЭТОТ ЭКСПОРТ ОБЯЗАТЕЛЕН
export default meta;

type Story = StoryObj<typeof Button>;

export const Default: Story = {
  args: {
    children: "ыва",
  },
};

export const Disabled: Story = {
  args: {
    children: '🔒',
    disabled: true,
  },
};
