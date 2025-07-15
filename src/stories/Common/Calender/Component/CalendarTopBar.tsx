import { ChevronLeft, ChevronRight } from 'lucide-react';
import Button from '../../Button';
import {
  MODECONSTANT,
  MONTHDAYWEEKTOGGLE,
  type CalendarTopBarProps,
} from '../types';
import TabNavigation from '../../TabNavigation/TabNavigation';

export const CalendarTopBar: React.FC<CalendarTopBarProps> = ({
  view,
  activeMonth,
  start,
  end,
  onTodayClick,
  onPrevClick,
  onNextClick,
  onTabChange,
}) => {
  const renderTitle = () => {
    if (view === MODECONSTANT.MONTH) {
      return `${activeMonth.month} ${activeMonth.year}`;
    }

    if (view === MODECONSTANT.DAY && start) {
      return `${start.month} ${start.dateNum}, ${start.year}`;
    }

    if (view === MODECONSTANT.WEEK && start && end) {
      return `${start.month} ${start.dateNum}${
        start.year !== end.year ? ` ${start.year}` : ''
      } - ${end.month !== start.month ? `${end.month} ` : ''}${end.dateNum}, ${end.year}`;
    }

    return '';
  };

  return (
    <div className="header w-full flex justify-between flex-col md:flex-row p-4 gap-3 md:gap-0">
      {/* Today & Chevron */}
      <div className="day_Status navigation flex justify-center md:justify-start flex-1 gap-4 items-center">
        <Button
          variant="filled"
          className="rounded-10px h-[2.5rem]"
          title="Today"
          onClick={onTodayClick}
        />
        <div className="flex gap-4">
          <ChevronLeft
            size={36}
            className="bg-primary text-white border border-gray-200 rounded-md cursor-pointer"
            onClick={onPrevClick}
          />
          <ChevronRight
            size={36}
            className="bg-primary text-white border border-gray-200 rounded-md cursor-pointer"
            onClick={onNextClick}
          />
        </div>
      </div>

      {/* Calendar Info */}
      <div className="day_info flex-1 flex items-center justify-center">
        <p className="text-xl select-none text-gray-500">{renderTitle()}</p>
      </div>

      {/* View Mode Tabs */}
      <div className="month_day_Week_swichter flex-1 flex items-center justify-end">
        <TabNavigation
          tabs={MONTHDAYWEEKTOGGLE}
          activeTab={view}
          onTabChange={onTabChange}
          tabClassName="h-full !p-3.5 !bg-White w-full"
          containerClassName="!bg-gray-200 !mb-0 w-full md:w-auto"
          activeClass="!bg-white text-gray-600"
        />
      </div>
    </div>
  );
};
