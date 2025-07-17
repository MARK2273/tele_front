import { ROUTES } from '@/constants/routePath';
import { Button, Icon } from '@/stories/Common';
import CheckboxField from '@/stories/Common/CheckBox';
import { InputField } from '@/stories/Common/Input';
import PasswordField from '@/stories/Common/PasswordField';
import { useNavigate } from 'react-router-dom';

const SignIn = () => {
  const Navigate = useNavigate();
  return (
    <>
      <div className="flex flex-col gap-30px">
        <Icon name="logosecondary" />
        <div className="flex flex-col gap-2.5">
          <h4 className="text-2xl font-bold text-blackdark">
            Sign In to your Account
          </h4>
          <p className="text-base font-normal text-primarygray">
            Welcome Back! Please Enter Your Detail
          </p>
        </div>
        <div className="flex flex-col gap-4">
          <InputField
            type="email"
            label="Email"
            placeholder="Email"
            icon="email"
            iconFirst
          />
          <PasswordField
            label="Password"
            placeholder="Password"
            icon="lock"
            iconFirst
          />
          <div className="flex items-center justify-between">
            <CheckboxField
              id="remember"
              label="Remember Me"
              labelClass="whitespace-nowrap"
            />
            <Button
              variant="none"
              title="Forgot Password?"
              className="!font-bold text-primary !p-0"
              onClick={() => Navigate(ROUTES.THERAPISTFORGOT.path)}
            />
          </div>
        </div>
        <div className="flex flex-col gap-4">
          <Button
            variant="filled"
            title="Sign In"
            className="w-full rounded-10px !font-bold !leading-5"
          />
        </div>
      </div>
      <p className="text-center mt-6 text-blackdark text-sm font-normal">
        Don’t have an Account?{' '}
        <span
          className="font-bold cursor-pointer"
          onClick={() => Navigate(ROUTES.THERAPISTREGISTER.path)}
        >
          Sign Up
        </span>
      </p>
    </>
  );
};

export default SignIn;
