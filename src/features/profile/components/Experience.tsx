import {
  useDeleteTherapistExperience,
  useGetAllTherapistExperience,
} from '@/api/therapist';
import { currentUser } from '@/redux/ducks/user';
import { Button } from '@/stories/Common';
import { Plus } from 'lucide-react';
import { useEffect, useState } from 'react';
import { useSelector } from 'react-redux';
import { toast } from 'react-toastify';
import AddExperienceModal from './AddExperienceModal';
import type { AxiosError } from 'axios';
import Spinner from '@/stories/Common/Loader/Spinner.tsx';
import LongCard from '@/stories/Common/LongCard';
import type { GetAllTherapistExperienceResponseType } from '@/api/types.ts';
import DeleteModal from '@/stories/Common/DeleteModal';

interface ModalType {
  addUpdate: boolean;
  delete: boolean;
  experience_id?: string;
}

export const Experience = () => {
  // ** Redux **
  const currentUserData = useSelector(currentUser);

  // ** Vars **
  const { therapist_id } = currentUserData;

  // *** States ***
  const [experienceData, setExperienceData] = useState<
    GetAllTherapistExperienceResponseType[]
  >([]);
  const [openModal, setOpenModal] = useState<ModalType>({
    addUpdate: false,
    delete: false,
  });

  const {
    mutateAsync: getAllTherapistExperienceApi,
    isPending: isGetAllTherapistExperienceApiPending,
    error: getAllTherapistExperienceError,
  } = useGetAllTherapistExperience();

  const {
    mutateAsync: deleteTherapistExperienceApi,
    isPending: isDeleteTherapistExperienceApiPending,
    error: deleteTherapistExperienceError,
  } = useDeleteTherapistExperience();

  const fetchAllTherapistExperience = async () => {
    try {
      if (therapist_id) {
        const { data } = await getAllTherapistExperienceApi({
          therapist_id,
        });
        if (!getAllTherapistExperienceError) {
          setExperienceData(data);
        }
      }
    } catch (error) {
      const axiosError = error as AxiosError;
      const message =
        axiosError.response?.data?.message || 'Something went wrong';
      toast.error(message);
    }
  };

  const openCloseModal = (
    modalName: keyof typeof ModalType,
    actionBool: boolean,
    experience_id?: string
  ) => {
    setOpenModal((prev) => ({
      ...prev,
      [modalName]: actionBool,
      experience_id: experience_id ?? undefined,
    }));
  };

  const onCloseAddEditModal = async (isSubmit:boolean = true) => {
    if(isSubmit){
    await fetchAllTherapistExperience();
    }
    openCloseModal('addUpdate', false);
  };

  const onDeleteExperience = async () => {
    try {
      if (openModal.experience_id) {
        await deleteTherapistExperienceApi({
          experience_id: openModal.experience_id,
        });
      }
      if (!deleteTherapistExperienceError) {
        await fetchAllTherapistExperience();
        openCloseModal('delete', false);
      }
    } catch (error) {
      const axiosError = error as AxiosError;
      const message =
        axiosError.response?.data?.message || 'Something went wrong';
      toast.error(message);
    }
  };

  useEffect(() => {
    const fetchData = async () => {
      await fetchAllTherapistExperience();
    };
    fetchData();
  }, []);

  return (
    <div className="bg-white w-full rounded-xl p-4">
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-lg font-semibold">Experience</h3>
        <Button
          variant="filled"
          title="Add New Experience"
          icon={(<Plus size={20} />) as ReactNode}
          isIconFirst
          className="px-3 py-1.5 rounded-xl"
          onClick={() => openCloseModal('addUpdate', true)}
          type="button"
        />
      </div>

      {isGetAllTherapistExperienceApiPending ? (
        <Spinner />
      ) : (
        experienceData.map(
          (
            experience: GetAllTherapistExperienceResponseType,
            index: number
          ) => (
            <LongCard
              key={index}
              data={experience}
              isEnd={index === experienceData.length - 1}
              onEdit={(experience_id) =>
                openCloseModal('addUpdate', true, experience_id)
              }
              onDelete={(experience_id) =>
                openCloseModal('delete', true, experience_id)
              }
            />
          )
        )
      )}

      {openModal.addUpdate && (
        <AddExperienceModal
          experience_id={openModal.experience_id}
          isOpenModal={openModal.addUpdate}
          onClose={onCloseAddEditModal}
        />
      )}

      {openModal.delete && (
        <DeleteModal
          isOpen={openModal.delete}
          onClose={() => openCloseModal('delete', false)}
          onSubmit={onDeleteExperience}
          isSubmitLoading={isDeleteTherapistExperienceApiPending}
          moduleName="experience"
        />
      )}
    </div>
  );
};

export default Experience;
