import { atom, useAtom } from 'jotai';

export const flashMessageAtom = atom({
  message: '',
  type: 'info',
});

let timeoutId = null;

export const useFlashMessage = () => {
  const [flashMessage, setFlashMessage] = useAtom(flashMessageAtom);

  const showMessage = (message, type = 'info') => {
    if (timeoutId) {
      clearTimeout(timeoutId);
    }

    setFlashMessage({ message, type });

    timeoutId = setTimeout(() => {
      clearMessage();
    }, 3000);
  };

  const clearMessage = () => {
    if (timeoutId) {
      clearTimeout(timeoutId);
      timeoutId = null;
    }
    setFlashMessage({ message: '', type: 'info' });
  };

  return { flashMessage, showMessage, clearMessage };
};