import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Heading, Text, Button, ButtonGroup, Box } from '@chakra-ui/react';
import ScreenLayout from './ui/ScreenLayout';
import ScreenCard from './ui/ScreenCard';

const ErrorScreen = ({ language }) => {
  const navigate = useNavigate();

  const content = {
    en: {
      title: 'Transaction Failed',
      message: 'We encountered an error processing your transaction',
      retry: 'Try Again',
      exit: 'Exit',
    },
    ur: {
      title: 'لین دین ناکام',
      message: 'آپ کے لین دین پر کارروائی کرتے وقت ہمیں ایک خرابی کا سامنا کرنا پڑا',
      retry: 'دوبارہ کوشش کریں',
      exit: 'باہر نکلیں',
    },
  };

  const text = content[language] || content.en;

  return (
    <ScreenLayout language={language}>
      <ScreenCard wide>
        <Box w="96px" h="96px" flexShrink={0}>
          <svg viewBox="0 0 100 100" style={{ width: '100%', height: '100%' }}>
            <circle cx="50" cy="50" r="45" fill="#C62828" />
            <path d="M30 30 L70 70 M70 30 L30 70" stroke="white" strokeWidth="6" strokeLinecap="round" />
          </svg>
        </Box>
        <Heading size="lg" color="red.600" textAlign="center" className={language === 'ur' ? 'urdu-text' : ''}>
          {text.title}
        </Heading>
        <Text color="gray.700" textAlign="center" maxW="md" className={language === 'ur' ? 'urdu-text' : ''}>
          {text.message}
        </Text>
        <ButtonGroup w="100%" spacing={4}>
          <Button flex={1} h="48px" variant="ablPrimary" onClick={() => navigate('/cash-deposit-selection')} className={language === 'ur' ? 'urdu-text' : ''}>
            {text.retry}
          </Button>
          <Button
            flex={1}
            h="48px"
            bg="white"
            border="2px solid"
            borderColor="red.500"
            color="red.500"
            _hover={{ bg: 'red.500', color: 'white' }}
            onClick={() => navigate('/')}
            className={language === 'ur' ? 'urdu-text' : ''}
          >
            {text.exit}
          </Button>
        </ButtonGroup>
      </ScreenCard>
    </ScreenLayout>
  );
};

export default ErrorScreen;
