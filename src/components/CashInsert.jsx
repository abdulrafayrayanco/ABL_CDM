import React, { useState, useEffect, useRef } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { Heading, Text, Box, HStack, Tag, useToast, Button, Modal, ModalOverlay, ModalContent, ModalHeader, ModalBody, ModalFooter } from '@chakra-ui/react';
import ScreenLayout from './ui/ScreenLayout';
import ScreenCard from './ui/ScreenCard';
import InnerCard from './ui/InnerCard';
import {
  initializeCIM,
  getInfo,
  cashInStart,
  handleCashInWithRetries,
  reset,
  cancelCashIn,
  cashInEnd,
  cashInRollback,
  getCIMState
} from '../services/cimService';
import { useCashSession } from '../context/CashSessionContext';

const CashInsert = ({ language }) => {
  const navigate = useNavigate();
  const location = useLocation();
  const toast = useToast();
  const cashSession = useCashSession();

  // ==================== SINGLETON SESSION GUARD ====================
  const sessionGuardRef = useRef(null);
  const isMountedRef = useRef(true);
  const hasStartedRef = useRef(false);

  // ==================== COMPONENT STATE ====================
  const [timeLeft, setTimeLeft] = useState(20);
  const [sdkReady, setSdkReady] = useState(false);
  const [depositedNotes, setDepositedNotes] = useState([]);
  const [initError, setInitError] = useState(null);
  const [retryCount, setRetryCount] = useState(0);
  const [isRetrying, setIsRetrying] = useState(false);
  const [timerActive, setTimerActive] = useState(false);
  const [showTimeoutModal, setShowTimeoutModal] = useState(false);
  const [hasNavigated, setHasNavigated] = useState(false);
  const [currentCIMState, setCurrentCIMState] = useState('IDLE');
  const [operationInProgress, setOperationInProgress] = useState(false);

  // ==================== TIMER REFS ====================
  const timerIntervalRef = useRef(null);
  const modalTimerRef = useRef(null);
  const modalResolveRef = useRef(null);

  const content = {
    en: {
      title: 'Insert Cash',
      instruction: 'Please insert cash notes into the machine',
      timeRemaining: 'Time Remaining',
      acceptedDenominations: 'Accepted Denominations',
      denominations: ['PKR 5000', 'PKR 1000', 'PKR 500', 'PKR 100', 'PKR 50'],
      deviceConnected: 'Device Connected',
      readyToAccept: 'Ready to accept cash',
      connectionError: 'Connection Error',
      connectingDevice: 'Connecting to device...',
      retryConnection: 'Retry Connection',
      resetSystem: 'Reset System',
      retryPopupTitle: 'Connection Timeout',
      retryPopupMessage: 'Would you like to try inserting cash again?',
      retryYes: 'YES, TRY AGAIN',
      retryNo: 'NO, CANCEL',
    },
    ur: {
      title: 'نقد رقم داخل کریں',
      instruction: 'براہ کرم مشین میں نقد نوٹ داخل کریں',
      timeRemaining: 'باقی وقت',
      acceptedDenominations: 'قابل قبول نوٹ',
      denominations: ['PKR 5000', 'PKR 1000', 'PKR 500', 'PKR 100', 'PKR 50'],
      deviceConnected: 'ڈیوائس سے منسلک',
      readyToAccept: 'نقد رقم قبول کرنے کے لیے تیار',
      connectionError: 'رابطہ میں خرابی',
      connectingDevice: 'ڈیوائس سے رابطہ قائم ہو رہا ہے...',
      retryConnection: 'دوبارہ کوشش کریں',
      resetSystem: 'سسٹم ری سیٹ کریں',
      retryPopupTitle: 'رابطہ ٹائم آؤٹ',
      retryPopupMessage: 'کیا آپ دوبارہ نقد رقم داخل کرنا چاہتے ہیں؟',
      retryYes: 'ہاں، دوبارہ کوشش کریں',
      retryNo: 'نہیں، منسوخ کریں',
    },
  };

  const text = content[language] || content.en;

  // ==================== MAIN FLOW CONTROLLER ====================
  useEffect(() => {
    if (!cashSession.sessionActive) {
      console.log('⛔ CashInsert: Blocked - no active session');
      return;
    }

    // Singleton session guard - prevent duplicate execution
    if (sessionGuardRef.current || hasStartedRef.current) {
      console.log('⛔ CashInsert: Session guard active - preventing duplicate execution');
      return;
    }

    sessionGuardRef.current = Date.now();
    hasStartedRef.current = true;
    isMountedRef.current = true;

    // Check if this is "Add More Cash" flow
    const isAddMoreCash = location.state?.addMoreCash;

    if (isAddMoreCash) {
      console.log('🔄 CashInsert: Add More Cash flow detected');
      startAddMoreCashFlow();
    } else {
      console.log('🎬 CashInsert: Starting fresh cash-in flow');
      startFreshFlow();
    }

    return () => {
      isMountedRef.current = false;
      clearAllTimers();
    };
  }, [cashSession.sessionActive, location.state]);

  // ==================== STATE MONITORING ====================
  useEffect(() => {
    const interval = setInterval(() => {
      const state = getCIMState();
      setCurrentCIMState(state);
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  // ==================== TIMER MANAGEMENT ====================
  const clearAllTimers = () => {
    if (timerIntervalRef.current) {
      clearInterval(timerIntervalRef.current);
      timerIntervalRef.current = null;
    }
    if (modalTimerRef.current) {
      clearTimeout(modalTimerRef.current);
      modalTimerRef.current = null;
    }
  };

  const startTimer = () => {
    if (timerIntervalRef.current) {
      clearInterval(timerIntervalRef.current);
    }

    setTimeLeft(20);
    setTimerActive(true);

    timerIntervalRef.current = setInterval(() => {
      setTimeLeft(prev => {
        if (prev <= 1) {
          clearInterval(timerIntervalRef.current);
          timerIntervalRef.current = null;
          setTimerActive(false);
          handleTimerExpiry();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
  };

  const handleTimerExpiry = async () => {
    console.log('⏰ Timer expired - cancelling cashIn to check for notes');

    try {
      setOperationInProgress(true);
      // Option 2 (Refined): Cancel scanning immediately on timeout. 
      // This will force handleCashInWithRetries to finish.
      await cancelCashIn();
      console.log('✅ Cancel command sent to hardware');
    } catch (error) {
      console.error('❌ Error during timer expiry cancel:', error.message);
    } finally {
      setOperationInProgress(false);
    }
  };

  // ==================== RETRY POPUP LOGIC ====================
  const showRetryPopup = () => {
    setShowTimeoutModal(true);

    // Auto-close popup after 30 seconds
    modalTimerRef.current = setTimeout(() => {
      if (modalResolveRef.current) {
        modalResolveRef.current(false);
      }
      handleRetryResponse(false);
    }, 30000);
  };

  const handleRetryResponse = async (shouldRetry) => {
    setShowTimeoutModal(false);
    clearTimeout(modalTimerRef.current);

    if (shouldRetry) {
      console.log('🔄 User chose to retry. Restarting cash scanning...');
      executeCashInFlow();
    } else {
      console.log('❌ User chose to cancel. Navigating to home.');
      navigate('/');
    }
  };

  // ==================== FRESH FLOW (NEW SESSION) ====================
  const startFreshFlow = async () => {
    try {
      if (!isMountedRef.current) return;

      console.log('🚀 Starting fresh cash deposit flow');

      // Step 1: Initialize CIM
      console.log('📡 Step 1: Initializing CIM...');
      await initializeCIM();
      if (!isMountedRef.current) return;

      setSdkReady(true);
      toast({ title: text.deviceConnected, status: 'success', duration: 2000 });

      // Step 2: Start cash session (ONCE per session)
      console.log('💰 Step 2: Starting cash session...');
      await cashInStart();
      if (!isMountedRef.current) return;

      toast({ title: text.readyToAccept, status: 'info', duration: 2000 });

      // Step 3: Execute cashIn with retries
      console.log('📥 Step 3: Starting cashIn with retries...');
      await executeCashInFlow();

    } catch (error) {
      console.error('❌ Fresh flow error:', error.message);
      handleFlowError(error);
    }
  };

  // ==================== ADD MORE CASH FLOW ====================
  const startAddMoreCashFlow = async () => {
    try {
      console.log('🔄 Starting Add More Cash flow');
      setSdkReady(true);

      // Execute cashIn directly (session already active)
      await executeCashInFlow();

    } catch (error) {
      console.error('❌ Add More Cash flow error:', error.message);
      handleFlowError(error);
    }
  };

  // ==================== CASH IN EXECUTION ====================
  const executeCashInFlow = async () => {
    try {
      setOperationInProgress(true);

      // Start timer after 3 seconds
      setTimeout(() => {
        if (isMountedRef.current && !hasNavigated) {
          console.log('⏰ Starting timer');
          startTimer();
        }
      }, 3000);

      // Execute cashIn with retries
      console.log('📥 Executing cashIn with retries...');
      const result = await handleCashInWithRetries(2);

      if (!isMountedRef.current) return;

      // Clear timer
      clearAllTimers();
      setTimerActive(false);

      if (result.success && result.notes && result.notes.length > 0) {
        console.log('✅ CashIn result contains notes. Navigating to summary...');
        setDepositedNotes(result.notes);

        if (!hasNavigated) {
          setHasNavigated(true);
          navigate('/cash-confirmation', {
            state: {
              depositedNotes: result.notes,
              totalAmount: result.totalAmount || 0
            }
          });
        }
      } else {
        console.log('⚠️ No notes detected or operation cancelled by timer.');
        // Show retry popup IF we have not navigated (to avoid double popups)
        if (!hasNavigated) {
          showRetryPopup();
        }
      }

    } catch (error) {
      console.error('❌ CashIn execution error:', error.message);
      clearAllTimers();
      setTimerActive(false);

      // If it was a timeout or cancel and we have not navigated yet, show popup
      if (!hasNavigated) {
        showRetryPopup();
      }
    } finally {
      setOperationInProgress(false);
    }
  };

  // ==================== ERROR HANDLER ====================
  const handleFlowError = (error) => {
    if (!isMountedRef.current) return;

    console.error('❌ Flow error:', error.message);
    setInitError(error.message);
    setSdkReady(false);
    clearAllTimers();

    toast({
      title: text.connectionError,
      description: error.message,
      status: 'error',
      duration: 5000
    });
  };

  // ==================== RETRY HANDLERS ====================
  const handleRetryConnection = async () => {
    setIsRetrying(true);
    setInitError(null);

    try {
      await reset();
      await startFreshFlow();
    } catch (error) {
      handleFlowError(error);
    } finally {
      setIsRetrying(false);
    }
  };

  const handleResetSystem = async () => {
    try {
      await reset();
      navigate('/');
    } catch (error) {
      console.error('❌ Reset error:', error.message);
      navigate('/');
    }
  };

  // ==================== RENDER ====================
  return (
    <ScreenLayout>
      <ScreenCard>
        <InnerCard>
          <Box textAlign="center" p={6}>
            <Heading size="lg" mb={4} color="abl.blue" className={language === 'ur' ? 'urdu-text' : ''}>
              {text.title}
            </Heading>

            <Text fontSize="lg" mb={6} color="gray.700" className={language === 'ur' ? 'urdu-text' : ''}>
              {text.instruction}
            </Text>

            {/* Timer Display */}
            {timerActive && (
              <Box mb={6} p={4} bg="orange.50" borderRadius="md" border="1px solid" borderColor="orange.200">
                <Text fontSize="xl" fontWeight="bold" color="abl.orange" className={language === 'ur' ? 'urdu-text' : ''}>
                  {text.timeRemaining}: {timeLeft}s
                </Text>
              </Box>
            )}

            {/* Status Display */}
            <Box mb={6}>
              {initError ? (
                <Box p={4} bg="red.50" borderRadius="md" border="1px solid" borderColor="red.200">
                  <Text color="red.600" fontWeight="bold" mb={2}>
                    {text.connectionError}
                  </Text>
                  <Text color="red.500" fontSize="sm" mb={4}>
                    {initError}
                  </Text>
                  <HStack spacing={4} justify="center">
                    <Button
                      variant="ablPrimary"
                      onClick={handleRetryConnection}
                      isLoading={isRetrying}
                      loadingText="Retrying..."
                      className={language === 'ur' ? 'urdu-text' : ''}
                    >
                      {text.retryConnection}
                    </Button>
                    <Button
                      variant="ablOutline"
                      onClick={handleResetSystem}
                      className={language === 'ur' ? 'urdu-text' : ''}
                    >
                      {text.resetSystem}
                    </Button>
                  </HStack>
                </Box>
              ) : sdkReady ? (
                <Box p={4} bg="green.50" borderRadius="md" border="1px solid" borderColor="green.200">
                  <Text color="green.600" fontWeight="bold">
                    {text.deviceConnected}
                  </Text>
                  <Text color="green.500" fontSize="sm">
                    {text.readyToAccept}
                  </Text>
                </Box>
              ) : (
                <Box p={4} bg="blue.50" borderRadius="md" border="1px solid" borderColor="blue.200">
                  <Text color="abl.blue" fontWeight="bold" className={language === 'ur' ? 'urdu-text' : ''}>
                    {text.connectingDevice}
                  </Text>
                </Box>
              )}
            </Box>

            {/* Accepted Denominations */}
            <Box>
              <Text fontSize="md" fontWeight="bold" mb={3} color="gray.700">
                {text.acceptedDenominations}
              </Text>
              <HStack spacing={2} justify="center" wrap="wrap">
                {text.denominations.map((denom, index) => (
                  <Tag key={index} colorScheme="orange" variant="outline" borderWidth={2} size="md">
                    {denom}
                  </Tag>
                ))}
              </HStack>
            </Box>

            {/* Debug Info */}
            {process.env.NODE_ENV === 'development' && (
              <Box mt={6} p={3} bg="gray.100" borderRadius="md" fontSize="sm">
                <Text>CIM State: {currentCIMState}</Text>
                <Text>Retry Count: {retryCount}</Text>
                <Text>Session Active: {cashSession.sessionActive ? 'Yes' : 'No'}</Text>
              </Box>
            )}
          </Box>
        </InnerCard>
      </ScreenCard>

      {/* Retry Modal */}
      <Modal
        isOpen={showTimeoutModal}
        onClose={() => handleRetryResponse(false)}
        closeOnOverlayClick={false}
        closeOnEsc={false}
      >
        <ModalOverlay />
        <ModalContent>
          <ModalHeader>{text.retryPopupTitle}</ModalHeader>
          <ModalBody>
            <Text>{text.retryPopupMessage}</Text>
          </ModalBody>
          <ModalFooter>
            <Button
              variant="ablPrimary"
              mr={3}
              onClick={() => handleRetryResponse(true)}
              className={language === 'ur' ? 'urdu-text' : ''}
            >
              {text.retryYes}
            </Button>
            <Button
              variant="ablOutline"
              onClick={() => handleRetryResponse(false)}
              className={language === 'ur' ? 'urdu-text' : ''}
            >
              {text.retryNo}
            </Button>
          </ModalFooter>
        </ModalContent>
      </Modal>
    </ScreenLayout>
  );
};

export default CashInsert;