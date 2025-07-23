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
import FormSelect from '@/components/common/FormSelect';
import { SectionLoader } from '@/components/common/Loader';
import {
  GENDER_OPTION,
  MARTIAL_STATUS_OPTION,
} from '@/constants/CommonConstant';
import { GenderEnum, MaritalStatusEnum } from '@/enums';
import { Button } from '@/stories/Common';
import CheckboxField from '@/stories/Common/CheckBox';
import CustomDatePicker from '@/stories/Common/CustomDatePicker/CustomDatePicker';
import FileUpload from '@/stories/Common/FileUpload/FileUpload';
import { InputField } from '@/stories/Common/Input';
import Modal from '@/stories/Common/Modal/Modal';
import PhoneField from '@/stories/Common/PhoneNumberInput/PhonNumberInput';
import TextArea from '@/stories/Common/Textarea/Textarea';
import { yupResolver } from '@hookform/resolvers/yup';
import { useCallback, useEffect, useRef, useState } from 'react';
import {
  Controller,
  useForm,
  type FieldErrors,
  type Resolver,
} from 'react-hook-form';
import temp from '../../assets/images/businesswoman-greeting-coworker.png';
import { FieldOptionEnum, SessionTypeEnum } from './enums';
import { schema } from './ProfileValidationSchema';
import type { FormData } from './types';
import { differenceInYears } from 'date-fns';

const ProfileForm = () => {
  const [isFileUpladeModalOpen, setIsFileUpladeModalOpen] = useState(false);

  const formResolver: Resolver<FormData> = yupResolver(schema);
  const {
    register,
    handleSubmit,
    formState: { errors },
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
      phone: '',
      dob: null,
      gender: { label: GenderEnum.MALE, value: GenderEnum.MALE },
      age: 0,
      marital_status: {
        label: MaritalStatusEnum.SINGLE,
        value: MaritalStatusEnum.SINGLE,
      },
      languages: [],
      area_of_focus: [],
      clinic_address: '',
      video_session: true,
      clinic_session: true,
      address: '',
      bio: '',
      profile_image: null,
    },
  });

  const languagesOptionsRef = useRef<{ label: string; value: string }[]>([]);
  const specializationOptionsRef = useRef<{ label: string; value: string }[]>(
    []
  );

  const formWatchElement = watch();
  const {
    mutateAsync: getBasicDetailsMutation,
    isPending: isGetBasicDetailsApiPending,
    error: getBasicDetailsError,
  } = useGetTherapistBasicDetails();

  const {
    mutateAsync: updateBasicDetailsMutation,
    isPending: isUpdateBasicDetailsApiPending,
    error: updateBasicDetailsError,
  } = useUpdateTherapistBasicDetails();

  const {
    mutateAsync: getLanguagesMutation,
    isPending: isGetLanguageApiPending,
    error: getLanguagesError,
  } = useGetLanguages();

  const {
    mutateAsync: getFieldOptionsByTypeMutation,
    isPending: isGetFieldOptionApiPending,
    error: getFieldOptionsError,
  } = useGetFieldOptionsByType();

  const getSelectOptions = (
    allOptions: { label: string; value: string }[],
    selectedOptions: string[]
  ) => {
    return allOptions.reduce(
      (
        acc: { label: string; value: string }[],
        curr: { label: string; value: string }
      ) => {
        if (selectedOptions.includes(curr.value)) {
          acc.push(curr);
        }
        return acc;
      },
      []
    );
  };

  const fetchBasicDetails = async () => {
    const { data: details }: GetTherapistBasicDetailsResponseType =
      await getBasicDetailsMutation({
        id: 'fbc9e5db-e8a2-40ca-b3cf-7b1b422c96a5',
      });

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
      session_types,
    } = details;
    if (!getBasicDetailsError) {
      let selectedLanguages;
      if (languages?.length) {
        selectedLanguages = getSelectOptions(
          languagesOptionsRef.current,
          languages
        );
      }
      let selectedSpecializations;
      if (area_of_focus?.length) {
        selectedSpecializations = getSelectOptions(
          specializationOptionsRef.current,
          area_of_focus
        );
      }
      console.log({ selectedLanguages });

      reset({
        first_name,
        last_name,
        address,
        bio,
        clinic_address,
        email,
        phone,
        dob: dob ? new Date(dob) : null,
        languages: selectedLanguages,
        area_of_focus: selectedSpecializations,
        gender: gender
          ? { label: gender, value: gender }
          : { label: GenderEnum.MALE, value: GenderEnum.MALE },
        marital_status: marital_status
          ? { label: marital_status, value: marital_status }
          : {
              label: MaritalStatusEnum.SINGLE,
              value: MaritalStatusEnum.SINGLE,
            },
        age: 1,
        profile_image,
        video_session: session_types.includes(SessionTypeEnum.VIRTUAL),
        clinic_session: session_types.includes(SessionTypeEnum.CLINIC),
      });
    }
  };

  const fetchLanguages = async () => {
    const { data: languages }: GetLanguagesResponseType =
      await getLanguagesMutation();
    console.log({ languages });

    if (!getLanguagesError) {
      languagesOptionsRef.current = languages.map((language) => ({
        label: language.name,
        value: language.id,
      }));
    }
    console.log({ lang: languagesOptionsRef.current });
  };

  const fetchSpecializations = async () => {
    const { data: specializations }: GetFieldOptionByTypeResponseType =
      await getFieldOptionsByTypeMutation({
        type: FieldOptionEnum.AREA_OF_FOCUS,
      });
    console.log({ specializations, getFieldOptionsError });

    if (!getFieldOptionsError) {
      specializationOptionsRef.current = specializations.data.map((option) => ({
        label: option.name,
        value: option.id,
      }));
    }
    console.log({ sp: specializationOptionsRef.current });
  };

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
  }, []);

  useEffect(() => {
    if (formWatchElement.dob) {
      const dob = new Date(formWatchElement.dob);
      const today = new Date();

      const age = differenceInYears(today, dob);
      setValue('age', age);
      console.log({ age });
      console.log({ dob: formWatchElement.dob });
    }
  }, [formWatchElement.dob]);

  const onSubmit = useCallback((data: FormData) => {
    console.log(data);
  }, []);

  const handleReset = useCallback(() => {
    reset();
  }, [reset]);

  //   const uploudImagefile = (fileArray)=>{
  //     const formData = new FormData()
  //      console.log(fileArray)
  //      if(fileArray.length > 1){
  //      fileArray.forEach(element => {
  //        formData.append('file', element)
  //      });

  //      }else{
  //  formData.append('file',fileArray[0])
  //      }

  //      axios.post("",formData,{
  //       headers: {
  //         "Content-Type": "multipart/form-data",
  //       },

  //     })

  //   }

  console.log(getValues());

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
                  <img
                    src={temp}
                    alt="Profile"
                    className="w-full h-full object-cover"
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
                      onClick={() => setIsFileUpladeModalOpen(true)}
                    />
                    <Button
                      variant="none"
                      title="Delete"
                      className="px-3 py-1 text-red-600 hover:bg-red-50 rounded text-sm"
                      type="button"
                    />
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
                      {...register('first_name')}
                      error={errors.first_name}
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Last Name
                    </label>
                    <InputField
                      type="text"
                      placeholder="Enter last name"
                      {...register('last_name')}
                      error={errors.last_name}
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Email Address
                    </label>
                    <InputField
                      type="email"
                      placeholder="Enter email address"
                      {...register('email')}
                      className={errors.email ? 'border-red-500' : ''}
                      error={errors.email}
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
                              onChange={field.onChange}
                              label={'Contact Number'}
                              labelClass="block text-sm font-medium text-gray-700 mb-1"
                              isRequired={true}
                              parentClassName="w-full border-primarylight"
                              inputClass={`w-full rounded-l-none ${errors.phone ? 'border-red-500' : ''} `}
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
                          error={errors.dob?.message}
                          selected={field.value}
                          onChange={(date) => field.onChange(date)}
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
                      type="text"
                      placeholder="Enter age"
                      {...register('age')}
                      className={errors.age ? 'border-red-500' : ''}
                      error={errors.age}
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
                        errors.marital_status?.message as FieldErrors<FormData>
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
                    error={errors.languages?.message as FieldErrors<FormData>}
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
                      label={SessionTypeEnum.VIRTUAL}
                      {...register('video_session')}
                      labelPlacement={'end'}
                      name={'profile-checkbox-videoSessions'}
                      isDefaultChecked
                    />

                    <CheckboxField
                      id="profile-checkbox-atClinic"
                      label={SessionTypeEnum.CLINIC}
                      {...register('clinic_session')}
                      labelPlacement={'end'}
                      name={'profile-checkbox-atClinic'}
                      isDefaultChecked
                    />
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
                    {...register('clinic_address')}
                    parentClassName={`${errors.clinic_address ? 'border-red-500' : ''} !bg-white`}
                    error={errors.clinic_address}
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
                    {...register('address')}
                    parentClassName={`${errors.address ? 'border-red-500' : ''} !bg-white`}
                    error={errors.address}
                  />
                </div>

                {/* Bio */}
                <div className="mb-6">
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Bio
                  </label>
                  <TextArea
                    {...register('bio')}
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
                  onClick={handleReset}
                />
                <Button
                  variant="filled"
                  title="Save Changes"
                  className="px-6 py-2 bg-green-700 text-white rounded-md hover:bg-green-800"
                  type="submit"
                />
              </div>
            </form>
          </div>
          {/* Confirmation Modal */}
          {/* <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title="Confirm Save"
        size="sm"
        closeButton={true}
      >
        <div className="text-center">
          <p className="mb-4">Are you sure you want to save the changes?</p>
          <div className="flex gap-4 justify-center">
            <Button
              variant="none"
              title="Cancel"
              className="px-4 py-2 border border-gray-300 text-gray-700 rounded-md hover:bg-gray-50"
              type="button"
              onClick={() => setIsModalOpen(false)}
            />
            <Button
              variant="filled"
              title="Confirm"
              className="px-4 py-2 bg-green-700 text-white rounded-md hover:bg-green-800"
              type="button"
              onClick={() => {
                console.log('Form Data:', formData);
                setIsModalOpen(false);
                reset();
              }}
            />
          </div>
        </div>
      </Modal> */}
          <Modal
            isOpen={isFileUpladeModalOpen}
            onClose={() => setIsFileUpladeModalOpen(false)}
            title="Upload Profile Image"
            size="sm"
            closeButton={true}
          >
            <FileUpload
              multiple={true}
              handelSubmit={(files) => console.log(files)}
              accept={'*/*'}
              className={''}
              NumberOfFileAllowed={2}
            />
          </Modal>
        </>
      )}
    </>
  );
};

export default ProfileForm;
