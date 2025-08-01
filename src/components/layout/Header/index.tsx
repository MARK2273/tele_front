import { Icon } from '@/stories/Common';
import { Image } from '@/stories/Common';
import { ROUTES } from '@/constants/routePath';
import { currentUser } from '@/redux/ducks/user';
import { useEffect, useRef, useState } from 'react';
import { useSelector } from 'react-redux';
import { matchPath, useLocation, useNavigate } from 'react-router-dom';
import Switch from '@/stories/Common/Switch';
import { UserRole, UserRoleToSlug } from '@/api/types';

interface Header {
  logout: () => void;
}

const Header: React.FC<Header> = ({ logout }: Header) => {
  const location = useLocation();
  const navigate = useNavigate();
  const user = useSelector(currentUser);
  const routeData = Object.values(ROUTES).find((route) =>
    matchPath(route.path, location.pathname)
  );
  const headerRef = useRef<HTMLInputElement>(null);
  const [isProfileVisible, setProfileVisible] = useState(false);
  const [isNotificationVisible, setNotificationVisible] = useState(false);

  const profileRef = useRef<HTMLDivElement>(null);
  const notificationRef = useRef<HTMLDivElement>(null);

  const toggleProfile = () => setProfileVisible((v) => !v);
  const toggleNotification = () => setNotificationVisible((v) => !v);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      const target = e.target as Node;

      if (profileRef.current && !profileRef.current.contains(target)) {
        setProfileVisible(false);
      }
      if (
        notificationRef.current &&
        !notificationRef.current.contains(target)
      ) {
        setNotificationVisible(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleLogout = () => {
    logout();
  };

  return (
    <header
      className="w-full bg-white px-5 py-17px flex items-center justify-between border-b border-surface"
      ref={headerRef}
    >
      {/* Page Title */}
      <div className="flex flex-col">
        <h4 className="text-22px leading-29px font-bold text-blackdark">
          {routeData?.headerName || 'Dashboard'}
        </h4>
        <p className="text-base leading-22px font-medium text-primarygray">
          Dashboard{' '}
          <span className="text-blackdark">
            /{' '}
            {user.role == UserRoleToSlug[UserRole.CLIENT]
              ? 'Client'
              : user.role == UserRoleToSlug[UserRole.THERAPIST]
                ? 'Therapist'
                : 'Admin'}
          </span>
        </p>
      </div>
      <div className="flex items-center gap-5">
        <div className="relative">
          <div
            className="cursor-pointer border border-surface rounded-10px w-10 h-10 flex items-center justify-center"
            onClick={toggleNotification}
          >
            <Icon
              name="notification"
              className="text-blackdark icon-wrapper w-5 h-5"
            />
            <span className="absolute -top-1.5 -right-1 bg-primary text-white text-xs rounded-full px-1.5 py-0.5">
              2
            </span>
          </div>
          {isNotificationVisible && (
            <div className="absolute -right-4 mt-2 bg-white rounded-20px z-30 shadow-dropdown border border-solid border-surface w-423px">
              <div className="p-5 pb-3 flex items-center justify-between border-b border-surface">
                <h5 className="text-base font-bold text-blackdark">
                  Notifications
                </h5>
                <div className="flex items-center gap-2.5">
                  <h5 className="text-sm font-bold text-primary cursor-pointer">
                    View All Notifications
                  </h5>
                  <div className="h-3.5 w-1px bg-primarylight"></div>
                  <span className="text-sm font-normal text-red cursor-pointer">
                    Clear All
                  </span>
                </div>
              </div>
              <ul className="p-5">
                <li className="flex items-start justify-between gap-4 pb-4 mb-4 border-b border-solid border-surface pl-5">
                  <div className="flex items-start gap-4">
                    <div className="relative before:absolute before:-left-5 before:top-2/4 before:-translate-y-2/4 before:bg-primary before:w-1.5 before:h-1.5 before:rounded-full">
                      <Icon name="meetingLink" />
                    </div>
                    <p className="text-sm font-normal text-blackdark w-[calc(100%-56px)]">
                      The Meeting Link will be share before 15 min of the
                      session starts.
                    </p>
                  </div>
                  <span className="whitespace-nowrap text-xs font-normal text-blackdark">
                    Just Now
                  </span>
                </li>
                <li className="flex items-start justify-between gap-4 pb-4 mb-4 border-b border-solid border-surface pl-5">
                  <div className="flex items-start gap-4">
                    <div className="relative before:absolute before:-left-5 before:top-2/4 before:-translate-y-2/4 before:bg-primary before:w-1.5 before:h-1.5 before:rounded-full">
                      <Icon name="reminder" className="text-red" />
                    </div>
                    <div className="flex flex-col gap-1 w-[calc(100%-56px)]">
                      <h6 className="text-base font-bold text-blackdark leading-22px">
                        Reminder Appointment
                      </h6>
                      <p className="text-sm font-normal text-primarygray">
                        Your Appointment will be Start after 15 minutes. Ready
                        to Connect with Doctor and Take care.
                      </p>
                    </div>
                  </div>
                  <span className="whitespace-nowrap text-xs font-normal text-blackdark">
                    Just Now
                  </span>
                </li>
                <li className="flex items-start justify-between gap-4 pb-4 mb-4 border-b border-solid border-surface pl-5">
                  <div className="flex items-start gap-4">
                    <div className="relative before:absolute before:-left-5 before:top-2/4 before:-translate-y-2/4 before:bg-primary before:w-1.5 before:h-1.5 before:rounded-full">
                      <div className="w-10 h-10 rounded-full overflow-hidden">
                        <Image
                          imgPath={user?.profile_image || ''}
                          firstName={user?.first_name}
                          lastName={user?.last_name}
                          alt="User Avatar"
                          imageClassName="rounded-full object-cover object-center w-full h-full"
                          className="w-full h-full bg-surface"
                          initialClassName="!text-base"
                        />
                      </div>
                    </div>
                    <p className="text-sm font-normal text-primarygray w-[calc(100%-56px)]">
                      <span className="font-bold text-blackdark">
                        Dr. Rosie Schmidt{' '}
                      </span>{' '}
                      is Reschedule Your Appointment.
                    </p>
                  </div>
                  <span className="whitespace-nowrap text-xs font-normal text-blackdark">
                    2 hr ago
                  </span>
                </li>
                <li className="flex items-start justify-between gap-4 pl-5">
                  <div className="flex items-start gap-4">
                    <div className="relative before:absolute before:-left-5 before:top-2/4 before:-translate-y-2/4 before:bg-primary before:w-1.5 before:h-1.5 before:rounded-full">
                      <Icon
                        name="tickcircle"
                        className="w-10 h-10 icon-wrapper text-Green"
                      />
                    </div>
                    <p className="text-sm font-normal text-blackdark w-[calc(100%-56px)]">
                      Your Appointment Booked Successfully with Dr. John Doe.
                    </p>
                  </div>
                  <span className="whitespace-nowrap text-xs font-normal text-blackdark">
                    1 day ago
                  </span>
                </li>
              </ul>
            </div>
          )}
        </div>
        <div className="h-10 w-1px bg-surface"></div>
        <div className="relative">
          <div
            onClick={toggleProfile}
            className="flex items-center gap-2.5 px-3 py-1.5 cursor-pointer border border-solid border-surface rounded-full"
          >
            <div className="w-9 h-9 rounded-full overflow-hidden">
              <Image
                imgPath={user?.profile_image || ''}
                firstName={user?.first_name}
                lastName={user?.last_name}
                alt="User Avatar"
                imageClassName="rounded-full object-cover object-center w-full h-full"
                className="w-full h-full bg-surface"
                initialClassName="!text-base"
              />
            </div>
            <div className="flex flex-col items-start text-white">
              <span className="text-base font-bold leading-5 text-blackdark">
                {user?.first_name || user?.last_name ? (
                  <>
                    {user?.first_name} {user?.last_name}
                  </>
                ) : (
                  <>Full Name</>
                )}
              </span>
              <span className="text-sm leading-4 font-normal text-primarygray">
                {user?.email ? <>{user?.email}</> : <>Email</>}
              </span>
            </div>
            <Icon name="dropdownArrow" className="ml-1" />
          </div>
          {isProfileVisible && (
            <div className="absolute right-0 mt-2 bg-white rounded-20px z-30 p-5 shadow-dropdown border border-solid border-surface w-60">
              <div className="flex flex-col items-start text-white">
                <span className="text-base font-bold leading-22px text-blackdark">
                  {user?.first_name || user?.last_name ? (
                    <>
                      {user?.first_name} {user?.last_name}
                    </>
                  ) : (
                    <>Full Name</>
                  )}
                </span>
                <span className="text-sm leading-18px font-normal text-primarygray">
                  {user?.email ? <>{user?.email}</> : <>Email</>}
                </span>
              </div>
              <div className="bg-surface h-1px w-full my-3"></div>
              <ul>
                <li
                  className="flex items-center gap-2 p-2.5 cursor-pointer hover:bg-surface rounded-10px"
                  onClick={() => {
                    setProfileVisible(false);
                    navigate(ROUTES.PROFILE.path);
                  }}
                >
                  <Icon name="user" className="icon-wrapper w-18px h-18px" />
                  <span>My Profile</span>
                </li>
                <li className="flex items-center gap-2 justify-between p-2.5 cursor-pointer hover:bg-surface rounded-10px">
                  <span className="flex items-center gap-2">
                    <Icon
                      name="notification"
                      className="icon-wrapper w-3.5 h-3.5"
                    />
                    <span>Notifications</span>
                  </span>
                  <Switch />
                </li>
                <li
                  className="flex items-center gap-2 p-2.5 cursor-pointer hover:bg-surface rounded-10px"
                  onClick={() => {
                    setProfileVisible(false);
                    navigate(ROUTES.SETTINGS.path);
                  }}
                >
                  <Icon
                    name="settingsBlank"
                    className="icon-wrapper w-18px h-18px"
                  />
                  <span>Settings</span>
                </li>
                <li className="bg-surface h-1px w-full my-3"></li>
                <li
                  className="flex items-center gap-2 p-2.5 cursor-pointer hover:bg-redlight rounded-10px text-red"
                  onClick={handleLogout}
                >
                  <Icon name="logout" className="icon-wrapper w-18px h-18px" />
                  <span>Log Out</span>
                </li>
              </ul>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};

export default Header;
