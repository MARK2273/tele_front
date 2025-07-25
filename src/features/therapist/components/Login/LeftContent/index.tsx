import { Icon, Image } from '@/stories/Common';
import SwiperComponent from '@/stories/Common/Swiper';
import TherapistSlider1 from '@/assets/images/TherapistSlider1.png';
import TherapistSlider2 from '@/assets/images/TherapistSlider2.png';
import TherapistSlider3 from '@/assets/images/TherapistSlider3.png';
import TherapistSlider4 from '@/assets/images/TherapistSlider4.png';
import TherapistSlider5 from '@/assets/images/TherapistSlider5.png';
import TherapistSlider6 from '@/assets/images/TherapistSlider6.png';
import TherapistSlider7 from '@/assets/images/TherapistSlider7.png';
import TherapistSlider8 from '@/assets/images/TherapistSlider8.png';
import { useLocation } from 'react-router-dom';
import { ROUTES } from '@/constants/routePath';

export const LeftContent = () => {
  const location = useLocation();
  const isLogin = location.pathname === ROUTES.THERAPIST_LOGIN.path;
  const isRegister = location.pathname === ROUTES.THERAPIST_REGISTER.path;
  const isForgot = location.pathname === ROUTES.THERAPIST_FORGOT.path;
  const isResetPassword =
    location.pathname === ROUTES.THERAPIST_RESET_PASSWORD.path;
  const isVerification =
    location.pathname === ROUTES.THERAPIST_VERIFICATION.path;
  const isPasswordChanged =
    location.pathname === ROUTES.THERAPIST_PASSWORD_CHANGED.path;
  return (
    <div className="bg-bluelight h-full relative py-16 px-104px">
      <div className="absolute -top-5 -left-5">
        <Icon name="linear" className="text-blackdark" />
      </div>
      <div className="relative inline-block mb-20">
        <div className="absolute -left-7 -top-4">
          <Icon name="loadinglogin" />
        </div>
        {isLogin && (
          <>
            <h2 className="text-32px font-bold text-blackdark">
              Care you trust in.
            </h2>
            <h2 className="text-32px font-bold text-blackdark relative">
              <span className="z-10 relative">Made simple with Cyti</span>
              <span className="absolute -right-5 top-3.5">
                <Icon name="bghighlight" />
              </span>
            </h2>
          </>
        )}
        {isForgot && (
          <h2 className="text-32px font-bold text-blackdark relative">
            <span className="z-10 relative">
              Care You Trust In. Where Your <br /> Purpose Meets Our Platform.
            </span>
            <span className="absolute right-0 -bottom-1">
              <Icon name="bghighlight" className="icon-wrapper w-200px" />
            </span>
          </h2>
        )}
        {(isVerification || isResetPassword || isPasswordChanged) && (
          <h2 className="text-32px font-bold text-blackdark relative">
            <span className="z-10 relative">
              Protect Yourself & Your Family <br /> Easy Online Appointments
            </span>
            <span className="absolute right-5 -bottom-1.5">
              <Icon name="bghighlight" className="icon-wrapper w-52" />
            </span>
          </h2>
        )}
        {isRegister && (
          <h2 className="text-32px font-bold text-blackdark relative">
            <span className="z-10 relative">
              Care You Trust In. Where Your <br /> Purpose Meets Our Platform.
            </span>
            <span className="absolute right-0 -bottom-0.5">
              <Icon name="bghighlight" className="icon-wrapper w-200px" />
            </span>
          </h2>
        )}
      </div>
      <div className="relative">
        <div className="absolute -right-12 -top-8 flex">
          <div className="relative z-10 -top-5 left-4">
            <Icon
              name="loginstar"
              className="text-primary icon-wrapper w-7 h-7"
            />
          </div>
          <div className="relative z-10">
            <Icon name="loginstar" className="text-primary" />
          </div>
        </div>
        <div className="absolute -left-14 z-10 top-1/5">
          <div className="bg-white border border-solid border-surface shadow-surfaceshadow p-2.5 flex items-center gap-2 rounded-10px">
            <Icon name="statistics" />
            <h5 className="text-lg font-bold text-black">
              98% Client Satisfaction
            </h5>
          </div>
        </div>
        <div className="rounded-2xl overflow-hidden h-617px">
          <SwiperComponent
            autoplayDelay={5000}
            slidesPerView={1}
            spaceBetween={0}
          >
            {[
              <Image
                imgPath={TherapistSlider1}
                className="w-full rounded-2xl"
              />,
              <Image
                imgPath={TherapistSlider2}
                className="w-full rounded-2xl"
              />,
              <Image
                imgPath={TherapistSlider3}
                className="w-full rounded-2xl"
              />,
              <Image
                imgPath={TherapistSlider4}
                className="w-full rounded-2xl"
              />,
              <Image
                imgPath={TherapistSlider5}
                className="w-full rounded-2xl"
              />,
              <Image
                imgPath={TherapistSlider6}
                className="w-full rounded-2xl"
              />,
              <Image
                imgPath={TherapistSlider7}
                className="w-full rounded-2xl"
              />,
              <Image
                imgPath={TherapistSlider8}
                className="w-full rounded-2xl"
              />,
            ]}
          </SwiperComponent>
        </div>
        <div className="absolute -right-16 z-10 bottom-1/5">
          <div className="bg-white border border-solid border-surface shadow-surfaceshadow p-2.5 flex items-center gap-2 rounded-10px">
            <Icon name="statistics" />
            <h5 className="text-lg font-bold text-black">
              98% Client Satisfaction
            </h5>
          </div>
        </div>
        <div className="absolute -right-10 -bottom-11">
          <Icon name="loadingloginbigger" />
        </div>
      </div>
    </div>
  );
};

export default LeftContent;
