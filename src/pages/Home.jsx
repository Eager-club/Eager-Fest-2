import React, { useState, useEffect } from 'react';
import {
    Button,
    ConfigProvider,
    theme,
    Row,
    Col,
    Typography,
    Layout,
    Statistic
} from 'antd';
import {
    Calendar,
    MapPin,
    Trophy,
    Users,
    Cpu,
    Sparkles,
    ArrowRight,
    Moon,
    Sun,
    Laptop,
    Zap
} from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import { Link } from 'react-router-dom';

const { Title, Text, Paragraph } = Typography;
const { Content, Header, Footer } = Layout;

// --- Custom Styled Components / Glass Utils ---
const glassStyles = (isDarkMode) => ({
    background: isDarkMode
        ? 'rgba(255, 255, 255, 0.03)'
        : 'rgba(255, 255, 255, 0.4)',
    backdropFilter: 'blur(16px)',
    WebkitBackdropFilter: 'blur(16px)',
    border: `1px solid ${isDarkMode ? 'rgba(255, 255, 255, 0.1)' : 'rgba(0, 0, 0, 0.05)'}`,
    borderRadius: '24px',
    boxShadow: isDarkMode
        ? '0 8px 32px 0 rgba(0, 0, 0, 0.4)'
        : '0 8px 32px 0 rgba(31, 38, 135, 0.1)',
});

const GlassCard = ({ children, className = "", isDarkMode }) => (
    <div
        className={`p-8 transition-all duration-300 hover:scale-[1.02] hover:shadow-2xl ${className}`}
        style={glassStyles(isDarkMode)}
    >
        {children}
    </div>
);

// --- Background Component ---
const MeshBackground = ({ isDarkMode }) => (
    <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none">
        <div className={`absolute inset-0 transition-colors duration-1000 ${isDarkMode ? 'bg-[#0a0a0c]' : 'bg-[#f0f2f5]'}`} />
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full opacity-40 blur-[120px] animate-pulse"
            style={{ background: isDarkMode ? 'radial-gradient(circle, #4f46e5 0%, transparent 70%)' : 'radial-gradient(circle, #6366f1 0%, transparent 70%)' }} />
        <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] rounded-full opacity-30 blur-[120px]"
            style={{ background: isDarkMode ? 'radial-gradient(circle, #9333ea 0%, transparent 70%)' : 'radial-gradient(circle, #a855f7 0%, transparent 70%)' }} />
        <div className="absolute top-[20%] right-[10%] w-[30%] h-[30%] rounded-full opacity-20 blur-[100px]"
            style={{ background: isDarkMode ? 'radial-gradient(circle, #06b6d4 0%, transparent 70%)' : 'radial-gradient(circle, #22d3ee 0%, transparent 70%)' }} />

        {/* Grid Overlay */}
        <div className="absolute inset-0 opacity-[0.03]"
            style={{ backgroundImage: `radial-gradient(${isDarkMode ? '#fff' : '#000'} 1px, transparent 1px)`, backgroundSize: '40px 40px' }} />
    </div>
);

// --- Sub-Components ---
const CountdownBox = ({ value, label, isDarkMode }) => (
    <div className="flex flex-col items-center justify-center p-4 min-w-[100px]">
        <Text className={`text-4xl font-bold mb-0 ${isDarkMode ? 'text-white' : 'text-gray-800'}`}>
            {value.toString().padStart(2, '0')}
        </Text>
        <Text className={`text-xs uppercase tracking-widest opacity-60 ${isDarkMode ? 'text-gray-300' : 'text-gray-500'}`}>
            {label}
        </Text>
    </div>
);

// --- Main Application ---
export default function Home() {
    // Use Global Context for Theme, but keep layout local as requested
    const { isDarkMode, toggleTheme } = useTheme();
    const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });

    // Countdown Logic
    useEffect(() => {
        const targetDate = new Date();
        targetDate.setDate(targetDate.getDate() + 45); // Set target to 45 days from now

        const timer = setInterval(() => {
            const now = new Date();
            const difference = targetDate.getTime() - now.getTime();

            setTimeLeft({
                days: Math.floor(difference / (1000 * 60 * 60 * 24)),
                hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
                minutes: Math.floor((difference / 1000 / 60) % 60),
                seconds: Math.floor((difference / 1000) % 60),
            });
        }, 1000);

        return () => clearInterval(timer);
    }, []);

    const { defaultAlgorithm, darkAlgorithm } = theme;

    return (
        <ConfigProvider
            theme={{
                algorithm: isDarkMode ? darkAlgorithm : defaultAlgorithm,
                token: {
                    colorPrimary: '#6366f1',
                    borderRadius: 12,
                    fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
                },
                components: {
                    Button: {
                        controlHeightLG: 54,
                        fontWeight: 600,
                        borderRadiusLG: 16,
                    },
                },
            }}
        >
            <Layout className="min-h-screen bg-transparent">
                <MeshBackground isDarkMode={isDarkMode} />

                {/* Navigation */}
                <Header className="fixed w-full z-50 bg-transparent px-6 lg:px-20 flex items-center justify-between border-b border-white/5 backdrop-blur-md h-20">
                    <div className="flex items-center gap-2">
                        <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center shadow-lg shadow-indigo-500/20">
                            <Zap className="text-white fill-white" size={20} />
                        </div>
                        <Link to="/">
                            <Title level={4} className="mb-0 tracking-tighter cursor-pointer" style={{ margin: 0, color: isDarkMode ? '#fff' : '#000' }}>
                                EAGER<span className="text-indigo-500">FEST</span> 2
                            </Title>
                        </Link>
                    </div>

                    <div className="hidden md:flex items-center gap-8">
                        <Link to="/events"><Text className="cursor-pointer font-medium hover:text-indigo-500 transition-colors" style={{ color: isDarkMode ? '#aaa' : '#555' }}>Events</Text></Link>
                        <Link to="/gallery"><Text className="cursor-pointer font-medium hover:text-indigo-500 transition-colors" style={{ color: isDarkMode ? '#aaa' : '#555' }}>Gallery</Text></Link>
                        <Link to="/team"><Text className="cursor-pointer font-medium hover:text-indigo-500 transition-colors" style={{ color: isDarkMode ? '#aaa' : '#555' }}>Team</Text></Link>
                        <Link to="/about"><Text className="cursor-pointer font-medium hover:text-indigo-500 transition-colors" style={{ color: isDarkMode ? '#aaa' : '#555' }}>About</Text></Link>
                        <Button
                            type="text"
                            shape="circle"
                            icon={isDarkMode ? <Sun size={20} className="text-white" /> : <Moon size={20} />}
                            onClick={toggleTheme}
                        />
                    </div>

                    <Link to="/register">
                        <Button type="primary" className="shadow-lg shadow-indigo-500/20">
                            Register Now
                        </Button>
                    </Link>
                </Header>

                <Content className="pt-20">
                    {/* Hero Section */}
                    <section className="relative min-h-[90vh] flex items-center justify-center px-6 overflow-hidden">
                        <div className="max-w-6xl w-full text-center relative z-10">
                            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-8" style={glassStyles(isDarkMode)}>
                                <Sparkles size={16} className="text-indigo-500" />
                                <Text className="text-xs font-bold uppercase tracking-[0.2em]" style={{ color: isDarkMode ? '#fff' : '#000' }}>The Ultimate Tech Flagship Experience</Text>
                            </div>

                            <h1 className={`text-6xl md:text-9xl font-black mb-6 tracking-tighter leading-tight ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>
                                EAGER FEST <span className="bg-gradient-to-r from-indigo-500 to-purple-500 bg-clip-text text-transparent">2.0</span>
                            </h1>

                            <Paragraph className={`text-lg md:text-xl max-w-2xl mx-auto mb-10 ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                                Where innovation meets adrenaline. Join 5000+ visionaries for a three-day celebration of technology, creativity, and the future.
                            </Paragraph>

                            {/* Event Metadata */}
                            <div className="flex flex-wrap items-center justify-center gap-6 mb-12">
                                <div className="flex items-center gap-2">
                                    <Calendar className="text-indigo-500" size={20} />
                                    <Text className="font-semibold" style={{ color: isDarkMode ? '#fff' : '#000' }}>March 15-17, 2024</Text>
                                </div>
                                <div className="flex items-center gap-2">
                                    <MapPin className="text-indigo-500" size={20} />
                                    <Text className="font-semibold" style={{ color: isDarkMode ? '#fff' : '#000' }}>Central Auditorium, IIT Tech Campus</Text>
                                </div>
                            </div>

                            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                                <Link to="/register">
                                    <Button type="primary" size="large" className="w-full sm:w-auto px-10 h-16 text-lg group">
                                        Register Now <ArrowRight size={20} className="inline ml-2 group-hover:translate-x-1 transition-transform" />
                                    </Button>
                                </Link>
                                <Link to="/events">
                                    <Button size="large" className="w-full sm:w-auto px-10 h-16 text-lg" ghost={isDarkMode}>
                                        View Events
                                    </Button>
                                </Link>
                            </div>
                        </div>
                    </section>

                    {/* Highlights Section */}
                    <section className="py-24 px-6 lg:px-20 max-w-7xl mx-auto">
                        <Row gutter={[32, 32]}>
                            <Col xs={24} sm={12} lg={6}>
                                <GlassCard isDarkMode={isDarkMode} className="text-center group">
                                    <div className="w-14 h-14 bg-indigo-500/10 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:bg-indigo-500 transition-colors">
                                        <Laptop className="text-indigo-500 group-hover:text-white transition-colors" size={28} />
                                    </div>
                                    <Statistic
                                        value={50}
                                        suffix="+"
                                        title={<Text className="opacity-50" style={{ color: isDarkMode ? '#fff' : '#000' }}>Technical Events</Text>}
                                        valueStyle={{ color: isDarkMode ? '#fff' : '#000' }}
                                    />
                                    <Text className={`text-xs opacity-50 block mt-2 ${isDarkMode ? 'text-white' : 'text-black'}`}>Coding, Robotics & AI</Text>
                                </GlassCard>
                            </Col>
                            <Col xs={24} sm={12} lg={6}>
                                <GlassCard isDarkMode={isDarkMode} className="text-center group">
                                    <div className="w-14 h-14 bg-purple-500/10 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:bg-purple-500 transition-colors">
                                        <Cpu className="text-purple-500 group-hover:text-white transition-colors" size={28} />
                                    </div>
                                    <Statistic
                                        value={15}
                                        suffix="+"
                                        title={<Text className="opacity-50" style={{ color: isDarkMode ? '#fff' : '#000' }}>Workshops</Text>}
                                        valueStyle={{ color: isDarkMode ? '#fff' : '#000' }}
                                    />
                                    <Text className={`text-xs opacity-50 block mt-2 ${isDarkMode ? 'text-white' : 'text-black'}`}>Hands-on Industry Training</Text>
                                </GlassCard>
                            </Col>
                            <Col xs={24} sm={12} lg={6}>
                                <GlassCard isDarkMode={isDarkMode} className="text-center group">
                                    <div className="w-14 h-14 bg-cyan-500/10 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:bg-cyan-500 transition-colors">
                                        <Trophy className="text-cyan-500 group-hover:text-white transition-colors" size={28} />
                                    </div>
                                    <Statistic
                                        value={25}
                                        suffix="L+"
                                        title={<Text className="opacity-50" style={{ color: isDarkMode ? '#fff' : '#000' }}>Prize Pool</Text>}
                                        valueStyle={{ color: isDarkMode ? '#fff' : '#000' }}
                                    />
                                    <Text className={`text-xs opacity-50 block mt-2 ${isDarkMode ? 'text-white' : 'text-black'}`}>In Cash & Swags</Text>
                                </GlassCard>
                            </Col>
                            <Col xs={24} sm={12} lg={6}>
                                <GlassCard isDarkMode={isDarkMode} className="text-center group">
                                    <div className="w-14 h-14 bg-pink-500/10 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:bg-pink-500 transition-colors">
                                        <Users className="text-pink-500 group-hover:text-white transition-colors" size={28} />
                                    </div>
                                    <Statistic
                                        value={5000}
                                        suffix="+"
                                        title={<Text className="opacity-50" style={{ color: isDarkMode ? '#fff' : '#000' }}>Participants</Text>}
                                        valueStyle={{ color: isDarkMode ? '#fff' : '#000' }}
                                    />
                                    <Text className={`text-xs opacity-50 block mt-2 ${isDarkMode ? 'text-white' : 'text-black'}`}>From Across the Nation</Text>
                                </GlassCard>
                            </Col>
                        </Row>
                    </section>

                    {/* Countdown Section */}
                    <section className="py-24 px-6 flex flex-col items-center">
                        <Title level={2} className="mb-12 text-center font-bold tracking-tight" style={{ color: isDarkMode ? '#fff' : '#000' }}>The Countdown Begins</Title>
                        <div style={glassStyles(isDarkMode)} className="flex divide-x divide-white/10 p-4">
                            <CountdownBox value={timeLeft.days} label="Days" isDarkMode={isDarkMode} />
                            <CountdownBox value={timeLeft.hours} label="Hours" isDarkMode={isDarkMode} />
                            <CountdownBox value={timeLeft.minutes} label="Mins" isDarkMode={isDarkMode} />
                            <CountdownBox value={timeLeft.seconds} label="Secs" isDarkMode={isDarkMode} />
                        </div>
                    </section>

                    {/* CTA Strip */}
                    <section className="py-24 px-6">
                        <div className="max-w-5xl mx-auto rounded-[40px] overflow-hidden relative p-12 lg:p-20 text-center">
                            {/* Internal Glass Background */}
                            <div className="absolute inset-0 z-0" style={glassStyles(isDarkMode)} />
                            {/* Glow effect inside */}
                            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-indigo-500/10 blur-[100px] pointer-events-none" />

                            <div className="relative z-10">
                                <Title level={1} className="mb-4" style={{ color: isDarkMode ? '#fff' : '#000' }}>Don't Miss the Experience</Title>
                                <Paragraph className="text-lg opacity-60 mb-10 max-w-xl mx-auto" style={{ color: isDarkMode ? '#aaa' : '#555' }}>
                                    Limited early bird slots available. Secure your place in the most awaited fest of the year.
                                </Paragraph>
                                <div className="flex flex-wrap justify-center gap-4">
                                    <Link to="/register">
                                        <Button type="primary" size="large" className="px-12 h-14 text-md">
                                            Claim Your Pass
                                        </Button>
                                    </Link>
                                    <Link to="/events">
                                        <Button size="large" className="px-12 h-14 text-md" ghost={isDarkMode}>
                                            Browse Events
                                        </Button>
                                    </Link>
                                </div>
                            </div>
                        </div>
                    </section>
                </Content>

                <Footer className="bg-transparent border-t border-white/5 py-12 px-6 lg:px-20">
                    <Row gutter={[48, 48]} className="max-w-7xl mx-auto">
                        <Col xs={24} md={8}>
                            <div className="flex items-center gap-2 mb-6">
                                <Zap className="text-indigo-500 fill-indigo-500" size={24} />
                                <Title level={4} className="mb-0" style={{ margin: 0, color: isDarkMode ? '#fff' : '#000' }}>EAGER FEST 2</Title>
                            </div>
                            <Paragraph className="opacity-50" style={{ color: isDarkMode ? '#aaa' : '#555' }}>
                                The flagship technical and cultural fest of IIT Excellence. Pushing boundaries since 2018.
                            </Paragraph>
                        </Col>
                        <Col xs={12} md={4}>
                            <Title level={5} style={{ color: isDarkMode ? '#fff' : '#000' }}>Quick Links</Title>
                            <div className="flex flex-col gap-3">
                                <Text className="opacity-50 cursor-pointer hover:opacity-100" style={{ color: isDarkMode ? '#aaa' : '#555' }}>Schedule</Text>
                                <Text className="opacity-50 cursor-pointer hover:opacity-100" style={{ color: isDarkMode ? '#aaa' : '#555' }}>Leaderboard</Text>
                                <Text className="opacity-50 cursor-pointer hover:opacity-100" style={{ color: isDarkMode ? '#aaa' : '#555' }}>Contact Us</Text>
                            </div>
                        </Col>
                        <Col xs={12} md={4}>
                            <Title level={5} style={{ color: isDarkMode ? '#fff' : '#000' }}>Follow Us</Title>
                            <div className="flex flex-col gap-3">
                                <Text className="opacity-50 cursor-pointer hover:opacity-100" style={{ color: isDarkMode ? '#aaa' : '#555' }}>Instagram</Text>
                                <Text className="opacity-50 cursor-pointer hover:opacity-100" style={{ color: isDarkMode ? '#aaa' : '#555' }}>Twitter (X)</Text>
                                <Text className="opacity-50 cursor-pointer hover:opacity-100" style={{ color: isDarkMode ? '#aaa' : '#555' }}>LinkedIn</Text>
                            </div>
                        </Col>
                        <Col xs={24} md={8}>
                            <Title level={5} style={{ color: isDarkMode ? '#fff' : '#000' }}>Subscribe</Title>
                            <Paragraph className="opacity-50" style={{ color: isDarkMode ? '#aaa' : '#555' }}>Get the latest updates directly in your inbox.</Paragraph>
                            <div className="flex gap-2">
                                <div className="flex-1 px-4 rounded-xl border border-white/10 flex items-center" style={{ background: 'rgba(255,255,255,0.02)' }}>
                                    <Text className="opacity-30">Enter your email</Text>
                                </div>
                                <Button type="primary" icon={<ArrowRight size={18} />} />
                            </div>
                        </Col>
                    </Row>
                    <div className="text-center mt-20 opacity-30">
                        <Text style={{ color: isDarkMode ? '#aaa' : '#555' }}>© 2024 EAGER FEST. Developed with ❤️ for the Tech Community.</Text>
                    </div>
                </Footer>
            </Layout>

            <style>{`
        body { margin: 0; overflow-x: hidden; }
        .ant-statistic-content-value { font-weight: 800 !important; font-size: 2rem !important; }
        .ant-layout-header { line-height: normal !important; }
        @keyframes pulse {
          0%, 100% { transform: scale(1); opacity: 0.4; }
          50% { transform: scale(1.1); opacity: 0.6; }
        }
        .animate-pulse {
          animation: pulse 8s cubic-bezier(0.4, 0, 0.6, 1) infinite;
        }
      `}</style>
        </ConfigProvider>
    );
}
