import { NavLink, useLocation } from 'react-router-dom';
import { ROUTES } from '@/constants/routePath';
import { Icon, type IconNameType } from '@/stories/Common';
import clsx from 'clsx';

interface SidebarProps {
  toggleSidebar: () => void;
  isSidebarOpen: boolean;
}

const menuItems: { icon: IconNameType; label: string; path: string }[] = [
  { icon: 'dashboard', label: 'Dashboard', path: ROUTES.DASHBOARD.path },
  { icon: 'appointment', label: 'Appointment', path: ROUTES.APPOINTMENT.path },
  { icon: 'client', label: 'Client', path: ROUTES.CLIENT.path },
  { icon: 'calendar', label: 'Calendar', path: ROUTES.CALENDAR.path },
  { icon: 'chat', label: 'Chat', path: ROUTES.CHAT.path },
  { icon: 'settings', label: 'Settings', path: ROUTES.SETTINGS.path },
];

const Sidebar: React.FC<SidebarProps> = ({
  toggleSidebar,
  isSidebarOpen = window.innerWidth >= 1200,

}) => {


  const location = useLocation();

  const containerWidthClass = isSidebarOpen ? 'w-270px' : 'w-16';
  const sidebarTextVisibility = isSidebarOpen
    ? 'w-full'
    : 'w-0 overflow-hidden';
  const justifyIfClosed = !isSidebarOpen ? 'justify-center' : '';

  return (
    <div
      className={clsx(
        'h-screen bg-white border-r border-surface flex flex-col justify-between fixed xl:relative top-0 left-0 z-30 transition-all duration-300 ease-in-out py-5',
        containerWidthClass
      )}
    >
      <div className="flex flex-col gap-6">
        <div
          className={clsx(
            'relative transition-all duration-300 ease-in-out',
            isSidebarOpen ? 'px-5' : 'px-2'
          )}
        >
          <div
            className={clsx(
              'flex items-center gap-2 overflow-hidden transition-all duration-300 ease-in-out',
              isSidebarOpen ? 'ml-0' : 'ml-3'
            )}
          >
            <Icon
              name="logosecondary"
              className="icon-wrapper h-8 min-w-52 whitespace-nowrap"
            />
          </div>
          <div
            onClick={(e) => {
              e.stopPropagation();
              toggleSidebar();
            }}
            className={clsx(
              'z-10 w-5 h-5 rounded-full flex items-center justify-center cursor-pointer absolute top-2/4 -translate-y-2/4 bg-primary text-white -right-2.5'
            )}
          >
            <Icon
              name="toggleArrow"
              className={clsx(
                'icon-wrapper w-3 h-3 transition-all duration-300 ease-in-out',
                {
                  'rotate-180': !isSidebarOpen,
                }
              )}
            />
          </div>
        </div>
        <div
          className={clsx(
            'transition-all duration-300 ease-in-out',
            isSidebarOpen ? 'px-5' : 'px-2'
          )}
        >
          <ul className="flex flex-col gap-1.5">
            {menuItems.map((item) => {
              const isActive = location.pathname === item.path;
              return (
                <li key={item.label}>
                  <NavLink
                    to={item.path}
                    className={({ isActive: navLinkActive }) =>
                      clsx(
                        'flex items-center px-4 py-3 text-blackdark text-base font-medium hover:bg-primarylight hover:text-white rounded-lg transition-all duration-300 ease-in-out whitespace-nowrap',
                        {
                          'bg-primary text-white hover:!bg-primary':
                            navLinkActive || isActive,
                          [justifyIfClosed]: true,
                        },
                        isSidebarOpen ? 'gap-2' : ''
                      )
                    }
                    end
                  >
                    <Icon
                      name={item.icon}
                      className="w-5 transition-all duration-300 ease-in-out"
                    />
                    <span
                      className={clsx(
                        'transition-all duration-300 ease-in-out w-[calc(100%-28px)]',
                        sidebarTextVisibility
                      )}
                    >
                      {item.label}
                    </span>
                  </NavLink>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
      {/* Footer Actions */}
      <ul
        className={clsx(
          'flex flex-col gap-1.5 transition-all duration-300 ease-in-out',
          isSidebarOpen ? 'px-5' : 'px-2'
        )}
      >
        <li
          className={clsx(
            'flex items-center px-4 py-3 text-blackdark text-base font-medium hover:bg-primarylight hover:text-white rounded-lg transition-all duration-300 ease-in-out cursor-pointer whitespace-nowrap',
            justifyIfClosed,
            isSidebarOpen ? 'gap-2' : ''
          )}
        >
          <Icon
            name="helpsupport"
            className="w-5 transition-all duration-300 ease-in-out"
          />
          <span
            className={clsx(
              'transition-all duration-300 ease-in-out w-[calc(100%-28px)]',
              sidebarTextVisibility
            )}
          >
            Help & Support
          </span>
        </li>
        <li
          className={clsx(
            'flex items-center px-4 py-3 text-base font-medium rounded-lg transition-all duration-300 ease-in-out cursor-pointer text-red bg-redlight hover:bg-red hover:text-white whitespace-nowrap',
            justifyIfClosed,
            isSidebarOpen ? 'gap-2' : ''
          )}
        >
          <Icon
            name="logout"
            className="w-5 transition-all duration-300 ease-in-out"
          />
          <span
            className={clsx(
              'transition-all duration-300 ease-in-out w-[calc(100%-28px)]',
              sidebarTextVisibility
            )}
          >
            Log Out
          </span>
        </li>
      </ul>
    </div>
  );
};

export default Sidebar;
