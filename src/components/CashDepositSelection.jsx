import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Heading, Button, ButtonGroup } from '@chakra-ui/react';
import ScreenLayout from './ui/ScreenLayout';
import ScreenCard from './ui/ScreenCard';

const CashDepositSelection = ({ language }) => {
  const navigate = useNavigate();

  const content = {
    en: {
      title: 'Select Deposit Type',
      ablToAbl: 'ABL to ABL Cash Deposit',
      nonAblToAbl: 'Non-ABL to ABL Cash Deposit',
    },
    ur: {
      title: 'جمع کی قسم منتخب کریں',
      ablToAbl: 'اے بی ایل سے اے بی ایل نقد جمع',
      nonAblToAbl: 'غیر اے بی ایل سے اے بی ایل نقد جمع',
    },
  };

  const text = content[language] || content.en;

  const handleSelection = (type) => {
    navigate('/dial-pad-cnic', { state: { depositType: type } });
  };

  return (
    <ScreenLayout language={language}>
      <ScreenCard>
        <Heading size="lg" color="abl.blue" textAlign="center" className={language === 'ur' ? 'urdu-text' : ''}>
          {text.title}
        </Heading>
        <ButtonGroup spacing={4} justifyContent="center" w="100%" flexWrap="wrap">
          <Button
            variant="ablOutlineOrange"
            size="lg"
            w={{ base: 'full', sm: '280px' }}
            h="auto"
            minH="64px"
            py={4}
            px={6}
            whiteSpace="normal"
            textAlign="center"
            lineHeight="1.4"
            onClick={() => handleSelection('abl-to-abl')}
            aria-label={text.ablToAbl}
            leftIcon={<span style={{ fontSize: '1.5rem' }}>🏦</span>}
            className={language === 'ur' ? 'urdu-text' : ''}
          >
            {text.ablToAbl}
          </Button>
          <Button
            variant="ablOutlineOrange"
            size="lg"
            w={{ base: 'full', sm: '280px' }}
            h="auto"
            minH="64px"
            py={4}
            px={6}
            whiteSpace="normal"
            textAlign="center"
            lineHeight="1.4"
            onClick={() => handleSelection('non-abl-to-abl')}
            aria-label={text.nonAblToAbl}
            leftIcon={<span style={{ fontSize: '1.5rem' }}>💳</span>}
            className={language === 'ur' ? 'urdu-text' : ''}
          >
            {text.nonAblToAbl}
          </Button>
        </ButtonGroup>
      </ScreenCard>
    </ScreenLayout>
  );
};

export default CashDepositSelection;
