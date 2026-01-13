import React, { useState } from 'react';
import { Button, Drawer, Space } from 'antd';
import { MenuOutlined, MoonOutlined, SunOutlined, GoogleOutlined } from '@ant-design/icons';
import { useTheme } from '../../context/ThemeContext';
import { Link } from 'react-router-dom';

const Navbar = () => {
    const { isDarkMode, toggleTheme } = useTheme();
    const [open, setOpen] = useState(false);

    const showDrawer = () => setOpen(true);
    const onClose = () => setOpen(false);

    const navLinks = [
        { name: 'Home', path: '/' },
        { name: 'Events', path: '/events' },
        { name: 'Gallery', path: '/gallery' },
        { name: 'About', path: '/about' },
        { name: 'Contact', path: '/contact' },
    ];

    return (
        <nav className="fixed top-0 left-0 w-full z-50 glass px-6 py-4 flex justify-between items-center">
            <div className="flex items-center">
                <Link to="/" className="text-2xl font-bold bg-gradient-to-r from-blue-400 to-purple-600 bg-clip-text text-transparent">
                    EAGER FEST 2
                </Link>
            </div>

            {/* Desktop Menu */}
            <div className="hidden md:flex items-center space-x-8">
                {navLinks.map((link) => (
                    <Link key={link.name} to={link.path} className="text-inherit hover:text-purple-500 transition-colors font-medium">
                        {link.name}
                    </Link>
                ))}
            </div>

            <div className="hidden md:flex items-center space-x-4">
                <Button
                    type="text"
                    icon={isDarkMode ? <SunOutlined /> : <MoonOutlined />}
                    onClick={toggleTheme}
                    className="text-lg"
                />
                <Button type="primary" icon={<GoogleOutlined />} shape="round">
                    Login
                </Button>
            </div>

            {/* Mobile Menu Icon */}
            <div className="md:hidden flex items-center space-x-4">
                <Button
                    type="text"
                    icon={isDarkMode ? <SunOutlined /> : <MoonOutlined />}
                    onClick={toggleTheme}
                />
                <Button type="text" icon={<MenuOutlined />} onClick={showDrawer} />
            </div>

            {/* Mobile Drawer */}
            <Drawer title="Eager Fest 2" placement="right" onClose={onClose} open={open}>
                <div className="flex flex-col space-y-4">
                    {navLinks.map((link) => (
                        <Link key={link.name} to={link.path} onClick={onClose} className="text-lg font-medium">
                            {link.name}
                        </Link>
                    ))}
                    <div className="pt-4 border-t border-gray-700">
                        <Button type="primary" icon={<GoogleOutlined />} block>
                            Login with Google
                        </Button>
                    </div>
                </div>
            </Drawer>
        </nav>
    );
};

export default Navbar;
