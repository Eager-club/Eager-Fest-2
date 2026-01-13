import React, { useState, useEffect } from 'react';
import { Steps, Form, Input, Select, Button, message, Result, Spin } from 'antd';
import { UserOutlined, BookOutlined, CheckCircleOutlined, RocketOutlined } from '@ant-design/icons';
import GlassCard from '../components/common/GlassCard';
import { db, auth } from '../lib/firebase';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';
import { onAuthStateChanged } from 'firebase/auth';
import { useNavigate } from 'react-router-dom';

const { Option } = Select;

const Register = () => {
    const [currentStep, setCurrentStep] = useState(0);
    const [form] = Form.useForm();
    const [loading, setLoading] = useState(false);
    const [registrationId, setRegistrationId] = useState(null);
    const [user, setUser] = useState(null);
    const navigate = useNavigate();

    useEffect(() => {
        const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
            if (!currentUser) {
                message.warning('Please login to register.');
                navigate('/auth');
            } else {
                setUser(currentUser);
                form.setFieldsValue({
                    name: currentUser.displayName,
                    email: currentUser.email
                });
            }
        });
        return () => unsubscribe();
    }, [navigate, form]);

    const onFinish = async (values) => {
        setLoading(true);
        try {
            const docRef = await addDoc(collection(db, "registrations"), {
                userId: user.uid,
                ...values,
                timestamp: serverTimestamp()
            });
            setRegistrationId(docRef.id);
            setCurrentStep(2);
            message.success('Registration successful!');
        } catch (error) {
            console.error("Error adding document: ", error);
            message.error('Registration failed. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    const next = () => {
        form.validateFields().then(() => {
            setCurrentStep(currentStep + 1);
        }).catch(() => {
            // Validation failed
        });
    };

    const prev = () => setCurrentStep(currentStep - 1);

    const steps = [
        { title: 'Personal Details', icon: <UserOutlined /> },
        { title: 'Event Selection', icon: <BookOutlined /> },
        { title: 'Confirmation', icon: <CheckCircleOutlined /> },
    ];

    const eventOptions = [
        { label: 'Code Wars (Tech)', value: 'code_wars' },
        { label: 'Robo Soccer (Tech)', value: 'robo_soccer' },
        { label: 'Dance Off (Non-Tech)', value: 'dance_off' },
        { label: 'AI Workshop', value: 'ai_workshop' },
    ];

    return (
        <div className="container mx-auto px-4 py-12 max-w-4xl">
            <div className="mb-10 text-center">
                <h1 className="text-4xl font-bold mb-2 bg-gradient-to-r from-purple-400 to-pink-600 bg-clip-text text-transparent">
                    Event Registration
                </h1>
                <p className="opacity-70">Secure your spot at Eager Fest 2</p>
            </div>

            <GlassCard className="p-8">
                <Steps current={currentStep} items={steps} className="mb-8" />

                {currentStep < 2 && (
                    <Form form={form} layout="vertical" onFinish={onFinish} initialValues={{ prefix: '+91' }}>

                        {/* Step 0: Personal Details */}
                        <div className={currentStep === 0 ? 'block' : 'hidden'}>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <Form.Item name="name" label="Full Name" rules={[{ required: true }]}>
                                    <Input size="large" readOnly className="pointer-events-none opacity-70" />
                                </Form.Item>
                                <Form.Item name="email" label="Email" rules={[{ required: true }]}>
                                    <Input size="large" readOnly className="pointer-events-none opacity-70" />
                                </Form.Item>
                                <Form.Item name="phone" label="Phone Number" rules={[{ required: true, message: 'Please enter phone number' }]}>
                                    <Input size="large" placeholder="Enter your mobile number" />
                                </Form.Item>
                                <Form.Item name="college" label="College Name" rules={[{ required: true }]}>
                                    <Input size="large" placeholder="Enter your college name" />
                                </Form.Item>
                                <Form.Item name="branch" label="Branch" rules={[{ required: true }]}>
                                    <Select size="large" placeholder="Select Branch">
                                        <Option value="CSE">CSE</Option>
                                        <Option value="ECE">ECE</Option>
                                        <Option value="MECH">MECH</Option>
                                        <Option value="CIVIL">CIVIL</Option>
                                        <Option value="OTHER">Other</Option>
                                    </Select>
                                </Form.Item>
                                <Form.Item name="year" label="Year" rules={[{ required: true }]}>
                                    <Select size="large" placeholder="Select Year">
                                        <Option value="1">1st Year</Option>
                                        <Option value="2">2nd Year</Option>
                                        <Option value="3">3rd Year</Option>
                                        <Option value="4">4th Year</Option>
                                    </Select>
                                </Form.Item>
                            </div>
                        </div>

                        {/* Step 1: Event Selection */}
                        <div className={currentStep === 1 ? 'block' : 'hidden'}>
                            <Form.Item name="events" label="Select Events" rules={[{ required: true, message: 'Select at least one event' }]}>
                                <Select mode="multiple" size="large" placeholder="Choose events to participate in" options={eventOptions} style={{ width: '100%' }} />
                            </Form.Item>
                            <div className="p-4 bg-white/5 rounded-lg border border-white/10 mt-4">
                                <h4 className="font-bold mb-2">Note:</h4>
                                <ul className="list-disc list-inside opacity-70 text-sm">
                                    <li>Registration fees may apply for certain events.</li>
                                    <li>Check event eligibility criteria before registering.</li>
                                    <li>Schedule conflicts are user's responsibility.</li>
                                </ul>
                            </div>
                        </div>

                        <div className="flex justify-between mt-8">
                            {currentStep > 0 && (
                                <Button size="large" onClick={prev}>
                                    Previous
                                </Button>
                            )}
                            {currentStep < 1 && (
                                <Button type="primary" size="large" onClick={next}>
                                    Next
                                </Button>
                            )}
                            {currentStep === 1 && (
                                <Button type="primary" size="large" htmlType="submit" loading={loading} icon={<RocketOutlined />}>
                                    Submit Registration
                                </Button>
                            )}
                        </div>
                    </Form>
                )}

                {/* Step 2: Success */}
                {currentStep === 2 && (
                    <Result
                        status="success"
                        title="Registration Successful!"
                        subTitle={`Your registration ID is: ${registrationId}. We have sent a confirmation email.`}
                        extra={[
                            <Button type="primary" key="dashboard" onClick={() => navigate('/dashboard')}>
                                Go to Dashboard
                            </Button>,
                            <Button key="home" onClick={() => navigate('/')}>
                                Back Home
                            </Button>,
                        ]}
                    />
                )}
            </GlassCard>
        </div>
    );
};

export default Register;
