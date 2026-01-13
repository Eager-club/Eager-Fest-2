import React from 'react';
import { Typography, Row, Col, Avatar } from 'antd';
import GlassCard from '../components/common/GlassCard';
import { MailOutlined, PhoneOutlined, InstagramOutlined } from '@ant-design/icons';

const { Title, Paragraph } = Typography;

export const Gallery = () => (
    <div className="container mx-auto px-4 py-8">
        <Title className="!text-center !text-inherit mb-8">Memories of Eager Fest</Title>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {[1, 2, 3, 4, 5, 6].map(i => (
                <GlassCard key={i} className="h-64 flex items-center justify-center opacity-80 hover:opacity-100 transition-opacity !p-0 overflow-hidden">
                    <img
                        src={`https://picsum.photos/seed/gallery${i}/600/400`}
                        alt={`Gallery ${i}`}
                        className="w-full h-full object-cover hover:scale-110 transition-transform duration-500"
                    />
                </GlassCard>
            ))}
        </div>
    </div>
);

export const Team = () => (
    <div className="container mx-auto px-4 py-8">
        <Title className="!text-center !text-inherit mb-8">Meet the Team</Title>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {['Coordinator', 'Tech Lead', 'Design Head', 'Sponsorship'].map((role, i) => (
                <GlassCard key={i} className="text-center p-6">
                    <Avatar size={100} src={`https://picsum.photos/seed/person${i}/200/200`} className="mb-4 ring-4 ring-purple-500/30" />
                    <Title level={4} className="!text-inherit !m-0">John Doe</Title>
                    <Paragraph className="opacity-70">{role}</Paragraph>
                </GlassCard>
            ))}
        </div>
    </div>
);

export const About = () => (
    <div className="container mx-auto px-4 py-8 max-w-3xl">
        <GlassCard className="p-8">
            <Title className="!text-inherit mb-4">About Eager Fest 2</Title>
            <Paragraph className="text-lg opacity-80 mb-6">
                Eager Fest 2 is the flagship technical and cultural festival of our college.
                Bringing together the brightest minds and the most creative souls, we aim to creating an experience
                that transcends boundaries.
            </Paragraph>
            <Paragraph className="text-lg opacity-80">
                Join us for two days of innovation, competition, and celebration.
            </Paragraph>
        </GlassCard>
    </div>
);

export const Contact = () => (
    <div className="container mx-auto px-4 py-8 max-w-2xl">
        <GlassCard className="p-8 text-center">
            <Title className="!text-inherit mb-8">Get in Touch</Title>
            <div className="space-y-6 text-xl">
                <div className="flex items-center justify-center gap-3">
                    <MailOutlined /> contact@eagerfest.com
                </div>
                <div className="flex items-center justify-center gap-3">
                    <PhoneOutlined /> +91 98765 43210
                </div>
                <div className="flex items-center justify-center gap-3">
                    <InstagramOutlined /> @eagerfest
                </div>
            </div>
        </GlassCard>
    </div>
);
