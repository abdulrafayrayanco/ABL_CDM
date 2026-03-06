import React, { useState, useEffect, useRef } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { Heading, Button, ButtonGroup, Table, Thead, Tbody, Tfoot, Tr, Th, Td, Box, Spinner, Text, useToast } from '@chakra-ui/react';
import ScreenLayout from './ui/ScreenLayout';
import ScreenCard from './ui/ScreenCard';
import {
  cashInEnd,
  cancelCashIn,
  cashInRollback,
  retract,
  cashIn
} from '../services/cimService';
import { useCashSession } from '../context/CashSessionContext';

const NotesSummary = ({ language }) => {
  const navigate = useNavigate();
  const location = useLocation();
  const toast = useToast();
  const cashSession = useCashSession();
  const [isProcessing, setIsProcessing] = useState(false);
  const [operationError, setOperationError] = useState(null);
  const [showRetractTimer, setShowRetractTimer] = useState(false);
  const [retractTimeLeft, setRetractTimeLeft] = useState(30);
  const retractTimerRef = useRef(null);

  // ✅ Get data from context
  const acceptedNotes = cashSession.acceptedNotes;
  const refusedNotes = cashSession.refusedNotes;
  const totalAcceptedAmount = cashSession.totalAcceptedAmount;
  const totalRefusedAmount = cashSession.totalRefusedAmount;

  console.log('📊 NotesSummary: Context data');
  console.log('   Accepted notes:', acceptedNotes.length);
  console.log('   Refused notes:', refusedNotes.length);
  console.log('   Total accepted amount:', totalAcceptedAmount);
  console.log('   Total refused amount:', totalRefusedAmount);

  // ✅ Redirect if session has no notes
  useEffect(() => {
    if (acceptedNotes.length === 0 && refusedNotes.length === 0) {
      console.error('❌ NotesSummary: No notes in session - redirecting to /cash-insert');

      toast({
        title: 'Session Error',
        description: 'No cash deposit data. Please try again.',
        status: 'error',
        duration: 2000,
        isClosable: true
      });

      setTimeout(() => {
        navigate('/cash-insert', { replace: true });
      }, 1000);
    }
  }, [acceptedNotes.length, refusedNotes.length, navigate, toast]);

  const content = {
    en: {
      title: 'Notes Summary',
      denomination: 'Denomination',
      count: 'Count',
      total: 'Total',
      grandTotal: 'Grand Total',
      acceptedNotes: 'Accepted Notes',
      rejectedNotes: 'Rejected Notes',
      totalAmount: 'Total Amount',
      acceptedAmount: 'Accepted Amount',
      rejectedAmount: 'Rejected Amount',
      cancel: 'Cancel',
      confirm: 'Confirm',
      noNotes: 'No notes were deposited',
      invalidNotes: 'Invalid notes data received',
      addMoreCash: 'Add More Cash',
      refusedNotesTitle: 'Refused Notes',
      takeYourNotes: 'Please take your notes from the tray',
      notesWillRetract: 'Notes will be automatically retracted in:',
      autoRetractWarning: 'Please collect your notes immediately',
    },
    ur: {
      title: 'نوٹوں کا خلاصہ',
      denomination: 'نوٹ',
      count: 'تعداد',
      total: 'کل',
      grandTotal: 'مجموعی کل',
      acceptedNotes: 'قبول شدہ نوٹس',
      rejectedNotes: 'مسترد نوٹس',
      totalAmount: 'کل رقم',
      acceptedAmount: 'قبول شدہ رقم',
      rejectedAmount: 'مسترد رقم',
      cancel: 'منسوخ کریں',
      confirm: 'تصدیق کریں',
      noNotes: 'کوئی نوٹ جمع نہیں ہوا',
      invalidNotes: 'غلط نوٹ ڈیٹا موصول ہوا',
      addMoreCash: 'مزید رقم شامل کریں',
      refusedNotesTitle: 'مسترد شدہ نوٹس',
      takeYourNotes: 'براہ کرم اپنے نوٹ ٹرے سے لیں',
      notesWillRetract: 'نوٹ خود بخود واپس ہو جائیں گے:',
      autoRetractWarning: 'براہ کرم فوری طور پر اپنے نوٹ جمع کریں',
    },
  };

  const text = content[language] || content.en;

  // ✅ Build display rows from accepted notes in context (cumulative)
  const denominationMap = {};

  acceptedNotes.forEach(note => {
    if (!note || !note.denomination || !note.count) return;

    denominationMap[note.denomination] =
      (denominationMap[note.denomination] || 0) + Number(note.count);
  });

  const displayRows = Object.entries(denominationMap).map(
    ([denomination, count]) => ({
      denomination: Number(denomination),
      count,
      total: Number(denomination) * count,
    })
  );

  console.log('📊 Display rows:', displayRows);
  const grandTotal = totalAcceptedAmount;

  // Check if context has accepted notes
  const hasAcceptedNotes = acceptedNotes.length > 0;

  const handleConfirm = () => {
    console.log('🎬 NotesSummary: Confirm button clicked');

    // ✅ Validation: Ensure valid data exists
    if (!displayRows || displayRows.length === 0) {
      console.error('❌ NotesSummary: No valid notes to confirm');
      toast({
        title: 'No Notes Deposited',
        description: 'Cannot confirm without valid deposit data',
        status: 'error',
        duration: 3000
      });
      return;
    }

    setIsProcessing(true);
    setOperationError(null);
    console.log('🎯 NotesSummary: Calling cashInEnd()...');
    console.log("Accepted amount:", totalAcceptedAmount);
    cashInEnd()
      .then(() => {
        console.log('✅ NotesSummary: cashInEnd completed successfully');
        // ✅ Commit session after successful cashInEnd
        cashSession.commitSession();
        console.log('✨ NotesSummary: Session committed');
        toast({ title: 'Transaction Completed', status: 'success', duration: 2000 });
        console.log('🔄 NotesSummary: Resetting session');
        cashSession.resetSession();
        console.log('📄 NotesSummary: Navigating to transaction-receipt...');
        setTimeout(() => navigate('/transaction-receipt'), 2000);
      })
      .catch((err) => {
        console.error('❌ NotesSummary: CashInEnd Error:', err.message);
        setOperationError(err.message);
        toast({
          title: 'Transaction Failed',
          description: err.message,
          status: 'error',
          duration: 5000
        });
        setIsProcessing(false);
      });
  };

  const handleCancel = () => {
    console.log('🎬 NotesSummary: Cancel button clicked');
    setIsProcessing(true);
    setOperationError(null);
    console.log('🎯 NotesSummary: Calling cashInRollback()...');

    cashInRollback()
      .then(() => {
        console.log('✅ NotesSummary: Rollback completed successfully');
        cashSession.rollbackSession();
        console.log('↩️ NotesSummary: Session rolled back');

        // Start retract timer after rollback
        startRetractTimer();

        toast({
          title: 'Transaction Cancelled',
          description: text.takeYourNotes,
          status: 'warning',
          duration: 5000
        });
        setIsProcessing(false);
      })
      .catch((err) => {
        console.error('❌ NotesSummary: Rollback Error:', err.message);
        setOperationError(err.message);
        toast({
          title: 'Cancellation Error',
          description: err.message,
          status: 'error',
          duration: 5000
        });
        setIsProcessing(false);
      });
  };

  const handleAddMoreCash = () => {
    console.log('🔄 NotesSummary: Navigating to AddMoreCash screen');
    navigate('/add-more-cash');
  };

  // Auto-retract timer functions
  const startRetractTimer = () => {
    console.log('⏰ Starting 30-second retract timer');
    setShowRetractTimer(true);
    setRetractTimeLeft(30);

    retractTimerRef.current = setInterval(() => {
      setRetractTimeLeft(prev => {
        if (prev <= 1) {
          handleAutoRetract();
          return 0;
        }
        return prev - 1;
      });
    }, 3000);
  };

  const stopRetractTimer = () => {
    if (retractTimerRef.current) {
      clearInterval(retractTimerRef.current);
      retractTimerRef.current = null;
    }
    setShowRetractTimer(false);
  };

  const handleAutoRetract = async () => {
    console.log('🔙 Auto-retracting notes after timeout');
    stopRetractTimer();

    try {
      await retract(1); // Retract from area 1 (output tray)
      console.log('✅ Notes auto-retracted successfully');
      toast({
        title: 'Notes Retracted',
        description: 'Notes have been automatically retracted by the machine',
        status: 'info',
        duration: 3000
      });
    } catch (err) {
      console.error('❌ Auto-retract failed:', err.message); ``
      toast({
        title: 'Retract Failed',
        description: 'Failed to retract notes automatically',
        status: 'error',
        duration: 3000
      });
    } finally {
      // Navigate to thank-you regardless of retract success/failure
      setTimeout(() => navigate('/thank-you', { replace: true }), 2000);
    }
  };

  const handleNotesCollected = () => {
    console.log('✅ User confirmed notes collected');
    stopRetractTimer();
    navigate('/thank-you', { replace: true });
  };

  // Cleanup timer on unmount
  useEffect(() => {
    return () => {
      stopRetractTimer();
    };
  }, []);

  return (
    <ScreenLayout language={language}>
      <ScreenCard wide>
        <Heading size="lg" color="abl.blue" textAlign="center" className={language === 'ur' ? 'urdu-text' : ''}>
          {text.title}
        </Heading>

        {/* ✅ Notes Summary Display */}
        <Box bg="blue.50" p={4} borderRadius="8px" border="1px solid" borderColor="blue.200" mb={4}>
          <Text fontSize="lg" fontWeight="bold" color="abl.blue" mb={2} className={language === 'ur' ? 'urdu-text' : ''}>
            {text.totalAmount}: PKR {totalAcceptedAmount.toLocaleString()}
          </Text>

          {totalRefusedAmount > 0 && (
            <Box bg="red.50" p={3} borderRadius="8px" mt={2} border="1px solid" borderColor="red.200">
              <Text color="red.600" className={language === 'ur' ? 'urdu-text' : ''}>
                Refused Amount: PKR {totalRefusedAmount.toLocaleString()}
              </Text>
            </Box>
          )}
        </Box>

        {/* ✅ Error Display */}
        {operationError && (
          <Box bg="red.50" p={3} borderRadius="8px" border="1px solid" borderColor="red.300" mb={4}>
            <Text color="red.700" fontSize="sm" fontWeight="bold">
              ❌ {operationError}
            </Text>
          </Box>
        )}

        {/* ✅ Empty Notes Warning */}
        {displayRows.length === 0 && totalAcceptedAmount === 0 && (
          <Box bg="yellow.50" p={3} borderRadius="8px" border="1px solid" borderColor="yellow.300" mb={4}>
            <Text color="yellow.700" fontSize="sm" fontWeight="bold" className={language === 'ur' ? 'urdu-text' : ''}>
              ⚠️ {text.noNotes}
            </Text>
          </Box>
        )}

        {/* ✅ Notes Table */}
        {displayRows.length > 0 && (
          <Box w="100%" overflow="hidden" borderRadius="12px" border="1px solid" borderColor="gray.200" mb={4}>
            <Table size="sm">
              <Thead bg="abl.blue">
                <Tr>
                  <Th color="white" textAlign="center" className={language === 'ur' ? 'urdu-text' : ''}>{text.denomination}</Th>
                  <Th color="white" textAlign="center" className={language === 'ur' ? 'urdu-text' : ''}>{text.count}</Th>
                  <Th color="white" textAlign="center" className={language === 'ur' ? 'urdu-text' : ''}>{text.total}</Th>
                </Tr>
              </Thead>
              <Tbody>
                {displayRows.map((row, index) => (
                  <Tr key={index}>
                    <Td textAlign="center">PKR {row.denomination}</Td>
                    <Td textAlign="center">{row.count}</Td>
                    <Td textAlign="center">PKR {row.total.toLocaleString()}</Td>
                  </Tr>
                ))}
              </Tbody>
              <Tfoot>
                <Tr bg="gray.50">
                  <Th textAlign="center" className={language === 'ur' ? 'urdu-text' : ''}>{text.grandTotal}</Th>
                  <Th textAlign="center"></Th>
                  <Th textAlign="center">PKR {grandTotal.toLocaleString()}</Th>
                </Tr>
              </Tfoot>
            </Table>
          </Box>
        )}

        {/* ✅ Action Buttons */}
        {!showRetractTimer && (
          <ButtonGroup w="100%" spacing={4}>
            <Button
              flex={1}
              h="48px"
              variant="ablOutline"
              onClick={handleCancel}
              isDisabled={isProcessing}
              className={language === 'ur' ? 'urdu-text' : ''}
            >
              {isProcessing ? <Spinner size="sm" /> : text.cancel}
            </Button>
            <Button
              flex={1}
              h="48px"
              variant="ablSecondary"
              onClick={handleAddMoreCash}
              isDisabled={isProcessing}
              className={language === 'ur' ? 'urdu-text' : ''}
            >
              {text.addMoreCash}
            </Button>
            <Button
              flex={1}
              h="48px"
              variant="ablPrimary"
              onClick={handleConfirm}
              isDisabled={isProcessing || displayRows.length === 0}
              className={language === 'ur' ? 'urdu-text' : ''}
            >
              {isProcessing ? <Spinner size="sm" /> : text.confirm}
            </Button>
          </ButtonGroup>
        )}

        {/* Retract Timer Display */}
        {showRetractTimer && (
          <Box bg="orange.50" p={6} borderRadius="12px" border="2px solid" borderColor="orange.300" textAlign="center">
            <Heading size="md" color="orange.600" mb={3} className={language === 'ur' ? 'urdu-text' : ''}>
              ⚠️ {text.autoRetractWarning}
            </Heading>
            <Text fontSize="lg" mb={4} className={language === 'ur' ? 'urdu-text' : ''}>
              {text.notesWillRetract}
            </Text>
            <Box position="relative" w="120px" h="120px" mx="auto" mb={4}>
              <svg style={{ width: '100%', height: '100%', transform: 'rotate(-90deg)' }} viewBox="0 0 200 200">
                <circle cx="100" cy="100" r="90" fill="none" stroke="#FED7AA" strokeWidth="10" />
                <circle
                  cx="100"
                  cy="100"
                  r="90"
                  fill="none"
                  stroke="#EA580C"
                  strokeWidth="10"
                  strokeDasharray={2 * Math.PI * 90}
                  strokeDashoffset={2 * Math.PI * 90 * (1 - (retractTimeLeft / 30))}
                  style={{ transition: 'stroke-dashoffset 1s linear' }}
                />
              </svg>
              <Box position="absolute" inset={0} display="flex" flexDirection="column" alignItems="center" justifyContent="center">
                <Text fontSize="2xl" fontWeight="bold" color="orange.600">
                  {retractTimeLeft}
                </Text>
                <Text fontSize="sm" color="orange.500">
                  seconds
                </Text>
              </Box>
            </Box>
            <Button
              colorScheme="green"
              size="lg"
              onClick={handleNotesCollected}
              className={language === 'ur' ? 'urdu-text' : ''}
            >
              I've Collected My Notes
            </Button>
          </Box>
        )}
      </ScreenCard>
    </ScreenLayout>
  );
};

export default NotesSummary;