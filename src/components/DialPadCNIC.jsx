import React, { useState, useRef } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { Heading, VStack, FormControl, FormLabel, Input, Box } from '@chakra-ui/react';
import ScreenLayout from './ui/ScreenLayout';
import ScreenCard from './ui/ScreenCard';
import Keypad from './Keypad';

const DialPadCNIC = ({ language }) => {
  const navigate = useNavigate();
  const location = useLocation();
  const [cnic, setCnic] = useState('');
  const [number, setNumber] = useState('');
  const [activeField, setActiveField] = useState('cnic');
  
  // Get deposit type from navigation state
  const { depositType } = location.state || {};
  
  // Refs for auto-focus management
  const cnicRef = useRef(null);
  const numberRef = useRef(null);

  const content = {
    en: {
      title: 'Enter Your Details',
      cnicLabel: 'CNIC Number',
      numberLabel: 'Mobile Number',
      cnicPlaceholder: '00000-0000000-0',
      numberPlaceholder: '03XX-XXXXXXX',
    },
    ur: {
      title: 'اپنی تفصیلات درج کریں',
      cnicLabel: 'شناختی کارڈ نمبر',
      numberLabel: 'موبائل نمبر',
      cnicPlaceholder: '00000-0000000-0',
      numberPlaceholder: '03XX-XXXXXXX',
    },
  };

  const text = content[language] || content.en;

  const handleKeyPress = (key) => {
    if (activeField === 'cnic' && cnic.length < 13) {
      const newCnic = cnic + key;
      setCnic(newCnic);
      
      // Auto-focus to Phone Number field when CNIC reaches required length (13 digits)
      if (newCnic.length === 13) {
        console.log('📝 CNIC complete, setting active field and focusing to Phone Number');
        setActiveField('number'); // Update active field first
        setTimeout(() => numberRef.current?.focus(), 0); // Then focus
      }
    }
    else if (activeField === 'number' && number.length < 11) {
      const newNumber = number + key;
      setNumber(newNumber);
      
      // Auto-focus to next field when Phone Number reaches required length (11 digits)
      if (newNumber.length === 11) {
        console.log('📝 Phone Number complete, no next field to focus');
        // No next field in this form, so just keep focus here
      }
    }
  };

  const handleDelete = () => {
    if (activeField === 'cnic') setCnic(cnic.slice(0, -1));
    else setNumber(number.slice(0, -1));
  };

  const handleConfirm = () => {
    if (cnic.length === 13 && number.length === 11) {
      navigate('/fingerprint-prompt', { state: { cnic, number, depositType } });
    }
  };

  return (
    <ScreenLayout language={language}>
      <ScreenCard compact>
        <Heading size={{ base: 'sm', sm: 'md' }} color="abl.blue" textAlign="center" className={language === 'ur' ? 'urdu-text' : ''}>
          {text.title}
        </Heading>
        <VStack w="100%" spacing={{ base: 2, sm: 3 }} align="stretch" maxW={{ base: '100%', sm: '300px' }} mx="auto" px={{ base: 3, sm: 0 }}>
          <FormControl>
            <FormLabel color="abl.blue" mb={{ base: 0.5, sm: 1 }} fontSize={{ base: 'xs', sm: 'sm' }} className={language === 'ur' ? 'urdu-text' : ''}>
              {text.cnicLabel}
            </FormLabel>
            <Input
              ref={cnicRef}
              value={cnic}
              placeholder={text.cnicPlaceholder}
              onFocus={() => setActiveField('cnic')}
              onChange={(e) => {
                const newValue = e.target.value;
                setCnic(newValue);
                
                // Auto-focus to Phone Number when CNIC reaches 13 digits
                if (newValue.length === 13) {
                  console.log('📝 CNIC complete via onChange, setting active field and focusing to Phone Number');
                  setActiveField('number'); // Update active field first
                  setTimeout(() => numberRef.current?.focus(), 0); // Then focus
                }
              }}
              readOnly
              textAlign="center"
              borderWidth={2}
              borderColor={activeField === 'cnic' ? 'abl.orange' : 'gray.200'}
              _focus={{ borderColor: 'abl.orange', outline: 'none' }}
              aria-label={text.cnicLabel}
              size={{ base: 'sm', sm: 'md' }}
              fontSize={{ base: 'sm', sm: 'md' }}
            />
          </FormControl>
          <FormControl>
            <FormLabel color="abl.blue" mb={{ base: 0.5, sm: 1 }} fontSize={{ base: 'xs', sm: 'sm' }} className={language === 'ur' ? 'urdu-text' : ''}>
              {text.numberLabel}
            </FormLabel>
            <Input
              ref={numberRef}
              value={number}
              placeholder={text.numberPlaceholder}
              onFocus={() => setActiveField('number')}
              onChange={(e) => {
                const newValue = e.target.value;
                setNumber(newValue);
                
                // Auto-focus to next field when Phone Number reaches 11 digits
                if (newValue.length === 11) {
                  console.log('📝 Phone Number complete via onChange, no next field to focus');
                  // No next field in this form, keep focus here
                }
              }}
              readOnly
              textAlign="center"
              borderWidth={2}
              borderColor={activeField === 'number' ? 'abl.orange' : 'gray.200'}
              _focus={{ borderColor: 'abl.orange', outline: 'none' }}
              aria-label={text.numberLabel}
              size={{ base: 'sm', sm: 'md' }}
              fontSize={{ base: 'sm', sm: 'md' }}
            />
          </FormControl>
        </VStack>
        <Box mt={{ base: 2, sm: 4 }}>
          <Keypad onKeyPress={handleKeyPress} onDelete={handleDelete} onConfirm={handleConfirm} language={language} />
        </Box>
      </ScreenCard>
    </ScreenLayout>
  );
};

export default DialPadCNIC;
