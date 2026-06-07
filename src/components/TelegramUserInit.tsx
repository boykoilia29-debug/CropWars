import { useEffect } from 'react';
import { useInitData, useWebApp } from '@telegram-apps/sdk-react';

export const TelegramUserInit: React.FC = () => {
  const initData = useInitData();
  const webApp = useWebApp();

  useEffect(() => {
    if (initData?.user) {
      console.log('User:', initData.user.username);
    }
  }, [initData]);

  return null;
};