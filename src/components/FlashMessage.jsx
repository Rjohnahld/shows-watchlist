import { useFlashMessage } from '../atoms/FlashMessageStore';

export default function FlashMessage() {
  const { flashMessage, clearMessage } = useFlashMessage();

  if (!flashMessage.message) return null;

  return (
    <div className={`alert alert-${flashMessage.type} alert-dismissible`} role="alert">
      {flashMessage.message}
      <button type="button" className="btn-close" onClick={clearMessage}></button>
    </div>
  );
}