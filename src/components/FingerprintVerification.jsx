import React, { useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { Heading, Text, Spinner } from '@chakra-ui/react';
import ScreenLayout from './ui/ScreenLayout';
import ScreenCard from './ui/ScreenCard';

const FingerprintVerification = ({ language }) => {
  const navigate = useNavigate();
  const location = useLocation();
  const { depositType } = location.state || {};

  const content = {
    en: {
      title: 'Verifying...',
      message: 'Please wait while we verify your fingerprint',
    },
    ur: {
      title: 'تصدیق ہو رہی ہے...',
      message: 'براہ کرم انتظار کریں جب تک ہم آپ کے فنگر پرنٹ کی تصدیق کرتے ہیں',
    },
  };

  const text = content[language] || content.en;

  useEffect(() => {
    const t = setTimeout(() => navigate('/dial-pad-account', { state: { depositType } }), 3000);
    return () => clearTimeout(t);
  }, [navigate, depositType]);

  return (
    <ScreenLayout language={language}>
      <ScreenCard wide>
        <Heading size="lg" color="abl.blue" textAlign="center" className={language === 'ur' ? 'urdu-text' : ''}>
          {text.title}
        </Heading>
        <Spinner size="xl" color="abl.orange" thickness="4px" />
        <Text color="gray.700" textAlign="center" className={language === 'ur' ? 'urdu-text' : ''}>
          {text.message}
        </Text>
      </ScreenCard>
    </ScreenLayout>
  );
};

export default FingerprintVerification;
