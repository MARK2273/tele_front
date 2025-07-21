import { ROUTES } from '@/constants/routePath';
import { Button, Icon } from '@/stories/Common';
import CheckboxField from '@/stories/Common/CheckBox';
import { InputField } from '@/stories/Common/Input';
import PasswordField from '@/stories/Common/PasswordField';
import { useForm, type SubmitHandler } from 'react-hook-form';
import { useNavigate } from 'react-router-dom';
import type { SignInFormData, SignInProps } from '../../types';


import { yupResolver } from '@hookform/resolvers/yup/src/yup.js';
import { useAuth } from '../../hooks/useAuth';
import { signInSchema } from '../../validationSchema';



const Signin: React.FC<SignInProps> = ({ }) => {
  const navigate = useNavigate();
  const { login, isLoginLoading: isLoading } = useAuth()

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<SignInFormData>({
    resolver: yupResolver(signInSchema),
    mode: 'onChange',
    defaultValues: {
      email: '',
      password: '',
      rememberMe: false,
    },
  });

  const handleFormSubmit: SubmitHandler<SignInFormData> = async (data) => {
    try {
      await login(data)
    } catch (error) {
    }
  };

  const handleForgotPassword = (): void => {
    navigate(ROUTES?.FORGOT?.path || '/forgot');
  };

  const handleGoogleLogin = (): void => {
    console.log('Google login clicked');
  };

  const handleFacebookLogin = (): void => {
    console.log('Facebook login clicked');
  };

  return (
    <>
      <form
        onSubmit={handleSubmit(handleFormSubmit)}
        className="flex flex-col gap-30px"
      >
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
            {...register('email', {
              required: 'Email is required',
              pattern: {
                value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                message: 'Invalid email address',
              },
            })}
            type="email"
            label="Email"
            placeholder="Email"
            icon="email"
            iconFirst
            error={errors.email?.message}
            autoComplete="email"
          />

          <PasswordField
            {...register('password')}
            label="Password"
            placeholder="Password"
            icon="lock"
            iconFirst
            error={errors.password?.message}
            autoComplete="current-password"
          />

          <div className="flex items-center justify-between">
            <CheckboxField
              {...register('rememberMe')}
              id="remember"
              label="Remember Me"
              labelClass="whitespace-nowrap"
            />
            <Button
              type="button"
              variant="none"
              title="Forgot Password?"
              className="font-bold text-primary !p-0"
              onClick={handleForgotPassword}
            />
          </div>
        </div>

        <div className="flex flex-col gap-4">
          <Button
            type="submit"
            variant="filled"
            isLoading={isLoading}

            title={isLoading || isSubmitting ? 'Signing In...' : 'Sign In'}
            className="w-full rounded-10px !font-bold !leading-5"
            isDisabled={isLoading || isSubmitting}
          />

          <div className="relative">
            <div className="h-1px bg-primarylight w-full my-2.5"></div>
            <div className="absolute left-2/4 -translate-x-2/4 bg-white rounded-full px-3.5 -top-0.5">
              <span className="text-xl leading-4">or</span>
            </div>
          </div>

          <div className="flex items-center justify-between gap-4">
            <Button
              type="button"
              variant="none"
              title="Google"
              icon={<Icon name="google" />}
              isIconFirst
              parentClassName="w-2/4"
              className="w-full border border-solid border-primarylight rounded-10px !leading-5"
              onClick={handleGoogleLogin}
              isDisabled={isLoading || isSubmitting}
            />
            <Button
              type="button"
              variant="none"
              title="Facebook"
              icon={<Icon name="facebooklogo" />}
              isIconFirst
              parentClassName="w-2/4"
              className="w-full border border-solid border-primarylight rounded-10px !leading-5"
              onClick={handleFacebookLogin}
              isDisabled={isLoading || isSubmitting}
            />
          </div>
        </div>
      </form>

      <p className="text-center mt-6 text-blackdark text-sm font-normal">
        Don't have an Account?
        <span
          className="font-bold cursor-pointer ml-1 hover:underline"
          onClick={() => navigate(ROUTES.REGISTER.path)}
          role="button"
          tabIndex={0}
        >
          Sign Up
        </span>
      </p>
    </>
  );
};

export default Signin;