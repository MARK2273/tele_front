import { useGetFieldOptionsByType } from '@/api/field-option';
import { useGetLanguages } from '@/api/language';
import {
  useGetTherapistBasicDetails,
  useUpdateTherapistBasicDetails,
} from '@/api/therapist';
import type {
  GetFieldOptionByTypeResponseType,
  GetLanguagesResponseType,
  GetTherapistBasicDetailsResponseType,
} from '@/api/types';
import { useUpdateUser, useUploadUserProfilePicture } from '@/api/user';
import { getAddedAndRemovedItems } from '@/api/utils';
import { tokenStorage } from '@/api/utils/tokenStorage';
import FormSelect from '@/components/common/FormSelect';
import {
  GENDER_OPTION,
  MARTIAL_STATUS_OPTION,
} from '@/constants/CommonConstant';
import { ROUTES } from '@/constants/routePath';
import { GenderEnum, MaritalStatusEnum } from '@/enums';
import { Button } from '@/stories/Common';
import CheckboxField from '@/stories/Common/CheckBox';
import CustomDatePicker from '@/stories/Common/CustomDatePicker/CustomDatePicker';
import FileUpload from '@/stories/Common/FileUpload/FileUpload';
import { InputField } from '@/stories/Common/Input';
import Modal from '@/stories/Common/Modal/Modal';
import DeleteModal from '@/stories/Common/DeleteModal';
import PhoneField from '@/stories/Common/PhoneNumberInput/PhonNumberInput';
import TextArea from '@/stories/Common/Textarea/Textarea';
import { yupResolver } from '@hookform/resolvers/yup';
import type { AxiosError } from 'axios';
import { differenceInYears } from 'date-fns';
import { useEffect, useRef, useState } from 'react';
import {
  Controller,
  useForm,
  type FieldErrors,
  type Resolver,
} from 'react-hook-form';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import { schema } from './ProfileValidationSchema';
import SectionLoader from '@/stories/Common/Loader/Spinner';
import {
  FieldOptionEnum,
  SessionTypeEnum,
  SessionTypeLabelEnum,
} from '@/pages/Profile/enums';
import type { FormData } from '../types';
import _ from 'lodash';
import { useSelector, useDispatch } from 'react-redux';
import { currentUser } from '@/redux/ducks/user';
import { Image } from '@/stories/Common';
import { setUser } from '@/redux/ducks/user';

interface OldDataRefType
  extends Omit<
    GetTherapistBasicDetailsResponseType['data'],
    'session_types' | 'languages'
  > {
  video_session: boolean;
  clinic_session: boolean;
  languages: string[];
}

interface ModalType {
  fileUpload: boolean;
  deleteProfile: boolean;
}

const SERVER_URL = import.meta.env.VITE_BASE_URL;
export const ProfileForm = () => {
  // *** States ***
  const [openModal, setOpenModal] = useState<ModalType>({
    fileUpload: false,
    discard: false,
  });
  const [profileImage, setProfileImage] = useState<string | null>(null);

  // ** Redux **
  const currentUserData = useSelector(currentUser);

  // ** Vars **
  const { therapist_id, tenant_id, first_name, last_name } = currentUserData;
  const user_id = currentUserData.id;

  // *** Hooks ***
  const navigate = useNavigate();
  const dispatch = useDispatch();

  // *** Hook Form ***
  const formResolver: Resolver<FormData> = yupResolver(schema);

  const {
    register,
    handleSubmit,
    formState: { errors, isDirty },
    reset,
    watch,
    control,
    getValues,
    setValue,
  } = useForm<FormData>({
    resolver: formResolver,
    mode: 'onChange',
    defaultValues: {
      first_name: '',
      last_name: '',
      email: '',
      phone: null,
      dob: null,
      gender: GenderEnum.MALE,
      age: null,
      marital_status: MaritalStatusEnum.SINGLE,
      languages: [],
      area_of_focus: [],
      clinic_address: '',
      video_session: false,
      clinic_session: false,
      address: '',
      bio: '',
      profile_image: null,
    },
  });

  // *** Refs ***
  const languagesOptionsRef = useRef<{ label: string; value: string }[]>([]);
  const specializationOptionsRef = useRef<{ label: string; value: string }[]>(
    []
  );
  const oldValuesRef = useRef<OldDataRefType>(null);

  // *** Watch ***
  const formWatchElement = watch();

  // *** Services ***
  const {
    mutateAsync: getBasicDetailsMutation,
    isPending: isGetBasicDetailsApiPending,
    error: getBasicDetailsError,
  } = useGetTherapistBasicDetails();

  const {
    mutateAsync: updateBasicDetailsMutation,
    isPending: isUpdateBasicDetailsApiPending,
  } = useUpdateTherapistBasicDetails();

  const { mutateAsync: getLanguagesMutation, error: getLanguagesError } =
    useGetLanguages();

  const {
    mutateAsync: getFieldOptionsByTypeMutation,
    error: getFieldOptionsError,
  } = useGetFieldOptionsByType();

  const {
    mutateAsync: uploadProfilePicMutation,
    isPending: isUploadProfilePicLoading,
  } = useUploadUserProfilePicture();

  const { mutateAsync: updateUser, isPending: isUpdateUserApiPending } =
    useUpdateUser();

  // *** Helpers ***
  const calculateAge = (birth_date: Date) => {
    const dob = new Date(birth_date);
    const today = new Date();

    const age = differenceInYears(today, dob);
    return age;
  };

  const extractIds = (items: { id: string; name: string }[] | string[]) =>
    _.isArray(items) && _.isObject(items[0])
      ? items.map((item: { id: string; name: string }) => item.id)
      : items;

  const handleReset = (data?: GetTherapistBasicDetailsResponseType['data']) => {
    const detailsData = data || oldValuesRef.current;
    if (detailsData && Object.keys(detailsData).length) {
      const {
        first_name,
        languages,
        last_name,
        address,
        area_of_focus,
        bio,
        clinic_address,
        dob,
        email,
        gender,
        marital_status,
        profile_image,
        phone,
      } = detailsData;

      const sessionTypes = (
        detailsData as GetTherapistBasicDetailsResponseType['data']
      ).session_types;
      const modifiedObj = {
        first_name,
        last_name,
        address,
        bio,
        clinic_address,
        email,
        phone,
        dob: dob ? new Date(dob) : null,
        languages: extractIds(languages),
        area_of_focus: extractIds(area_of_focus),
        gender: gender || GenderEnum.MALE,
        marital_status: marital_status || MaritalStatusEnum.SINGLE,
        age: dob ? calculateAge(dob) : null,
        profile_image,
        ...(sessionTypes &&
          sessionTypes.length && {
            video_session: sessionTypes.includes(SessionTypeEnum.VIRTUAL),
            clinic_session: sessionTypes.includes(SessionTypeEnum.CLINIC),
          }),
      };
      reset(modifiedObj);
      if (profile_image) {
        setProfileImage(`${SERVER_URL}${profile_image}`);
      }
      return modifiedObj;
    }
  };

  const fetchBasicDetails = async () => {
    try {
      const { data: details }: GetTherapistBasicDetailsResponseType =
        await getBasicDetailsMutation({
          id: therapist_id,
          tenant_id,
        });
      if (!getBasicDetailsError) {
        const initialData = handleReset(details);
        if (initialData) {
          oldValuesRef.current = initialData;
        }
      }
    } catch (error) {
      const axiosError = error as AxiosError;
      const message =
        axiosError.response?.data?.message || 'Something went wrong';
      toast.error(message);
    }
  };
  const fetchLanguages = async () => {
    try {
      const { data: languages }: GetLanguagesResponseType =
        await getLanguagesMutation();
      if (!getLanguagesError) {
        languagesOptionsRef.current = languages.map((language) => ({
          label: language.name,
          value: language.id,
        }));
      }
    } catch (error) {
      const axiosError = error as AxiosError;
      const message =
        axiosError.response?.data?.message || 'Something went wrong';
      toast.error(message);
    }
  };
  const fetchSpecializations = async () => {
    try {
      const { data: specializations }: GetFieldOptionByTypeResponseType =
        await getFieldOptionsByTypeMutation({
          type: FieldOptionEnum.AREA_OF_FOCUS,
          tenant_id,
        });

      if (!getFieldOptionsError) {
        specializationOptionsRef.current = specializations.data.map(
          (option) => ({
            label: option.name,
            value: option.id,
          })
        );
      }
    } catch (error) {
      const axiosError = error as AxiosError;
      const message =
        axiosError.response?.data?.message || 'Something went wrong';
      toast.error(message);
    }
  };

  const uploadProfilePic = async (file: File) => {
    const formData = new FormData();
    formData.append('profile', file);
    try {
      const { data, message } = await uploadProfilePicMutation({
        id: user_id,
        credentials: formData,
      });
      const profileImgPath = `${SERVER_URL}${data.path}`;
      setProfileImage(profileImgPath);
      toast.success(message);
      dispatch(setUser({ profile_image: profileImgPath }));
    } catch (error) {
      const axiosError = error as AxiosError;
      const message =
        axiosError.response?.data?.message || 'Something went wrong';
      toast.error(message);
    }
  };

  const onDeleteProfilePic = async () => {
    try {
      await updateUser({
        id: user_id,
        credentials: { profile_image: null },
      });
      toast.success('Profile Image updated successfully');
      setProfileImage(null);
      setValue('profile_image', null);
      openCloseModal('deleteProfile', false);
      dispatch(setUser({ profile_image: null }));
    } catch (error) {
      const axiosError = error as AxiosError;
      const message =
        axiosError.response?.data?.message || 'Something went wrong';
      toast.error(message);
    }
  };

  const openCloseModal = (
    modalName: keyof typeof ModalType,
    actionBool: boolean
  ) => {
    setOpenModal((prev) => ({
      ...prev,
      [modalName]: actionBool,
    }));
  };

  const onSubmit = async () => {
    const vals = getValues();
    const {
      address,
      area_of_focus,
      bio,
      clinic_address,
      clinic_session,
      dob,
      email,
      first_name,
      gender,
      languages,
      last_name,
      marital_status,
      phone,
      profile_image,
      video_session,
    } = vals;

    const langs = getAddedAndRemovedItems(
      languages,
      oldValuesRef.current?.languages as string[]
    );
    const specializations = getAddedAndRemovedItems(
      area_of_focus,
      oldValuesRef.current?.area_of_focus
    );

    const newSessionTypesArr: SessionTypeEnum[] = [];
    if (video_session) {
      newSessionTypesArr.push(SessionTypeEnum.VIRTUAL);
    }
    if (clinic_session) {
      newSessionTypesArr.push(SessionTypeEnum.CLINIC);
    }
    const oldSessionTypeArr: SessionTypeEnum[] = [];
    if (oldValuesRef.current?.video_session) {
      oldSessionTypeArr.push(SessionTypeEnum.VIRTUAL);
    }
    if (oldValuesRef.current?.clinic_session) {
      oldSessionTypeArr.push(SessionTypeEnum.CLINIC);
    }

    const sessionTypes = getAddedAndRemovedItems(
      newSessionTypesArr,
      oldSessionTypeArr
    );
    try {
      const { message: successMessage } = await updateBasicDetailsMutation({
        credentials: {
          first_name,
          last_name,
          address,
          bio,
          clinic_address,
          area_of_focus: specializations,
          email,
          dob,
          gender,
          marital_status,
          phone,
          session_type: sessionTypes,
          languages: langs,
          profile_image,
          // REMOVE
          user_id,
        },
        id: therapist_id,
        tenant_id,
      });

      if (oldValuesRef.current?.email !== email) {
        tokenStorage.clearTokens();
        navigate(ROUTES.LOGIN.path);
      } else {
        toast.success(successMessage);
        oldValuesRef.current = { ...vals, email_verified: true };
      }
      dispatch(setUser({ first_name, last_name, email }));
    } catch (err) {
      handleReset();
      const axiosError = err as AxiosError;
      const message =
        axiosError.response?.data?.message || 'Something went wrong';
      toast.error(message);
    }
  };

  const onCancel = () => {
    handleReset();
  };

  // *** Effects ***
  useEffect(() => {
    const fetchData = async () => {
      try {
        await Promise.all([fetchLanguages(), fetchSpecializations()]);
        await fetchBasicDetails();
      } catch (error) {
        console.error('Error while fetching initial data:', error);
      }
    };

    fetchData();
  }, [currentUser]);

  useEffect(() => {
    if (formWatchElement.dob) {
      const age = calculateAge(formWatchElement.dob);
      if (age > 0) {
        setValue('age', age);
      }
    }
  }, [formWatchElement.dob, setValue]);

  useEffect(() => {
    if (formWatchElement.dob) {
      const age = calculateAge(formWatchElement.dob);
      setValue('age', age);
    }
  }, [formWatchElement.age, setValue]);

  return (
    <>
      {isGetBasicDetailsApiPending ? (
        <SectionLoader />
      ) : (
        <>
          {' '}
          <div className="bg-white rounded-lg shadow-sm p-6">
            {/* Profile Picture Section */}
            <div className="mb-8">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">
                Profile Picture
              </h3>
              <div className="flex items-center gap-4  border rounded-10px  p-3.5 border-gray-200   ">
                <div className="w-20 h-20 bg-blue-100 rounded-full flex items-center justify-center overflow-hidden">
                  <Image
                    imgPath={profileImage || ''}
                    firstName={first_name}
                    lastName={last_name}
                    alt="Profile"
                    imageClassName="rounded-full object-cover object-center w-full h-full"
                    className="w-full h-full bg-surface"
                    initialClassName="!text-base"
                  />
                </div>
                <div>
                  <div className="text-sm font-medium text-gray-900 mb-1">
                    Profile Image
                  </div>
                  <div className="flex gap-2 mb-2">
                    <Button
                      variant="filled"
                      title="Upload Image"
                      className="px-3 py-1 bg-green-700 text-white rounded text-sm"
                      type="button"
                      onClick={() => openCloseModal('fileUpload', true)}
                    />
                    {Boolean(profileImage) && (
                      <Button
                        variant="none"
                        title="Delete"
                        className="px-3 py-1 text-red-600 hover:bg-red-50 rounded text-sm"
                        type="button"
                        onClick={() => openCloseModal('deleteProfile', true)}
                        isDisabled={isUpdateUserApiPending}
                      />
                    )}
                  </div>
                  <p className="text-xs text-gray-500">
                    Your image should be below 2 MB, accepted formats: jpg, png.
                  </p>
                </div>
              </div>
            </div>

            {/* Information Section */}
            <form onSubmit={handleSubmit(onSubmit)}>
              <div className="mb-8">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">
                  Information
                </h3>

                {/* Name, Email, Phone */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      First Name
                    </label>
                    <InputField
                      type="text"
                      placeholder="Enter first name"
                      register={register}
                      name="first_name"
                      error={errors.first_name?.message}
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Last Name
                    </label>
                    <InputField
                      type="text"
                      placeholder="Enter last name"
                      register={register}
                      name="last_name"
                      error={errors.last_name?.message}
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Email Address
                    </label>
                    <InputField
                      type="email"
                      placeholder="Enter email address"
                      register={register}
                      name="email"
                      className={errors.email ? 'border-red-500' : ''}
                      error={errors.email?.message}
                    />
                  </div>
                </div>

                {/* Phone and DOB */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                  <div>
                    <div className="flex">
                      <Controller
                        name="phone"
                        control={control}
                        render={({ field }) => {
                          return (
                            <PhoneField
                              value={field.value}
                              onChange={(formattedValue) => {
                                field.onChange(formattedValue); // ✅ only formatted number stored
                              }}
                              label={'Contact Number'}
                              labelClass="block text-sm font-medium text-gray-700 mb-1"
                              isRequired={true}
                              parentClassName="w-full border-primarylight"
                              inputClass={`w-full rounded-l-none ${errors.phone && errors.phone.message ? 'border-red-500' : ''} `}
                              country="us"
                              enableSearch={true}
                              error={errors.phone && errors.phone.message}
                              isReadOnly={false}
                              isModal={false}
                            ></PhoneField>
                          );
                        }}
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Date of Birth
                    </label>

                    <Controller
                      control={control}
                      name="dob"
                      rules={{ required: 'Date of birth is required' }}
                      render={({ field }) => (
                        <CustomDatePicker
                          {...field}
                          placeholderText="Select date of birth"
                          error={errors.dob && errors.dob?.message}
                          selected={field.value}
                          onChange={(date) => field.onChange(date)}
                          maxDate={new Date()}
                        />
                      )}
                    />
                  </div>
                </div>

                {/* Gender, Age, Marital Status */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Gender
                    </label>

                    <FormSelect<FormData>
                      name="gender"
                      control={control}
                      options={GENDER_OPTION}
                      placeholder="Select gender status"
                      error={errors.gender?.message as FieldErrors<FormData>}
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Age
                    </label>
                    <InputField
                      type="number"
                      placeholder="Enter age"
                      register={register}
                      name="age"
                      className={errors.age ? 'border-red-500' : ''}
                      error={errors.age?.message}
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Marital Status
                    </label>
                    <FormSelect<FormData>
                      name="marital_status"
                      control={control}
                      options={MARTIAL_STATUS_OPTION}
                      placeholder="Select marital status"
                      error={
                        errors.marital_status &&
                        (errors.marital_status
                          ?.message as FieldErrors<FormData>)
                      }
                    />
                  </div>
                </div>

                {/* Languages */}
                <div className="mb-4">
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Languages
                  </label>
                  <FormSelect<FormData>
                    name="languages"
                    control={control}
                    options={languagesOptionsRef.current}
                    placeholder="Select languages"
                    error={
                      errors.languages &&
                      (errors.languages?.message as FieldErrors<FormData>)
                    }
                    isMulti
                  />
                </div>

                {/* Specializations */}
                <div className="mb-6">
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Specializations
                  </label>
                  <FormSelect<FormData>
                    name="area_of_focus"
                    control={control}
                    options={specializationOptionsRef.current}
                    placeholder="Select Specializations"
                    error={
                      errors.area_of_focus?.message as FieldErrors<FormData>
                    }
                    isMulti
                  />
                </div>

                {/* Preferences */}
                <div className="mb-6">
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Preferences
                  </label>
                  <div className="flex gap-6">
                    <CheckboxField
                      id="profile-checkbox-videoSessions"
                      label={SessionTypeLabelEnum.VIRTUAL}
                      register={register}
                      labelPlacement={'end'}
                      name="video_session"
                    />

                    <CheckboxField
                      id="profile-checkbox-atClinic"
                      label={SessionTypeLabelEnum.CLINIC}
                      labelPlacement={'end'}
                      name="clinic_session"
                      register={register}
                    />
                    {/* DESIGN IMPROVEMENT*/}
                    <p className="text-red-800">
                      {errors.clinic_session?.message}
                    </p>
                  </div>
                </div>

                {/* Clinic Address */}
                <div className="mb-4 bg-gray-50  rounded-md p-4">
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Clinic Address
                  </label>
                  <InputField
                    type="text"
                    placeholder="Enter clinic address"
                    register={register}
                    parentClassName={`${errors.clinic_address ? 'border-red-500' : ''} !bg-white`}
                    error={errors.clinic_address?.message}
                    name="clinic_address"
                  />
                </div>

                {/* Personal Address */}
                <div className="mb-4 bg-gray-50  rounded-md p-4">
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Personal Address
                  </label>
                  <InputField
                    type="text"
                    placeholder="Enter personal address"
                    register={register}
                    parentClassName={`${errors.address ? 'border-red-500' : ''} !bg-white`}
                    error={errors.address?.message}
                    name="address"
                  />
                </div>

                {/* Bio */}
                <div className="mb-6">
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Bio
                  </label>
                  <TextArea
                    register={register}
                    name="bio"
                    rows={4}
                    placeholder="Enter your bio (max 500 characters)"
                    className={`w-full px-3 py-2 border-primarylight  border rounded-10px ${errors.bio ? 'border-red-500' : ''}`}
                    error={errors.bio && errors.bio.message}
                  />
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex gap-3 pt-4">
                <Button
                  variant="none"
                  title="Cancel"
                  className="px-6 py-2 border border-gray-300 text-gray-700 rounded-md hover:bg-gray-50"
                  type="button"
                  onClick={onCancel}
                  isDisabled={!isDirty}
                />
                <Button
                  variant="filled"
                  title="Save Changes"
                  className="px-6 py-2 bg-green-700 text-white rounded-md hover:bg-green-800"
                  type="submit"
                  isLoading={isUpdateBasicDetailsApiPending}
                />
              </div>
            </form>
          </div>
          <Modal
            isOpen={openModal.fileUpload}
            onClose={() => openCloseModal('fileUpload', false)}
            title="Upload Profile Image"
            size="sm"
          >
            <FileUpload
              multiple={false}
              handelSubmit={(files) => {
                const selectedFile = files[0]?.file;
                if (selectedFile) {
                  uploadProfilePic(selectedFile);
                }
                openCloseModal('fileUpload', false);
              }}
              accept={'*/*'}
              className={''}
              NumberOfFileAllowed={2}
              isSubmitting={isUploadProfilePicLoading}
            />
          </Modal>
          <DeleteModal
            isOpen={openModal.deleteProfile}
            onClose={() => openCloseModal('deleteProfile')}
            onSubmit={onDeleteProfilePic}
            isSubmitLoading={openModal.deleteProfile && isUpdateUserApiPending}
            moduleName="profile pic"
          />
        </>
      )}
    </>
  );
};
