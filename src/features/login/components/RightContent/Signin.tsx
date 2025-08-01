import { ROUTES } from '@/constants/routePath';
import { Button, Icon } from '@/stories/Common';
import CheckboxField from '@/stories/Common/CheckBox';
import { InputField } from '@/stories/Common/Input';
import PasswordField from '@/stories/Common/PasswordField';
import { useForm, type SubmitHandler } from 'react-hook-form';
import { useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { yupResolver } from '@hookform/resolvers/yup/src/yup.js';
import type { AxiosError } from 'axios';

import type { ErrorResponse, SignInFormData, SignInProps } from '../../types';
import { signInSchema } from '../../validationSchema';
import { UserRole, UserRoleToSlug, type LoginCredentials } from '@/api/types';
import { tokenStorage } from '@/api/utils/tokenStorage';
import { setUser } from '@/redux/ducks/user';
import { showToast } from '@/helper';
import { useLogin } from '@/api/auth';

const Signin: React.FC<SignInProps> = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { mutateAsync: loginMutation, isPending: isLoading } = useLogin();

  const {
    register,
    handleSubmit,
    formState: { errors },
    getValues,
    setValue
  } = useForm<SignInFormData>({
    resolver: yupResolver(signInSchema),
    mode: 'onSubmit',
    defaultValues: {
      email: '',
      password: '',
      rememberMe: false,
    },
  });

  const rememberMe =
    getValues('rememberMe');

  const login = async (credentials: LoginCredentials): Promise<void> => {
    try {
      const response = await loginMutation(credentials);
      const { success, data } = response;

      if (success && data) {
        const { email_verified, token, refreshToken = '' } = data;

        if (email_verified) {
          const tokens = { accessToken: token, refreshToken };
          tokenStorage.setTokens(tokens);

          dispatch(setUser({ ...data, accessToken: token, refreshToken }));
          navigate(ROUTES.DASHBOARD.path);
        } else {
          showToast("A verification OTP has been sent to your registered email address.");
          navigate(ROUTES.VERIFICATION.path, {
            state: { email: credentials.email, token },
          });
        }
      }
    } catch (error: unknown) {
      showToast(error as AxiosError<ErrorResponse>, "ERROR");
    }
  };

  const handleFormSubmit: SubmitHandler<SignInFormData> = async (data) => {
    await login({
      email: data.email,
      password: data.password,
      role: UserRoleToSlug[UserRole.CLIENT],
    });
  };

  const handleForgotPassword = (): void => {
    navigate(ROUTES.FORGOT.path);
  };

  const handleGoogleLogin = (): void => {
    console.log('Google login clicked');
  };

  const handleFacebookLogin = (): void => {
    console.log('Facebook login clicked');
  };

  const handleSignUpClick = (): void => {
    navigate(ROUTES.REGISTER.path);
  };

  const handleKeyDown = (event: React.KeyboardEvent): void => {
    if (event.key === 'Enter' || event.key === ' ') {
      handleSignUpClick();
    }
  };

  return (
    <>
      <form
        onSubmit={handleSubmit(handleFormSubmit)}
        className="flex flex-col gap-30px"
      >
        <Icon name="logo-secondary" />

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
            name="email"
            register={register}
            type="email"
            label="Email"
            placeholder="Email"
            icon="email"
            iconFirst
            inputClass='!border-primarylight'
            error={errors.email?.message}

          />

          <PasswordField
            name="password"
            register={register}
            label="Password"
            placeholder="Password"
            icon="lock"
            iconFirst
            error={errors.password?.message}

          />

          <div className="flex items-center justify-between">
            <CheckboxField
              name="rememberMe"
              id="remember"
              onChange={(rememberMe) => setValue('rememberMe', !rememberMe)}
              isDefaultChecked={rememberMe}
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
            title={isLoading ? 'Signing In...' : 'Sign In'}
            className="w-full rounded-10px !font-bold !leading-5"
            isDisabled={isLoading}
          />

          <div className="relative">
            <div className="h-1px bg-primarylight w-full my-2.5" />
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
              isDisabled={isLoading}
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
              isDisabled={isLoading}
            />
          </div>
        </div>
      </form>

      <p className="text-center mt-6 text-blackdark text-sm font-normal">
        Don't have an Account?
        <span
          className="font-bold cursor-pointer ml-1 hover:underline"
          onClick={handleSignUpClick}
          onKeyDown={handleKeyDown}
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