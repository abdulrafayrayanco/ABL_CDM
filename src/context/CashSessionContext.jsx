import React, { createContext, useContext, useState, useCallback } from 'react';

const CashSessionContext = createContext(undefined);

export const CashSessionProvider = ({ children }) => {
  const [sessionState, setSessionState] = useState({
    sessionActive: false,
    isCashInStarted: false,
    acceptedNotes: [],
    refusedNotes: [],
    totalAcceptedAmount: 0,
    totalRefusedAmount: 0,
  });

  // ================= START SESSION =================
  const startSession = useCallback(() => {
    console.log('🎬 Starting new cash session');
    setSessionState({
      sessionActive: true,
      isCashInStarted: false,
      acceptedNotes: [],
      refusedNotes: [],
      totalAcceptedAmount: 0,
      totalRefusedAmount: 0,
    });
  }, []);

  // ================= CASH IN STARTED =================
  const setCashInStarted = useCallback(() => {
    setSessionState(prev => ({
      ...prev,
      isCashInStarted: true,
    }));
  }, []);

  // ================= SET ACCEPTED NOTES =================
  const setAcceptedNotes = useCallback((notes) => {
    setSessionState(prev => ({
      ...prev,
      acceptedNotes: notes,
      totalAcceptedAmount: notes.reduce((sum, n) => sum + n.total, 0)
    }));
  }, []);

  // ================= SET REFUSED NOTES =================
  const setRefusedNotes = useCallback((notes) => {
    setSessionState(prev => ({
      ...prev,
      refusedNotes: notes,
      totalRefusedAmount: notes.reduce((sum, n) => sum + n.total, 0)
    }));
  }, []);

  // ================= ADD NOTES (CUMULATIVE) =================
const addNotes = useCallback((noteList) => {
  if (!Array.isArray(noteList)) return;

  const newAcceptedNotes = [];
  const newRefusedNotes = [];

  noteList.forEach(note => {
    const denomination = Number(note.m_denomination);
    const count = Number(note.m_count);
    const type = Number(note.m_NoteType);

    if (!denomination || !count) return;

    const total = denomination * count;

    // 0,2 = accepted, 1,3 = rejected
    if (type === 0 || type === 2) {
      newAcceptedNotes.push({
        denomination,
        count,
        total,
      });
    }

    if (type === 1 || type === 3) {
      newRefusedNotes.push({
        denomination,
        count,
        total,
      });
    }
  });

  setSessionState(prevState => {
    const updatedAcceptedNotes = [...prevState.acceptedNotes, ...newAcceptedNotes];
    const updatedRefusedNotes = [...prevState.refusedNotes, ...newRefusedNotes];
    
    return {
      ...prevState,
      acceptedNotes: updatedAcceptedNotes,
      refusedNotes: updatedRefusedNotes,
      totalAcceptedAmount: updatedAcceptedNotes.reduce(
        (sum, n) => sum + n.total,
        0
      ),
      totalRefusedAmount: updatedRefusedNotes.reduce(
        (sum, n) => sum + n.total,
        0
      ),
    };
  });

}, []);

  // ================= COMMIT =================
  const commitSession = useCallback(() => {
    console.log(
      '✅ Session committed. Final Amount:',
      sessionState.totalAcceptedAmount
    );
  }, [sessionState.totalAcceptedAmount]);

  // ================= ROLLBACK =================
  const rollbackSession = useCallback(() => {
    setSessionState({
      sessionActive: false,
      isCashInStarted: false,
      acceptedNotes: [],
      refusedNotes: [],
      totalAcceptedAmount: 0,
      totalRefusedAmount: 0,
    });
  }, []);

  // ================= RESET =================
  const resetSession = useCallback(() => {
    setSessionState({
      sessionActive: false,
      isCashInStarted: false,
      acceptedNotes: [],
      refusedNotes: [],
      totalAcceptedAmount: 0,
      totalRefusedAmount: 0,
    });
  }, []);

  const value = {
    ...sessionState,
    startSession,
    setCashInStarted,
    setAcceptedNotes,
    setRefusedNotes,
    addNotes,
    commitSession,
    rollbackSession,
    resetSession,
  };

  return (
    <CashSessionContext.Provider value={value}>
      {children}
    </CashSessionContext.Provider>
  );
};

// ================= CUSTOM HOOK =================
export const useCashSession = () => {
  const context = useContext(CashSessionContext);
  if (!context) {
    throw new Error('useCashSession must be used within CashSessionProvider');
  }
  return context;
};