import { useState } from 'react';
import { Button, Icon } from '@/stories/Common';
import Otp from '@/stories/Common/Otp/Otp';
import { useLocation } from 'react-router-dom';
import { useAuth } from '../../hooks';
import { toast } from 'react-toastify';
import { useForgotPasswordFlow } from '../../hooks/useForgotPassword';

const Verification = () => {
  const { state } = useLocation();
  const { verifyOtp: verifyForgotPassword, isverifiingOtp: isverifiingForgotPassword } = useForgotPasswordFlow()
  const { verifyOtp, isverifiingOtp } = useAuth()
  const [otpValue, setOtpValue] = useState('');
  const [error, setError] = useState('')

  const handleVerifyCode = () => {
    console.log(otpValue)
    if (otpValue.length === 6 && state.key !== 'FORGOTPASSWORD') {
      verifyOtp({
        token: state.token,
        otp: otpValue
      }).then((res) => {
        if (res.success) {
          toast.error("User verified successfully")
        }
      }).catch((err) => {
        toast.error(err.response.data.message)
      })
    } else {
      verifyForgotPassword({
        token: state.token,
        otp: otpValue
      }).then((res) => {
        if (res.success) {
          toast.error("OTP verified successfully")
        }
      }).catch((err) => {
        toast.error(err.response.data.message)
      })
    }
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
          isValid={!(error)}
          setValue={
            setOtpValue
          }
        />
        <div className="flex flex-col gap-4">
          <Button
            variant="filled"
            title="Verify Code"
            isLoading={isverifiingOtp || isverifiingForgotPassword}
            isDisabled={isverifiingOtp || isverifiingForgotPassword}
            className="w-full rounded-10px !font-bold !leading-5"
            onClick={handleVerifyCode}
          />
        </div>
      </div>
      <p className="text-center mt-6 text-blackdark text-sm font-normal">
        Didn't get the code?{' '}
        <span className="font-bold cursor-pointer">Resend Code</span>
      </p>
    </>
  );
};

export default Verification;