import { Layout } from '@/components/Layout';
import { CaseTracker } from '@/components/CaseTracker';

const Track = () => {
  return (
    <Layout>
      <div className="container py-12">
        <CaseTracker />
      </div>
    </Layout>
  );
};

export default Track;
