import { useState, type PropsWithChildren } from 'react';
import Sidebar from './Sidebar';
import Header from './Header';
import { useDispatch } from 'react-redux';
import { useLogout } from '@/api/auth';
import { clearUser } from '@/redux/ducks/user';
import { tokenStorage } from '@/api/utils/tokenStorage';
import { showToast } from '@/helper';
import type { AxiosError } from 'axios';
import type { ErrorResponse } from '@/features/login';

type AppLayoutProps = PropsWithChildren<{}>;

const AppLayout: React.FC<AppLayoutProps> = ({ children }) => {
  const dispatch = useDispatch();
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);

  const { mutate: logoutMutation } = useLogout();

  const logout = async (): Promise<void> => {
    try {
      await logoutMutation();
      dispatch(
        clearUser({
          isRedirect: false,
          isForceClear: true,
        })
      );
      tokenStorage.clearTokens();
      localStorage.removeItem('user');
    } catch (error) {
      showToast(error as AxiosError<ErrorResponse>, 'ERROR');
      dispatch(
        clearUser({
          isRedirect: false,
          isForceClear: true,
        })
      );
      tokenStorage.clearTokens();
    }
  };

  const toggleSidebar = () => {
    setIsSidebarOpen(!isSidebarOpen);
  };
  return (
    <div className="flex bg-surfacelight h-screen">
      <Sidebar
        toggleSidebar={toggleSidebar}
        isSidebarOpen={isSidebarOpen}
        logout={logout}
      />
      <div
        className={`relative h-full ml-auto transition-all duration-300 ease-in-out ${isSidebarOpen ? 'w-[calc(100%-64px)] xl:w-[calc(100%-270px)]' : 'w-[calc(100%-64px)]'}`}
      >
        <Header logout={logout} />
        <div className="p-4 md:p-5 h-[calc(100%-60px)] sm:h-[calc(100%-86px)] overflow-y-auto">
          {children}
        </div>
      </div>
    </div>
  );
};

export default AppLayout;
