import React from 'react';
import { Box, HStack, Text } from '@chakra-ui/react';

const Footer = ({ language }) => {
  const content = {
    en: {
      helpline: 'Helpline: 111-225-225',
      email: 'support@abl.com',
      website: 'www.abl.com',
    },
    ur: {
      helpline: 'ہیلپ لائن: 111-225-225',
      email: 'support@abl.com',
      website: 'www.abl.com',
    },
  };

  const text = content[language] || content.en;

  return (
    <Box
      as="footer"
      position="fixed"
      bottom={0}
      left={0}
      right={0}
      bg="white"
      px={{ base: 4, sm: 8 }}
      py={4}
      boxShadow="md"
      zIndex={50}
      dir={language === 'ur' ? 'rtl' : 'ltr'}
    >
      <HStack justify="center" spacing={4} fontSize={{ base: 'xs', sm: 'sm' }} color="abl.blue" flexWrap="wrap">
        <Text as="span">{text.helpline}</Text>
        <Text as="span" color="gray.300">
          |
        </Text>
        <Text as="span">{text.email}</Text>
        <Text as="span" color="gray.300">
          |
        </Text>
        <Text as="span">{text.website}</Text>
      </HStack>
    </Box>
  );
};

export default Footer;
