import React from 'react';
import { Button, SimpleGrid } from '@chakra-ui/react';
import { DeleteIcon, CheckIcon } from '@chakra-ui/icons';

const Keypad = ({ onKeyPress, onDelete, onConfirm, language }) => {
  const keys = ['1', '2', '3', '4', '5', '6', '7', '8', '9', 'Del', '0', 'OK'];

  const labels = {
    en: { delete: 'Del', confirm: 'OK' },
    ur: { delete: 'حذف', confirm: 'تصدیق' },
  };

  const text = labels[language] || labels.en;

  const handleClick = (key) => {
    if (key === 'Del') onDelete();
    else if (key === 'OK') onConfirm();
    else onKeyPress(key);
  };

  const getKeyContent = (key) => {
    if (key === 'Del') return { label: text.delete, icon: <DeleteIcon /> };
    if (key === 'OK') return { label: text.confirm, icon: <CheckIcon /> };
    return { label: key, icon: null };
  };

  return (
    <SimpleGrid columns={3} spacing={{ base: 1, sm: 2 }} maxW={{ base: '180px', sm: '240px' }} w="100%">
      {keys.map((key, index) => {
        const { label, icon } = getKeyContent(key);
        return (
          <Button
            key={index}
            size={{ base: 'sm', sm: 'md' }}
            h={{ base: '40px', sm: '48px' }}
            w={{ base: '56px', sm: '72px' }}
            fontSize={{ base: 'xs', sm: 'md' }}
            fontWeight="bold"
            onClick={() => handleClick(key)}
            aria-label={`Key ${key}`}
            leftIcon={icon}
            {...(key === 'Del'
              ? { bg: 'red.500', color: 'white', _hover: { bg: 'red.600' } }
              : key === 'OK'
              ? { variant: 'ablPrimary', _hover: { bg: 'abl.orangeHover' } }
              : {
                  bg: 'white',
                  border: '2px solid',
                  borderColor: 'gray.200',
                  color: 'gray.800',
                  _hover: { bg: 'gray.50', borderColor: 'abl.orange' },
                })}
          >
            {label}
          </Button>
        );
      })}
    </SimpleGrid>
  );
};

export default Keypad;
