import { ROUTES } from '@/constants/routePath';
import { Button, Icon } from '@/stories/Common';
import CheckboxField from '@/stories/Common/CheckBox';
import { InputField } from '@/stories/Common/Input';
import PasswordChecker from '@/stories/Common/PasswordChecker/PaswordChecker';
import PasswordField from '@/stories/Common/PasswordField';
import { useForm } from 'react-hook-form';
import { useNavigate } from 'react-router-dom';
import { yupResolver } from '@hookform/resolvers/yup/src/yup.js';
import { registrationSchema } from '../../validationSchema';
import type { regirationfromInterface } from '../../types';
import { useAuth } from '../../hooks';
import { toast } from 'react-toastify';

const Register = () => {
  const navigate = useNavigate();
  const { register: registerUser, isRegisterLoading } = useAuth(); // Renamed to avoid conflict

  const {
    register,
    watch,
    handleSubmit,
    formState: { touchedFields, errors }
  } = useForm<regirationfromInterface>({
    mode: 'onChange',
    resolver: yupResolver(registrationSchema),
    defaultValues: {
      firstName: '',
      lastName: '',
      email: '',
      createPassword: '',
      confirmPassword: '',
      remember: false,
    },
  });

  const handleFormSubmit = async (data: regirationfromInterface) => {

    await registerUser({
      first_name: data.firstName,
      last_name: data.lastName,
      email: data.email,
      password: data.createPassword,
      role: 'client',
    }).then((res) => toast.success("A verification OTP has been sent to your registered email address.")).catch((errors) => {
      toast.error(errors?.message || 'Something went wrong');
    })

  };

  const handleGoogleRegister = (): void => {
    console.log('Google login clicked');
  };

  const handleFacebookRegister = (): void => {
    console.log('Facebook login clicked');
  };

  const createPassword = watch('createPassword');

  return (
    <>
      <form onSubmit={handleSubmit(handleFormSubmit)} className="flex flex-col gap-30px">
        <Icon name="logosecondary" />
        <div className="flex flex-col gap-2.5">
          <h4 className="text-2xl font-bold text-blackdark">Get Started Now</h4>
          <p className="text-base font-normal text-primarygray">
            Let's create your account
          </p>
        </div>
        <div className="flex flex-col gap-4">
          <div className="flex items-center gap-4">
            <InputField
              {...register('firstName')}
              type="text"
              label="First Name"
              icon="user"
              iconFirst
              placeholder="First Name"
              parentClassName="w-2/4"
              error={errors.firstName?.message}
            />
            <InputField
              {...register('lastName')}
              type="text"
              label="Last Name"
              icon="user"
              iconFirst
              placeholder="Last Name"
              parentClassName="w-2/4"
              error={errors.lastName?.message}
            />
          </div>

          {/* Added Email Field */}
          <InputField
            {...register('email')}
            type="email"
            label="Email"
            icon="mail"
            iconFirst
            placeholder="Enter your email"
            error={errors.email?.message}
          />

          <PasswordField
            {...register('createPassword')}
            label="Create Password"
            placeholder="Create Password"
            icon="lock"
            iconFirst
          />
          <PasswordField
            {...register('confirmPassword')}
            label="Confirm Password"
            placeholder="Confirm Password"
            icon="lock"
            error={errors.confirmPassword?.message}
            iconFirst
          />
          <div className="flex items-center justify-between">
            <CheckboxField
              {...register('remember')}
              isChecked={watch('remember')}
              id="remember"
              label="Remember Me"
              labelClass="whitespace-nowrap"
            />
            <Button
              variant="none"
              title="Forgot Password?"
              className="font-bold text-primary !p-0"
              onClick={() => navigate(ROUTES.FORGOT.path)}
            />
          </div>
          <div className={`${touchedFields.createPassword ? '!h-[130px]' : ' '} h-[0px] overflow-hidden transition-all ease-in-out duration-100`}>
            <PasswordChecker password={createPassword} />
          </div>
        </div>
        <div className="flex flex-col gap-4">
          <Button
            variant="filled"
            type='submit'
            title={isRegisterLoading ? 'Signing Up...' : 'Sign Up'}
            isLoading={isRegisterLoading}
            isDisabled={isRegisterLoading}
            className="w-full rounded-10px !font-bold !leading-5"
          />
          <div className="relative">
            <div className="h-1px bg-primarylight w-full my-2.5"></div>
            <div className="absolute left-2/4 -translate-x-2/4 bg-white rounded-full px-3.5 -top-0.5">
              <span className="text-xl leading-4">or</span>
            </div>
          </div>
          <div className="flex items-center justify-between gap-4">
            <Button
              variant="none"
              title="Google"
              icon={<Icon name="google" />}
              isIconFirst
              type='button'
              onClick={handleGoogleRegister}
              parentClassName="w-2/4"
              className="w-full border border-solid border-primarylight rounded-10px !leading-5"
            />
            <Button
              type='button'
              variant="none"
              title="Facebook"
              icon={<Icon name="facebooklogo" />}
              isIconFirst
              onClick={handleFacebookRegister}
              parentClassName="w-2/4"
              className="w-full border border-solid border-primarylight rounded-10px !leading-5"
            />
          </div>
        </div>
      </form>

      <p className="text-center mt-6 text-blackdark text-sm font-normal">
        Already have an Account?{' '}
        <span className="font-bold cursor-pointer" onClick={() => navigate(ROUTES.LOGIN.path)}>
          Sign In
        </span>
      </p>
    </>
  );
};

export default Register;