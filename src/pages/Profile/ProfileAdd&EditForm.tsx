import { Button } from '@/stories/Common';
import { InputField } from '@/stories/Common/Input';
import { useState, useCallback } from 'react';
import {
  Controller,
  useForm,
  type FieldErrors,
  type Resolver,
} from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import Modal from '@/stories/Common/Modal/Modal';
import TagInput from '@/stories/Common/TagInput/TagsInput';
import PhoneField from '@/stories/Common/PhoneNumberInput/PhonNumberInput';
import temp from '../../assets/images/businesswoman-greeting-coworker.png';
import {
  LANGUAGES,
  GENDER_OPTION,
  MARTIALSTATUS_OPTION,
} from '@/constants/CommanConstan';
import type { FormData } from './types';
import { schema } from './ProfileValidationSchema';
import FormSelect from '@/components/common/FormSelect';
import FileUpload from '@/stories/Common/FileUpload/FileUpload';
import CheckboxField from '@/stories/Common/CheckBox';
import CustomDatePicker from '@/stories/Common/CustomDatePicker/CustomDatePicker';
import TextArea from '@/stories/Common/Textarea/Textarea';

const ProfileForm = () => {
  const [isFileUpladeModalOpen, setIsFileUpladeModalOpen] = useState(false);

  const formResolver: Resolver<FormData> = yupResolver(schema);
  const {
    register,
    handleSubmit,
    formState: { errors },
    setValue,
    watch,
    reset,
    control,
  } = useForm<FormData>({
    resolver: formResolver,
    mode: 'onChange',
    defaultValues: {
      firstName: '',
      lastName: '',
      email: '',
      phone: '',
      dateOfBirth: null,
      gender: '',
      age: '',
      maritalStatus: '',
      languages: [],
      specializations: [],
      clinicAddress: '',
      videoSessions: null,
      atClinic: null,
      city: '',
      state: '',
      country: '',
      postalCode: '',
      bio: '',
    },
  });

  const formData = watch();

  const onSubmit = useCallback((data: FormData) => {
    console.log(data);
  }, []);

  const handleAddTag = useCallback(
    (field: keyof FormData, tag: string) => {
      setValue(field, [...(formData[field] as string[]), tag], {
        shouldValidate: true,
      });
    },
    [formData, setValue]
  );

  const handleRemoveTag = useCallback(
    (field: keyof FormData, tag: string) => {
      setValue(
        field,
        (formData[field] as string[]).filter((t) => t !== tag),
        { shouldValidate: true }
      );
    },
    [formData, setValue]
  );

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
  return (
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
                  {...register('firstName')}
                  error={errors.firstName && errors.firstName.message}
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Last Name
                </label>
                <InputField
                  type="text"
                  placeholder="Enter last name"
                  {...register('lastName')}
                  error={errors.lastName && errors.lastName.message}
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
                  error={errors.email && errors.email.message}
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
                  name="dateOfBirth"
                  rules={{ required: 'Date of birth is required' }}
                  render={({ field }) => (
                    <CustomDatePicker
                      {...field}
                      placeholderText="Select date of birth"
                      error={errors.dateOfBirth?.message}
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
                  error={errors.age && errors.age.message}
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Marital Status
                </label>
                <FormSelect<FormData>
                  name="maritalStatus"
                  control={control}
                  options={MARTIALSTATUS_OPTION}
                  placeholder="Select marital status"
                  error={errors.maritalStatus?.message as FieldErrors<FormData>}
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
                options={LANGUAGES}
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
              <TagInput
                tags={formData.specializations}
                onAdd={(tag) => handleAddTag('specializations', tag)}
                onRemove={(tag) => handleRemoveTag('specializations', tag)}
                placeholder="Add a specialization and press Enter"
                className={'border-primarylight  border'}
                errors={
                  errors.specializations && errors.specializations.message
                }
                name="specializations"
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
                  label={'VideoSessions'}
                  {...register('videoSessions')}
                  labelPlacement={'end'}
                  name={'profile-checkbox-videoSessions'}
                />

                <CheckboxField
                  id="profile-checkbox-atClinic"
                  label={'AtClinic'}
                  {...register('atClinic')}
                  labelPlacement={'end'}
                  name={'profile-checkbox-atClinic'}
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
                {...register('clinicAddress')}
                parentClassName={`${errors.clinicAddress ? 'border-red-500' : ''} !bg-white`}
                error={errors.clinicAddress && errors.clinicAddress.message}
              />
            </div>

            {/* City, State, Country */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  City
                </label>
                <InputField
                  type="text"
                  placeholder="Enter city"
                  {...register('city')}
                  className={errors.city ? 'border-red-500' : ''}
                  error={errors.city && errors.city.message}
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  State
                </label>
                <InputField
                  type="text"
                  placeholder="Enter state"
                  {...register('state')}
                  className={errors.state ? 'border-red-500' : ''}
                  error={errors.state && errors.state.message}
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Country
                </label>
                <InputField
                  type="text"
                  placeholder="Enter country"
                  {...register('country')}
                  className={errors.country ? 'border-red-500' : ''}
                  error={errors.country && errors.country.message}
                />
              </div>
            </div>

            {/* Postal Code */}
            <div className="mb-6">
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Postal Code
              </label>
              <InputField
                type="text"
                placeholder="Enter postal code"
                {...register('postalCode')}
                className={errors.postalCode ? '!border-red-500' : ''}
                error={errors.postalCode && errors.postalCode.message}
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
  );
};

export default ProfileForm;
