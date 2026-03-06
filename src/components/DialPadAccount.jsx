import React, { useState, useRef } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { Heading, HStack, VStack, Button, Input, Select, Box } from '@chakra-ui/react';
import { PhoneIcon, CopyIcon, EditIcon } from '@chakra-ui/icons';
import ScreenLayout from './ui/ScreenLayout';
import ScreenCard from './ui/ScreenCard';
import Keypad from './Keypad';

const DialPadAccount = ({ language }) => {
  const navigate = useNavigate();
  const location = useLocation();
  const [mode, setMode] = useState('MOBILE');
  const [value, setValue] = useState('');
  const [selectedBank, setSelectedBank] = useState('');
  
  // Get deposit type from navigation state
  const { depositType } = location.state || {};
  
  // Ref for auto-focus management
  const inputRef = useRef(null);

  const banks = [
    'Allied Bank Limited',
    'Habib Bank Limited', 
    'United Bank Limited',
    'MCB Bank Limited',
    'Meezan Bank Limited',
  ];

  const ibanPrefixes = {
    'Allied Bank Limited': 'PK93ABPA',
    'Habib Bank Limited': 'PK',
    'United Bank Limited': 'PK', 
    'MCB Bank Limited': 'PK',
    'Meezan Bank Limited': 'PK40MEZN',
  };

  const content = {
    en: {
      title: 'Enter Account Details',
      mobile: 'Mobile Number',
      iban: 'IBAN', 
      account: 'ACCT',
      placeholder: { MOBILE: '+92-XX-XXXXXXX', IBAN: 'PKXXABXXXXXXXXXXXXXXXXXX', ACCT: 'XXXXXXXXXXXX' },
      selectBank: 'Select Bank',
    },
    ur: {
      title: 'اکاؤنٹ کی تفصیلات درج کریں',
      mobile: 'موبائل نمبر',
      iban: 'آئی بی اے این',
      account: 'اکاؤنٹ', 
      placeholder: { MOBILE: '+92-XX-XXXXXXX', IBAN: 'PKXXABXXXXXXXXXXXXXXXXXX', ACCT: 'XXXXXXXXXXXX' },
      selectBank: 'بینک منتخب کریں',
    },
  };

  const text = content[language] || content.en;

  const handleKeyPress = (key) => {
    const maxLength = mode === 'MOBILE' ? 11 : mode === 'IBAN' ? 24 : 16;
    if (value.length < maxLength) {
      const newValue = value + key;
      setValue(newValue);
      
      // Auto-focus to next field when Account Number reaches required length
      if (mode === 'ACCT' && newValue.length === 16) {
        console.log('📝 Account Number complete, auto-focusing to next field');
        // No next field in this form, keep focus here
      } else if (mode === 'MOBILE' && newValue.length === 11) {
        console.log('📝 Mobile Number complete, auto-focusing to next field');
        // No next field in this form, keep focus here
      } else if (mode === 'IBAN' && newValue.length === 24) {
        console.log('📝 IBAN complete, auto-focusing to next field');
        // No next field in this form, keep focus here
      }
    }
  };

  const handleDelete = () => setValue(value.slice(0, -1));

  const handleConfirm = () => {
    if (value.length > 0) {
      // For ABL to ABL transactions, no bank selection needed
      if (depositType === 'abl-to-abl') {
        navigate('/transaction-details', { state: { mode, accountValue: value, bank: 'Allied Bank Limited', depositType } });
      } else {
        // For Non-ABL to ABL, require bank selection
        if (mode !== 'MOBILE' && !selectedBank) return;
        navigate('/transaction-details', { state: { mode, accountValue: value, bank: selectedBank, depositType } });
      }
    }
  };

  const modeButtons = [
    { key: 'MOBILE', label: text.mobile, icon: PhoneIcon },
    { key: 'IBAN', label: text.iban, icon: CopyIcon },
    { key: 'ACCT', label: text.account, icon: EditIcon },
  ];

  return (
    <ScreenLayout language={language}>
      <ScreenCard wide compact>
        <Heading size={{ base: 'sm', sm: 'md' }} color="abl.blue" textAlign="center" className={language === 'ur' ? 'urdu-text' : ''}>
          {text.title}
        </Heading>
        
        <VStack spacing={{ base: 2, sm: 4 }} w="100%" align="center">
          <Box w="100%" mt={{ base: 1, sm: 2 }}>
            <HStack align="start" spacing={{ base: 4, sm: 8 }} w="100%" justify="center" flexWrap="wrap">
              <VStack spacing={{ base: 2, sm: 4 }} align="stretch" minW={{ base: '140px', sm: '180px' }}>
                {modeButtons.map(({ key, label, icon: Icon }) => (
                  <Button
                    key={key}
                    h={{ base: '48px', sm: '60px' }}
                    w={{ base: '140px', sm: '180px' }}
                    onClick={() => { setMode(key); setValue(''); setSelectedBank(''); }}
                    variant={mode === key ? 'ablPrimary' : 'outline'}
                    borderWidth={2}
                    borderColor={mode === key ? 'transparent' : 'abl.orange'}
                    rightIcon={<Icon />}
                    className={language === 'ur' ? 'urdu-text' : ''}
                    fontSize={{ base: 'xs', sm: 'md' }}
                    borderRadius="12px"
                  >
                    {label}
                  </Button>
                ))}
              </VStack>

              <VStack spacing={{ base: 2, sm: 4 }} flex="1" align="center" w={{ base: '100%', sm: 'auto' }}>
                {/* Show bank selection only for Non-ABL to ABL transactions (except Mobile mode) */}
                {depositType !== 'abl-to-abl' && (mode === 'IBAN' || mode === 'ACCT') && (
                  <Select
                    placeholder={text.selectBank}
                    value={selectedBank}
                    onChange={(e) => {
                      const bank = e.target.value;
                      setSelectedBank(bank);
                      if (mode === 'IBAN' && bank) {
                        setValue(ibanPrefixes[bank] || '');
                      } else if (mode === 'ACCT') {
                        setValue('');
                      }
                    }}
                    bg="white"
                    borderColor="gray.300"
                    _focus={{ borderColor: 'abl.orange' }}
                    className={language === 'ur' ? 'urdu-text' : ''}
                    size={{ base: 'sm', sm: 'md' }}
                    w={{ base: '100%', sm: '420px' }}
                    fontSize={{ base: 'xs', sm: 'md' }}
                  >
                    {banks.map((bank) => (
                      <option key={bank} value={bank}>{bank}</option>
                    ))}
                  </Select>
                )}

                <Input
                  ref={inputRef}
                  w={{ base: '100%', sm: '420px' }}
                  value={value}
                  placeholder={text.placeholder[mode]}
                  onFocus={() => setActiveField('input')}
                  onChange={(e) => {
                    const newValue = e.target.value;
                    setValue(newValue);
                    
                    // Auto-focus to next field when Account Number reaches required length
                    if (mode === 'ACCT' && newValue.length === 16) {
                      console.log('📝 Account Number complete via onChange, no next field to focus');
                      // No next field, keep focus here
                    } else if (mode === 'MOBILE' && newValue.length === 11) {
                      console.log('📝 Mobile Number complete via onChange, no next field to focus');
                      // No next field, keep focus here
                    } else if (mode === 'IBAN' && newValue.length === 24) {
                      console.log('📝 IBAN complete via onChange, no next field to focus');
                      // No next field, keep focus here
                    }
                  }}
                  readOnly
                  textAlign="center"
                  borderWidth={2}
                  borderColor="abl.orange"
                  size={{ base: 'md', sm: 'lg' }}
                  fontSize={{ base: 'sm', sm: 'md' }}
                />

                <Box mt={{ base: 1, sm: 2 }}>
                  <Keypad onKeyPress={handleKeyPress} onDelete={handleDelete} onConfirm={handleConfirm} language={language} />
                </Box>
              </VStack>
            </HStack>
          </Box>
        </VStack>
      </ScreenCard>
    </ScreenLayout>
  );
};

export default DialPadAccount;