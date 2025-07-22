import { useState, type PropsWithChildren } from 'react';
import Sidebar from './Sidebar';
import Header from './Header';

type AppLayoutProps = PropsWithChildren<{
}>;

interface AppLayout {
  layoutClassName?: string;
}

const AppLayout: React.FC<AppLayoutProps> = ({ children }) => {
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
          {children}
        </div>
      </div>
    </div>
  );
};

export default AppLayout;
