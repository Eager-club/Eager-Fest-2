import React, { createContext, useContext, useState, useEffect } from 'react';
import { ConfigProvider, theme } from 'antd';

const ThemeContext = createContext();

export const useTheme = () => useContext(ThemeContext);

export const ThemeProvider = ({ children }) => {
    const [isDarkMode, setIsDarkMode] = useState(() => {
        const saved = localStorage.getItem('theme');
        return saved ? saved === 'dark' : true; // Default to dark for premium feel
    });

    useEffect(() => {
        localStorage.setItem('theme', isDarkMode ? 'dark' : 'light');
        const root = window.document.documentElement;
        if (isDarkMode) {
            root.classList.add('dark');
        } else {
            root.classList.remove('dark');
        }
    }, [isDarkMode]);

    const toggleTheme = () => setIsDarkMode(!isDarkMode);

    // Custom theme tokens for Glassmorphism feel
    const customTheme = {
        algorithm: isDarkMode ? theme.darkAlgorithm : theme.defaultAlgorithm,
        token: {
            colorPrimary: '#8b5cf6', // Violet-500
            fontFamily: 'Inter, sans-serif',
            borderRadius: 12,
            colorBgContainer: isDarkMode ? 'rgba(30, 41, 59, 0.4)' : 'rgba(255, 255, 255, 0.6)',
            // We can add more specific token overrides here
        },
        components: {
            Button: {
                colorPrimary: '#8b5cf6',
                algorithm: true, // Enable algorithm for sub-colors
            },
            Card: {
                colorBgContainer: 'transparent', // Let glass effect show through
            },
            Modal: {
                colorBgElevated: isDarkMode ? 'rgba(15, 23, 42, 0.9)' : 'rgba(255, 255, 255, 0.9)',
                backdropFilter: 'blur(16px)',
            }
        }
    };

    return (
        <ThemeContext.Provider value={{ isDarkMode, toggleTheme }}>
            <ConfigProvider theme={customTheme}>
                {children}
            </ConfigProvider>
        </ThemeContext.Provider>
    );
};
