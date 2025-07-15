import { CheckIcon, ChevronLeft, ChevronRight, X } from 'lucide-react';
import Button from '../Button';
import TabNavigation from '../TabNavigation/TabNavigation';
import { useEffect, useState } from 'react';
import './calender.css';

const MONTHDAYWEEKTOGGLE = ['Day', 'Week', 'Month'];

const getCurrentWeekDates = (startFromMonday = true, setWeekDays: any) => {
  const today = new Date();
  const day = today.getDay();
  const diff = startFromMonday ? (day === 0 ? -6 : 1 - day) : -day;
  const startOfWeek = new Date(today);

  startOfWeek.setDate(today.getDate() + diff);
  console.log(
    today.getDate() + diff,
    diff,
    day === 0 ? -6 : 1 - day,
    'today.getDate() + diff'
  );
  console.log(startOfWeek, diff, startFromMonday, 'datat');

  const weekdays = [];

  for (let i = 0; i < 7; i++) {
    const date = new Date(startOfWeek);
    date.setDate(startOfWeek.getDate() + i);
    weekdays.push({
      day: date.toLocaleDateString('en-US', { weekday: 'short' }),
      date: date.toISOString().split('T')[0],
      active: date === new Date(startOfWeek),
    });
  }
  setWeekDays(weekdays);
  return weekdays;
};

const sampleAppointments = [
  {
    id: 1,
    title: 'Individual Appointment',
    client: 'Isaac Veum',
    type: 'individual',
    startTime: '2025-07-13T11:00:00',
    endTime: '2025-07-13T15:00:00',
    color: 'bg-green-500',
  },

  {
    id: 3,
    title: 'Consultation',
    client: 'Anjali Singh',
    type: 'individual',
    startTime: '2025-07-14T09:00:00',
    endTime: '2025-07-14T10:00:00',
    color: 'bg-yellow-500',
  },
  {
    id: 4,
    title: 'Follow-up',
    client: 'Harshit Jain',
    type: 'individual',
    startTime: '2025-07-14T10:30:00',
    endTime: '2025-07-14T11:30:00',
    color: 'bg-red-500',
  },

  {
    id: 6,
    title: 'Team Workshop',
    client: 'Product Team',
    type: 'group',
    startTime: '2025-07-15T13:00:00',
    endTime: '2025-07-15T17:00:00',
    color: 'bg-orange-500',
  },
  {
    id: 7,
    title: 'Onboarding Call',
    client: 'Nikita Yadav',
    type: 'individual',
    startTime: '2025-07-16T11:00:00',
    endTime: '2025-07-16T12:00:00',
    color: 'bg-teal-500',
  },
  {
    id: 8,
    title: 'Strategy Meeting',
    client: 'Brilworks Managers',
    type: 'group',
    startTime: '2025-07-17T10:00:00',
    endTime: '2025-07-17T12:00:00',
    color: 'bg-indigo-500',
  },
  {
    id: 9,
    title: 'Code Review',
    client: 'Frontend Team',
    type: 'group',
    startTime: '2025-07-18T14:00:00',
    endTime: '2025-07-18T15:30:00',
    color: 'bg-cyan-500',
  },
  {
    id: 10,
    title: 'Exit Interview',
    client: 'Karan Malhotra',
    type: 'individual',
    startTime: '2025-07-18T16:00:00',
    endTime: '2025-07-18T17:00:00',
    color: 'bg-pink-500',
  },
];

const formatToHourMinute = (dateStr: string | Date) => {
  const date = new Date(dateStr);
  return `${String(date.getHours()).padStart(2, '0')}:${String(date.getMinutes()).padStart(2, '0')}`;
};

type TimeSlotFormat = '12hr' | '24hr';

interface TimeSlot {
  label: string; // e.g. "09:30 AM" or "14:00"
  value: Date; // JS Date object for the exact time
}

const generateTimeSlots = (
  date = null,
  startHour = 0,
  endHour = 24,
  format = '24hr',
  stepMinutes = 30
) => {
  const baseDate = date ? new Date(date + 'T00:00:00') : new Date();
  const slots = [];

  for (let hour = startHour; hour < endHour; hour++) {
    for (let min = 0; min < 60; min += stepMinutes) {
      const slotDate = new Date(baseDate);
      slotDate.setHours(hour, min, 0, 0);

      let label = '';
      if (format === '12hr') {
        const period = hour >= 12 ? 'PM' : 'AM';
        const displayHour = hour % 12 === 0 ? 12 : hour % 12;
        const displayMin = min.toString().padStart(2, '0');
        label = `${displayHour}:${displayMin} ${period}`;
      } else {
        const displayHour = hour.toString().padStart(2, '0');
        const displayMin = min.toString().padStart(2, '0');
        label = `${displayHour}:${displayMin}`;
      }

      slots.push({
        label,
        hour,
        minute: min,
        value: slotDate,
        timeString: `${hour.toString().padStart(2, '0')}:${min.toString().padStart(2, '0')}`,
      });
    }
  }
  return slots;
};
interface SelectionState {
  isSelecting: boolean;
  dayIndex: number | null;
  startIndex: number | null;
  endIndex: number | null;
}
const CustomCalender = () => {
  const [weekday, setWeekdays] = useState([]);
  const [timeLine, setTimeLine] = useState([]);

  const [selection, setSelection] = useState<SelectionState>({
    isSelecting: false,
    dayIndex: null,
    startIndex: null,
    endIndex: null,
  });
  useEffect(() => {
    getCurrentWeekDates(false, setWeekdays);
    setTimeLine(generateTimeSlots() as any);
  }, []);

  useEffect(() => {
    console.log(timeLine);
  }, [weekday, timeLine]);
  return (
    <div className="w-full  min-h-[80vh] border  border-gray-200 rounded-md">
      <div className="header w-full  flex justify-between flex-col md:flex-row p-4 ">
        <div className="day_Status navigation flex flex-1 gap-4 items-center ">
          <Button
            variant="filled"
            className=" rounded-10px h-[2.5rem]"
            title="Today"
          />
          <div className="flex gap-4 ">
            <ChevronLeft
              size={36}
              className="bg-white text-gray-400 border border-gray-200 rounded-md"
            />
            <ChevronRight
              size={36}
              className="bg-primary text-white  border border-gray-200 rounded-md"
            />
          </div>
        </div>
        <div className="day_info  flex-1 flex items-center justify-center">
          <p className="text-xl text-gray-500"> July 1 - 6 , 2025 </p>
        </div>
        <div className="month_day_Week_swichter flex-1  flex items-center justify-end">
          <TabNavigation
            tabs={MONTHDAYWEEKTOGGLE}
            activeTab="Month"
            onTabChange={(tabs) => console.log('working')}
            tabClassName=" h-full !p-3.5 !bg-White"
            containerClassName=" !bg-gray-200 !mb-0"
            activeClass={'!bg-white text-gray-600'}
          />
        </div>
      </div>
      <div className="body flex flex-col !h-[80vh] overflow-y-scroll scrollbar-hide ">
        <div className="calendar-days-header text-[12px] border-y border-gray-200 sticky top-0 z-10 bg-white grid   [grid-template-columns:100px_repeat(7,_1fr)]">
          {/* Empty cell for time column */}
          <div className="day-header text-center py-2 border-gray-200 w-[100px]  border-r font-medium"></div>

          {/* Loop weekdays (assumed to be array of { day: 'Mon', date: '2025-07-01' }) */}
          {weekday.map((data: any, index: number) => (
            <div
              key={index}
              className={`day-header text-center py-2 border-gray-200  font-medium ${index < weekday.length - 1 ? 'border-r' : ''}`}
            >
              {`${data.day} ${data.date.split('-').slice(-1)[0]}`}
            </div>
          ))}
        </div>

        <div className="calendar-body grid [grid-template-columns:100px_repeat(7,_1fr)] h-[100vh] overflow-y-scroll scrollbar-hide ">
          {/* Time Line Column */}
          <div className="border-r border-gray-200 text-xs text-gray-500 w-[100px]">
            {timeLine.map((time: any, i: number) => (
              <div
                key={i}
                className="h-[30px] border-b border-gray-200 px-2 flex justify-end items-start pt-1"
              >
                {i % 2 === 0 && time?.label}
              </div>
            ))}
          </div>

          {weekday.map((data, dayIndex) => (
            <div
              key={dayIndex}
              className="border-r flex  flex-col  border-gray-200"
            >
              {timeLine.map((time, slotIndex) => {
                console.log(formatToHourMinute(time.value));

                const appointstartTime: any = sampleAppointments.find(
                  (d) =>
                    formatToHourMinute(d.startTime) ===
                    formatToHourMinute(time.value)
                );

                // const appointstartTime: any = sampleAppointments.find(d => new Date(d.startTime).toISOString() === new Date(time.value).toISOString())
                console.log(appointstartTime);
                let result = 0;
                let isValidDateSync = false;

                if (appointstartTime?.startTime) {
                  isValidDateSync =
                    new Date(appointstartTime?.startTime)
                      .toISOString()
                      .split('T')[0] === data.date;

                  const start = new Date(appointstartTime?.startTime);
                  const end = new Date(appointstartTime?.endTime);

                  const diffInSeconds =
                    (+end.getTime() - +start.getTime()) / 1000; // ms → s

                  result = diffInSeconds / (30 * 60);
                }

                const isSelected =
                  selection.dayIndex === dayIndex &&
                  slotIndex >=
                    Math.min(
                      selection.startIndex ?? 0,
                      selection.endIndex ?? 0
                    ) &&
                  slotIndex <=
                    Math.max(
                      selection.startIndex ?? 0,
                      selection.endIndex ?? 0
                    );

                return (
                  <button
                    disabled={appointstartTime && isValidDateSync}
                    key={slotIndex}
                    className={`h-[30px] !p-0 !outline-none w-full cursor-pointer m-0 relative ${isSelected ? 'bg-white' : 'bg-[#FAF0DC]  border-b  border-gray-200'}`}
                    onMouseDown={() =>
                      setSelection({
                        isSelecting: true,
                        dayIndex,
                        startIndex: slotIndex,
                        endIndex: slotIndex,
                      })
                    }
                    onMouseEnter={() => {
                      if (
                        selection.isSelecting &&
                        selection.dayIndex === dayIndex
                      ) {
                        setSelection((prev) => ({
                          ...prev,
                          endIndex: slotIndex,
                        }));
                      }
                    }}
                    onMouseUp={() => {
                      setSelection((prev) => ({
                        ...prev,
                        isSelecting: false,
                      }));

                      const start =
                        timeLine[
                          Math.min(selection.startIndex!, selection.endIndex!)
                        ];
                      const end =
                        timeLine[
                          Math.max(selection.startIndex!, selection.endIndex!) +
                            1
                        ]; // end is exclusive
                      const selectedDate = weekday[dayIndex]?.date;

                      const startDateTime = new Date(
                        `${selectedDate}T${start?.label}`
                      );
                      const endDateTime = new Date(
                        `${selectedDate}T${end?.label}`
                      );

                      // TODO: Save to backend or state
                      console.log({ startDateTime, endDateTime });
                    }}
                  >
                    {appointstartTime && isValidDateSync && (
                      <div
                        style={{ height: 30 * result }}
                        className={`absolute w-full z-[999] rounded-md px-2 py-1 top-0 text-white text-sm flex flex-col  shadow-md ${appointstartTime.color ?? 'bg-amber-300'}`}
                      >
                        <div className="font-semibold">
                          {appointstartTime.title}
                        </div>
                        <div className="text-xs opacity-90">
                          {appointstartTime.client}
                        </div>
                        <div className="text-[11px] opacity-80 mt-1">
                          {new Date(
                            appointstartTime.startTime
                          ).toLocaleTimeString([], {
                            hour: '2-digit',
                            minute: '2-digit',
                          })}{' '}
                          -{' '}
                          {new Date(
                            appointstartTime.endTime
                          ).toLocaleTimeString([], {
                            hour: '2-digit',
                            minute: '2-digit',
                          })}
                        </div>
                      </div>
                    )}
                    {selection.endIndex === slotIndex &&
                      dayIndex === selection.dayIndex && (
                        <div className="flex justify-end gap-1">
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              console.log(selection);
                              // ✅ Add your confirm logic here
                            }}
                            className="text-xs bg-green-300 text-white flex justify-center items-center h-[30px] w-[30px] rounded-full"
                          >
                            <CheckIcon />
                          </button>

                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              // ✅ Add your cancel logic here
                            }}
                            className="text-xs bg-red-400 text-white flex justify-center items-center h-[30px] w-[30px] rounded-full"
                          >
                            <X />
                          </button>
                        </div>
                      )}
                  </button>
                );
              })}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default CustomCalender;
