import { useMemo, useState } from 'react';
import TabNavigation from '@/stories/Common/TabNavigation/TabNavigation';
import { ProfileForm, Awards, License, Experience } from '@/features/profile';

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
