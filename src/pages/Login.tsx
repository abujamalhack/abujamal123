import { Layout } from '@/components/Layout';
import { LoginForm } from '@/components/LoginForm';

const Login = () => {
  return (
    <Layout>
      <div className="container py-12">
        <LoginForm />
      </div>
    </Layout>
  );
};

export default Login;
