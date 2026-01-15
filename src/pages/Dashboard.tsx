import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Layout } from '@/components/Layout';
import { useAuth } from '@/hooks/useAuth';
import { useLanguage } from '@/contexts/LanguageContext';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { FileText, Clock, CheckCircle, AlertTriangle, Loader2 } from 'lucide-react';

const Dashboard = () => {
  const { t, language } = useLanguage();
  const { isAuthenticated, loading, profile } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (!loading && !isAuthenticated) {
      navigate('/login');
    }
  }, [loading, isAuthenticated, navigate]);

  if (loading) {
    return (
      <Layout>
        <div className="flex h-96 items-center justify-center">
          <Loader2 className="h-8 w-8 animate-spin text-primary" />
        </div>
      </Layout>
    );
  }

  if (!isAuthenticated) return null;

  const stats = [
    { title: t('totalCases'), value: '0', icon: FileText, color: 'text-blue-500' },
    { title: t('newCases'), value: '0', icon: AlertTriangle, color: 'text-yellow-500' },
    { title: t('inProgress'), value: '0', icon: Clock, color: 'text-purple-500' },
    { title: t('resolved'), value: '0', icon: CheckCircle, color: 'text-green-500' },
  ];

  return (
    <Layout showFooter={false}>
      <div className="container py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold">{t('dashboard')}</h1>
          <p className="text-muted-foreground">
            {language === 'ar' ? `مرحباً، ${profile?.full_name || 'مستخدم'}` : `Welcome, ${profile?.full_name || 'User'}`}
          </p>
        </div>

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {stats.map((stat, index) => (
            <Card key={index}>
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">
                  {stat.title}
                </CardTitle>
                <stat.icon className={`h-5 w-5 ${stat.color}`} />
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold">{stat.value}</div>
              </CardContent>
            </Card>
          ))}
        </div>

        <Card className="mt-8">
          <CardHeader>
            <CardTitle>{language === 'ar' ? 'البلاغات الأخيرة' : 'Recent Cases'}</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-center text-muted-foreground py-8">
              {language === 'ar' ? 'لا توجد بلاغات بعد' : 'No cases yet'}
            </p>
          </CardContent>
        </Card>
      </div>
    </Layout>
  );
};

export default Dashboard;
