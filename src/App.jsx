import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import WelcomeScreen from './components/WelcomeScreen';
import CashDepositSelection from './components/CashDepositSelection';
import DialPadCNIC from './components/DialPadCNIC';
import FingerprintPrompt from './components/FingerprintPrompt';
import FingerprintVerification from './components/FingerprintVerification';
import DialPadAccount from './components/DialPadAccount';
import TransactionDetails from './components/TransactionDetails';
import CashInsert from './components/CashInsert';
import AddMoreCash from './components/AddMoreCash';
import NotesSummary from './components/NotesSummary';
import TransactionReceipt from './components/TransactionReceipt';
import ThankYou from './components/ThankYou';
import ErrorScreen from './components/ErrorScreen';
import { initializeCIM } from './services/cimService';
import { CashSessionProvider } from './context/CashSessionContext';
import './styles/global.css';

function App() {
  const [language, setLanguage] = useState('en');

  // 🚀 Initialize SDK once at app startup
  useEffect(() => {
    console.log('🎬 App: Initializing SDK at startup (once for entire app)...');
    initializeCIM().catch((err) => {
      console.error('⚠️ App: SDK initialization failed (will retry on cash-insert route):', err.message);
    });
  }, []);

  return (
    <CashSessionProvider>
      <Router>
        <Routes>
          <Route path="/" element={<WelcomeScreen setLanguage={setLanguage} />} />
          <Route path="/cash-deposit-selection" element={<CashDepositSelection language={language} />} />
          <Route path="/dial-pad-cnic" element={<DialPadCNIC language={language} />} />
          <Route path="/fingerprint-prompt" element={<FingerprintPrompt language={language} />} />
          <Route path="/fingerprint-verification" element={<FingerprintVerification language={language} />} />
          <Route path="/dial-pad-account" element={<DialPadAccount language={language} />} />
          <Route path="/transaction-details" element={<TransactionDetails language={language} />} />
          <Route path="/cash-insert" element={<CashInsert language={language} />} />
          <Route path="/add-more-cash" element={<AddMoreCash language={language} />} />
          <Route path="/notes-summary" element={<NotesSummary language={language} />} />
          <Route path="/transaction-receipt" element={<TransactionReceipt language={language} />} />
          <Route path="/thank-you" element={<ThankYou language={language} />} />
          <Route path="/error" element={<ErrorScreen language={language} />} />
        </Routes>
      </Router>
    </CashSessionProvider>
  );
}

export default App;
