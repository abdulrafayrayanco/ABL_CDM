# Application Implementation Overview

This document summarizes the current implementation of the Cash Deposit functionality within the application. The system integrates a React-based frontend with a hardware Cash-In Module (CIM) SDK.

## 1. Hardware Service Layer (`cimService.js`)
The `cimService.js` file acts as the robust middle layer between the UI and the underlying hardware SDK (`ecat-sdk-1.3.0.js`).
* **Singleton Pattern & State Machine:** It maintains a strict state machine (`UNINITIALIZED`, `INITIALIZING`, `READY`, `CASH_SESSION_ACTIVE`) to prevent illegal hardware commands.
* **Operation Queuing & Locks:** Hardware commands are placed in an async queue with a minimum 1.5s delay to prevent overwhelming the device with overlapping commands.
* **Auto-Initialization & Device Verification:** When `initializeCIM()` is called, it actively handles WebSocket connection to the SDK and calls `getInfo` to verify the hardware is healthy.
* **Resilience:** Implements retry logic (`handleCashInWithRetries`) and timeouts for safe execution of potentially flaky hardware calls.

## 2. Cash Insertion Flow (`CashInsert.jsx`)
This component provides the primary UI for inserting notes into the machine.
* **Asynchronous Execution:** It seamlessly integrates with `cimService.js` to execute `cashInStart` and `cashIn` in the background without blocking the UI.
* **Smart Timeout Logic:** Features a 30-second countdown timer. If no notes are detected within this period:
  * A modal asks the user \"Do you need more time?\"
  * If \"Yes\", the timer restarts.
  * If \"No\" or the prompt times out, the cash-in session is halted via `cancelCashIn()` and the UI resets.
* **Success Navigation:** Upon successful cash insertion (`cashIn` success), the timer freezes and the user is routed to the `NotesSummary` screen.

## 3. Supplementary Flows
* **`AddMoreCash.jsx`:** Similar to `CashInsert.jsx`, it allows users to continue appending notes to their current session, reusing the same 30-second timer modal logic and underlying SDK calls.
* **Context State:** The UI uses context wrappers (`CashSessionContext`) to remember session boundaries, amounts, and UI states when moving between \"Insert Cash\" and \"Notes Summary\".
