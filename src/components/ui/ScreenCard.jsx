import React from 'react';
import { Box } from '@chakra-ui/react';

/**
 * ATM card optimized for 1024x768 screen. Compact sizing for no-scroll experience.
 */
const ScreenCard = ({ children, maxW = '800px', wide, compact, ...props }) => {
  return (
    <Box
      w="100%"
      maxW={wide ? '950px' : maxW}
      maxH={compact ? '600px' : '720px'}
      bg="white"
      borderRadius="12px"
      boxShadow="0 4px 20px rgba(0, 33, 71, 0.08)"
      p={5}
      display="flex"
      flexDirection="column"
      alignItems="center"
      gap={3}
      overflow="hidden"
      {...props}
    >
      {children}
    </Box>
  );
};

export default ScreenCard;
