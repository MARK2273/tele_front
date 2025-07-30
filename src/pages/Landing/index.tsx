import { Icon } from '@/stories/Common';
import { Header, Footer } from '@/features/landing';
import businesswomanImage from '@/assets/images/businesswoman-greeting-coworker.png';
import Card from '@/stories/Common/Card/Card';
import rectangle1 from '@/assets/images/Rectangle1.png';
import rectangle4 from '@/assets/images/Rectangle4.png';

const Landing = () => {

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

  return (
    <>
      <section className="bg-primarylight w-full pt-10 pb-100px">
        <div className="container mx-auto">
          <Header />
          <div className="pt-100px flex gap-24">
            <div className="w-2/4">
              <div className="relative flex flex-col gap-5">
                <div className="text-white absolute right-12 -top-2">
                  <Icon name="loading" />
                </div>
                <h1 className="text-64px leading-20 font-bold text-primary">
                  Therapy that fits your life, on your schedule
                </h1>
                <p className="text-xl leading-7 font-normal text-blackdark">
                  We’re glad you’re here. Please use the filters below to view
                  our therapists and schedule online. Or Let Us Match You and we
                  will reach out to personally match you with your ideal
                  therapist
                </p>
              </div>
              <div className="flex flex-col gap-5 w-85%">
                <div className="grid grid-cols-2 gap-5 mt-10">
                  <input
                    type="text"
                    placeholder="State"
                    className="bg-white py-4 px-5 rounded-10px placeholder:text-primarygray text-blackdark text-lg font-normal leading-18px focus:outline-none"
                  />
                  <input
                    type="text"
                    placeholder="Payment Method"
                    className="bg-white py-4 px-5 rounded-10px placeholder:text-primarygray text-blackdark text-lg font-normal leading-18px focus:outline-none"
                  />
                  <input
                    type="text"
                    placeholder="Therapy Type"
                    className="bg-white py-4 px-5 rounded-10px placeholder:text-primarygray text-blackdark text-lg font-normal leading-18px focus:outline-none"
                  />
                  <input
                    type="text"
                    placeholder="Focus Area"
                    className="bg-white py-4 px-5 rounded-10px placeholder:text-primarygray text-blackdark text-lg font-normal leading-18px focus:outline-none"
                  />
                </div>
                <div className="flex flex-wrap gap-2.5">
                  <button className="flex items-center gap-2.5 px-3.5 py-2 rounded-10px bg-blackdark text-white cursor-pointer text-base font-normal leading-4">
                    Oregon
                    <Icon name="close" />
                  </button>
                  <button className="flex items-center gap-2.5 px-3.5 py-2 rounded-10px bg-blackdark text-white cursor-pointer text-base font-normal leading-4">
                    Self Pay
                    <Icon name="close" />
                  </button>
                  <button className="flex items-center gap-2.5 px-3.5 py-2 rounded-10px bg-blackdark text-white cursor-pointer text-base font-normal leading-4">
                    Families
                    <Icon name="close" />
                  </button>
                  <button className="flex items-center gap-2.5 px-3.5 py-2 rounded-10px bg-blackdark text-white cursor-pointer text-base font-normal leading-4">
                    Anxiety
                    <Icon name="close" />
                  </button>
                  <button className="flex items-center gap-2.5 px-3.5 py-2 rounded-10px bg-blackdark text-white cursor-pointer text-base font-normal leading-4">
                    Bipolar
                    <Icon name="close" />
                  </button>
                  <button className="flex items-center gap-2.5 px-3.5 py-2 rounded-10px bg-blackdark text-white cursor-pointer text-base font-normal leading-4">
                    Depression
                    <Icon name="close" />
                  </button>
                  <button className="text-base font-normal text-blackdark cursor-pointer leading-4">
                    Clear All
                  </button>
                </div>
                <button className="bg-primary w-full rounded-10px flex items-center justify-center gap-2.5 py-4 text-white text-lg font-semibold leading-18px cursor-pointer">
                  <Icon name="search" />
                  <span>Search</span>
                </button>
              </div>
            </div>
            <div className="w-2/4 relative">
              <div className="w-full">
                <img
                  src={businesswomanImage}
                  alt="Businesswoman greeting coworker"
                />
              </div>
              <div className="absolute bottom-28 -left-[85px] bg-white p-5 rounded-2xl w-363px shadow-content">
                <div className="flex flex-col gap-5">
                  <h4 className="text-xl leading-5 font-bold text-blackdark">
                    Need Help Choosing a Therapist?
                  </h4>
                  <p className="text-base font-medium leading-6 text-primarygray">
                    We’re here to walk you through it. If you’re unsure who to
                    pick, just give us a quick call — we’ll match you
                    personally.
                  </p>
                  <div className="inline-block">
                    <button className="inline-flex items-center justify-center gap-2.5 py-2.5 px-3 rounded-lg bg-primary border border-solid border-black/20 text-white text-sm leading-4 font-bold">
                      <Icon name="phone" />
                      <span>Talk to a Care Coordinator</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="my-100px">
        <div className="container mx-auto">
          <div className="flex items-center justify-between mb-60px">
            <h2 className="text-5xl font-bold leading-14 text-primary">
              Search Results
            </h2>
            <div className="flex items-center gap-2.5">
              <p className="px-5 py-2.5 border border-solid border-surface rounded-10px">
                Gender
              </p>
              <p className="px-5 py-2.5 border border-solid border-surface rounded-10px">
                Availability
              </p>
              <p className="px-5 py-2.5 border border-solid border-surface rounded-10px">
                Language
              </p>
              <p className="px-5 py-2.5 border border-solid border-surface rounded-10px">
                Session Type
              </p>
              <p className="px-5 py-2.5 border border-solid border-surface rounded-10px">
                Sort By
              </p>
            </div>
          </div>
          <div className="grid grid-cols-4 gap-7">
            <Card data={therapists} Isdatepicker />
          </div>
        </div>
      </section>
      <Footer />
    </>
  );
};

export default Landing;
