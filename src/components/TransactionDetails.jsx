import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { Heading, Button, ButtonGroup, Flex, Text } from '@chakra-ui/react';
import ScreenLayout from './ui/ScreenLayout';
import ScreenCard from './ui/ScreenCard';
import InnerCard from './ui/InnerCard';
import { useCashSession } from '../context/CashSessionContext';

const TransactionDetails = ({ language }) => {
  const navigate = useNavigate();
  const location = useLocation();
  const { mode, accountValue, bank, depositType } = location.state || {};
  const cashSession = useCashSession();

  // Ensure session is started before navigating to CashInsert
  const handleStartDeposit = () => {
    cashSession.startSession();
    navigate('/cash-insert');
  };

  const content = {
    en: {
      title: 'Transaction Details',
      trType: 'TR Type',
      mode: 'Mode',
      accountNumber: 'Account Number',
      bankName: 'Bank Name',
      userName: 'User Name',
      confirm: 'Confirm',
      goBack: 'Go Back',
      ablToAbl: 'ABL to ABL Cash Deposit',
      nonAblToAbl: 'Non-ABL to ABL Cash Deposit',
    },
    ur: {
      title: 'ٹرانزیکشن کی تفصیلات',
      trType: 'ٹرانزیکشن کی قسم',
      mode: 'موڈ',
      accountNumber: 'اکاؤنٹ نمبر',
      bankName: 'بینک کا نام',
      userName: 'صارف کا نام',
      confirm: 'تصدیق کریں',
      goBack: 'پیچھے جائیں',
      ablToAbl: 'اے بی ایل سے اے بی ایل نقد جمع',
      nonAblToAbl: 'غیر اے بی ایل سے اے بی ایل نقد جمع',
    },
  };

  const text = content[language] || content.en;

  return (
    <ScreenLayout language={language}>
      <ScreenCard wide>
        <Heading size="lg" color="abl.blue" textAlign="center" className={language === 'ur' ? 'urdu-text' : ''}>
          {text.title}
        </Heading>
        <InnerCard>
          <Flex direction="column" gap={0}>
            <Flex justify="space-between" align="center" py={3} borderBottom="1px solid" borderColor="gray.200">
              <Text fontSize="sm" fontWeight="medium" color="abl.blue" className={language === 'ur' ? 'urdu-text' : ''}>
                {text.trType}
              </Text>
              <Text fontSize="sm" color="gray.800">
                {depositType === 'abl-to-abl' ? text.ablToAbl : text.nonAblToAbl}
              </Text>
            </Flex>
            <Flex justify="space-between" align="center" py={3} borderBottom="1px solid" borderColor="gray.200">
              <Text fontSize="sm" fontWeight="medium" color="abl.blue" className={language === 'ur' ? 'urdu-text' : ''}>
                {text.mode}
              </Text>
              <Text fontSize="sm" color="gray.800">{mode}</Text>
            </Flex>
            <Flex justify="space-between" align="center" py={3} borderBottom="1px solid" borderColor="gray.200">
              <Text fontSize="sm" fontWeight="medium" color="abl.blue" className={language === 'ur' ? 'urdu-text' : ''}>
                {text.accountNumber}
              </Text>
              <Text fontSize="sm" color="gray.800">{accountValue}</Text>
            </Flex>
            {/* Show bank name only for Non-ABL to ABL transactions */}
            {depositType !== 'abl-to-abl' && bank && (
              <Flex justify="space-between" align="center" py={3} borderBottom="1px solid" borderColor="gray.200">
                <Text fontSize="sm" fontWeight="medium" color="abl.blue" className={language === 'ur' ? 'urdu-text' : ''}>
                  {text.bankName}
                </Text>
                <Text fontSize="sm" color="gray.800">{bank}</Text>
              </Flex>
            )}
            <Flex justify="space-between" align="center" py={3}>
              <Text fontSize="sm" fontWeight="medium" color="abl.blue" className={language === 'ur' ? 'urdu-text' : ''}>
                {text.userName}
              </Text>
              <Text fontSize="sm" color="gray.800">Muhammad Ahmed</Text>
            </Flex>
          </Flex>
        </InnerCard>
        <ButtonGroup w="100%" spacing={4}>
          <Button flex={1} h="48px" variant="ablOutline" onClick={() => navigate(-1)} className={language === 'ur' ? 'urdu-text' : ''}>
            {text.goBack}
          </Button>
          <Button flex={1} h="48px" variant="ablPrimary" onClick={handleStartDeposit} className={language === 'ur' ? 'urdu-text' : ''}>
            {text.confirm}
          </Button>
        </ButtonGroup>
      </ScreenCard>
    </ScreenLayout>
  );
};

export default TransactionDetails;
