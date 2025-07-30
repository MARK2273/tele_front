import { useMemo, useState } from 'react';
import TabNavigation from '@/stories/Common/TabNavigation/TabNavigation';
import { ProfileForm, Awards, License, Experience } from '@/features/profile';
import { useSelector } from 'react-redux';
import { currentUser } from '@/redux/ducks/user';
import { RolesEnum } from '@/enums';

const NAVIGATION_TAB: Partial<Record<RolesEnum, string[]>> = {
  [RolesEnum.THERAPIST]: ['Basic Details', 'Experience', 'License', 'Awards'],
};

// Main Profile component
const Profile: React.FC = () => {
  // ** Redux **
  const currentUserData = useSelector(currentUser);
  const { role } = currentUserData;

  // ** States **
  const [activeTab, setActiveTab] = useState<string>('Basic Details');

  // ** Vars **
  const topNavigation = NAVIGATION_TAB[role] || [];

  const renderTab = useMemo(() => {
    switch (role) {
      case RolesEnum.THERAPIST:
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

      default:
        break;
    }
  }, [activeTab]);

  return (
    <>
      {topNavigation.length ? (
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
      ) : (
        <></>
      )}
    </>
  );
};

export default Profile;
