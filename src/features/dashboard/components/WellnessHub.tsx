import { Icon } from "@/stories/Common"
import { CustomRatingSlider } from "."

export const WellnessHub = () => {
    return (
        <div className='flex gap-5'>
            <div className='w-2/4 bg-purplelight px-3.5 py-5 rounded-10px relative'>
                <div className="absolute left-0 top-0">
                    <Icon name="lineardailymood" />
                </div>
                <div className="flex items-center gap-1.5 mb-5">
                    <Icon name="happyemoji" />
                    <h6 className="text-base font-bold leading-22px text-blackdark">Daily Mood Check-In</h6>
                </div>
                <div className="flex flex-col gap-6">
                    <p className="text-base font-normal leading-22px text-blackdark">How are you feeling today?</p>
                    <CustomRatingSlider />
                </div>
            </div>
            <div className='w-2/4 bg-Greenlight px-3.5 py-5 rounded-10px'>
                <div className="flex items-center gap-1.5 mb-5">
                    <Icon name="leaf" />
                    <h6 className="text-base font-bold leading-22px text-blackdark">Daily Gratitude</h6>
                </div>
                <div className="flex flex-col gap-3.5">
                    <h6 className="text-base font-bold leading-22px text-primary">What are you grateful for today?</h6>
                    <div className="flex items-center flex-wrap gap-2.5">
                        <div className="flex items-center gap-1.5 rounded-md px-2.5 py-1.5 text-white bg-purple">
                            <Icon name="tickcircle" className="icon-wrapper w-4 h-4" />
                            <span className="text-sm font-medium leading-18px">Feeling overwhelmed</span>
                        </div>
                        <div className="flex items-center gap-1.5 rounded-md px-2.5 py-1.5 text-white bg-lightblue">
                            <Icon name="tickcircle" className="icon-wrapper w-4 h-4" />
                            <span className="text-sm font-medium leading-18px">Anxious but coping</span>
                        </div>
                        <div className="flex items-center gap-1.5 rounded-md px-2.5 py-1.5 text-white bg-lightgreen">
                            <span className="text-sm font-medium leading-18px">Productive today</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default WellnessHub