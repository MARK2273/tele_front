import { useState, type PropsWithChildren } from 'react';
import Sidebar from './Sidebar';
import Header from './Header';
import clsx from 'clsx';

type AppLayoutProps = PropsWithChildren<{
  layoutClassName?: string;
}>;

interface AppLayout {
  layoutClassName?: string;
}

const AppLayout: React.FC<AppLayoutProps> = ({ children, layoutClassName }) => {

  const [isSidebarOpen, setIsSidebarOpen] = useState(true);

  const toggleSidebar = () => {
    setIsSidebarOpen(!isSidebarOpen);
  };
  return (
    <div className="flex bg-surfacelight h-screen">
      <Sidebar toggleSidebar={toggleSidebar} isSidebarOpen={isSidebarOpen} />
      <div
        className={`relative h-full ml-auto transition-all duration-300 ease-in-out ${isSidebarOpen ? 'w-[calc(100%-64px)] xl:w-[calc(100%-270px)]' : 'w-[calc(100%-64px)]'}`}
      >
        <Header />
        <div className="p-4 md:p-5 h-[calc(100%-60px)] sm:h-[calc(100%-86px)] overflow-y-auto">
          <div className={clsx('bg-white rounded-20px border border-solid border-surface p-5', layoutClassName)}>
            {children}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AppLayout;
