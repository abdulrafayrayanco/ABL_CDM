import { extendTheme } from '@chakra-ui/react';

const colors = {
  abl: {
    blue: '#002147',
    orange: '#F58220',
    orangeHover: '#E0751C',
    gradientStart: '#E8F2FC',
    gradientEnd: '#F5F9FD',
    success: '#00843D',
    error: '#C62828',
  },
};

const theme = extendTheme({
  colors,
  fonts: {
    body: 'Inter, Arial, Helvetica, sans-serif',
    heading: 'Inter, Arial, Helvetica, sans-serif',
  },
  radii: {
    abl: '12px',
    ablLg: '16px',
  },
  shadows: {
    ablCard: '0 4px 20px rgba(0, 33, 71, 0.08)',
    ablCardHover: '0 8px 28px rgba(0, 33, 71, 0.12)',
  },
  components: {
    Button: {
      baseStyle: {
        fontWeight: 'bold',
        borderRadius: 'abl',
      },
      variants: {
        ablPrimary: {
          bg: 'abl.orange',
          color: 'white',
          _hover: { bg: 'abl.orangeHover' },
        },
        ablOutline: {
          border: '2px solid',
          borderColor: 'abl.blue',
          color: 'abl.blue',
          bg: 'white',
          _hover: { bg: 'blue.50' },
        },
        ablOutlineOrange: {
          border: '2px solid',
          borderColor: 'abl.orange',
          color: 'abl.blue',
          bg: 'white',
          _hover: { bg: 'abl.orange', color: 'white' },
        },
      },
    },
    Card: {
      baseStyle: {
        container: {
          borderRadius: 'ablLg',
          boxShadow: 'ablCard',
        },
      },
    },
  },
});

export default theme;
