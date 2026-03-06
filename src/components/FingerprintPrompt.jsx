import React, { useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { Heading, Text, Box } from '@chakra-ui/react';
import ScreenLayout from './ui/ScreenLayout';
import ScreenCard from './ui/ScreenCard';

const FingerprintPrompt = ({ language }) => {
  const navigate = useNavigate();
  const location = useLocation();
  const { depositType } = location.state || {};

  const content = {
    en: {
      title: 'Fingerprint Verification',
      instruction: 'Please place your finger on the scanner',
      subtext: 'Keep your finger steady until verification completes',
    },
    ur: {
      title: 'فنگر پرنٹ کی تصدیق',
      instruction: 'براہ کرم اپنی انگلی اسکینر پر رکھیں',
      subtext: 'تصدیق مکمل ہونے تک اپنی انگلی کو مستحکم رکھیں',
    },
  };

  const text = content[language] || content.en;

  useEffect(() => {
    const t = setTimeout(() => navigate('/fingerprint-verification', { state: { depositType } }), 2000);
    return () => clearTimeout(t);
  }, [navigate, depositType]);

  return (
    <ScreenLayout language={language}>
      <ScreenCard wide>
        <Heading size="lg" color="abl.blue" textAlign="center" className={language === 'ur' ? 'urdu-text' : ''}>
          {text.title}
        </Heading>
        <Text color="gray.700" textAlign="center" className={language === 'ur' ? 'urdu-text' : ''}>
          {text.instruction}
        </Text>
        <Box w="160px" h="160px" display="flex" alignItems="center" justifyContent="center" animation="pulse 1.5s ease-in-out infinite">
          <svg viewBox="0 0 100 100" style={{ width: '100%', height: '100%' }}>
            <path
              d="M50 10 C30 10 15 25 15 45 C15 65 30 80 50 80 C70 80 85 65 85 45 C85 25 70 10 50 10 Z"
              fill="none"
              stroke="#002147"
              strokeWidth="2"
            />
            <path
              d="M50 20 C35 20 25 30 25 45 C25 60 35 70 50 70 C65 70 75 60 75 45 C75 30 65 20 50 20 Z"
              fill="none"
              stroke="#002147"
              strokeWidth="2"
            />
            <path
              d="M50 30 C40 30 35 35 35 45 C35 55 40 60 50 60 C60 60 65 55 65 45 C65 35 60 30 50 30 Z"
              fill="none"
              stroke="#002147"
              strokeWidth="2"
            />
          </svg>
        </Box>
        <Text fontSize="sm" color="gray.600" textAlign="center" className={language === 'ur' ? 'urdu-text' : ''}>
          {text.subtext}
        </Text>
      </ScreenCard>
    </ScreenLayout>
  );
};

export default FingerprintPrompt;
