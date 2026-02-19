import React from 'react';
import { Layout, Typography, Card } from 'antd';

const { Content } = Layout;
const { Title } = Typography;

interface AuthLayoutProps {
    children: React.ReactNode;
    title: string;
    subtitle?: string;
}

const AuthLayout: React.FC<AuthLayoutProps> = ({ children, title, subtitle }) => {
    return (
        <Layout style={{ minHeight: '100vh', background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' }}>
            <Content style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', padding: '20px' }}>
                <Card
                    style={{ width: '100%', maxWidth: 450, borderRadius: 12, boxShadow: '0 4px 20px rgba(0,0,0,0.1)' }}
                    bodyStyle={{ padding: '30px 40px' }}
                >
                    <div style={{ textAlign: 'center', marginBottom: 30 }}>
                        <Title level={2} style={{ margin: 0, fontWeight: 700 }}>{title}</Title>
                        {subtitle && <Typography.Text type="secondary">{subtitle}</Typography.Text>}
                    </div>
                    {children}
                </Card>
            </Content>
        </Layout>
    );
};

export default AuthLayout;
