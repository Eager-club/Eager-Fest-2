import React, { useEffect } from 'react';
import { Button, message } from 'antd';
import { GoogleOutlined } from '@ant-design/icons';
import GlassCard from '../components/common/GlassCard';
import { auth, googleProvider } from '../lib/firebase';
import { signInWithPopup, onAuthStateChanged } from 'firebase/auth';
import { useNavigate } from 'react-router-dom';

const Auth = () => {
    const navigate = useNavigate();

    useEffect(() => {
        const unsubscribe = onAuthStateChanged(auth, (user) => {
            if (user) {
                // Check if already registered? For now just go to register/dashboard
                navigate('/register');
            }
        });
        return () => unsubscribe();
    }, [navigate]);

    const handleGoogleLogin = async () => {
        try {
            await signInWithPopup(auth, googleProvider);
            message.success('Successfully logged in!');
        } catch (error) {
            console.error("Login Failed", error);
            message.error('Login failed. Please try again.');
        }
    };

    return (
        <div className="flex justify-center items-center px-4 py-20">
            <GlassCard className="text-center p-12 max-w-md w-full">
                <h2 className="text-3xl font-bold mb-6">Welcome Back</h2>
                <p className="mb-8 opacity-70">Sign in to register for events and manage your profile.</p>
                <Button
                    type="primary"
                    icon={<GoogleOutlined />}
                    size="large"
                    block
                    onClick={handleGoogleLogin}
                    className="h-12 text-lg"
                >
                    Continue with Google
                </Button>
            </GlassCard>
        </div>
    );
};

export default Auth;
