/**
 * 🏗️ PRODUCTION-GRADE CIM STATE MACHINE WITH SINGLETON PATTERN
 * 
 * CIM States:
 *   UNINITIALIZED - Initial state, no SDK connection
 *   INITIALIZING  - SDK is connecting to WebSocket
 *   READY         - Device ready, no cash session
 *   CASH_SESSION_ACTIVE - cashInStart() called, ready for cashIn()
 *   CASH_IN_PROGRESS - cashIn() is running
 *   CASH_IN_COMPLETE - cashIn() completed, awaiting cashInEnd/rollback
 *   ERROR         - Error state, requires reset
 */

// ==================== ATM CASH DEPOSIT STATE MACHINE ====================
const CIM_STATE = {
  IDLE: 'IDLE',
  INITIALIZING: 'INITIALIZING',
  SESSION_ACTIVE: 'SESSION_ACTIVE',
  CASHIN_START_EXECUTED_ONCE: 'CASHIN_START_EXECUTED_ONCE',
  WAITING_FOR_NOTE_INSERTION: 'WAITING_FOR_NOTE_INSERTION',
  ACCEPTING_NOTES: 'ACCEPTING_NOTES',
  RETRY_WAITING: 'RETRY_WAITING',
  ROLLBACK_PENDING: 'ROLLBACK_PENDING',
  SESSION_COMPLETED: 'SESSION_COMPLETED',
  ERROR_STATE: 'ERROR_STATE'
};

// ==================== INTERNAL STATE ====================
let sdkInstance = null;
let cimDevice = null;
let currentState = CIM_STATE.IDLE;
let operationInProgress = false;
let getInfoCalled = false;
let initializationPromise = null;
let cashSessionStarted = false;
let operationQueue = [];
let isProcessingQueue = false;
let sessionGuard = null;
let lastOperationTime = 0;
const MIN_OPERATION_DELAY = 1500; // 1.5 seconds between SDK calls
let asyncLock = false;

// ==================== HELPER FUNCTIONS ====================

/** 📊 Log state transitions */
const logStateTransition = (newState, reason = '') => {
  const now = new Date().toLocaleTimeString('en-US', { hour12: false });
  const emoji = {
    [CIM_STATE.UNINITIALIZED]: '🔌',
    [CIM_STATE.INITIALIZING]: '⏳',
    [CIM_STATE.READY]: '✅',
    [CIM_STATE.CASH_SESSION_ACTIVE]: '💰',
    [CIM_STATE.CASH_IN_PROGRESS]: '📅',
    [CIM_STATE.CASH_IN_COMPLETE]: '✓',
    [CIM_STATE.ERROR]: '❌',
  }[newState] || '❓';

  console.log(
    `${emoji} [${now}] CIM STATE: ${currentState} → ${newState}${reason ? ` (${reason})` : ''}`
  );
  currentState = newState;
};

/** 🔒 Async lock protection for SDK operations */
const withAsyncLock = async (operationName, operationFn) => {
  if (asyncLock) {
    throw new Error(`Operation ${operationName} blocked - another operation in progress`);
  }

  asyncLock = true;
  try {
    // Enforce minimum delay between operations
    const timeSinceLastOp = Date.now() - lastOperationTime;
    if (timeSinceLastOp < MIN_OPERATION_DELAY) {
      const waitTime = MIN_OPERATION_DELAY - timeSinceLastOp;
      console.log(`⏱️ Waiting ${waitTime}ms before ${operationName}`);
      await new Promise(resolve => setTimeout(resolve, waitTime));
    }

    console.log(`🔄 Executing ${operationName} with async lock`);
    const result = await operationFn();
    lastOperationTime = Date.now();
    return result;
  } finally {
    asyncLock = false;
  }
};

/** 🔒 Operation queue to prevent overlapping calls */
const queueOperation = async (operationName, operationFn) => {
  return new Promise((resolve, reject) => {
    operationQueue.push({ operationName, operationFn, resolve, reject });
    processQueue();
  });
};

const processQueue = async () => {
  if (isProcessingQueue || operationQueue.length === 0) return;

  isProcessingQueue = true;

  while (operationQueue.length > 0) {
    const { operationName, operationFn, resolve, reject } = operationQueue.shift();

    try {
      const result = await withAsyncLock(operationName, operationFn);
      resolve(result);
    } catch (error) {
      console.error(`❌ Queued operation failed: ${operationName}`, error.message);
      reject(error);
    }
  }

  isProcessingQueue = false;
};

/** ⏱️ Helper: Timeout wrapper */
const withTimeout = (promise, timeoutMs = 30000, operationName = 'Operation') => {
  return Promise.race([
    promise,
    new Promise((_, reject) =>
      setTimeout(() => reject(new Error(`${operationName} timeout (${timeoutMs}ms)`)), timeoutMs)
    )
  ]);
};

// ==================== INITIALIZATION FLOW ====================

/**
 * 🚀 Initialize CIM Service (idempotent - can be called multiple times safely)
 * 
 * Flow:
 *   1. Check if already initialized → return immediately
 *   2. Load SDK
 *   3. Open WebSocket connection
 *   4. Call getInfo() ONCE to verify device
 *   5. Mark device READY
 */
export const initializeCIM = async () => {
  // ✅ IDEMPOTENT: If already initializing, return the same promise
  if (initializationPromise) {
    console.log('⏳ Initialization already in progress, returning existing promise...');
    return initializationPromise;
  }

  // ✅ IDEMPOTENT: If already ready, return immediately
  if (currentState === CIM_STATE.SESSION_ACTIVE || currentState === CIM_STATE.CASHIN_START_EXECUTED_ONCE) {
    console.log('✅ CIM Already READY, skipping initialization');
    return true;
  }

  // Start initialization
  initializationPromise = performInitialization();

  try {
    const result = await initializationPromise;
    return result;
  } finally {
    initializationPromise = null;
  }
};

/**
 * 🔧 Actual initialization logic
 */
const performInitialization = async () => {
  try {
    logStateTransition(CIM_STATE.INITIALIZING, 'Starting initialization');

    // Step 1: Check SDK availability
    if (typeof window.ECatSdk === 'undefined') {
      logStateTransition(CIM_STATE.ERROR, 'SDK not loaded');
      throw new Error('SDK not loaded - ensure ecat-sdk-1.3.0.js is loaded in HTML');
    }

    // Step 2: Create SDK instance
    try {
      sdkInstance = new window.ECatSdk().createNew();
      console.log('✅ SDK instance created');
    } catch (error) {
      logStateTransition(CIM_STATE.ERROR, 'Failed to create SDK instance');
      throw new Error('Failed to create SDK instance: ' + error.message);
    }

    // Step 3: Open WebSocket connection
    const connectionResult = await new Promise((resolve, reject) => {
      const timeout = setTimeout(() => {
        logStateTransition(CIM_STATE.ERROR, 'Connection timeout');
        cleanupSDK();
        reject(new Error('WebSocket connection timeout'));
      }, 60000);

      sdkInstance.open((status) => {
        clearTimeout(timeout);
        if (status) {
          resolve(true);
        } else {
          logStateTransition(CIM_STATE.ERROR, 'Connection failed');
          cleanupSDK();
          reject(new Error('WebSocket connection failed'));
        }
      });
    });

    // Step 4: Get device reference
    if (!sdkInstance.deviceManager?.cim) {
      logStateTransition(CIM_STATE.ERROR, 'CIM device not available');
      cleanupSDK();
      throw new Error('Failed to access CIM device');
    }

    cimDevice = sdkInstance.deviceManager.cim;

    // Step 5: Verify device with getInfo
    await callGetInfo();
    getInfoCalled = true;

    // Mark as SESSION_ACTIVE
    logStateTransition(CIM_STATE.SESSION_ACTIVE, 'Device ready for operations');
    return true;

  } catch (error) {
    logStateTransition(CIM_STATE.ERROR_STATE, error.message);
    cleanupSDK();
    throw error;
  }
};

/**
 * 🧹 Cleanup SDK resources
 */
const cleanupSDK = () => {
  try {
    if (sdkInstance) {
      try {
        sdkInstance.close();
      } catch (e) {
        console.warn('⚠️ Error closing SDK:', e.message);
      }
    }
  } finally {
    sdkInstance = null;
    cimDevice = null;
    getInfoCalled = false;
  }
};

// ==================== DEVICE INFO ====================

/**
 * 📋 Get device info (called ONCE during initialization)
 */
const callGetInfo = () => {
  return new Promise((resolve, reject) => {
    try {
      if (!cimDevice) {
        return reject(new Error('CIM device not available'));
      }

      if (typeof cimDevice.devGetInfo !== 'function') {
        return reject(new Error('devGetInfo method not available on device'));
      }

      console.log('📡 getInfo() - Requesting device information...');

      console.log('📡 callGetInfo() - Updating device status before requesting info...');

      const timeout = setTimeout(() => {
        console.error('❌ callGetInfo timeout');
        reject(new Error('callGetInfo timeout (60s)'));
      }, 60000);

      // FIX: Call devUpdateStatus before devGetInfo per SDK requirements
      if (typeof cimDevice.devUpdateStatus === 'function') {
        cimDevice.devUpdateStatus((updateResult) => {
          console.log('🔄 devUpdateStatus response received:', updateResult);

          // Proceed to devGetInfo regardless of exact update success, but log it
          cimDevice.devGetInfo((result) => {
            clearTimeout(timeout);
            handleGetInfoResponse(result, resolve, reject);
          });
        });
      } else {
        // Fallback if devUpdateStatus is somehow missing
        console.warn('⚠️ devUpdateStatus method not available on device, calling devGetInfo directly');
        cimDevice.devGetInfo((result) => {
          clearTimeout(timeout);
          handleGetInfoResponse(result, resolve, reject);
        });
      }

      // Helper function to process the devGetInfo callback
      const handleGetInfoResponse = (result, resolve, reject) => {
        clearTimeout(timeout);
        console.log('✅ getInfo() response received:', result);

        if (!result || typeof result !== 'object') {
          console.error('❌ Invalid result from devGetInfo:', result);
          return reject(new Error('Invalid response from device'));
        }

        // Accept both legacy SDK shape { result: 0, ... }
        // and newer shape { success: true, data: {...} }
        if (result.result === 0 || result.success === true) {
          // Normalize to legacy-like shape for callers
          const normalized = result.result === 0 ? result : { result: 0, data: result.data || result };
          return resolve(normalized);
        }

        // If device returned a data object without explicit flags, treat as success
        if (result.data && typeof result.data === 'object') {
          console.warn('⚠️ getInfo returned unexpected shape, treating as success with data');
          return resolve({ result: 0, data: result.data });
        }

        console.error('❌ getInfo returned failure:', result);
        reject(new Error(`GetInfo failed with result code: ${result.result ?? 'unknown'}`));
      };
    } catch (error) {
      console.error('❌ getInfo exception:', error.message);
      reject(new Error('getInfo exception: ' + error.message));
    }
  });
};

/**
 * 📋 Get device info (exported, calls internal version if already called)
 */
export const getInfo = async () => {
  // ✅ SAFETY: Re-calling getInfo after initialization just returns success
  if (currentState === CIM_STATE.SESSION_ACTIVE && getInfoCalled) {
    console.log('ℹ️ getInfo already called during initialization, device is READY');
    return { result: 0, message: 'Device already READY' };
  }

  // ✅ SAFETY: If not ready, try initialization first
  if (currentState === CIM_STATE.IDLE) {
    console.log('⏳ Device not ready, initializing...');
    await initializeCIM();
  }

  if (currentState !== CIM_STATE.SESSION_ACTIVE) {
    throw new Error('Device not READY - initialization may have failed');
  }

  return { result: 0, message: 'Device READY' };
};


/**
 * ⏳ Wait for device ready state before executing operations
 */
const waitForDeviceReady = async (maxWaitTime = 5000) => {
  const startTime = Date.now();

  while (Date.now() - startTime < maxWaitTime) {
    if (currentState === CIM_STATE.CASHIN_START_EXECUTED_ONCE ||
      currentState === CIM_STATE.WAITING_FOR_NOTE_INSERTION ||
      currentState === CIM_STATE.SESSION_ACTIVE ||
      currentState === CIM_STATE.SESSION_COMPLETED) {
      return true;
    }

    await new Promise(resolve => setTimeout(resolve, 100));
  }

  throw new Error(`Device not ready after ${maxWaitTime}ms wait`);
};

/**
 * 🔄 Handle cashIn with retries and proper error handling
 */
export const handleCashInWithRetries = async (maxRetries = 3) => {
  let attempt = 0;

  while (attempt < maxRetries) {
    try {
      console.log(`🔄 CashIn attempt ${attempt + 1}/${maxRetries}`);

      // Wait for device ready state
      await waitForDeviceReady();

      // Execute cashIn with timeout protection
      const result = await withTimeout(cashIn(), 65000, 'cashIn');

      if (result && (result.success || result.notes)) {
        console.log(`✅ CashIn successful on attempt ${attempt + 1}`);
        return result;
      }

      throw new Error('CashIn returned invalid result');

    } catch (error) {
      attempt++;
      console.error(`❌ CashIn attempt ${attempt} failed:`, error.message);

      if (attempt >= maxRetries) {
        logStateTransition(CIM_STATE.ERROR_STATE, `CashIn failed after ${maxRetries} attempts`);
        throw new Error(`CashIn failed after ${maxRetries} attempts: ${error.message}`);
      }

      // Wait before retry
      logStateTransition(CIM_STATE.RETRY_WAITING, `Retrying in 2 seconds (attempt ${attempt})`);
      await new Promise(resolve => setTimeout(resolve, 2000));
    }
  }
};

// ==================== CASH IN OPERATIONS ====================

/**
 * 💰 Start cash deposit session (SINGLETON - called only once per session)
 */
export const cashInStart = async () => {
  return queueOperation('cashInStart', async () => {
    // Singleton session guard
    if (sessionGuard) {
      console.log('⚠️ cashInStart blocked by session guard - already executed');
      return { success: true, message: 'Session already active' };
    }

    // Prevent multiple cashInStart calls
    if (cashSessionStarted || currentState === CIM_STATE.CASHIN_START_EXECUTED_ONCE) {
      console.log('⚠️ cashInStart already called - skipping');
      return { success: true, message: 'Session already active' };
    }

    // Ensure device is ready
    if (currentState !== CIM_STATE.SESSION_ACTIVE) {
      if (currentState === CIM_STATE.IDLE) {
        await initializeCIM();
      } else {
        throw new Error(`Device not ready for cashInStart. Current state: ${currentState}`);
      }
    }

    sessionGuard = Date.now(); // Set session guard

    return new Promise((resolve, reject) => {
      const timeout = setTimeout(() => {
        reject(new Error('cashInStart timeout'));
      }, 30000);

      cimDevice.devCashInStart((result) => {
        clearTimeout(timeout);

        const isSuccess = result?.success === true || result?.result === 0 || result?.result === '0';

        if (isSuccess) {
          cashSessionStarted = true;
          logStateTransition(CIM_STATE.CASHIN_START_EXECUTED_ONCE, 'Cash session started');
          resolve(result);
        } else {
          sessionGuard = null; // Clear guard on failure
          reject(new Error('cashInStart failed'));
        }
      });
    });
  });
};

// ==================== HELPER FUNCTIONS ====================

/**
 * Format notes summary for display
 * @param {Object} summary - Notes summary object
 * @returns {string} Formatted summary string
 */
export const formatNotesSummary = (summary) => {
  if (!summary) return 'No summary available';

  let result = `Total Notes: ${summary.totalNotes}\n`;
  result += `Accepted: ${summary.acceptedCount} (Amount: ${summary.acceptedAmount})\n`;

  if (summary.rejectedCount > 0) {
    result += `Rejected: ${summary.rejectedCount} (Amount: ${summary.rejectedAmount})\n`;
  }

  if (Object.keys(summary.denominations).length > 0) {
    result += 'Accepted Denominations:\n';
    Object.entries(summary.denominations).forEach(([denom, count]) => {
      result += `  ${denom}: ${count} notes\n`;
    });
  }

  if (Object.keys(summary.rejectedDenominations).length > 0) {
    result += 'Rejected Denominations:\n';
    Object.entries(summary.rejectedDenominations).forEach(([denom, count]) => {
      result += `  ${denom}: ${count} notes\n`;
    });
  }

  return result;
};

/**
 * 💵 Accept cash notes with retry logic and device state validation
 */
export const cashIn = async () => {
  return withAsyncLock('cashIn', async () => {
    // Wait for device ready state
    await waitForDeviceReady();

    // Ensure cashInStart was called first (or we're re-entering after a completed cashIn for "Add More Cash")
    if (currentState !== CIM_STATE.CASHIN_START_EXECUTED_ONCE &&
      currentState !== CIM_STATE.WAITING_FOR_NOTE_INSERTION &&
      currentState !== CIM_STATE.SESSION_COMPLETED) {
      throw new Error(`cashIn requires cashInStart first. Current state: ${currentState}`);
    }

    logStateTransition(CIM_STATE.WAITING_FOR_NOTE_INSERTION, 'Starting cashIn operation');

    return new Promise((resolve, reject) => {
      try {
        if (!cimDevice) {
          return reject(new Error('CIM device not available'));
        }

        if (typeof cimDevice.devCashIn !== 'function') {
          return reject(new Error('devCashIn method not available on device'));
        }

        logStateTransition(CIM_STATE.ACCEPTING_NOTES, 'Accepting cash notes');
        console.log('📥 cashIn() - Waiting for cash notes...');

        // 60 second timeout for user to insert notes
        const timeout = setTimeout(() => {
          logStateTransition(CIM_STATE.RETRY_WAITING, 'cashIn timeout');
          console.error('❌ cashIn timeout');
          reject(new Error('cashIn timeout - no notes inserted within 60 seconds'));
        }, 60000);

        cimDevice.devCashIn((result) => {
          clearTimeout(timeout);
          console.log('✅ cashIn() result:', result);

          if (!result || typeof result !== 'object') {
            console.error('❌ Invalid result from devCashIn:', result);
            return reject(new Error('Invalid response from device'));
          }

          // Handle different SDK response formats:
          // Format 1: { success: boolean }
          // Format 2: { result: number, data: number } where result=0 means success
          // Format 3: Direct success with noteList

          const isSuccess =
            result.success === true ||
            (result.result === 0 || result.result === '0') ||
            (result.noteList && Array.isArray(result.noteList));

          console.log(`🗖 Success check: success=${result.success}, result=${result.result}, hasNoteList=${!!result.noteList}, isSuccess=${isSuccess}`);

          if (isSuccess) {
            logStateTransition(CIM_STATE.SESSION_COMPLETED, 'Notes accepted successfully');

            // ✅ Handle notes from device response
            const noteList = result.noteList || result.data || [];

            console.log('📋 Raw noteList from device:', JSON.stringify(noteList, null, 2));

            // If no notes but success, create empty response
            if (!Array.isArray(noteList) || noteList.length === 0) {
              console.log('⚠️ Success response but no notes - creating empty response');
              const emptyResponse = {
                notes: [],
                rawNoteList: [],
                summary: {
                  totalNotes: 0,
                  acceptedCount: 0,
                  rejectedCount: 0,
                  acceptedAmount: 0,
                  rejectedAmount: 0,
                  denominations: {},
                  rejectedDenominations: {},
                  deviceReportedAmount: 0
                },
                success: true
              };
              console.log('📊 Empty response:', JSON.stringify(emptyResponse, null, 2));
              return resolve(emptyResponse);
            }

            // Device note type mapping: 
            // 0 = accepted/stacked, 1 = rejected, 2 = accepted/escrowed, 3 = rejected
            const acceptedNotes = noteList.filter(n => n.m_NoteType === 0 || n.m_NoteType === 2);
            const rejectedNotes = noteList.filter(n => n.m_NoteType === 1 || n.m_NoteType === 3);

            console.log(`✅ Total: ${noteList.length}, Accepted: ${acceptedNotes.length}, Rejected: ${rejectedNotes.length}`);

            // Create notes summary for display
            const notesSummary = {
              totalNotes: noteList.length,
              acceptedCount: acceptedNotes.length,
              rejectedCount: rejectedNotes.length,
              acceptedAmount: 0,
              rejectedAmount: 0,
              denominations: {},
              rejectedDenominations: {},
              deviceReportedAmount: 0
            };

            // Compute device-reported total
            noteList.forEach(note => {
              const rawDenom = note.m_denomination || note.m_iValue || note.value || '0';
              const denom = parseInt(rawDenom, 10) || 0;
              const count = note.m_count || note.m_iCount || note.count || 0;
              if (denom > 0 && count > 0) {
                notesSummary.deviceReportedAmount += denom * count;
              }
            });

            // Process accepted notes
            acceptedNotes.forEach(note => {
              const denom = note.m_denomination || note.m_iValue || note.value || '0';
              const count = note.m_count || note.m_iCount || note.count || 1;
              const value = parseInt(denom, 10) || 0;

              notesSummary.acceptedAmount += value * count;
              if (value > 0) {
                notesSummary.denominations[denom] = (notesSummary.denominations[denom] || 0) + count;
              }
            });

            // Process rejected notes
            rejectedNotes.forEach(note => {
              const denom = note.m_denomination || note.m_iValue || note.value || '0';
              const count = note.m_count || note.m_iCount || note.count || 1;
              const value = parseInt(denom, 10) || 0;

              notesSummary.rejectedAmount += value * count;
              if (value > 0) {
                notesSummary.rejectedDenominations[denom] = (notesSummary.rejectedDenominations[denom] || 0) + count;
              }
            });

            console.log('💰 Notes Summary:', JSON.stringify(notesSummary, null, 2));

            if (rejectedNotes.length > 0) {
              console.warn('⚠️ Device rejected some notes:', Object.entries(notesSummary.rejectedDenominations)
                .map(([denom, count]) => `${count}x${denom}`).join(', '));
            }

            // Normalize accepted notes to expected SDK shape
            const normalized = acceptedNotes.map((n) => {
              const rawDenom = n.m_denomination || n.m_iValue || n.value || '0';
              const denom = parseInt(rawDenom, 10) || 0;
              const rawCount = n.m_count || n.m_iCount || n.count || 1;
              const count = Number(rawCount) || 0;

              return {
                ...n,
                m_denomination: String(denom),
                m_count: count,
                m_NoteType: n.m_NoteType != null ? n.m_NoteType : 0,
              };
            });

            const response = {
              notes: normalized,
              rawNoteList: noteList,
              summary: notesSummary,
              success: true
            };

            console.log(`✅ Proceeding with ${normalized.length} accepted notes`);
            console.log('📊 Final response:', JSON.stringify(response, null, 2));

            resolve(response);
          } else {
            logStateTransition(CIM_STATE.ERROR_STATE, 'CashIn failed - device returned non-success result');
            reject(new Error('CashIn failed - device returned non-success result'));
          }
        });
      } catch (error) {
        logStateTransition(CIM_STATE.ERROR_STATE, 'cashIn exception: ' + error.message);
        console.error('❌ cashIn exception:', error.message);
        reject(new Error('cashIn exception: ' + error.message));
      }
    });
  });
};

/**
 * 🖨️ Print receipt on attached receipt printer device
 * @param {string[]|string} dataLines Array of strings (each line) or a single string
 */
export const printReceipt = async (dataLines) => {
  if (currentState !== CIM_STATE.READY) {
    throw new Error('Device not READY - cannot print');
  }

  if (!sdkInstance || !sdkInstance.deviceManager || !sdkInstance.deviceManager.receiptPrinter) {
    throw new Error('Receipt printer device not available');
  }

  const printer = sdkInstance.deviceManager.receiptPrinter;

  // Normalize to array of strings
  const lines = Array.isArray(dataLines) ? dataLines : String(dataLines).split('\n');

  return new Promise((resolve, reject) => {
    try {
      if (typeof printer.devPrintData !== 'function') {
        return reject(new Error('Printer print method not available'));
      }

      console.log('🖨️ printReceipt - Sending lines to receipt printer:', lines);

      const timeout = setTimeout(() => {
        console.error('❌ printReceipt timeout');
        reject(new Error('printReceipt timeout'));
      }, 20000);

      printer.devPrintData(lines, (result) => {
        clearTimeout(timeout);
        console.log('🖨️ devPrintData result:', result);
        if (result && result.success === true) return resolve(result);
        reject(new Error('Print failed - device returned failure'));
      });
    } catch (error) {
      console.error('❌ printReceipt exception:', error.message);
      reject(new Error('printReceipt exception: ' + error.message));
    }
  });
};

// ==================== SHUTTER CONTROL ====================

/**
 * 🚪 Control CIM input shutter
 * @param {boolean} open - true to open, false to close
 * @returns {Promise} - Resolves when operation completes
 */
export const operateInputShutter = async (open) => {
  console.log(`🚪 operateInputShutter(${open}) - Starting shutter operation...`);

  const validShutterStates = [
    CIM_STATE.SESSION_ACTIVE,
    CIM_STATE.CASHIN_START_EXECUTED_ONCE,
    CIM_STATE.WAITING_FOR_NOTE_INSERTION,
    CIM_STATE.ACCEPTING_NOTES,
    CIM_STATE.RETRY_WAITING,
    CIM_STATE.SESSION_COMPLETED
  ];

  if (!validShutterStates.includes(currentState)) {
    throw new Error(`Device not READY for shutter operation (Current state: ${currentState})`);
  }

  if (!cimDevice) {
    console.error('❌ Shutter operation failed - CIM device not available');
    throw new Error('CIM device not available');
  }

  if (typeof cimDevice.devOperateInShutter !== 'function') {
    console.error('❌ Shutter operation failed - devOperateInShutter method not available');
    throw new Error('devOperateInShutter method not available on device');
  }

  return new Promise((resolve, reject) => {
    try {
      const operation = open ? 'OPEN' : 'CLOSE';
      console.log(`🚪 Executing ${operation} shutter command...`);

      const timeout = setTimeout(() => {
        console.error(`❌ operateInputShutter timeout (${operation}) - 10 seconds elapsed`);
        reject(new Error(`Shutter ${operation.toLowerCase()} timeout (10s)`));
      }, 10000);

      cimDevice.devOperateInShutter(open, (result) => {
        clearTimeout(timeout);
        console.log(`📝 operateInputShutter(${open}) callback result:`, JSON.stringify(result, null, 2));

        if (!result) {
          console.error('❌ Shutter operation failed - no result from device');
          return reject(new Error('No response from shutter operation'));
        }

        if (typeof result !== 'object') {
          console.error('❌ Shutter operation failed - invalid result type:', typeof result);
          return reject(new Error('Invalid response type from shutter operation'));
        }

        // Check multiple success indicators
        const isSuccess =
          result.success === true ||
          result.result === 0 ||
          result.result === '0' ||
          result.status === 'success' ||
          result.code === 0;

        if (isSuccess) {
          console.log(`✅ Shutter ${operation} completed successfully`);
          resolve(result);
        } else {
          console.error(`❌ Shutter ${operation} failed - device returned:`, result);
          reject(new Error(`Shutter ${operation.toLowerCase()} failed - device error: ${JSON.stringify(result)}`));
        }
      });
    } catch (error) {
      console.error(`❌ operateInputShutter(${open}) exception:`, error.message);
      reject(new Error(`Shutter operation exception: ${error.message}`));
    }
  });
};

/**
 * 🚪 Helper: Close input shutter safely
 */
export const closeInputShutter = async () => {
  try {
    console.log('🚪 closeInputShutter() - Initiating shutter close sequence...');

    // Add small delay to ensure any pending operations complete
    await new Promise(resolve => setTimeout(resolve, 100));

    await operateInputShutter(false);
    console.log('✅ Input shutter closed successfully');
    return true;
  } catch (error) {
    console.error('❌ Failed to close input shutter:', error.message);

    // Try alternative approach if available
    try {
      console.log('🔄 Attempting alternative shutter close method...');
      if (cimDevice && typeof cimDevice.devReset === 'function') {
        console.log('🚪 Trying device reset to close shutter...');
        await reset();
        console.log('✅ Device reset completed - shutter should be closed');
        return true;
      }
    } catch (resetError) {
      console.error('❌ Alternative shutter close also failed:', resetError.message);
    }

    throw error;
  }
};

/**
 * 🚪 Helper: Open input shutter safely
 */
export const openInputShutter = async () => {
  try {
    console.log('🚪 openInputShutter() - Opening shutter...');
    await operateInputShutter(true);
    console.log('✅ Input shutter opened successfully');
    return true;
  } catch (error) {
    console.error('❌ Failed to open input shutter:', error.message);
    throw error;
  }
};

// ==================== CANCEL/ROLLBACK OPERATIONS ====================

/**
 * 🚫 Internal cancel logic - DOES NOT use the operation queue or lock
 */
const performCancelOperation = async () => {
  return new Promise((resolve, reject) => {
    const timeout = setTimeout(() => {
      reject(new Error('cancelCashIn timeout'));
    }, 30000);

    cimDevice.devCancelCashIn((result) => {
      clearTimeout(timeout);

      const isSuccess = result?.success === true || result?.result === 0 || result?.result === '0';

      if (isSuccess) {
        cashSessionStarted = false;
        sessionGuard = null;
        logStateTransition(CIM_STATE.SESSION_ACTIVE, 'Cash session cancelled');
        resolve(result);
      } else {
        console.error('❌ devCancelCashIn hardware failure:', result);
        reject(new Error(`Cancel failed - device returned result code: ${result.result ?? 'unknown'}`));
      }
    });
  });
};

/**
 * 🚫 Cancel cash deposit operation with proper state reset
 */
export const cancelCashIn = async () => {
  // ✅ FIX: Special bypass for lock if cashIn is currently active
  // Since cashIn holds the lock, a queued cancel would hang until cashIn timed out (60s).
  if (asyncLock && (currentState === CIM_STATE.ACCEPTING_NOTES || currentState === CIM_STATE.WAITING_FOR_NOTE_INSERTION)) {
    console.log('⚠️ cancelCashIn: Bypassing queue to interrupt active cashIn operation');
    return performCancelOperation();
  }

  // Otherwise use the standard queue for safety
  return queueOperation('cancelCashIn', performCancelOperation);
};

/**
 * 🔄 Rollback cash deposit transaction with proper state reset
 */
export const cashInRollback = async () => {
  return queueOperation('cashInRollback', async () => {
    return new Promise((resolve, reject) => {
      const timeout = setTimeout(() => {
        reject(new Error('cashInRollback timeout'));
      }, 30000);

      cimDevice.devCashInRollback((result) => {
        clearTimeout(timeout);

        const isSuccess = result?.success === true || result?.result === 0 || result?.result === '0';

        if (isSuccess) {
          cashSessionStarted = false;
          sessionGuard = null;
          logStateTransition(CIM_STATE.ROLLBACK_PENDING, 'Transaction rolled back');
          resolve(result);
        } else {
          reject(new Error('Rollback failed - device returned failure'));
        }
      });
    });
  });
};

/**
 * ✅ Complete cash deposit transaction
 */
export const cashInEnd = async () => {
  return queueOperation('cashInEnd', async () => {
    if (currentState !== CIM_STATE.SESSION_COMPLETED) {
      throw new Error(`Cannot call cashInEnd. Current state: ${currentState}`);
    }

    return new Promise((resolve, reject) => {
      const timeout = setTimeout(() => {
        reject(new Error('cashInEnd timeout'));
      }, 60000);

      cimDevice.devCashInEnd((result) => {
        clearTimeout(timeout);

        const isSuccess = result?.success === true || result?.result === 0 || result?.result === '0';

        if (isSuccess) {
          cashSessionStarted = false;
          sessionGuard = null;
          logStateTransition(CIM_STATE.IDLE, 'Cash deposit completed');
          resolve(result);
        } else {
          reject(new Error('CashInEnd failed - device returned failure'));
        }
      });
    });
  });
};


// ==================== RETRACT OPERATION ====================

/**
 * 🔙 Retract cash from specific area
 * 
 * Valid areas: 1, 2, 3
 */
export const retract = async (area = 1) => {
  if (!cimDevice) {
    throw new Error('CIM device not available');
  }

  if (typeof cimDevice.devRetract !== 'function') {
    throw new Error('devRetract method not available on device');
  }

  // ✅ Validation: Area parameter
  const validAreas = [1, 2, 3];
  if (!validAreas.includes(area)) {
    throw new Error(`Invalid retract area: ${area}. Valid areas: ${validAreas.join(', ')}`);
  }

  return new Promise((resolve, reject) => {
    try {
      console.log(`🔙 retract(area=${area}) - Retracting notes...`);

      const timeout = setTimeout(() => {
        console.error('❌ retract timeout');
        reject(new Error('retract timeout'));
      }, 30000);

      cimDevice.devRetract(area, (result) => {
        clearTimeout(timeout);

        console.log(`✅ retract(${area}) result:`, result);

        if (!result || typeof result !== 'object') {
          console.error('❌ Invalid result from devRetract:', result);
          return reject(new Error('Invalid response from device'));
        }

        if (result.success === true) {
          console.log(`✅ Retract (area ${area}) successful`);
          resolve(result);
        } else {
          reject(new Error(`Retract failed (area ${area}) - device returned success:false`));
        }
      });
    } catch (error) {
      console.error('❌ retract exception:', error.message);
      reject(new Error('retract exception: ' + error.message));
    }
  });
};

// ==================== CONNECTION MANAGEMENT ====================

/**
 * 🔌 Disconnect CIM (called from component cleanup if needed, but normally not called)
 * 
 * ⚠️ WARNING: This disconnects the SDK. Only call when you're sure you won't need it again.
 * Normally, the SDK stays connected for the duration of the application.
 */
export const disconnectCIM = () => {
  try {
    console.log('🔌 disconnectCIM() - Closing SDK connection...');

    if (sdkInstance) {
      try {
        sdkInstance.close();
        console.log('✅ SDK closed');
      } catch (error) {
        console.warn('⚠️ Error closing SDK gracefully:', error.message);
      }
    } else {
      console.log('ℹ️ SDK not connected');
    }

    // Force cleanup of internal state
    operationInProgress = false;
    sessionGuard = null;
    logStateTransition(CIM_STATE.IDLE, 'disconnectCIM called');

  } catch (error) {
    console.error('❌ Error in disconnectCIM:', error);
    logStateTransition(CIM_STATE.ERROR, 'Forced cleanup');
  } finally {
    // Final cleanup
    sdkInstance = null;
    cimDevice = null;
    getInfoCalled = false;
    operationInProgress = false;
    console.log('✅ CIM disconnected and state cleared');
  }
};

/**
 * 🔄 Reset device (SIU device reset)
 */
export const reset = async () => {
  if (!cimDevice) {
    throw new Error('CIM device not available');
  }

  if (typeof cimDevice.devReset !== 'function') {
    throw new Error('devReset method not available on device');
  }

  return new Promise((resolve, reject) => {
    try {
      console.log('🔄 reset() - Resetting device...');

      const timeout = setTimeout(() => {
        console.error('❌ reset timeout');
        reject(new Error('reset timeout'));
      }, 30000);

      cimDevice.devReset((result) => {
        clearTimeout(timeout);

        console.log('✅ reset() result:', result);

        if (!result || typeof result !== 'object') {
          console.error('❌ Invalid result from devReset:', result);
          return reject(new Error('Invalid response from device'));
        }

        if (result.success === true) {
          console.log('✅ Device reset successful');
          resolve(result);
        } else {
          reject(new Error('Reset failed - device returned success:false'));
        }
      });
    } catch (error) {
      console.error('❌ reset exception:', error.message);
      reject(new Error('reset exception: ' + error.message));
    }
  });
};

/**
 * 🚨 EMERGENCY RESET - Forces complete cleanup
 * 
 * Use only in critical error scenarios
 */
export const emergencyReset = async () => {
  console.log('🚨 EMERGENCY RESET - Force clearing all SDK state');
  try {
    disconnectCIM();
  } catch (error) {
    console.warn('⚠️ Error during emergency reset:', error.message);
  }

  // Force clear everything
  sdkInstance = null;
  cimDevice = null;
  getInfoCalled = false;
  operationInProgress = false;
  initializationPromise = null;
  sessionGuard = null;
  logStateTransition(CIM_STATE.IDLE, 'Emergency reset');

  console.log('✅ Emergency reset complete - SDK state cleared');
};

// ==================== STATE INSPECTION (DEBUG) ====================

/**
 * 📊 Get current SDK status (for debugging)
 */
export const getSDKStatus = () => ({
  currentState,
  sdkLoaded: typeof window.ECatSdk !== 'undefined',
  sdkInstance: sdkInstance !== null,
  cimDevice: cimDevice !== null,
  operationInProgress,
  getInfoCalled,
  isReady: currentState === CIM_STATE.SESSION_ACTIVE,
  canExecuteCashInStart: currentState === CIM_STATE.SESSION_ACTIVE && !operationInProgress,
  canExecuteCashIn: currentState === CIM_STATE.CASHIN_START_EXECUTED_ONCE && !operationInProgress,
  details: {
    sdkConnection: sdkInstance ? 'Connected' : 'Disconnected',
    deviceStatus: cimDevice ? 'Available' : 'Not available',
    stateDescription: {
      [CIM_STATE.IDLE]: 'Device idle - ready for initialization',
      [CIM_STATE.INITIALIZING]: 'Initialization in progress',
      [CIM_STATE.SESSION_ACTIVE]: '✅ Device ready for operations',
      [CIM_STATE.CASHIN_START_EXECUTED_ONCE]: '💰 Cash session started',
      [CIM_STATE.WAITING_FOR_NOTE_INSERTION]: '⏳ Waiting for notes',
      [CIM_STATE.ACCEPTING_NOTES]: '📥 Accepting notes',
      [CIM_STATE.RETRY_WAITING]: '🔄 Retry waiting',
      [CIM_STATE.ROLLBACK_PENDING]: '↩️ Rollback pending',
      [CIM_STATE.SESSION_COMPLETED]: '✅ Session completed',
      [CIM_STATE.ERROR_STATE]: '❌ Error state - may need reset',
    }[currentState],
  }
});

// ==================== HELPER: Get Current State ====================

/**
 * 📋 Get current state (useful for React components)
 */
export const getCurrentState = () => currentState;

/**
 * 📊 Get current CIM state (for debugging)
 */
export const getCIMState = () => currentState;

/**
 * 🔄 Reset CIM state machine (emergency use)
 */
export const resetCIMState = () => {
  cashSessionStarted = false;
  sessionGuard = null;
  operationQueue = [];
  isProcessingQueue = false;
  asyncLock = false;
  logStateTransition(CIM_STATE.SESSION_ACTIVE, 'State machine reset');
};

