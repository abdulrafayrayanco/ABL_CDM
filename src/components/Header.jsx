import React, { useState, useEffect } from 'react';
import { Box, HStack, Text, Image } from '@chakra-ui/react';
import logo from '../assets/icons/allied-bank-limited-logo.png';

const Header = ({ language }) => {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const formatTime = () => {
    return time.toLocaleTimeString(language === 'ur' ? 'ur-PK' : 'en-US', {
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
    });
  };

  const formatDate = () => {
    return time.toLocaleDateString(language === 'ur' ? 'ur-PK' : 'en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  };

  return (
    <Box as="header" py={4} px={{ base: 4, sm: 6, md: 8 }} dir={language === 'ur' ? 'rtl' : 'ltr'}>
      <HStack justify="space-between" align="center" maxW="7xl" mx="auto" flexWrap="wrap" gap={2}>

        <Image src={logo} alt="Allied Bank Logo" h={{ base: 12, sm: 16 }} w="auto" sx={{ mixBlendMode: 'multiply' }} />

        <HStack spacing={{ base: 3, sm: 6 }} fontSize={{ base: 'xs', sm: 'sm' }}>
          <Text fontWeight="bold" color="abl.orange">
            {formatTime()}
          </Text>
          <Text color="gray.700" display={{ base: 'none', sm: 'block' }}>
            {formatDate()}
          </Text>
          <Text color="abl.blue">🌤️ 28°C</Text>
        </HStack>
      </HStack>
    </Box>
  );
};

export default Header;
