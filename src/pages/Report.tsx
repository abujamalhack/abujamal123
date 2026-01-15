import { Layout } from '@/components/Layout';
import { ReportForm } from '@/components/ReportForm';

const Report = () => {
  return (
    <Layout>
      <div className="container py-12">
        <ReportForm />
      </div>
    </Layout>
  );
};

export default Report;
