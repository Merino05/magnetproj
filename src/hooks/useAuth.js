import { useContext } from 'react';
import { AuthContext } from '../context/AuthContext';

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth باید درون AuthProvider استفاده شود.');
  }
  return context;
}

export default useAuth;
