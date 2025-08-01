import { useSelector } from 'react-redux';
import { currentUser } from '@/redux/ducks/user';
import ClientProfile from './ClientProfile';
import AdminProfile from './AdminProfile';
import { useMemo, useState } from 'react';
import { Awards, Experience, License, ProfileForm } from '@/features/profile';
import TabNavigation from '@/stories/Common/TabNavigation/TabNavigation';
import { UserRole, UserRoleToSlug } from '@/api/types';

const TAB_NAME = {
  BASIC_DETAILS: 'Basic Details',
  EXPERIENCE: 'Experience',
  LICENSE: 'License',
  AWARDS: 'Awards',
  CLIENT_PROFILE: 'Client Profile',
  DEPENDENT_FORM: 'Dependent Form',
  ADMIN_PROFILE: 'Admin Profile',
};

const NAVIGATION_TAB: Partial<Record<UserRole, string[]>> = {
  [UserRoleToSlug[UserRole.THERAPIST]]: [
    TAB_NAME.BASIC_DETAILS,
    TAB_NAME.EXPERIENCE,
    TAB_NAME.LICENSE,
    TAB_NAME.AWARDS,
  ],
  [UserRoleToSlug[UserRole.CLIENT]]: [TAB_NAME.CLIENT_PROFILE],
  [UserRoleToSlug[UserRole.ADMIN]]: [TAB_NAME.ADMIN_PROFILE],
};

const ROLE_WISE_ACTIVE_TAB = {
  [UserRoleToSlug[UserRole.THERAPIST]]: TAB_NAME.BASIC_DETAILS,
  [UserRoleToSlug[UserRole.CLIENT]]: TAB_NAME.CLIENT_PROFILE,
  [UserRoleToSlug[UserRole.ADMIN]]: TAB_NAME.ADMIN_PROFILE,
};

// Main Profile component
const Profile = () => {
  // ** Redux **
  const currentUserData = useSelector(currentUser);
  const { role } = currentUserData;

  // ** States **
  const [activeTab, setActiveTab] = useState<string>(
    ROLE_WISE_ACTIVE_TAB[UserRoleToSlug[role]]
  );

  console.log({activeTab});

  // ** Vars **
  const topNavigation = NAVIGATION_TAB[role] || [];

  console.log(role);
  console.log(UserRoleToSlug[UserRole.THERAPIST]);
  const renderTab = useMemo(() => {
    switch (role) {
      case UserRoleToSlug[UserRole.THERAPIST]:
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
      case UserRoleToSlug[UserRole.CLIENT]:
        switch (activeTab) {
          default:
            return <ClientProfile />;
        }

      case UserRoleToSlug[UserRole.ADMIN]:
        switch (activeTab) {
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
