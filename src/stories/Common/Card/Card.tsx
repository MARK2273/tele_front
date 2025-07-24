import { Icon } from "@/stories/Common";
import clsx from "clsx";

export interface Therapist {
    name: string;
    role: string;
    image: string;
    times: string[];
    expertise: string[];
    experience: string;
    description: string;
}

export interface CardProps {
    data: Therapist[];  // therapists data as a prop
    Isdatepicker?: boolean;
    onClick?: React.MouseEventHandler<HTMLButtonElement>;
}

const Card: React.FC<CardProps> = ({ data, Isdatepicker = false, onClick }) => {
    return (
        <>
            {data.map((item, index) => (
                <div
                    key={index}
                    className="relative border border-solid border-surface rounded-20px group"
                >
                    <div className="relative">
                        <div className="w-full h-48 bg-Gray">
                            <img
                                className="w-full h-full object-contain"
                                src={item.image}
                                alt={item.name}
                            />
                        </div>
                        <div className="p-5">
                            <div className="flex flex-col gap-2.5">
                                <h4 className="text-lg font-bold text-blackdark leading-18px">
                                    {item.name}
                                </h4>
                                <p className="text-base font-normal leading-4 text-primarygray">
                                    {item.role}
                                </p>
                            </div>

                            <div className="bg-surface my-3.5 w-full h-1px" />

                            <div className="flex flex-col gap-2.5">
                                <span className="text-base font-medium leading-4 text-blackdark">
                                    {item.times.length ? "June 30, 2025" : "Today’s Available Times"}
                                </span>

                                <div
                                    className={clsx(
                                        "flex items-center gap-2.5",
                                        Isdatepicker ? "justify-between" : ""
                                    )}
                                >
                                    <div className="flex items-center gap-2.5">
                                        {item.times.length ? (
                                            item.times.map((time, idx) => (
                                                <p
                                                    key={idx}
                                                    className="text-sm leading-4 font-normal text-blackdark rounded-md border border-solid border-primarygray px-3 py-2"
                                                >
                                                    {time}
                                                </p>
                                            ))
                                        ) : (
                                            <p className="text-base leading-4 font-normal text-blackdark px-3 py-2">
                                                No Slot Available
                                            </p>
                                        )}
                                    </div>
                                    {item.times.length > 1 && Isdatepicker && (
                                        <div
                                            className={clsx(
                                                "bg-blackdark px-2 py-5px rounded-md text-white"
                                            )}
                                        >
                                            <Icon name="calendar" className="w-6 h-6 icon-wrapper" />
                                        </div>
                                    )}
                                </div>
                            </div>

                            <div className="bg-surface my-3.5 w-full h-1px" />
                            <button
                                onClick={item.times.length ? onClick : undefined}
                                className={clsx(
                                    "cursor-pointer p-3.5 w-full rounded-lg text-lg font-bold leading-18px border border-solid border-black/20",
                                    item.times.length
                                        ? "bg-primary text-white"
                                        : "bg-primarydarklight text-white"
                                )}
                            >
                                {item.times.length ? "Book Now" : "Request Sent"}
                            </button>
                        </div>
                    </div>

                    {/* Hover Card */}
                    <div
                        className={clsx(
                            "hidden group-hover:block bg-white rounded-20px p-5 w-332px absolute top-0 shadow-content z-10",
                            index % 4 === 3 ? "right-full -mr-2" : "left-full -ml-2"
                        )}
                    >
                        <div
                            className={clsx(
                                "absolute top-1/4 text-white",
                                index % 4 === 3 ? "-right-4 rotate-180" : "-left-4"
                            )}
                        >
                            <Icon name="arrow" />
                        </div>
                        <div className="relative">
                            <div className="flex items-center gap-2.5">
                                <div className="w-10 h-10 rounded-full">
                                    <img
                                        className="w-full h-full object-cover rounded-full"
                                        src={item.image}
                                    />
                                </div>
                                <div className="flex flex-col gap-2.5">
                                    <h4 className="text-base font-bold text-blackdark leading-4">
                                        {item.name}
                                    </h4>
                                    <p className="text-sm font-normal leading-3.5 text-primarygray">
                                        {item.role}
                                    </p>
                                </div>
                            </div>
                            <div className="bg-surface my-3.5 w-full h-1px" />
                            <div className="flex flex-col gap-2.5">
                                <p className="text-sm font-normal leading-21px text-blackdark">
                                    <strong>Area of Expertise:</strong> {item.expertise.join(", ")}
                                </p>
                                <p className="text-sm font-normal leading-21px text-blackdark">
                                    <b>Years of Experience / Practice:</b> {item.experience}
                                </p>
                                <p className="text-base font-normal leading-21px text-blackdark">
                                    {item.description}{" "}
                                    <span className="cursor-pointer font-bold">See More</span>
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            ))}
        </>
    );
};

export default Card;
