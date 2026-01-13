import React, { useEffect, useState } from 'react';
import { Typography, List, Tag, Button, Spin } from 'antd';
import { LogoutOutlined } from '@ant-design/icons';
import GlassCard from '../components/common/GlassCard';
import { auth, db } from '../lib/firebase';
import { collection, query, where, getDocs } from 'firebase/firestore';
import { onAuthStateChanged, signOut } from 'firebase/auth';
import { useNavigate } from 'react-router-dom';

const { Title, Text } = Typography;

const Dashboard = () => {
    const [user, setUser] = useState(null);
    const [registrations, setRegistrations] = useState([]);
    const [loading, setLoading] = useState(true);
    const navigate = useNavigate();

    useEffect(() => {
        const unsubscribe = onAuthStateChanged(auth, async (currentUser) => {
            if (!currentUser) {
                navigate('/auth');
            } else {
                setUser(currentUser);
                await fetchRegistrations(currentUser.uid);
            }
        });
        return () => unsubscribe();
    }, [navigate]);

    const fetchRegistrations = async (userId) => {
        try {
            const q = query(collection(db, "registrations"), where("userId", "==", userId));
            const querySnapshot = await getDocs(q);
            const regs = [];
            querySnapshot.forEach((doc) => {
                regs.push({ id: doc.id, ...doc.data() });
            });
            setRegistrations(regs);
        } catch (error) {
            console.error("Error fetching registrations:", error);
        } finally {
            setLoading(false);
        }
    };

    const handleLogout = async () => {
        await signOut(auth);
        navigate('/');
    };

    if (loading) return <div className="flex justify-center py-20"><Spin size="large" /></div>;

    return (
        <div className="container mx-auto px-4 py-8">
            <GlassCard className="mb-8 flex justify-between items-center">
                <div>
                    <Title level={3} className="!text-inherit !mb-0">Hello, {user?.displayName}</Title>
                    <Text className="!text-inherit opacity-70">{user?.email}</Text>
                </div>
                <Button icon={<LogoutOutlined />} onClick={handleLogout}>Logout</Button>
            </GlassCard>

            <Title level={4} className="!text-inherit mb-4">Your Registrations</Title>

            {registrations.length === 0 ? (
                <GlassCard className="text-center py-10 opacity-70">
                    <p>You haven't registered for any events yet.</p>
                    <Button type="link" onClick={() => navigate('/events')}>Browse Events</Button>
                </GlassCard>
            ) : (
                <div className="grid gap-4">
                    {registrations.map(reg => (
                        <GlassCard key={reg.id} className="flex flex-col gap-2">
                            <div className="flex justify-between">
                                <Text strong className="text-lg">Registration ID: {reg.id}</Text>
                                <Tag color="green">Confirmed</Tag>
                            </div>
                            <div className="mt-2">
                                <Text className="block opacity-80">Events:</Text>
                                <div className="flex flex-wrap gap-2 mt-1">
                                    {reg.events && reg.events.map(event => (
                                        <Tag key={event} color="blue">{event.toUpperCase()}</Tag>
                                    ))}
                                </div>
                            </div>
                        </GlassCard>
                    ))}
                </div>
            )}
        </div>
    );
};

export default Dashboard;
