import { Button, Icon, Image } from "@/stories/Common";
import rectangle1 from '@/assets/images/Rectangle1.png';
import { ROUTES } from "@/constants/routePath";
import { useNavigate } from "react-router-dom";
import { useState } from "react";
import CustomDatePicker, { type CustomDateClass } from "@/stories/Common/CustomDatePicker/CustomDatePicker";

const BookSlot = () => {
    const navigate = useNavigate();

    const [selectedTime, setSelectedTime] = useState<string | null>(null);

    const times = ["9:00 AM", "11:00 AM", "11:30 AM", "12:30 PM", "3:30 PM"];
    const customDateClasses: CustomDateClass[] = [
        // Holiday dates (red background)
        { date: new Date(2025, 6, 15), className: 'custom-date-holiday' },
        { date: new Date(2025, 6, 25), className: 'custom-date-holiday' },
        // Event dates (blue background)
        { date: new Date(2025, 6, 8), className: 'custom-date-event' },
        { date: new Date(2025, 6, 18), className: 'custom-date-event' },
        { date: new Date(2025, 6, 28), className: 'custom-date-event' },
      ];

    return (
        <div className="bg-white rounded-20px border border-solid border-surface p-5">
            <div className="flex flex-col gap-5">
                <h4 className="text-lg font-bold leading-6 text-blackdark">Select Slot</h4>
                <div className="bg-surfacelight rounded-2xl p-5 flex flex-col gap-5">
                    <div className="flex items-center gap-5">
                        <Image
                            imgPath={rectangle1}
                            className="w-90px h-90px rounded-full"
                            imageClassName="w-full h-full object-cover object-center rounded-full"
                        />
                        <div className="flex flex-col gap-1.5">
                            <h4 className="text-lg font-bold leading-6 text-blackdark">Dr. Jane Smith</h4>
                            <div className="flex items-center gap-2.5">
                                <p className="text-sm font-normal leading-18px text-primarygray">Mental Health Therapist</p>
                                <span className="bg-primarylight w-1px h-3.5 "></span>
                                <p className="text-sm font-normal leading-18px text-primarygray">10+ Years Experience</p>
                            </div>
                            <div className="flex items-center gap-1.5">
                                <Icon name="location" className="text-primary" />
                                <span className="text-sm font-normal text-primarygray leading-18px">USA</span>
                            </div>
                        </div>
                    </div>
                    <div className="relative">
                        <p className="text-base font-normal text-blackdark">Hello! I'm Dr. Jane Smith a dedicated Mental Health Therapist with over 10 years of experience helping patients achieve better health and wellness. I believe in a personalized, compassionate approach to care, combining the latest medical techniques with genuine support for every patient’s journey. Whether you're recovering from an injury or working towards better overall health, I'm here to guide and empower you every step of the way... <span className="font-bold">See More</span></p>
                    </div>
                </div>
                <div className="flex items-start gap-5">
                    <div className="w-2/4">
                        <CustomDatePicker
                            selected={null}
                            onChange={function (date: Date | null): void {
                            }}
                            inline
                            showIcon={false}
                            showMonthDropdown={false}
                            showYearDropdown={false}
                            headerClassName="rounded-10px"
                            legendIndicator
                            parentClassName="bg-surfacelight p-5 rounded-2xl"
                            label="Select Date"
                            labelClass="mb-5 text-lg !font-bold !leading-6"
                            customDateClasses={customDateClasses}
                        />
                    </div>
                    <div className="p-5 w-2/4 bg-surfacelight rounded-2xl">
                        <h4 className="text-lg leading-6 font-bold text-blackdark">Available Times on <span> May 22, 2025 </span></h4>
                        <div className="flex flex-wrap gap-3 mt-5">
                            {times.map((time) => (
                                <Button
                                    key={time}
                                    onClick={() => setSelectedTime(time)}
                                    variant={`${selectedTime === time ? "filled" : "outline"}`}
                                    title={time}
                                    className="px-5 py-2.5 rounded-10px !leading-22px"
                                />
                            ))}
                        </div>
                    </div>
                </div>
                <div className="flex items-center justify-end gap-5 pt-30px border-t border-solid border-surface">
                    <Button
                        variant="outline"
                        title="Back"
                        className="rounded-10px px-6 !font-bold"
                    />
                    <Button
                        variant="filled"
                        title="Continue"
                        className="rounded-10px px-6 !font-bold"
                        onClick={() => navigate(ROUTES.BOOK_APPOINTMENTS_DETAILS.path)}
                    />
                </div>
            </div>
        </div>
    )
}

export default BookSlot