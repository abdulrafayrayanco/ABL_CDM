import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Heading, Button, Box, Flex, Text, VStack, Divider, HStack, useToast } from '@chakra-ui/react';
import ScreenLayout from './ui/ScreenLayout';
import logo from '../assets/icons/allied-bank-limited-logo.png';
import { printReceipt } from '../services/cimService';

const TransactionReceipt = ({ language }) => {
  const navigate = useNavigate();

  const content = {
    en: {
      title: 'Transaction Receipt',
      transactionId: 'Txn ID:',
      date: 'Date:',
      time: 'Time:',
      amount: 'Amount:',
      accountNumber: 'Account:',
      print: 'Print Receipt',
      goGreen: 'Go Green ',
      thankYou: 'Thank you for banking with us!',
    },
    ur: {
      title: 'لین دین کی رسید',
      transactionId: 'لین دین نمبر:',
      date: 'تاریخ:',
      time: 'وقت:',
      amount: 'رقم:',
      accountNumber: 'اکاؤنٹ:',
      print: 'رسید پرنٹ کریں',
      goGreen: 'ماحول دوست',
      thankYou: 'ہمارے ساتھ بینکنگ کرنے کا شکریہ!',
    }
  };

  const text = content[language] || content.en;
  const now = new Date();

  // Mock Data
  const receiptData = {
    transactionId: 'TXN-882910',
    date: now.toLocaleDateString('en-GB'),
    time: now.toLocaleTimeString('en-US', { hour12: false }),
    amount: 'PKR 22,000',
    accountNumber: '**** **** 7890',
  };

  const rows = [
    { label: text.transactionId, value: receiptData.transactionId },
    { label: text.date, value: receiptData.date },
    { label: text.time, value: receiptData.time },
    { label: text.accountNumber, value: receiptData.accountNumber },
  ];

  return (
    <ScreenLayout language={language}>
      <VStack spacing={8} w="full" maxW="400px" align="center">
        {/* Thermal Receipt Container */}
        <Box
          bg="white"
          w="full"
          p={6}
          borderRadius="sm"
          boxShadow="md"
          position="relative"
          _before={{
            content: '""',
            position: 'absolute',
            top: '-5px',
            left: '0',
            right: '0',
            height: '10px',
            background: 'radial-gradient(circle, transparent 50%, white 50%)',
            backgroundSize: '10px 10px',
            transform: 'rotate(180deg)',
          }}
          _after={{
            content: '""',
            position: 'absolute',
            bottom: '-5px',
            left: '0',
            right: '0',
            height: '10px',
            background: 'radial-gradient(circle, transparent 50%, white 50%)',
            backgroundSize: '10px 10px',
          }}
        >
          <VStack spacing={4}>
            <Box w="64px" opacity={0.8}>
              <img src={logo} alt="ABL Logo" width="100%" />
            </Box>
            <Heading size="md" fontFamily="monospace" textAlign="center" className={language === 'ur' ? 'urdu-text' : ''}>
              {text.title}
            </Heading>
            <Divider variant="dashed" borderColor="gray.400" />

            <VStack w="full" spacing={2} align="stretch" fontFamily="monospace" fontSize="sm">
              {rows.map((row, i) => (
                <Flex key={i} justify="space-between" className={language === 'ur' ? 'urdu-text' : ''}>
                  <Text>{row.label}</Text>
                  <Text fontWeight="bold">{row.value}</Text>
                </Flex>
              ))}
              <Divider variant="dashed" borderColor="gray.400" my={2} />
              <Flex justify="space-between" fontSize="lg" fontWeight="bold" className={language === 'ur' ? 'urdu-text' : ''}>
                <Text>{text.amount}</Text>
                <Text>{receiptData.amount}</Text>
              </Flex>
            </VStack>

            <Divider variant="dashed" borderColor="gray.400" />
            <Text fontSize="xs" textAlign="center" fontFamily="monospace" className={language === 'ur' ? 'urdu-text' : ''}>
              {text.thankYou}
            </Text>
          </VStack>
        </Box>

        {/* Action Buttons - side-by-side, sized to face each other */}
          <HStack w="full" spacing={4} align="center">
          <Button
            flex="1"
            h="56px"
            variant="ablPrimary"
            leftIcon={<span>🖨️</span>}
            onClick={async () => {
              try {
                // Prepare receipt lines for device printing (monospace-friendly)
                const lines = [
                  text.title,
                  `ID: ${receiptData.transactionId}`,
                  `${text.date} ${receiptData.date} ${text.time} ${receiptData.time}`,
                  `${text.accountNumber} ${receiptData.accountNumber}`,
                  `${text.amount} ${receiptData.amount}`,
                  '',
                  text.thankYou
                ];
                await printReceipt(lines);
                navigate('/thank-you');
              } catch (err) {
                console.error('Print error:', err.message || err);
                // fallback: still show thank you so the user is not stuck
                navigate('/thank-you');
              }
            }}
            className={language === 'ur' ? 'urdu-text' : ''}
            boxShadow="lg"
            borderRadius="12px"
          >
            {text.print}
          </Button>
          <Button
            flex="1"
            h="56px"
            bg="green.500"
            color="white"
            _hover={{ bg: 'green.600' }}
            leftIcon={<span>🍃</span>}
            onClick={() => navigate('/thank-you')}
            className={language === 'ur' ? 'urdu-text' : ''}
            boxShadow="lg"
            borderRadius="12px"
          >
            {text.goGreen}
          </Button>
        </HStack>
      </VStack>
    </ScreenLayout>
  );
};

export default TransactionReceipt;
