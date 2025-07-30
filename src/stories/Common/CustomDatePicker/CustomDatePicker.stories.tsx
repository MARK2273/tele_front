import React, { useState } from 'react';

import CustomDatePicker from './CustomDatePicker';
import type { Meta, StoryObj } from '@storybook/react-vite';

const meta: Meta<typeof CustomDatePicker> = {
  title: 'Common/CustomDatePicker',
  component: CustomDatePicker,
  tags: ['autodocs'],
  argTypes: {
    onChange: { action: 'date selected' },
  },
};

export default meta;

type Story = StoryObj<typeof CustomDatePicker>;

export const Default: Story = {
  render: (args) => {
    const [selected, setSelected] = useState<Date | null>(null);
    return (
      <CustomDatePicker
        {...args}
        selected={selected}
        onChange={(date) => {
          setSelected(date);
          args.onChange?.(date); // call Storybook action
        }}
      />
    );
  },

  args: {
    placeholderText: 'Pick a date',
    showMonthDropdown: true,
    showYearDropdown: true,
    scrollableYearDropdown: true,
    dropdownMode: 'scroll',
  },
};
