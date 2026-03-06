import React from 'react';
import { Box } from '@chakra-ui/react';
import Header from '../Header';
import Footer from '../Footer';

/**
 * ATM CDM layout optimized for 1024x768 screen: header, main content, footer.
 * No scroll, fixed positioning for ATM hardware.
 */
const ScreenLayout = ({ children, language = 'en', dir }) => {
  const direction = dir ?? (language === 'ur' ? 'rtl' : 'ltr');
  return (
    <Box
      h="100vh"
      w="100vw"
      display="flex"
      flexDirection="column"
      bgGradient="linear(to-br, abl.gradientStart, abl.gradientEnd)"
      dir={direction}
      overflow="hidden"
    >
      <Header language={language} />
      <Box
        as="main"
        flex="1"
        display="flex"
        alignItems="center"
        justifyContent="center"
        px={6}
        py={4}
        pb={24}
        minH={0}
      >
        {children}
      </Box>
      <Footer language={language} />
    </Box>
  );
};

export default ScreenLayout;
