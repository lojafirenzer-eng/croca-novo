import { useEffect } from 'react';
import { useNavigate } from '@/lib/router';

export default function Shopify() {
  const navigate = useNavigate();

  useEffect(() => {
    navigate('/', { replace: true });
  }, [navigate]);

  return null;
}
