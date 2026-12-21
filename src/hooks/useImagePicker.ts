import { useCallback, useState } from 'react';
import { processImageFile } from '@/utils/image';

export function useImagePicker() {
  const [error, setError] = useState('');

  const pick = useCallback(async (file: File | undefined): Promise<string | null> => {
    if (!file) return null;
    setError('');
    try {
      return await processImageFile(file);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Не удалось обработать фотографию.');
      return null;
    }
  }, []);

  return { error, pick };
}
