import { useState } from 'react';

export function usePhoneValidation() {
  const [phone, setPhone] = useState('');
  const [isValid, setIsValid] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isValidated, setIsValidated] = useState(false); // status sudah divalidasi

  // update input
  const handleChange = (input: string) => {
    setPhone(input);
    setIsValidated(false); // reset status validasi setiap input berubah
  };

  // validasi saat klik tombol
  const validate = () => {
    const cleaned = phone.replace(/\D/g, '');
    const ok = /^08\d{7,11}$/.test(cleaned);
    if (ok) {
      setIsValid(true);
      setError(null);
      setIsValidated(true);
    } else {
      setIsValid(false);
      setError('Nomor tidak valid. Gunakan format 08xxxxxxxx (9-13 digit)');
      setIsValidated(false);
    }
  };

  return { phone, handleChange, validate, isValid, error, isValidated };
}
