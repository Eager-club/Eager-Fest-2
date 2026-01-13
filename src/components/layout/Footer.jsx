import React from 'react';
import { Space } from 'antd';
import { InstagramOutlined, AppstoreOutlined, MailOutlined } from '@ant-design/icons';

const Footer = () => {
    return (
        <footer className="glass py-8 mt-auto w-full">
            <div className="container mx-auto px-4 text-center">
                <div className="mb-4">
                    <h2 className="text-xl font-bold mb-2">EAGER FEST 2</h2>
                    <p className="opacity-70">The Ultimate Tech & Cultural Extravaganza</p>
                </div>

                <Space size="large" className="mb-4 text-2xl">
                    <a href="#" className="hover:text-purple-500 transition-colors"><InstagramOutlined /></a>
                    <a href="#" className="hover:text-purple-500 transition-colors"><AppstoreOutlined /></a>
                    <a href="#" className="hover:text-purple-500 transition-colors"><MailOutlined /></a>
                </Space>

                <div className="text-sm opacity-50">
                    &copy; {new Date().getFullYear()} Eager Fest 2. All rights reserved.
                </div>
            </div>
        </footer>
    );
};

export default Footer;
