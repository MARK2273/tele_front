import { ROUTES } from "@/constants/routePath";
import { Button, Icon, Image, InputField } from "@/stories/Common";
import CustomDatePicker from "@/stories/Common/CustomDatePicker/CustomDatePicker";
import Select from "@/stories/Common/CustomSelect/Select";
import { useNavigate } from "react-router-dom";
import ClinicLogo from "@/assets/images/clinic_logo.png"
import PhoneField from "@/stories/Common/PhoneNumberInput/PhonNumberInput";
import { useState } from "react";

const BookAppointmentDetails = () => {

    const sessionOptions = [
        { value: 'Video Session', label: 'Video Session' },
        { value: 'Audio Session', label: 'Audio Session' },
        { value: 'Infront', label: 'Infront' },
    ]

    const genderOptions = [
        { value: 'Male', label: 'Male' },
        { value: 'Female', label: 'Female' },
        { value: 'Other', label: 'Other' },
    ]

    const navigate = useNavigate();
    const [date, setDate] = useState<Date | null>(new Date());

    return (
        <div className="bg-white rounded-20px border border-solid border-surface p-5">
            <div className="flex flex-col gap-5">
                <h4 className="text-lg font-bold leading-6 text-blackdark">Book Appointment</h4>
                <div className="grid grid-cols-3 gap-25px">
                    <Select
                        label="Select Session Type"
                        labelClassName="!text-base"
                        options={sessionOptions}
                        StylesConfig={{
                            control: () => ({
                                minHeight: '46px',
                                padding: '4px 6px'
                            }),
                        }}
                    />
                    <CustomDatePicker
                        selected={date}
                        onChange={setDate}
                        label='Select Date'
                    />
                    <CustomDatePicker
                        selected={date}
                        onChange={setDate}
                        label='Select Time'
                    />
                    <Select
                        label="Select Therapy Type"
                        labelClassName="!text-base"
                        options={sessionOptions}
                        StylesConfig={{
                            control: () => ({
                                minHeight: '46px',
                                padding: '4px 6px'
                            }),
                        }}
                    />
                    <Select
                        label="Area of Focus"
                        labelClassName="!text-base"
                        options={sessionOptions}
                        StylesConfig={{
                            control: () => ({
                                minHeight: '46px',
                                padding: '4px 6px'
                            }),
                        }}
                    />
                    <Select
                        label="Select Therapist"
                        labelClassName="!text-base"
                        options={sessionOptions}
                        StylesConfig={{
                            control: () => ({
                                minHeight: '46px',
                                padding: '4px 6px'
                            }),
                        }}
                    />
                    <div className="col-span-3">
                        <InputField type="text" label="Visit Reason" placeholder="Reason..." />
                    </div>
                    <Select
                        label="Select Session Type"
                        labelClassName="!text-base"
                        options={sessionOptions}
                        StylesConfig={{
                            control: () => ({
                                minHeight: '46px',
                                padding: '4px 6px'
                            }),
                        }}
                    />
                </div>

                {/* Client Detail */}

                <div className="bg-Gray p-3.5 rounded-2xl">
                    <h5 className="text-base font-bold leading-22px text-blackdark mb-5">Clinic Detail</h5>
                    <div className="bg-white rounded-10px p-4">
                        <div className="flex items-center gap-5">
                            <div className="w-50px h-50px rounded-full p-2 bg-orangelight">
                                <Image imgPath={ClinicLogo} />
                            </div>
                            <div className="flex flex-col gap-1.5">
                                <h6 className="text-sm leading-18px font-bold text-blackdark">AllCare Family Medicine</h6>
                                <div className="flex items-center gap-2.5">
                                    <p className="text-sm font-semibold leading-18px text-primarygray">3343 Private Lane, Valdosta</p>
                                    <span className="bg-primarylight w-1px h-3.5 "></span>
                                    <p className="text-sm font-semibold leading-18px text-primarygray">5 km</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Add Family Details && Family Details  */}

                <div className="bg-Gray p-3.5 rounded-2xl flex flex-col gap-5">
                    <h5 className="text-base font-bold leading-22px text-blackdark">Family Details</h5>
                    <div className="flex items-start gap-3.5 flex-wrap">
                        <div className="bg-white rounded-2xl p-5 relative">
                            <div className="absolute right-4 top-1 w-5 h-5 rounded-full bg-blackdark text-white flex items-center justify-center">
                                <Icon name="close" className="icon-wrapper w-3.5 h-3.5" />
                            </div>
                            <div className="flex flex-col gap-2.5">
                                <div className="flex items-center gap-2.5">
                                    <h6 className="text-base font-bold leading-22px text-blackdark">Name:</h6>
                                    <p className="text-base leading-22px font-normal text-blackdark">Charles Franey</p>
                                </div>
                                <div className="flex items-center gap-2.5">
                                    <h6 className="text-base font-bold leading-22px text-blackdark">Age:</h6>
                                    <p className="text-base leading-22px font-normal text-blackdark">28</p>
                                </div>
                                <div className="flex items-center gap-2.5">
                                    <h6 className="text-base font-bold leading-22px text-blackdark">Gender:</h6>
                                    <p className="text-base leading-22px font-normal text-blackdark">Male</p>
                                </div>
                                <div className="flex items-center gap-2.5">
                                    <h6 className="text-base font-bold leading-22px text-blackdark">Phone:</h6>
                                    <p className="text-base leading-22px font-normal text-blackdark">472497 6414</p>
                                </div>
                                <div className="flex items-center gap-2.5">
                                    <h6 className="text-base font-bold leading-22px text-blackdark">Email:</h6>
                                    <p className="text-base leading-22px font-normal text-blackdark">charles.franey@yahoo.com</p>
                                </div>
                            </div>
                        </div>
                        <div className="bg-white rounded-2xl p-5 relative">
                            <div className="absolute right-4 top-1 w-5 h-5 rounded-full bg-blackdark text-white flex items-center justify-center">
                                <Icon name="close" className="icon-wrapper w-3.5 h-3.5" />
                            </div>
                            <div className="flex flex-col gap-2.5">
                                <div className="flex items-center gap-2.5">
                                    <h6 className="text-base font-bold leading-22px text-blackdark">Name:</h6>
                                    <p className="text-base leading-22px font-normal text-blackdark">Betty Hane</p>
                                </div>
                                <div className="flex items-center gap-2.5">
                                    <h6 className="text-base font-bold leading-22px text-blackdark">Age:</h6>
                                    <p className="text-base leading-22px font-normal text-blackdark">19</p>
                                </div>
                                <div className="flex items-center gap-2.5">
                                    <h6 className="text-base font-bold leading-22px text-blackdark">Gender:</h6>
                                    <p className="text-base leading-22px font-normal text-blackdark">Female</p>
                                </div>
                                <div className="flex items-center gap-2.5">
                                    <h6 className="text-base font-bold leading-22px text-blackdark">Phone:</h6>
                                    <p className="text-base leading-22px font-normal text-blackdark">472497 6414</p>
                                </div>
                                <div className="flex items-center gap-2.5">
                                    <h6 className="text-base font-bold leading-22px text-blackdark">Email:</h6>
                                    <p className="text-base leading-22px font-normal text-blackdark">betty.hane74@yahoo.com</p>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="bg-blackdark/12 w-full h-1px"></div>
                    <div className="flex items-center justify-between">
                        <h5 className="text-base font-bold leading-22px text-blackdark">Add Family Details</h5>
                        <Button
                            variant="filled"
                            title="Add Member"
                            isIconFirst
                            icon={
                                <Icon name="plus" />
                            }
                            className="rounded-lg !p-3"
                        />
                    </div>
                    <div className="grid grid-cols-3 gap-x-25px gap-y-5">
                        <InputField type="text" label="First Name" placeholder="First Name" inputClass="bg-white" />
                        <InputField type="text" label="Last Name" placeholder="Last Name" inputClass="bg-white" />
                        <InputField type="text" label="Date of Birth" placeholder="Date of Birth" inputClass="bg-white" />
                        <Select
                            label="Gender"
                            labelClassName="!text-base"
                            options={genderOptions}
                            StylesConfig={{
                                control: () => ({
                                    minHeight: '50px',
                                    padding: '4px 6px'
                                }),
                            }}
                        />
                        <InputField type="text" label="Age" placeholder="Age" inputClass="bg-white" />
                    </div>
                    <div className="flex items-center gap-5">
                        <Button
                            variant="outline"
                            title="Cancel"
                            className="rounded-10px px-7 !font-bold !bg-transparent hover:!bg-surface"
                        />
                        <Button
                            variant="none"
                            title="Save"
                            className="rounded-10px px-9 !font-bold bg-black border-black text-white hover:bg-black/70 hover:border-black/70"
                            onClick={() => navigate(ROUTES.BOOK_APPOINTMENTS_DETAILS.path)}
                        />
                    </div>
                </div>

                {/* Add Couple Details */}

                <div className="bg-Gray p-3.5 rounded-2xl flex flex-col gap-5">
                    <h5 className="text-base font-bold leading-22px text-blackdark">Add Couple Details</h5>
                    <div className="grid grid-cols-3 gap-x-25px gap-y-5">
                        <InputField type="text" label="First Name" placeholder="First Name" inputClass="bg-white" />
                        <InputField type="text" label="Last Name" placeholder="Last Name" inputClass="bg-white" />
                        <InputField type="text" label="Date of Birth" placeholder="Date of Birth" inputClass="bg-white" />
                        <Select
                            label="Gender"
                            labelClassName="!text-base"
                            options={genderOptions}
                            StylesConfig={{
                                control: () => ({
                                    minHeight: '50px',
                                    padding: '4px 6px'
                                }),
                            }}
                        />
                        <InputField type="text" label="Age" placeholder="Age" inputClass="bg-white" />
                    </div>
                    <div className="flex items-center gap-5">
                        <Button
                            variant="outline"
                            title="Cancel"
                            className="rounded-10px px-7 !font-bold !bg-transparent hover:!bg-surface"
                        />
                        <Button
                            variant="none"
                            title="Save"
                            className="rounded-10px px-9 !font-bold bg-black border-black text-white hover:bg-black/70 hover:border-black/70"
                            onClick={() => navigate(ROUTES.BOOK_APPOINTMENTS_DETAILS.path)}
                        />
                    </div>
                </div>

                {/* Add Minor Details && Minor Details  */}

                <div className="bg-Gray p-3.5 rounded-2xl flex flex-col gap-5">
                    <h5 className="text-base font-bold leading-22px text-blackdark">Minor Details</h5>
                    <div className="flex items-start gap-3.5 flex-wrap">
                        <div className="bg-white rounded-2xl p-5 relative">
                            <div className="absolute right-4 top-1 w-5 h-5 rounded-full bg-blackdark text-white flex items-center justify-center">
                                <Icon name="close" className="icon-wrapper w-3.5 h-3.5" />
                            </div>
                            <div className="flex flex-col gap-2.5">
                                <div className="flex items-center gap-2.5">
                                    <h6 className="text-base font-bold leading-22px text-blackdark">Name:</h6>
                                    <p className="text-base leading-22px font-normal text-blackdark">Betty Hane</p>
                                </div>
                                <div className="flex items-center gap-2.5">
                                    <h6 className="text-base font-bold leading-22px text-blackdark">Age:</h6>
                                    <p className="text-base leading-22px font-normal text-blackdark">5</p>
                                </div>
                                <div className="flex items-center gap-2.5">
                                    <h6 className="text-base font-bold leading-22px text-blackdark">Gender:</h6>
                                    <p className="text-base leading-22px font-normal text-blackdark">Female</p>
                                </div>
                                <div className="flex items-center gap-2.5">
                                    <h6 className="text-base font-bold leading-22px text-blackdark">Phone:</h6>
                                    <p className="text-base leading-22px font-normal text-blackdark">472497 6414</p>
                                </div>
                                <div className="flex items-center gap-2.5">
                                    <h6 className="text-base font-bold leading-22px text-blackdark">Email:</h6>
                                    <p className="text-base leading-22px font-normal text-blackdark">betty.hane74@yahoo.com</p>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="bg-blackdark/12 w-full h-1px"></div>
                    <div className="flex items-center justify-between">
                        <h5 className="text-base font-bold leading-22px text-blackdark">Add Minor Details</h5>
                        <Button
                            variant="filled"
                            title="Add Member"
                            isIconFirst
                            icon={
                                <Icon name="plus" />
                            }
                            className="rounded-lg !p-3"
                        />
                    </div>
                    <div className="grid grid-cols-3 gap-x-25px gap-y-5">
                        <InputField type="text" label="First Name" placeholder="First Name" inputClass="bg-white" />
                        <InputField type="text" label="Last Name" placeholder="Last Name" inputClass="bg-white" />
                        <InputField type="text" label="Date of Birth" placeholder="Date of Birth" inputClass="bg-white" />
                        <Select
                            label="Gender"
                            labelClassName="!text-base"
                            options={genderOptions}
                            StylesConfig={{
                                control: () => ({
                                    minHeight: '50px',
                                    padding: '4px 6px'
                                }),
                            }}
                        />
                        <InputField type="text" label="Age" placeholder="Age" inputClass="bg-white" />
                        <PhoneField label="Emergency Contact Number" />
                        <InputField type="text" label="Relationship" placeholder="Relationship" inputClass="bg-white" />
                    </div>
                    <div className="flex items-center gap-5">
                        <Button
                            variant="outline"
                            title="Cancel"
                            className="rounded-10px px-7 !font-bold !bg-transparent hover:!bg-surface"
                        />
                        <Button
                            variant="none"
                            title="Save"
                            className="rounded-10px px-9 !font-bold bg-black border-black text-white hover:bg-black/70 hover:border-black/70"
                            onClick={() => navigate(ROUTES.BOOK_APPOINTMENTS_DETAILS.path)}
                        />
                    </div>
                </div>

                {/* Footer Buttons  */}

                <div className="flex items-center justify-end gap-5 pt-30px border-t border-solid border-surface">
                    <Button
                        variant="outline"
                        title="Cancel"
                        className="rounded-10px px-6 !font-bold"
                    />
                    <Button
                        variant="filled"
                        title="Continue"
                        className="rounded-10px px-6 !font-bold"
                        onClick={() => navigate(ROUTES.APPOINTMENT_PAYMENT.path)}
                    />
                </div>
            </div>
        </div>
    )
}

export default BookAppointmentDetails