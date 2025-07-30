import type { Meta, StoryObj } from '@storybook/react';
import React, { useState } from 'react';
import Modal from './Modal';

const meta: Meta<typeof Modal> = {
  title: 'Components/Modal',
  component: Modal,
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component:
          'A reusable modal component with customizable size, title, and close behavior.',
      },
    },
  },
  tags: ['autodocs'],
  argTypes: {
    title: {
      control: 'text',
      description: 'Modal title text',
    },
    className: {
      control: 'text',
      description: 'Additional CSS classes for custom styling',
    },
    children: {
      control: false,
      description: 'Content inside the modal',
    },
    size: {
      control: { type: 'radio' },
      options: ['sm', 'md', 'lg'],
      description: 'Size of the modal',
    },
    isOpen: {
      control: 'boolean',
      description: 'Controls whether the modal is visible',
    },
    onClose: {
      action: 'closed',
      description: 'Callback function when modal is closed',
    },
    closeButton: {
      control: 'boolean',
      description: 'Show or hide the close button',
    },
  },
};

export default meta;
type Story = StoryObj<typeof Modal>;

// Default story with interactive controls
export const Default: Story = {
  args: {
    title: 'Modal Title',
    size: 'md',
    isOpen: true,
    closeButton: true,
    children: (
      <div>
        <p>This is the modal content.</p>
        <p>You can add any React components or elements here.</p>
      </div>
    ),
  },
};

// Small modal story
export const Small: Story = {
  args: {
    title: 'Small Modal',
    size: 'sm',
    isOpen: true,
    closeButton: true,
    children: <p>Content in a small modal.</p>,
  },
};

// Large modal story
export const Large: Story = {
  args: {
    title: 'Large Modal',
    size: 'lg',
    isOpen: true,
    closeButton: true,
    children: (
      <div>
        <p>Content in a large modal.</p>
        <p>This modal has more space for content.</p>
      </div>
    ),
  },
};

// Modal without close button
export const NoCloseButton: Story = {
  args: {
    title: 'Modal Without Close Button',
    size: 'md',
    isOpen: true,
    closeButton: false,
    children: <p>This modal has no close button.</p>,
  },
};

// Interactive modal with toggle
export const Interactive: Story = {
  render: (args) => {
    const [isOpen, setIsOpen] = useState(false);
    return (
      <div>
        <button
          className="bg-blue-500 text-white px-4 py-2 rounded"
          onClick={() => setIsOpen(true)}
        >
          Open Modal
        </button>
        <Modal
          {...args}
          isOpen={isOpen}
          onClose={() => setIsOpen(false)}
          children={
            <div>
              <p>This is an interactive modal.</p>
              <p>Click the button below or outside to close.</p>
              <button
                className="mt-4 bg-gray-200 px-4 py-2 rounded"
                onClick={() => setIsOpen(false)}
              >
                Close Modal
              </button>
            </div>
          }
        />
      </div>
    );
  },
  args: {
    title: 'Interactive Modal',
    size: 'md',
    closeButton: true,
  },
};
