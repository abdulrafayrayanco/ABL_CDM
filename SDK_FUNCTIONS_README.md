# SDK Functions Usage Guide

This README documents the key hardware SDK functions defined in `ecat-sdk-1.3.0.js` (located in `src/E_cat-sdk`), covering their exact line numbers in the SDK file and how they are consumed within the application code (`src/services/cimService.js`).

### 1. open sdk
* **Function:** `sdk.open(callback4SdkStatus)`
* **Location:** `ecat-sdk-1.3.0.js`, Line **562**
* **Usage:** Used during application startup to establish the underlying WebSocket connection between the web application and the hardware equipment. It takes a callback to notify the application when the SDK status changes (open/close).

### 2. getinfo
* **Function:** `cimDev.devGetInfo(callback)`
* **Location:** `ecat-sdk-1.3.0.js`, Line **3330**
* **Usage:** Used in `cimService.js` (inside `callGetInfo`, around line 260) to verify the device's readiness state. Calling this ensures that the Cash-In Module (CIM) is healthy, connected, and ready before initiating any cash transactions.

### 3. cashinstart()
* **Function:** `cimDev.devCashInStart(callback)`
* **Location:** `ecat-sdk-1.3.0.js`, Line **3373**
* **Usage:** Used in `cimService.js` (`handleCashInStart`, around line 421) to prepare the CIM device for a new transaction. This initializes the hardware state to prepare for upcoming cash insertion.

### 4. cashin()
* **Function:** `cimDev.devCashIn(callback)`
* **Location:** `ecat-sdk-1.3.0.js`, Line **3404**
* **Usage:** Used in `cimService.js` (around line 508). After starting the cash-in session and opening the shutter, this function tells the hardware to actively begin pulling in, scanning, and counting the inserted notes.

### 5. cashinend()
* **Function:** `cimDev.devCashInEnd(callback)`
* **Location:** `ecat-sdk-1.3.0.js`, Line **3457**
* **Usage:** Used in `cimService.js` (around line 899). When the user is satisfied with the inserted amount and chooses to complete the transaction, this function finalizes the deposit, moving notes from the temporary escrow area to the secure storage cassette.

### 6. cancelcashin()
* **Function:** `cimDev.devCancelCashIn(callback)`
* **Location:** `ecat-sdk-1.3.0.js`, Line **3505**
* **Usage:** Used in `cimService.js` (around line 839). If the transaction times out or the user clicks \"Cancel\" on the interface (`CashInsert.jsx` / `AddMoreCash.jsx`), this halts the ongoing cash-in process and prepares to return unaccepted notes.

### 7. openshutter()
* **Function:** `cimDev.devOperateInShutter(isOpen, callback)`
* **Location:** `ecat-sdk-1.3.0.js`, Line **3761**
* **Usage:** Used in `cimService.js` (around line 737) to physically open or close the device shutter where money is placed. Typically, it is called with `isOpen` set to `true` to allow the user to insert notes, or `false` to secure the slot during counting.
