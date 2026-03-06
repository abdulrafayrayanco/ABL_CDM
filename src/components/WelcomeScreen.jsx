import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Heading, Text, Button, ButtonGroup } from '@chakra-ui/react';
import ScreenLayout from './ui/ScreenLayout';
import ScreenCard from './ui/ScreenCard';

const WelcomeScreen = ({ setLanguage }) => {
  const navigate = useNavigate();

  const handleLanguageSelect = (lang) => {
    setLanguage(lang);
    navigate('/cash-deposit-selection');
  };

  return (
    <ScreenLayout language="en">
      <ScreenCard>
        <Heading size="lg" color="abl.blue" textAlign="center">
          Welcome to Allied Bank CDM
        </Heading>
        <Text color="gray.700" textAlign="center">
          Please select your language
        </Text>
        <ButtonGroup spacing={4} justifyContent="center" w="100%" flexWrap="wrap">
          <Button
            variant="ablOutlineOrange"
            size="lg"
            w={{ base: 'full', sm: '224px' }}
            h="48px"
            onClick={() => handleLanguageSelect('en')}
            aria-label="Select English"
          >
            English
          </Button>
          <Button
            variant="ablOutlineOrange"
            size="lg"
            w={{ base: 'full', sm: '224px' }}
            h="48px"
            onClick={() => handleLanguageSelect('ur')}
            aria-label="Select Urdu"
            className="urdu-text"
          >
            اردو
          </Button>
        </ButtonGroup>
      </ScreenCard>
    </ScreenLayout>
  );
};

export default WelcomeScreen;
