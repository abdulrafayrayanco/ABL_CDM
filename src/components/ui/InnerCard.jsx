import React from 'react';
import { Box } from '@chakra-ui/react';

/**
 * Nested card for details/tables inside ScreenCard. Consistent border and radius.
 */
const InnerCard = ({ children, ...props }) => {
  return (
    <Box
      w="100%"
      bg="white"
      border="1px solid"
      borderColor="gray.200"
      borderRadius="12px"
      p={{ base: 4, sm: 5, md: 6 }}
      {...props}
    >
      {children}
    </Box>
  );
};

export default InnerCard;
