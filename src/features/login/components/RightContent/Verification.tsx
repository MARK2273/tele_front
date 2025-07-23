import { useState } from 'react';
import { Button, Icon } from '@/stories/Common';
import Otp from '@/stories/Common/Otp/Otp';
import { useLocation } from 'react-router-dom';
import { useAuth } from '../../hooks';
import { useForgotPasswordFlow } from '../../hooks/useForgotPassword';
import { useResendOtpFlow } from '../../hooks/useResendOtp';

const Verification = () => {
  const { handleResendOtp, formattedTimeLeft, isTimerActive } = useResendOtpFlow()
  const { state } = useLocation();
  const { verifyOtp: verifyForgotPassword, isVerifiingOtp: isverifiingForgotPassword } = useForgotPasswordFlow()
  const { verifyOtp, isVerifiingOtp } = useAuth()
  const [otpValue, setOtpValue] = useState('');


  const handleVerifyCode = () => {
    if (otpValue.length === 6 && state.key == 'FORGOTPASSWORD') {
      verifyForgotPassword({
        token: state.token,
        otp: otpValue
      })
    } else {
      verifyOtp({
        token: state.token,
        otp: otpValue
      })
    }
  }

  const onClickHandleResendOtp = () => {
    handleResendOtp(
      state.token
    )
  }



  return (
    <>
      <div className="flex flex-col gap-30px">
        <Icon name="logosecondary" />
        <div className="flex flex-col gap-2.5">
          <h4 className="text-2xl font-bold text-blackdark">
            Two-step Authentication
          </h4>
          <p className="text-base font-normal text-primarygray">
            Please enter the OTP to verify your account. A Code has been sent to {" "}
            <span>{state.email.replace(/(.)(.*)(.@)/, (_: string, first: string, middle: string, at: string) => first + '*'.repeat(middle.length) + at)}</span>

          </p>
        </div>
        <Otp
          length={6}
          isValid={true}
          setValue={
            setOtpValue
          }
        />
        <div className="flex flex-col gap-4">
          <Button
            variant="filled"
            title="Verify Code"
            isLoading={isVerifiingOtp || isverifiingForgotPassword}
            isDisabled={isVerifiingOtp || isverifiingForgotPassword}
            className="w-full rounded-10px !font-bold !leading-5"
            onClick={handleVerifyCode}
          />
        </div>
      </div>
      <p className="text-center mt-6 text-blackdark text-sm font-normal">
        Didn’t receive the code?{' '}
        {!isTimerActive ? (
          <span
            onClick={onClickHandleResendOtp}
            className="font-bold cursor-pointer text-primary"
          >
            Resend Code
          </span>
        ) : (
          <span className="font-semibold text-gray-500">
            Resend in {formattedTimeLeft}
          </span>
        )}
      </p>
    </>
  );
};

export default Verification;