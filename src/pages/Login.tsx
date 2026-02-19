import React, { useState } from 'react';
import { Form, Input, Button, Checkbox, message, Typography } from 'antd';
import { UserOutlined, LockOutlined } from '@ant-design/icons';
import { useNavigate, Link } from 'react-router-dom';
import AuthLayout from '../components/AuthLayout';
import { login, type LoginData } from '../api/auth';

const { Text } = Typography;

const LoginPage: React.FC = () => {
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();
    const [messageApi, contextHolder] = message.useMessage();

    const onFinish = async (values: LoginData) => {
        setLoading(true);
        try {
            // API call to login
            const response: any = await login(values);
            if (response?.data?.token) {
                localStorage.setItem('token', response.data.token);
            }
            messageApi.success('Login successful!');
            setTimeout(() => navigate('/dashboard'), 1000); // Simulate redirect
        } catch (error: any) {
            console.error('Login failed:', error);
            messageApi.error(error.response?.data?.message || 'Login failed. Please check your credentials.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <AuthLayout title="Welcome Back">
            {contextHolder}
            <Form
                name="login"
                initialValues={{ remember: true }}
                onFinish={onFinish}
                layout="vertical"
                size="large"
            >
                <Form.Item
                    name="usernameOrEmail"
                    rules={[{ required: true, message: 'Please input your Username or Email!' }]}
                >
                    <Input
                        prefix={<UserOutlined />}
                        placeholder="Username or Email"
                        autoComplete="username"
                    />
                </Form.Item>

                <Form.Item
                    name="password"
                    rules={[{ required: true, message: 'Please input your Password!' }]}
                >
                    <Input.Password
                        prefix={<LockOutlined />}
                        placeholder="Password"
                        autoComplete="current-password"
                    />
                </Form.Item>

                <Form.Item>
                    <Form.Item name="remember" valuePropName="checked" noStyle>
                        <Checkbox>Remember me</Checkbox>
                    </Form.Item>

                    <a style={{ float: 'right' }} href="">
                        Forgot password?
                    </a>
                </Form.Item>

                <Form.Item>
                    <Button type="primary" htmlType="submit" loading={loading} block>
                        Log in
                    </Button>
                </Form.Item>

                <div style={{ textAlign: 'center' }}>
                    <Text type="secondary">Don't have an account? <Link to="/signup">Sign up now</Link></Text>
                </div>

                <div style={{ textAlign: 'center', marginTop: '1rem' }}>
                    <Button type="default" onClick={() => {
                        localStorage.setItem('token', 'guest-token');
                        navigate('/dashboard');
                    }}>
                        Guest Access (Demo Mode)
                    </Button>
                </div>
            </Form>
        </AuthLayout>
    );
};

export default LoginPage;
