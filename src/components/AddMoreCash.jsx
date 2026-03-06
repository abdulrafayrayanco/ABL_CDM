import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { Heading, Text, Box, HStack, Tag, useToast, Button } from '@chakra-ui/react';
import ScreenLayout from './ui/ScreenLayout';
import ScreenCard from './ui/ScreenCard';
import InnerCard from './ui/InnerCard';
import { handleCashInWithRetries, cancelCashIn, getCIMState } from '../services/cimService';
import { useCashSession } from '../context/CashSessionContext';

const AddMoreCash = ({ language }) => {
  const navigate = useNavigate();
  const toast = useToast();
  const cashSession = useCashSession();
  const isMountedRef = useRef(true);
  const [timeLeft, setTimeLeft] = useState(50);
  const [timerActive, setTimerActive] = useState(false);
  const [hasNavigated, setHasNavigated] = useState(false);
  const [showTimeoutModal, setShowTimeoutModal] = useState(false);
  const [currentCIMState, setCurrentCIMState] = useState('IDLE');
  const modalTimerRef = useRef(null);
  const modalResolveRef = useRef(null);
  const timerIntervalRef = useRef(null);

  // Monitor CIM state
  useEffect(() => {
    const interval = setInterval(() => {
      const state = getCIMState();
      setCurrentCIMState(state);
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  const content = {
    en: {
      title: 'Insert More Cash',
      instruction: 'Please insert additional cash notes into the machine',
      timeRemaining: 'Time Remaining',
      acceptedDenominations: 'Accepted Denominations',
      denominations: ['PKR 5000', 'PKR 1000', 'PKR 500', 'PKR 100', 'PKR 50'],
      notesRejected: 'Notes Rejected',
      retryPopupTitle: 'Connection Timeout',
      retryPopupMessage: 'Would you like to try inserting more cash again?',
      retryYes: 'YES, TRY AGAIN',
      retryNo: 'NO, PROCEED',
    },
    ur: {
      title: 'مزید نقد رقم داخل کریں',
      instruction: 'براہ کرم مشین میں اضافی نقد نوٹ داخل کریں',
      timeRemaining: 'باقی وقت',
      acceptedDenominations: 'قابل قبول نوٹ',
      denominations: ['PKR 5000', 'PKR 1000', 'PKR 500', 'PKR 100', 'PKR 50'],
      notesRejected: 'نوٹ مسترد کر دیے گئے',
      retryPopupTitle: 'رابطہ ٹائم آؤٹ',
      retryPopupMessage: 'کیا آپ دوبارہ مزید نقد رقم داخل کرنا چاہتے ہیں؟',
      retryYes: 'ہاں، دوبارہ کوشش کریں',
      retryNo: 'نہیں، آگے بڑھیں',
    },
  };

  const text = content[language] || content.en;

  useEffect(() => {
    if (!cashSession.sessionActive) {
      console.log('⛔ AddMoreCash: No active session');
      navigate('/cash-insert');
      return;
    }

    startAddMoreCashFlow();

    return () => {
      isMountedRef.current = false;
      stopTimer();
    };
  }, []);

  const startAddMoreCashFlow = async () => {
    try {
      console.log('🔄 AddMoreCash: Starting direct cashIn with retries...');

      // Start timer
      startTimer();

      // Execute cashIn with retries
      const result = await handleCashInWithRetries(2);
      if (!isMountedRef.current) return;

      // Stop timer on completion
      stopTimer();

      if (result && result.notes && result.notes.length > 0) {
        console.log('✅ AddMoreCash: Notes received, proceeding to summary');
        const allNotes = result.notes || [];
        cashSession.addNotes(allNotes);

        if (result?.summary?.rejectedCount > 0) {
          toast({
            title: text.notesRejected,
            description: `${result.summary.rejectedCount} notes rejected. Please take them back.`,
            status: 'warning',
            duration: 5000
          });
        }

        await new Promise(resolve => setTimeout(resolve, 1000));
        navigateToSummary();
      } else {
        console.log('⚠️ AddMoreCash: No notes detected or operation cancelled. Showing popup.');
        const shouldRetry = await showRetryPopup();
        if (shouldRetry && isMountedRef.current) {
          console.log('🔄 User chose to retry, restarting add more cash flow');
          startAddMoreCashFlow();
        }
      }

    } catch (error) {
      console.error('❌ AddMoreCash: Flow error:', error.message);
      stopTimer();

      if (!hasNavigated) {
        const shouldRetry = await showRetryPopup();
        if (shouldRetry && isMountedRef.current) {
          console.log('🔄 User chose to retry after error, restarting add more cash flow');
          startAddMoreCashFlow();
        }
      }
    }
  };



  const startTimer = () => {
    console.log('⏰ AddMoreCash: Starting timer');
    setTimerActive(true);
    setTimeLeft(50);

    if (timerIntervalRef.current) {
      clearInterval(timerIntervalRef.current);
    }

    timerIntervalRef.current = setInterval(() => {
      setTimeLeft(prev => {
        if (prev <= 1) {
          handleTimerExpiry();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
  };

  const stopTimer = () => {
    console.log('⏰ AddMoreCash: Stopping timer');
    setTimerActive(false);
    if (timerIntervalRef.current) {
      clearInterval(timerIntervalRef.current);
      timerIntervalRef.current = null;
    }
  };

  const handleTimerExpiry = async () => {
    console.log('⏰ AddMoreCash: Timer expired - cancelling to check for notes');
    stopTimer();

    try {
      // Option 2 (Refined): Cancel scanning immediately on timeout. 
      // This will force handleCashInWithRetries to finish.
      await cancelCashIn();
      console.log('✅ AddMoreCash: Cancel command sent');
    } catch (e) {
      console.warn('⚠️ AddMoreCash: cancel failed:', e.message);
    }
  };

  const navigateToSummary = () => {
    if (hasNavigated) return;
    setHasNavigated(true);
    stopTimer();
    console.log('🧭 AddMoreCash: Navigating to summary');
    navigate('/notes-summary');
  };

  const showRetryPopup = () => {
    return new Promise((resolve) => {
      if (modalTimerRef.current) {
        clearTimeout(modalTimerRef.current);
        modalTimerRef.current = null;
      }

      modalResolveRef.current = (value) => {
        setShowTimeoutModal(false);
        modalResolveRef.current = null;
        resolve(value);
      };

      setShowTimeoutModal(true);

      modalTimerRef.current = setTimeout(() => {
        if (modalResolveRef.current) {
          console.log('⏰ Modal timeout - auto proceeding');
          modalResolveRef.current(false);
        }
      }, 30000);
    });
  };

  const handleTimeoutYes = () => {
    console.log('✅ User clicked YES for retry');
    if (modalTimerRef.current) {
      clearTimeout(modalTimerRef.current);
      modalTimerRef.current = null;
    }
    if (modalResolveRef.current) {
      modalResolveRef.current(true);
    }
  };

  const handleTimeoutNo = () => {
    console.log('❌ User clicked NO - navigating to thank you');

    if (modalTimerRef.current) {
      clearTimeout(modalTimerRef.current);
      modalTimerRef.current = null;
    }

    if (modalResolveRef.current) {
      modalResolveRef.current(false);
    }

    setShowTimeoutModal(false);

    navigate('/thank-you');
  };
  return (
    <ScreenLayout language={language}>
      <ScreenCard>
        <Heading size="lg" color="abl.blue" textAlign="center" className={language === 'ur' ? 'urdu-text' : ''}>
          {text.title}
        </Heading>
        <Text color="gray.700" textAlign="center" className={language === 'ur' ? 'urdu-text' : ''}>
          {text.instruction}
        </Text>
        <Box position="relative" w="176px" h="176px">
          <svg style={{ width: '100%', height: '100%', transform: 'rotate(-90deg)' }} viewBox="0 0 200 200">
            <circle cx="100" cy="100" r="90" fill="none" stroke="#E5E7EB" strokeWidth="10" />
            <circle
              cx="100"
              cy="100"
              r="90"
              fill="none"
              stroke={timerActive ? "#FF6B35" : "#E5E7EB"}
              strokeWidth="10"
              strokeDasharray={2 * Math.PI * 90}
              strokeDashoffset={2 * Math.PI * 90 * (1 - (timeLeft / 50))}
              style={{ transition: 'stroke-dashoffset 1s linear' }}
            />
          </svg>
          <Box position="absolute" inset={0} display="flex" flexDirection="column" alignItems="center" justifyContent="center">
            <Text fontSize="3xl" fontWeight="bold" color={timerActive ? "orange.500" : "gray.400"}>
              {Math.floor(timeLeft / 60)}:{(timeLeft % 60).toString().padStart(2, '0')}
            </Text>
            <Text fontSize="sm" color="gray.600" mt={1} className={language === 'ur' ? 'urdu-text' : ''}>
              {text.timeRemaining}
            </Text>
            <Text fontSize="xs" color="gray.500" mt={1}>
              State: {currentCIMState}
            </Text>
          </Box>
        </Box>
        <InnerCard w="100%">
          <Text fontWeight="medium" color="abl.blue" mb={3} className={language === 'ur' ? 'urdu-text' : ''}>
            {text.acceptedDenominations}
          </Text>
          <HStack flexWrap="wrap" gap={3}>
            {text.denominations.map((denom, i) => (
              <Tag key={i} size="md" colorScheme="orange" variant="outline" borderWidth={2}>
                {denom}
              </Tag>
            ))}
          </HStack>
        </InnerCard>

        {/* Timeout Retry Modal */}
        {showTimeoutModal && (
          <Box
            position="fixed"
            inset={0}
            display="flex"
            alignItems="center"
            justifyContent="center"
            bg="blackAlpha.700"
            zIndex={9999}
          >
            <Box
              bg="white"
              p={8}
              borderRadius="16px"
              boxShadow="2xl"
              maxW="400px"
              textAlign="center"
            >
              <Heading size="lg" mb={4} className={language === 'ur' ? 'urdu-text' : ''}>
                {text.retryPopupTitle}
              </Heading>
              <Text mb={6} className={language === 'ur' ? 'urdu-text' : ''}>
                {text.retryPopupMessage}
              </Text>
              <HStack justify="center" spacing={4}>
                <Button colorScheme="green" onClick={handleTimeoutYes} className={language === 'ur' ? 'urdu-text' : ''}>
                  {text.retryYes}
                </Button>
                <Button colorScheme="blue" onClick={handleTimeoutNo} className={language === 'ur' ? 'urdu-text' : ''}>
                  {text.retryNo}
                </Button>
              </HStack>
            </Box>
          </Box>
        )}
      </ScreenCard>
    </ScreenLayout>
  );
};

export default AddMoreCash;