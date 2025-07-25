import type { Meta, StoryObj } from '@storybook/react';
import LongCard from '.';


// Mock data for stories
const mockLogo = 'https://images.pexels.com/photos/674010/pexels-photo-674010.jpeg';
const mockCompanyLogo = 'https://images.pexels.com/photos/674010/pexels-photo-674010.jpeg';
const mockEventLogo = 'https://images.pexels.com/photos/674010/pexels-photo-674010.jpeg';

const meta: Meta<typeof LongCard> = {
    title: 'Components/LongCard',
    component: LongCard,
    parameters: {
        layout: 'padded',
        docs: {
            description: {
                component: 'A flexible card component for displaying events, experiences, or any timeline-based information with optional nested related events.',
            },
        },
    },
    argTypes: {
        data: {
            description: 'Card data object containing all the information to display',
            control: 'object',
        },
        isEnd: {
            description: 'Whether this is the last card in a series (removes bottom border)',
            control: 'boolean',
        },
        isEditable: {
            description: 'Whether to show the edit button',
            control: 'boolean',
        },
        isChild: {
            description: 'Whether this card is a child/nested card',
            control: 'boolean',
        },
        onEdit: {
            description: 'Callback function when edit button is clicked',
            action: 'edited',
        },
    },
    tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof LongCard>;

// Basic card with minimal information
export const Basic: Story = {
    args: {
        data: {
            title: 'Software Engineer',
            subTitle: 'Tech Company Inc.',
            date: '2023 - Present',
            location: 'San Francisco, CA',
        },
        isEditable: false,
        isEnd: false,
        isChild: false,
    },
};

// Card with logo
export const WithLogo: Story = {
    args: {
        data: {
            logo: mockLogo,
            title: 'Senior Frontend Developer',
            subTitle: 'Innovation Labs',
            date: '2022 - 2023',
            location: 'New York, NY',
        },
        isEditable: false,
        isEnd: false,
        isChild: false,
    },
};



// Editable card
export const Editable: Story = {
    args: {
        data: {
            logo: mockCompanyLogo,
            title: 'Product Manager',
            subTitle: 'StartupXYZ',
            date: '2021 - 2022',
            location: 'Remote',
        },
        isEditable: true,
        isEnd: false,
        isChild: false,
    },
};

// Card without border (isEnd = true)
export const LastCard: Story = {
    args: {
        data: {
            logo: mockLogo,
            title: 'Junior Developer',
            subTitle: 'First Company',
            date: '2020 - 2021',
            location: 'Boston, MA',
        },
        isEditable: false,
        isEnd: true,
        isChild: false,
    },
};

// Card with only title (minimal data)
export const MinimalData: Story = {
    args: {
        data: {
            title: 'Freelance Web Developer',
        },
        isEditable: false,
        isEnd: false,
        isChild: false,
    },
};

// Card with related events (nested structure)
export const WithRelatedEvents: Story = {
    args: {
        data: {
            logo: mockCompanyLogo,
            title: 'Tech Conference 2024',
            subTitle: 'Annual Technology Summit',
            date: 'March 15-17, 2024',
            location: 'Austin, TX',
            relatedEvents: [
                {
                    logo: mockEventLogo,
                    title: 'Keynote: Future of AI',
                    subTitle: 'Dr. Jane Smith',
                    date: 'March 15, 9:00 AM',
                    location: 'Main Auditorium',
                },
                {
                    title: 'Workshop: React Best Practices',
                    subTitle: 'Interactive Session',
                    date: 'March 16, 2:00 PM',
                    location: 'Room 201',
                },
                {
                    logo: mockEventLogo,
                    title: 'Networking Dinner',
                    date: 'March 17, 7:00 PM',
                    location: 'Grand Ballroom',
                },
            ],
        },
        isEditable: true,
        isEnd: false,
        isChild: false,
    },
};

// Complex nested structure with multiple levels
export const ComplexNested: Story = {
    args: {
        data: {
            logo: mockCompanyLogo,
            title: 'University of Technology',
            subTitle: 'Bachelor of Computer Science',
            date: '2018 - 2022',
            location: 'Cambridge, MA',
            relatedEvents: [
                {
                    title: 'Dean\'s List',
                    date: 'Fall 2021, Spring 2022',
                },
                {
                    logo: mockEventLogo,
                    title: 'Capstone Project',
                    subTitle: 'AI-Powered Task Management System',
                    date: 'Spring 2022',
                    relatedEvents: [
                        {
                            title: 'Project Presentation',
                            date: 'May 15, 2022',
                            location: 'CS Auditorium',
                        },
                        {
                            title: 'Award: Best Technical Implementation',
                            date: 'May 20, 2022',
                        },
                    ],
                },
                {
                    title: 'Study Abroad Program',
                    subTitle: 'Technical University of Munich',
                    date: 'Fall 2020',
                    location: 'Munich, Germany',
                },
            ],
        },
        isEditable: true,
        isEnd: false,
        isChild: false,
    },
};

// Child card example (typically used within related events)
export const ChildCard: Story = {
    args: {
        data: {
            logo: mockEventLogo,
            title: 'Team Lead Promotion',
            subTitle: 'Led a team of 5 developers',
            date: 'January 2023',
        },
        isEditable: false,
        isEnd: true,
        isChild: true,
    },
};

// Timeline example with multiple cards
export const Timeline: Story = {
    render: () => (
        <div className="max-w-2xl mx-auto bg-white p-6 rounded-lg">
            <h2 className="text-2xl font-bold mb-6 text-gray-900">Professional Experience</h2>
            <div className="space-y-0">
                <LongCard
                    data={{
                        logo: mockCompanyLogo,
                        title: 'Senior Software Engineer',
                        subTitle: 'TechCorp Inc.',
                        date: '2023 - Present',
                        location: 'San Francisco, CA',
                        relatedEvents: [
                            {
                                title: 'Led Migration to Microservices',
                                subTitle: 'Reduced system latency by 40%',
                                date: 'Q2 2024',
                            },
                            {
                                title: 'Promoted to Senior Level',
                                date: 'January 2024',
                            },
                        ],
                    }}
                    isEditable={true}
                    onEdit={() => console.log('Edit clicked')}
                />
                <LongCard
                    data={{
                        logo: mockLogo,
                        title: 'Software Engineer',
                        subTitle: 'StartupXYZ',
                        date: '2021 - 2023',
                        location: 'New York, NY',
                        relatedEvents: [
                            {
                                title: 'Built Customer Dashboard',
                                subTitle: 'React & Node.js application',
                                date: '2022',
                            },
                        ],
                    }}
                    isEditable={true}
                    onEdit={() => console.log('Edit clicked')}
                />
                <LongCard
                    data={{
                        title: 'Junior Developer',
                        subTitle: 'First Company',
                        date: '2020 - 2021',
                        location: 'Boston, MA',
                    }}
                    isEditable={true}
                    isEnd={true}
                    onEdit={() => console.log('Edit clicked')}
                />
            </div>
        </div>
    ),
    parameters: {
        docs: {
            description: {
                story: 'Example of how LongCard components can be used together to create a timeline or list view.',
            },
        },
    },
};

// Playground story for testing different combinations
export const Playground: Story = {
    args: {
        data: {
            logo: mockLogo,
            title: 'Your Title Here',
            subTitle: 'Your Subtitle Here',
            date: '2024',
            location: 'Your Location',
            relatedEvents: [
                {
                    title: 'Related Event 1',
                    date: 'Date 1',
                },
                {
                    logo: mockEventLogo,
                    title: 'Related Event 2',
                    subTitle: 'With subtitle and logo',
                    date: 'Date 2',
                    location: 'Location 2',
                },
            ],
        },
        isEditable: true,
        isEnd: false,
        isChild: false,
    },
    parameters: {
        docs: {
            description: {
                story: 'Use this story to experiment with different prop combinations and see how they affect the component.',
            },
        },
    },
};