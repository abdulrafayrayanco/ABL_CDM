import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { VStack, Box, Heading, Text } from '@chakra-ui/react';
import ScreenLayout from './ui/ScreenLayout';
import ScreenCard from './ui/ScreenCard';

const ThankYou = ({ language }) => {
  const navigate = useNavigate();

  const content = {
    en: {
      title: 'Thank You',
      subtitle: 'Thank you for using this CDM. Your transaction is complete.',
      done: 'Done'
    },
    ur: {
      title: 'شکریہ',
      subtitle: 'اس CDM کو استعمال کرنے کا شکریہ۔ آپ کا لین دین مکمل ہو گیا ہے۔',
      done: 'ختم'
    }
  };

  const text = content[language] || content.en;

  useEffect(() => {
    // Auto-redirect to welcome screen after 15 seconds
    const t = setTimeout(() => navigate('/'), 15000);
    return () => clearTimeout(t);
  }, [navigate]);

  return (
    <ScreenLayout language={language}>
      <ScreenCard maxW="800px" compact={false}>
        <VStack spacing={6} w="full" align="center">
          <Heading size="lg" color="abl.blue" textAlign="center" className={language === 'ur' ? 'urdu-text' : ''}>
            {text.title}
          </Heading>
          <Text color="gray.700" textAlign="center" className={language === 'ur' ? 'urdu-text' : ''}>
            {text.subtitle}
          </Text>
        </VStack>
      </ScreenCard>
    </ScreenLayout>
  );
};

export default ThankYou;
