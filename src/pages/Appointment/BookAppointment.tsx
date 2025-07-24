import Card from "@/stories/Common/Card/Card"
import { Button, InputField } from "@/stories/Common"
import Select from "@/stories/Common/CustomSelect/Select"
import rectangle1 from '@/assets/images/Rectangle1.png';
import rectangle4 from '@/assets/images/Rectangle4.png';
import { useNavigate } from "react-router-dom";
import { ROUTES } from "@/constants/routePath";

const BookAppointment = () => {

    const stateOptions = [
        { value: 'Madhya Pradesh', label: 'Madhya Pradesh' },
        { value: 'Uttar Pradesh', label: 'Uttar Pradesh' },
        { value: 'Delhi', label: 'Delhi' },
        { value: 'Gujarat', label: 'Gujarat' },
        { value: 'Punjab', label: 'Punjab' },
    ]
    const paymentOptions = [
        { value: 'UPI', label: 'UPI' },
        { value: 'Google Pay', label: 'Google Pay' },
        { value: 'Phonepe', label: 'Phonepe' },
        { value: 'Paytm', label: 'Paytm' },
        { value: 'Bhim', label: 'Bhim' },
    ]
    const therapyOptions = [
        { value: 'Individual Therapy', label: 'Individual Therapy' },
        { value: 'Other Therapy', label: 'Other Therapy' },
    ]
    const areaFocusOptions = [
        { value: 'Mental Health', label: 'Mental Health' },
        { value: 'Other Health', label: 'Other Health' },
    ]
    const languageOptions = [
        { value: 'English', label: 'English' },
        { value: 'Hindi', label: 'Hindi' },
        { value: 'Gujarati', label: 'Gujarati' },
        { value: 'Malyalam', label: 'Malyalam' },
        { value: 'Punjabi', label: 'Punjabi' },
    ]
    const genderOptions = [
        { value: 'Male', label: 'Male' },
        { value: 'Female', label: 'Female' },
        { value: 'Other', label: 'Other' },
    ]
    const sessionOptions = [
        { value: 'Video Session', label: 'Video Session' },
        { value: 'Audio Session', label: 'Audio Session' },
        { value: 'Infront', label: 'Infront' },
    ]


    const therapists = [
        {
            name: 'Dr. Jane Smith',
            role: 'Mental Health Therapist',
            image: rectangle1,
            times: ['9:00 AM', '9:30 AM', '10:00 AM'],
            expertise: ["Anxiety", "Trauma", "Couples Therapy"],
            experience: "10 Years",
            description:
                "Hello! I'm Dr. Jane Smith, a dedicated Mental Health Therapist with over 10 years of experience helping patients achieve better health and wellness. I believe in a personalized, compassionate approach...",
        },
        {
            name: 'Dr. Michael Brown',
            role: 'Psychologist',
            image: rectangle4,
            times: [],
            expertise: ["Stress", "Depression"],
            experience: "8 Years",
            description:
                "I am Dr. Michael Brown, a psychologist specializing in stress management and depression recovery, aiming to help individuals improve their overall mental health...",
        },
        {
            name: 'Dr. Jane Smith',
            role: 'Mental Health Therapist',
            image: rectangle1,
            times: ['9:00 AM', '9:30 AM', '10:00 AM'],
            expertise: ["Anxiety", "Trauma", "Couples Therapy"],
            experience: "10 Years",
            description:
                "Hello! I'm Dr. Jane Smith, a dedicated Mental Health Therapist with over 10 years of experience helping patients achieve better health and wellness. I believe in a personalized, compassionate approach...",
        },
        {
            name: 'Dr. Michael Brown',
            role: 'Psychologist',
            image: rectangle4,
            times: [],
            expertise: ["Stress", "Depression"],
            experience: "8 Years",
            description:
                "I am Dr. Michael Brown, a psychologist specializing in stress management and depression recovery, aiming to help individuals improve their overall mental health...",
        },
        {
            name: 'Dr. Jane Smith',
            role: 'Mental Health Therapist',
            image: rectangle1,
            times: ['9:00 AM', '9:30 AM', '10:00 AM'],
            expertise: ["Anxiety", "Trauma", "Couples Therapy"],
            experience: "10 Years",
            description:
                "Hello! I'm Dr. Jane Smith, a dedicated Mental Health Therapist with over 10 years of experience helping patients achieve better health and wellness. I believe in a personalized, compassionate approach...",
        },
        {
            name: 'Dr. Michael Brown',
            role: 'Psychologist',
            image: rectangle4,
            times: [],
            expertise: ["Stress", "Depression"],
            experience: "8 Years",
            description:
                "I am Dr. Michael Brown, a psychologist specializing in stress management and depression recovery, aiming to help individuals improve their overall mental health...",
        },
    ];

    const navigate = useNavigate();

    return (
        <div className="bg-white rounded-20px border border-solid border-surface p-5">
            <h4 className="text-lg font-bold leading-6 text-blackdark mb-5">Book Appointment</h4>
            <div className="grid grid-cols-3 gap-5">
                <Select
                    label="State"
                    labelClassName="!text-base"
                    options={stateOptions}
                    StylesConfig={{
                        control: () => ({
                            minHeight: '46px',
                            padding: '4px 6px'
                        }),
                    }}
                />
                <Select
                    label="Payment Method"
                    labelClassName="!text-base"
                    options={paymentOptions}
                    StylesConfig={{
                        control: () => ({
                            minHeight: '46px',
                            padding: '4px 6px'
                        }),
                    }}
                />
                <Select
                    label="Therapy Type"
                    labelClassName="!text-base"
                    options={therapyOptions}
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
                    options={areaFocusOptions}
                    StylesConfig={{
                        control: () => ({
                            minHeight: '46px',
                            padding: '4px 6px'
                        }),
                    }}
                />
                <Select
                    label="Language"
                    labelClassName="!text-base"
                    options={languageOptions}
                    StylesConfig={{
                        control: () => ({
                            minHeight: '46px',
                            padding: '4px 6px'
                        }),
                    }}
                />
                <Select
                    label="Therapist Gender"
                    labelClassName="!text-base"
                    options={genderOptions}
                    StylesConfig={{
                        control: () => ({
                            minHeight: '46px',
                            padding: '4px 6px'
                        }),
                    }}
                />
                <Select
                    label="Session Type"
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
            <Button variant="filled" title="Search Therapist" className="px-6 rounded-10px" parentClassName="mt-5" />
            <div className="flex items-center flex-wrap mt-30px">
                <h4 className="text-lg leading-6 font-bold text-blackdark">Search Results</h4>
                <div className='relative w-full sm:w-360px ml-auto'>
                    <InputField type='Search' placeholder='Search' icon='search' iconFirst iconClassName='text-primarygray' />
                </div>
            </div>
            <div className="mt-6 grid grid-cols-4 gap-5">
                <Card
                    data={therapists}
                    onClick={() => navigate(ROUTES.BOOK_SLOT.path)}
                />
            </div>
        </div>
    )
}

export default BookAppointment