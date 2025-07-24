import { useLogin } from '@/api/auth';
import type { LoginCredentials } from '@/api/types';
import { tokenStorage } from '@/api/utils/tokenStorage';
import { ROUTES } from '@/constants/routePath';
import type { ErrorResponse, SignInFormData } from '@/features/login';

import { signInSchema } from '@/features/login/validationSchema';
import { showToast } from '@/helper';
import { setUser } from '@/redux/ducks/user';
import { Button, Icon } from '@/stories/Common';
import CheckboxField from '@/stories/Common/CheckBox';
import { InputField } from '@/stories/Common/Input';
import PasswordField from '@/stories/Common/PasswordField';
import { yupResolver } from '@hookform/resolvers/yup';
import type { AxiosError } from 'axios';
import { useForm, type SubmitHandler } from 'react-hook-form';
import { useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';

const SignIn = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  ;
  const { mutateAsync: loginMutation, isPending: isLoading } = useLogin();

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

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    watch,
  } = useForm<SignInFormData>({
    resolver: yupResolver(signInSchema),
    mode: 'onSubmit',
    defaultValues: {
      email: '',
      password: '',
      rememberMe: false
    },
  });
  const handleFormSubmit: SubmitHandler<SignInFormData> = async (data) => {
    await login({
      email: data.email,
      password: data.password,
      role: 'therapist',
    })

  };

  const handleForgotPassword = (): void => {
    navigate(ROUTES?.FORGOT?.path);
  };
  const rememberMe = watch('rememberMe');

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
              isChecked={rememberMe}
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
        </div>
      </form>
      <p className="text-center mt-6 text-blackdark text-sm font-normal">
        Don’t have an Account?{' '}
        <span
          className="font-bold cursor-pointer"
          onClick={() => navigate(ROUTES.THERAPISTREGISTER.path)}
        >
          Sign Up
        </span>
      </p>
    </>
  );
};

export default SignIn;
