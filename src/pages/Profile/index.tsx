import { useSelector } from 'react-redux';
import { currentUser } from '@/redux/ducks/user';
import ClientProfile from './ClientProfile';
import TherapistProfile from './TherapistProfile';
import AdminProfile from './AdminProfile';
import { RolesEnum } from '@/enums';
import { useMemo, useState } from 'react';
import { Awards, Experience, License, ProfileForm } from '@/features/profile';
import TabNavigation from '@/stories/Common/TabNavigation/TabNavigation';

const TAB_NAME = {
  BASIC_DETAILS: 'Basic Details',
  EXPERIENCE: 'Experience',
  LICENSE: 'License',
  AWARDS: 'Awards',
};

const NAVIGATION_TAB: Partial<Record<RolesEnum, string[]>> = {
  [RolesEnum.THERAPIST]: [
    TAB_NAME.BASIC_DETAILS,
    TAB_NAME.EXPERIENCE,
    TAB_NAME.LICENSE,
    TAB_NAME.AWARDS,
  ],
};

const ROLE_WISE_ACTIVE_TAB = {
  [RolesEnum.THERAPIST]: TAB_NAME.BASIC_DETAILS,
  [RolesEnum.CLIENT]: TAB_NAME.BASIC_DETAILS,
  [RolesEnum.ADMIN]: TAB_NAME.BASIC_DETAILS,
};

// Main Profile component
const Profile = () => {
  // ** Redux **
  const currentUserData = useSelector(currentUser);
  const { role } = currentUserData;

  // ** States **
  const [activeTab, setActiveTab] = useState<string>(
    ROLE_WISE_ACTIVE_TAB[role]
  );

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
      case RolesEnum.CLIENT:
        switch (activeTab) {
          // case value:

          //   break;

          default:
            return <ClientProfile />;
        }

      case RolesEnum.ADMIN:
        switch (activeTab) {
          // case value:

          //   break;

          default:
            return <AdminProfile />;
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
