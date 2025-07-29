import Modal, { type ModalSizeType } from '@/stories/Common/Modal/Modal';
import { Button } from '@/stories/Common';

type PropsType = {
  isOpen: boolean;
  moduleName: string;
  onClose: () => void;
  title?: string;
  size?: ModalSizeType;
  cancelButton?: boolean;
  onSubmit?: () => void;
  isSubmitLoading?: boolean;
  confirmButtonText?: string;
};

const DeleteModal = ({
  title = 'Confirm Delete',
  size = 'md',
  isOpen,
  onClose,
  moduleName = '',
  cancelButton = true,
  onSubmit,
  isSubmitLoading = false,
  confirmButtonText = 'Confirm',
}: PropsType) => {
  if (!isOpen) return null;

  return (
    <Modal title={title} onClose={onClose} size={size} isOpen={isOpen}>
      <p>{`Are you sure you want to remove ${moduleName}`}</p>
      {cancelButton && (
        <Button
          type="button"
          variant="none"
          title="Cancel"
          isIconFirst
          onClick={onClose}
          parentClassName="w-2/4"
          className="w-full border border-solid border-primarylight rounded-10px !leading-5"
          isDisabled={isSubmitLoading}
        />
      )}
      <Button
        type="button"
        variant="none"
        title={confirmButtonText}
        onClick={onSubmit}
        parentClassName="w-2/4"
        className="w-full border border-solid border-primarylight rounded-10px !leading-5"
        isDisabled={isSubmitLoading}
        isLoading={isSubmitLoading}
      />
    </Modal>
  );
};

export default DeleteModal;
