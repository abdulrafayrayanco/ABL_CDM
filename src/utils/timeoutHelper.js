/**
 * Timeout Helper for CIM Operations
 */

export const TIMEOUT_VALUES = {
  CONNECTION: 60000,    // 60s for WebSocket connection
  GET_INFO: 60000,      // 60s for device info
  CASH_IN_START: 60000, // 60s for starting cash deposit
  CASH_IN: 90000,       // 90s for user to insert notes
  CASH_IN_END: 60000,   // 60s for completing deposit
  PRINT: 30000,         // 30s for printing
  CANCEL: 45000,        // 45s for cancel operations
  ROLLBACK: 45000,      // 45s for rollback
  RETRACT: 45000,       // 45s for retract
  RESET: 60000          // 60s for device reset
};

export const createTimeoutPromise = (timeoutMs, operationName) => {
  return new Promise((_, reject) => {
    setTimeout(() => {
      console.error(`❌ ${operationName} timeout after ${timeoutMs}ms`);
      reject(new Error(`${operationName} timeout (${timeoutMs}ms)`));
    }, timeoutMs);
  });
};

export const withTimeout = async (promise, timeoutMs, operationName) => {
  return Promise.race([
    promise,
    createTimeoutPromise(timeoutMs, operationName)
  ]);
};