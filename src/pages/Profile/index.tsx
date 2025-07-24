import { useMemo, useState } from 'react';
import TabNavigation from '@/stories/Common/TabNavigation/TabNavigation';
import ProfileForm from '@/features/profile/components/ProfileAdd&EditForm';
import Experience from '@/features/profile/components/Experience';
import License from '@/features/profile/components/License';
import Awards from '@/features/profile/components/Award';

// Main Profile component
const Profile: React.FC = () => {
  const [activeTab, setActiveTab] = useState<string>('Basic Details');
  const topNavigation = ['Basic Details', 'Experience', 'License', 'Awards'];

  const renderTab = useMemo(() => {
    switch (activeTab) {
      case 'Basic Details':
        return <ProfileForm />;
      case 'Experience':
        return <Experience />;
      case 'License':
        return <License />;
      case 'Awards':
        return <Awards />;
      default:
        return <ProfileForm />;
    }
  }, [activeTab]);

  return (
    <div className="bg-gray-50 min-h-screen">
      <div className="mx-auto  px-4 py-6">
        {/* Tab Navigation */}
        <TabNavigation
          tabs={topNavigation}
          activeTab={activeTab}
          onTabChange={(tab) => setActiveTab(tab)}
        />

        {renderTab}
      </div>
    </div>
  );
};

export default Profile;
