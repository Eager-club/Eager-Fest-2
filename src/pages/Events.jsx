import React, { useState } from 'react';
import { Typography, Tabs, Button, Tag } from 'antd';
import GlassCard from '../components/common/GlassCard';

const { Title, Paragraph } = Typography;

const eventsData = [
    { id: 1, title: 'Code Wars', category: 'Tech', description: 'Competitive programming contest.', image: 'https://picsum.photos/seed/code/400/300' },
    { id: 2, title: 'Robo Soccer', category: 'Tech', description: 'Build and battle your bots.', image: 'https://picsum.photos/seed/robo/400/300' },
    { id: 3, title: 'Web Design', category: 'Tech', description: 'Create stunning websites.', image: 'https://picsum.photos/seed/web/400/300' },
    { id: 4, title: 'Dance Off', category: 'Non-Tech', description: 'Solo and group dance battles.', image: 'https://picsum.photos/seed/dance/400/300' },
    { id: 5, title: 'Battle of Bands', category: 'Non-Tech', description: 'Rock out heavily.', image: 'https://picsum.photos/seed/band/400/300' },
    { id: 6, title: 'Photography', category: 'Non-Tech', description: 'Capture the moment.', image: 'https://picsum.photos/seed/photo/400/300' },
    { id: 7, title: 'AI Workshop', category: 'Workshop', description: 'Intro to Generative AI.', image: 'https://picsum.photos/seed/ai/400/300' },
    { id: 8, title: 'IoT Bootcamp', category: 'Workshop', description: 'Connect the world.', image: 'https://picsum.photos/seed/iot/400/300' },
];

const Events = () => {
    const [activeTab, setActiveTab] = useState('All');

    const filteredEvents = activeTab === 'All'
        ? eventsData
        : eventsData.filter(e => e.category === activeTab);

    const items = ['All', 'Tech', 'Non-Tech', 'Workshop'].map(key => ({
        key,
        label: key,
    }));

    const onChange = (key) => {
        setActiveTab(key);
    };

    return (
        <div className="container mx-auto px-4 py-8">
            <div className="text-center mb-12">
                <Title className="!text-inherit">Events Schedule</Title>
                <p className="text-lg opacity-80">Explore our diverse range of technical and cultural events.</p>
            </div>

            <div className="flex justify-center mb-8">
                <Tabs defaultActiveKey="All" items={items} onChange={onChange} centered type="card" className="glass-tabs" />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredEvents.map(event => (
                    <GlassCard key={event.id} hoverEffect className="flex flex-col h-full !p-0 overflow-hidden">
                        <div className="h-48 w-full overflow-hidden">
                            <img src={event.image} alt={event.title} className="w-full h-full object-cover transition-transform duration-500 hover:scale-110" />
                        </div>
                        <div className="p-6 flex flex-col flex-grow">
                            <div className="flex justify-between items-start mb-2">
                                <Title level={4} className="!text-inherit !m-0">{event.title}</Title>
                                <Tag color={event.category === 'Tech' ? 'blue' : event.category === 'Workshop' ? 'gold' : 'purple'}>
                                    {event.category}
                                </Tag>
                            </div>
                            <Paragraph className="!text-inherit opacity-80 flex-grow">
                                {event.description}
                            </Paragraph>
                            <div className="mt-4 pt-4 border-t border-white/20 flex gap-2">
                                <Button block>Details</Button>
                                <Button type="primary" block>Register</Button>
                            </div>
                        </div>
                    </GlassCard>
                ))}
            </div>
        </div>
    );
};

export default Events;
