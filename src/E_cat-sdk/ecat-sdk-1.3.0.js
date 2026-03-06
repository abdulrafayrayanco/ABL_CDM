const ServerUrl = "ws://localhost:8863/cmd";

const SIUDeviceName = "SIU";
const SIUDeviceAlias = "default";
const CardReaderDeviceName = "IDC";
const CardReaderDeviceAlias = "default";
const PINDeviceName = "PIN";
const PINDeviceAlias = "default";
const CRDDeviceName = "CRD";
const CRDDeviceAlias = "default";
const RPTRDeviceName = "RPTR";
const RPTRDeviceAlias = "default";
const DocScannerDeviceName = "CAM";
const DocScannerDeviceAlias = "default";
const CDMDeviceName = "CDM";
const CDMDeviceAlias = "default";
const CIMDeviceName = "CIM";
const CIMDeviceAlias = "default";
const CRMDeviceName = "CRM";
const CRMDeviceAlias = "default";

const FeedChannelDeviceName = "FeedChannel";
const FeedChannelDeviceAlias = "default";
const BCRDeviceName = "BCR";
const BCRDeviceAlias = "default";
const ContactlessCardReaderDeviceName = "IDC";
const ContactlessCardReaderDeviceAlias = "ContactLessIDC";
const FingerVeinDeviceName = "FingerVein";
const FingerVeinDeviceAlias = "default";
const PassportDeviceName = "PassportScanerWosa";
const PassportDeviceAlias = "default";
const BinocularCameraDeviceName = "CAM";
const BinocularCameraDeviceAlias = "BinocularCamera";
const DocPrinterDeviceName = "DocPrinter";
const DocPrinterDeviceAlias = "default";

const IDReaderDeviceName = "IDC";
const IDReaderDeviceAlias = "IDReader";

const ValuesDef = {
    APIReturnCode: {
        "Success": 0,
        "Fail": 1,
        "InvalidAccessToken": 2,
        "Timeout": 3,
        "Pending": 4,
        "NeedPossess": 5,
        "InvalidAccount": 6,
        "PossessedByOtherAccount": 7
    },
    DeviceStatus: {
        "Unknown": 0,
        "Busy": 1,
        "Error": 2,
        "Failed": 3,
        "Healthy": 4,
        "HWError": 5,
        "NoDevice": 6,
        "Offline": 7,
        "Online": 8,
        "PowerOff": 9,
        "UserError": 10
    },
    MediaStatus: {
        "NotPresent": 1,
        "Present": 2,
        "Jammed": 3,
        "NotSupp": 4,
        "Unknown": 5,
        "Entering": 6,
        "Latched": 7,
        "Retracted": 8
    },
    GuideLightIndex: {
        "Unknown": 0,
        "CardUnit": 1,
        "PinPad": 2,
        "NotesDispenser": 3,
        "CoinDispenser": 4,
        "ReceiptPrinter": 5,
        "PassbookPrinter": 6,
        "EnvDepository": 7,
        "ChequeUnit": 8,
        "BillAcceptor": 9,
        "EnvDispenser": 10,
        "DocumentPrinter": 11,
        "CoinAcceptor": 12,
        "Scanner": 13,
        "IdCard": 14,
        "DocScanner": 15,
        "InvoicePrinter": 16
    },
    GuideLightStatus: {
        "Unknown": 0,
        "NoChange": 1,
        "Off": 2,
        "Slow": 3,
        "Medium": 4,
        "Quick": 5,
        "Continuous": 6
    },
    DoorIndex: {
        "Unknown": 0,
        "Safe": 1,
        "OperatorSwitch": 2,
        "Cabinet": 3,
        "VandalShield": 4,
        "EnhancedAudio": 5,
    },
    SensorIndex: {
        "OperatorSwitch": 0,
        "Tamper": 1,
        "IntTamper": 2,
        "Seismic": 3,
        "Heat": 4,
        "Proximity": 5,
        "AmbLight": 6,
        "EnhancedAudio": 7
    },
    DoorStatus: {
        "Ajar": 1,
        "Bolted": 2,
        "Closed": 3,
        "Jammed": 4,
        "Keyboard": 5,
        "Locked": 6,
        "NotAvailable": 7,
        "NotSupported": 8,
        "Open": 9,
        "Service": 10,
        "Unknown": 11,
        "Present": 12,
        "NotPresent": 13
    },
    SensorStatus: {
        "OperatorSwitchStatus": {
            "NotAvailable": 0,
            "Run": 1,
            "Maintenance": 2,
            "Supervisor": 3
        },
        "TamperStatus": {
            "NotAvailable": 0,
            "Off": 1,
            "On": 2
        },
        "IntTamperStatus": {
            "NotAvailable": 0,
            "Off": 1,
            "On": 2
        },
        "SeismicStatus": {
            "NotAvailable": 0,
            "Off": 1,
            "On": 2
        },
        "HeatStatus": {
            "NotAvailable": 0,
            "Off": 1,
            "On": 2
        },
        "ProximityStatus": {
            "NotAvailable": 0,
            "Present": 1,
            "NotPresent": 2
        },
        "AmbLightStatus": {
            "NotAvailable": 0,
            "VeryDark": 1,
            "Dark": 2,
            "MediumLight": 4,
            "Light": 8,
            "VeryLight": 10
        },
        "EnhancedAudioStatus": {
            "NotAvailable": 0,
            "Present": 1,
            "NotPresent": 2
        }
    },
    Indicators: {
        "Unknown": 0,
        "OpenClose": 1,
        "FasciaLight": 2,
        "Audio": 3,
        "Heating": 4
    },
    FasciaLightMode: {
        "Unknown": 0,
        "NotAvailable": 1,
        "On": 2,
        "Off": 3
    },
    CardReaderResetMode: {
        "NoAction": 0,
        "Eject": 1,
        "Retain": 2
    },
    CardReaderRetainBinStatus: {
        "NotSupport": 1,
        "High": 2,
        "Full": 3,
        "Ok": 4
    },
    CardReaderChipPowerStatus: {
        "Online": 0,
        "PowerOff": 1,
        "Busy": 2,
        "NoDevice": 3,
        "HWError": 4,
        "NoCard": 5,
        "NotSupport": 6,
        "Unknown": 7
    },
    CardReaderCardType: {
        "MagneticCard": 0,
        "SimplexCard": 1,
        "ComplexCard": 2,
        "FallbackCard": 3,
        "InvalidCard": 4
    },
    CardDispenserResetMode: {
        "Eject": 1,
        "Retain": 2,
        "NoAction": 3
    },
    CardDispenserStatus: {
        "OK": 0,
        "STATE": 1,
        "STOP": 2,
        "UNKNOWN": 3
    },
    CardDispenserShutterStatus: {
        "CLOSED": 0,
        "OPEN": 1,
        "JAMMED": 2,
        "UNKNOWN": 3,
        "NOTSUPPORTED": 4
    },
    CardDispenserTransportStatus: {
        "OK": 0,
        "INOP": 1,
        "UNKNOWN": 2,
        "NOTSUPPORTED": 3
    },
    CardDispenserDevPositionStatus: {
        "INPOSITION": 0,
        "NOTINPOSITION": 1,
        "POSUNKNOWN": 2,
        "POSNOTSUPP": 3
    },
    CardDispenserSupplyBin: {
        "First": 1,
        "Second": 2,
        "Third": 3,
        "Retain": 4,
        "Fifth": 5,
        "Sixth": 6,
        "Seventh": 7,
        "Eighth": 8
    },
    CardDispenserDispenseType: {
        "CONSUMER": 1,
        "TRANSPORT": 2
    },
    CardDispenserCardUnitInfoType: {
        "COUNT": 1,
        "TYPE": 2,
        "INITCOUNT": 3
    },
    ReceiptPrinterPaperStatus: {
        "Full": 1,
        "Low": 2,
        "Out": 3,
        "NotSupp": 4,
        "Unknown": 5,
        "Jammed": 6
    },
    CameraIndex: {
        "ROOM": 0,
        "PERSON": 1,
        "EXITSLOT": 2,
        "EXTRA": 3,
        "HIGHCAMERA": 4,
        "CAMERA5": 5,
        "CAMERA6": 6,
        "CAMERA7": 7
    },
    CDMCIMResetRetractArea: {
        "Unknown": 0,
        "Retract": 1,
        "Transport": 2,
        "Stacker": 3,
        "Reject": 4,
        "Output": 5
    },
    CDMDispenserStatus: {
        "Unknown": 0,
        "OK": 1,
        "State": 2,
        "Stop": 3
    },
    CDMCIMShutterStatus: {
        "CLOSED": 0,
        "OPEN": 1,
        "JAMMED": 2,
        "UNKNOWN": 3,
        "NOTSUPPORTED": 4
    },
    CDMCIMIntermediaStackerStatus: {
        "EMPTY": 1,
        "NOTEMPTY": 2,
        "UNKNOWN": 3,
        "NOTSUPPORTED": 4,
        "FULL": 5
    },
    CDMCIMTransportStatus: {
        "OK": 0,
        "INOP": 1,
        "UNKNOWN": 2,
        "NOTSUPPORTED": 3
    },
    CDMCIMOutPositionStatus: {
        "EMPTY": 1,
        "NOTEMPTY": 2,
        "UNKNOWN": 3,
        "NOTSUPPORTED": 4
    },
    CDMCIMPUInfoType: {
        "Currency": 1,
        "NoteValue": 2,
        "CurCount": 3,
        "InitialCount": 4,
        "RejectCount": 5,
        "MaxCount": 6,
        "MinCount": 7,
        "CashInCount": 8,
        "Status": 9,
        "Position": 10,
        "Type": 11,
        "CUNumber": 12
    },
    CDMCIMCashUnitStatusInfo: {
        "MISSING": 0,
        "OK": 1,
        "FULL": 2,
        "HIGH": 3,
        "LOW": 4,
        "EMPTY": 5,
        "INOP": 6,
        "NOVAL": 7,
        "NOREF": 8,
        "MANIP": 9,
        "UNKNOWN": 10
    },
    CDMCIMCashUnitType: {
        "BILL": 1,
        "CASHIN": 2,
        "RECYCLING": 3,
        "REJECT": 4,
        "RETRACT": 5,
        "REPCONTAINER": 6,
        "UNKNOWN": 7
    },
    CIMAcceptorStatus: {
        "Unknown": 0,
        "OK": 1,
        "State": 2,
        "Stop": 3
    },
    CIMReaderStatus: {
        "Unknown": 0,
        "OK": 1,
        "INOP": 2,
        "NotSupported": 3
    },
    CIMCashInNoteType: {
        "Unknown": 0,
        "Refused": 1,
        "Accepted": 2
    },
    EMVServiceReturnCode: {
        "Success": 0,
        "Fail": 1,
        "InvalidCard": 2,
        "TransCancel": 3,
        "NotAccepted": 4,
        "CardNotReady": 5,
        "InvalidParameter": 6,
        "SelectNextApp": 7,
        "InvalidData": 8,
        "NotEnoughMoney": 9,
        "InvalidPointer": 10,
        "BufferTooSmall": 11,
        "InvalidFormat": 12,
        "InvalidLength": 13,
        "InvalidCommand": 14,
        "DataMissing": 15,
        "TagNotExists": 16,
        "AppNotFound": 17,
        "NoMoreData": 18,
        "UserSelectApp": 19,
        "TryAnotherInterface": 20,
        "ExpirationCard": 21,
        "CardLock": 100,
        "UserCancle": 101,
        "UserTimeout": 102,
        "TryAgain": 103,
        "UserPass": 104,
        "PinpadNotPresent": 105,
        "AppLock": 25219
    },
    FeedChannelRetractBinState: {
        "RETRACTBINOK": 0,
        "RETRACTBINFULL": 1,
        "RETRACTNOTSUPP": 2,
        "RETRACTUNKNOWN": 3,
        "RETRACTBINHIGH": 4
    },
    FeedChannelCodeLineFormat: {
        "CODELINENOUSE": 0,
        "CODELINECMC7": 1,
        "CODELINEE13B": 2,
        "CODELINEOCR": 4
    },
    FeedChannelImageColorFormat: {
        "IMAGECOLORBINARY": 1,
        "IMAGECOLORGRAYSCALE": 2,
        "IMAGECOLORFULL": 4
    },
    BarcodeReaderScannerState: {
        "ON": 0,
        "OFF": 1,
        "INOP": 2,
        "UNKNOWN": 3
    },
    DocPrinterPaperSourceState: {
        "PAPERFULL": 0,
        "PAPERLOW": 1,
        "PAPEROUT": 2,
        "PAPERNOTSUPP": 3,
        "PAPERUNKNOWN": 4,
        "PAPERJAMMED": 5
    },
    DocPrinterTonerState: {
        "TONERFULL": 0,
        "TONERLOW": 1,
        "TONEROUT": 2,
        "TONERNOTSUPP": 3,
        "TONERUNKNOWN": 4
    },
    DocPrinterInkState: {
        "INKFULL": 0,
        "INKLOW": 1,
        "INKOUT": 2,
        "INKNOTSUPP": 3,
        "INKUNKNOWN": 4
    },
    DocPrinterLampState: {
        "LAMPOK": 0,
        "LAMPFADING": 1,
        "LAMPINOP": 2,
        "LAMPNOTSUPP": 3,
        "LAMPUNKNOWN": 4
    },
    DocPrinterPaperSource: {
        "PAPERANY": 1,
        "PAPERUPPER": 2,
        "PAPERLOWER": 4,
        "PAPEREXTERNAL": 8,
        "PAPERAUX": 16,
        "PAPERAUX2": 32,
        "PAPERPARK": 64
    },
    LogLevelIndex: {
        "Debug": 0,
        "Info": 1,
        "Warn": 2,
        "Error": 3,
        "Fatal": 4
    },
    OCRCommandType: {
        "Unknown": 0,
        "Dispense": 1,
        "RetractForCDM": 2,
        "ResetForCDM": 3,
        "Reject": 4,
        "CashIn": 5,
        "RetractForCIM": 6,
        "CashInEnd": 7,
        "ResetForCIM": 8,
        "Rollback": 9,
        "OpenForCDM": 10,
        "OpenForCIM": 11,
        "ResetCDMByAdmin": 12,
        "ResetCIMByAdmin": 13,
        "StartExchangeForCDM": 14,
        "StartExchangeForCIM": 15,
        "EndExchangeForCDM": 16,
        "EndExchangeForCIM": 17
    },
    NDCRequestResponseErrCode: {
        "Success": 0,
        "NotSupportMultiHostMode": 1,
        "NotInService": 2,
        "NetworkNotConnected": 3,
        "InSending": 4,
        "SetBufferFail": 5,
        "HostNotReply": 6,
        "WaitForReplyMessageFail": 7
    },
    AuxiliaryType: {
        "Unknown": 0,
        "Volume": 1,
        "Ups": 2,
        "Monitor": 3,
        "Alarm": 4
    }
};

function ECatSdk() {
    /**
     * Get the instance of 'ECatSdk'.
     * @author alan.yu
     * @returns null if error occurs.
     * @throws -100: WebSocket is not supported.
     */
    this.createNew = function () {
        if (!("WebSocket" in window)) {
            throw -100;
        }

        const sdk = {};
        let webSocket = null;

        /**
         * Handle received message.
         * @param {any} msg Message object.
         */
        const msgHandler = function (msg) {
            const result = sdk.deviceManager.onMsgRecv(msg);
            if (result === 1) {//Unhandled
                sdk.serviceManager.onMsgRecv(msg);
            }
        };

        /**
         * Indicates if the SDK is opened already.
         */
        sdk.isOpened = function () {
            if (webSocket === null) {
                return false;
            }

            return webSocket.readyState === WebSocket.OPEN;
        };

        /**
         * Open the SDK.
         * @param {function(boolean):void} callback4SdkStatus Callback to receive SDK status change. true: opened, false: closed.
         */
        sdk.open = function (callback4SdkStatus) {
            if (sdk.isOpened()) {
                callback4SdkStatus(true);
                return;
            }

            webSocket = new WebSocket(ServerUrl);
            webSocket.onopen = function () {
                callback4SdkStatus(true);
            };
            webSocket.onclose = function () {
                callback4SdkStatus(false);
            };
            webSocket.onmessage = function (evt) {
                const received_msg = evt.data;
                if (typeof (received_msg) === 'object') {
                    msgHandler(received_msg);
                } else {
                    msgHandler(JSON.parse(received_msg));
                }
            };
        };

        /**
         * Close the SDK.
         */
        sdk.close = function () {
            if (webSocket === null) {
                return;
            }

            if (webSocket.readyState === WebSocket.OPEN) {
                webSocket.close(1000, "Normally close.");
            }
        };

        const sendMsgHandler = function (msg) {
            if (!sdk.isOpened) {
                console.error("SDK is not opened!");
                return false;
            }

            try {
                webSocket.send(JSON.stringify(msg));
                return true;
            } catch (ex) {
                console.error("Failed to send message! Error:" + ex);
                return false;
            }
        };

        /**
         * Device manager.
         */
        sdk.deviceManager = (new DeviceManager()).createNew(sendMsgHandler);

        /**
         * Service manager.
         */
        sdk.serviceManager = (new ServiceManager()).createNew(sendMsgHandler)

        return sdk;
    }
}

function InterfaceBase() {

    /**
     * Create new instance.
     * @param {function(any):boolean} sendMsg
     */
    this.createNew = function (sendMsg) {
        const instance = {};
        instance.sendMsg = sendMsg
        instance.messageType = { "Request": 8001, "Response": 8002, "Event": 8003 };
        let callbackSet = new Set();

        /**
         * Check if the event can be fired. You can override this function in derived class.
         * @param {{"deviceName":string, "alias":string, "eventName":string, "data":any}} evt Event object.
         * @returns {boolean} True: fire the event, false: suppress the event.
         */
        instance.canFireDevEvent = function (evt) {
            return true;
        };

        /**
         * Device event.
         */
        instance.devEvent = (new ECATEvent()).createNew();

        /**
         * Generate UUID
         * @returns {string} UUID.
         */
        instance.generateUUID = function () {
            let d = new Date().getTime();
            if (window.performance && typeof window.performance.now === "function") {
                d += performance.now(); //use high-precision timer if available
            }
            const uuid = 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, function (c) {
                const r = (d + Math.random() * 16) % 16 | 0;
                d = Math.floor(d / 16);
                return (c == 'x' ? r : (r & 0x3 | 0x8)).toString(16);
            });
            return uuid;
        };

        /**
         * Call this function when a message received.
         * @param {any} objMsg Received message object.
         * @returns {number} 0: handled, 1: unhandled, 2: Illegal message.
         */
        instance.onMsgRecv = function (objMsg) {
            if (objMsg === null) {
                console.error("Empty message received!");
                return 2;
            }

            if (objMsg.id === undefined) {
                console.error("Received message does not contain property [id]!");
                return 2;
            }
            if (objMsg.type === undefined) {
                console.error("Received message does not contain property [type]!");
                return 2;
            }

            if (objMsg.type === instance.messageType.Response) {
                let callbackItem = null;

                try {
                    callbackSet.forEach(function (element, sameElement, set) {
                        if (element.uuid === objMsg.id) {
                            callbackItem = element;
                            throw 1;
                        }
                    });
                } catch (ex) {
                }

                if (callbackItem === null) {
                    //console.log("Cannot match callback for message with uuid [" + objMsg.id + "]!");
                    return 1;
                }

                try {
                    callbackItem.callback(objMsg.response);
                } catch (ex) {
                    console.error("Failed to invoke callback of message with uuid [" + objMsg.id + "]! Error: " + ex);
                } finally {
                    callbackSet.delete(callbackItem);
                }
                return 0;
            } else if (objMsg.type === instance.messageType.Event) {
                //console.log(JSON.stringify(objMsg.event));
                if (instance.canFireDevEvent(objMsg.event)) {
                    instance.devEvent.fire(objMsg.event);
                }
                return 1;
            } else {
                console.error("Unsupported message type [" + objMsg.type + "]!");
                return 2;
            }
        };

        /**
         * Send and receive message.
         * @param {{"function":string,"args":any}} request
         * @param {function({"result":number, "args":any, "data":any}):void} msgRecvCallback
         * @returns {boolean} result
         */
        instance.sendAndRecvMsg = function (request, msgRecvCallback) {
            const uuid = instance.generateUUID();

            const sentMsg = {
                "id": uuid,
                "type": instance.messageType.Request,
                "request": request
            };

            const kv = { "uuid": uuid, "callback": msgRecvCallback };
            callbackSet.add(kv);
            const sentResult = instance.sendMsg(sentMsg);
            if (!sentResult) {
                console.log("Failed to send message with uuid: " + uuid);
                callbackSet.delete(kv);
                return false;
            }

            return true;
        };

        /**
         * Dispose the instance.
         */
        instance.dispose = function () {
            if (instance.disposed) {
                return;
            }

            callbackSet.clear();
            callbackSet = null;
            instance.disposed = true;
        };

        instance.disposed = false;
        return instance;
    };
}

function DeviceBase() {

    /**
     * Create a new device instance.
     * @param {function(any):boolean} sendMsg Handler for sending message
     * @param {string} name Name of device
     * @param {string} alias Alias of device
     * @returns New device instance.
     */
    this.createNew = function (sendMsg, name, alias) {
        const device = (new InterfaceBase()).createNew(sendMsg);
        device.name = name;
        device.alias = alias;

        device.canFireDevEvent = function (evt) {
            return evt.deviceName === device.name && evt.alias === device.alias;
        };

        return device;
    };
}

function SIUDevice() {
    /**
     * Create a new SIU device instance.
     * @param {function(any):boolean} sendMsg Handler for sending message
     * @param {string} name Name of device
     * @param {string} alias Alias of device
     * @returns New SIU device instance.
     */
    this.createNew = function (sendMsg, name, alias) {
        const siuDev = (new DeviceBase()).createNew(sendMsg, name, alias);

        /**
         * Reset device.
         * @param {function({"success":boolean}):void} callback Callback for informing result.
         */
        siuDev.devReset = function (callback) {
            const functionName = "Reset4SIU";
            const requestMsg = {
                "function": functionName,
                "args": {
                    "argAccessToken": "reserved",
                    "argAlias": siuDev.alias
                }
            };
            return siuDev.sendAndRecvMsg(requestMsg, function (responseMsg) {
                if (responseMsg.result !== 0 || responseMsg.data !== ValuesDef.APIReturnCode.Success) {
                    console.error(functionName + " --> Result: [" + responseMsg.result + "], data: [" + responseMsg.data + "].");
                    callback({ "success": false });
                    return;
                }

                callback({ "success": true });
            });
        };

        /**
         * Get device status info
         * @param {function({"success":boolean,"data":{"m_deviceState":number, "m_mediaState":number}}):void} callback Callback for informing result.
         */
        siuDev.devGetInfo = function (callback) {
            const functionName = "GetInfo4SIU";
            const requestMsg = {
                "function": functionName,
                "args": {
                    "argAccessToken": "reserved",
                    "argAlias": siuDev.alias
                }
            };
            return siuDev.sendAndRecvMsg(requestMsg, function (responseMsg) {
                if (responseMsg.result !== 0 || responseMsg.data === null) {
                    console.error(functionName + " --> Result: [" + responseMsg.result + "], data: [" + responseMsg.data + "].");
                    callback({ "success": false });
                    return;
                }

                callback({ "success": true, "data": responseMsg.data });
            });
        };

        /**
         * Set guide light status.
         * @param {number} index Guide light index. Please use values defined in ValuesDef.GuideLightIndex.
         * @param {number} status Guide light status. Please use values defined in ValuesDef.GuideLightStatus
         * @param {function({"success":boolean}):void} callback Callback for informing result.
         */
        siuDev.devSetGuideLight = function (index, status, callback) {
            const functionName = "SetGuildLight";
            const requestMsg = {
                "function": functionName,
                "args": {
                    "argAccessToken": "reserved",
                    "argAlias": siuDev.alias,
                    "argItem": index,
                    "argCommand": status
                }
            };
            return siuDev.sendAndRecvMsg(requestMsg, function (responseMsg) {
                if (responseMsg.result !== 0 || responseMsg.data !== ValuesDef.APIReturnCode.Success) {
                    console.error(functionName + " --> Result: [" + responseMsg.result + "], data: [" + responseMsg.data + "].");
                    callback({ "success": false });
                    return;
                }

                callback({ "success": true });
            });
        };

        /**
         * Get door status.
         * @param {number} index Door index. Please use values defined in ValuesDef.DoorIndex.
         * @param {function({"success":boolean,"data":number}):void} callback Callback for informing result. Please refer to ValuesDef.DoorStatus for data's value.
         */
        siuDev.devGetDoorStatus = function (index, callback) {
            const functionName = "GetStatusOfDoor";
            const requestMsg = {
                "function": functionName,
                "args": {
                    "argAccessToken": "reserved",
                    "argAlias": siuDev.alias,
                    "argDoorType": index
                }
            };
            return siuDev.sendAndRecvMsg(requestMsg, function (responseMsg) {
                if (responseMsg.result !== 0 || responseMsg.data === null || responseMsg.data === 0) {
                    console.error(functionName + " --> Result: [" + responseMsg.result + "], data: [" + responseMsg.data + "].");
                    callback({ "success": false });
                    return;
                }

                callback({ "success": true, "data": responseMsg.data });
            });
        };

        /**
         * Set indicator.
         * @param {number} index Indicator index. Please use values defined in ValuesDef.Indicators.
         * @param {number} status Indicator status. Please use values defined in ValuesDef.FasciaLightMode
         * @param {function({"success":boolean}):void} callback Callback for informing result.
         */
        siuDev.devSetIndicator = function (index, status, callback) {
            const functionName = "SetIndicator";
            const requestMsg = {
                "function": functionName,
                "args": {
                    "argAccessToken": "reserved",
                    "argAlias": siuDev.alias,
                    "argItem": index,
                    "argCommand": status
                }
            };
            return siuDev.sendAndRecvMsg(requestMsg, function (responseMsg) {
                if (responseMsg.result !== 0 || responseMsg.data !== ValuesDef.APIReturnCode.Success) {
                    console.error(functionName + " --> Result: [" + responseMsg.result + "], data: [" + responseMsg.data + "].");
                    callback({ "success": false });
                    return;
                }

                callback({ "success": true });
            });
        };

        /**
         * Get sensor status.
         * @param {number} index Sensor index. Please use values defined in ValuesDef.SensorIndex.
         * @param {function({"success":boolean,"data":number}):void} callback Callback for informing result. Please refer to ValuesDef.SensorStatus.* for data's value.
         */
        siuDev.devGetSensorStatus = function (index, callback) {
            let sensorName = GetPropertyNameByValue(ValuesDef.SensorIndex, index).toUpperCase();
            if (sensorName === "") {
                console.error("Unknown sensor index: " + index);
                return false;
            }

            const functionName = "GetStatusOfSensor";
            const requestMsg = {
                "function": functionName,
                "args": {
                    "argAccessToken": "reserved",
                    "argAlias": siuDev.alias,
                    "argSensorName": sensorName,
                    "argSensorStatus": ""
                }
            };
            return siuDev.sendAndRecvMsg(requestMsg, function (responseMsg) {
                if (responseMsg.result !== 0 || responseMsg.data !== ValuesDef.APIReturnCode.Success) {
                    console.error(functionName + " --> Result: [" + responseMsg.result + "], data: [" + responseMsg.data + "].");
                    callback({ "success": false });
                    return;
                }

                let statusEnum = GetPropertyValueByNameIgnoreCase(ValuesDef.SensorStatus, sensorName + "Status");
                let statusValue = GetPropertyValueByNameIgnoreCase(statusEnum, responseMsg.args.argSensorStatus);

                callback({ "success": true, "data": statusValue });
            });
        };

        siuDev.devGetCapability = function (callback) {
            const functionName = "GetCapability4SIU";
            const requestMsg = {
                "function": functionName,
                "args": {
                    "argAccessToken": "reserved",
                    "argAlias": siuDev.alias
                }
            };
            return siuDev.sendAndRecvMsg(requestMsg, function (responseMsg) {
                if (responseMsg.result !== 0 || responseMsg.data == null) {
                    console.error(functionName + " --> Result: [" + responseMsg.result + "], data: [" + responseMsg.data + "].");
                    callback({ "success": false });
                    return;
                }

                callback({ "success": true, "data": responseMsg.data });
            });
        };

        //dat.haman add 20221104
        siuDev.devGetAuxiliaryStatus = function (auxType, callback) {
            const functionName = "GetAuxiliaryStatus";
            const requestMsg = {
                "function": functionName,
                "args": {
                    "argAccessToken": "reserved",
                    "argAlias": siuDev.alias,
                    "argItem": auxType,
                    "argAuxiliaryStatus": ""
                }
            };
            return siuDev.sendAndRecvMsg(requestMsg, function (responseMsg) {
                if (responseMsg.result !== 0 || responseMsg.data !== ValuesDef.APIReturnCode.Success) {
                    console.error(functionName + " --> Result: [" + responseMsg.result + "], data: [" + responseMsg.data + "].");
                    callback({ "success": false });
                    return;
                }

                callback({ "success": true, "data": responseMsg.args.argAuxiliaryStatus });
            });
        };
        //dat.haman add 20221104

        return siuDev;
    };
}

function CardReaderDevice() {
    /**
     * Create a new Card Reader device instance.
     * @param {function(any):boolean} sendMsg Handler for sending message
     * @param {string} name Name of device
     * @param {string} alias Alias of device
     * @returns New Card Reader device instance.
     */
    this.createNew = function (sendMsg, name, alias) {
        const cardReaderDev = (new DeviceBase()).createNew(sendMsg, name, alias);

        /**
         * Reset device.
         * @param {number} mode Reset Mode. Refer to ValuesDef.CardReaderResetMode.
         * @param {function({"success":boolean}):void} callback Callback for informing result.
         */
        cardReaderDev.devReset = function (mode, callback) {
            const functionName = "Reset4CardReader";
            const requestMsg = {
                "function": functionName,
                "args": {
                    "argAccessToken": "reserved",
                    "argAlias": cardReaderDev.alias,
                    "argOption": mode
                }
            };
            return cardReaderDev.sendAndRecvMsg(requestMsg, function (responseMsg) {
                if (responseMsg.result !== 0 || responseMsg.data !== ValuesDef.APIReturnCode.Success) {
                    console.error(functionName + " --> Result: [" + responseMsg.result + "], data: [" + responseMsg.data + "].");
                    callback({ "success": false });
                    return;
                }

                callback({ "success": true });
            });
        };

        /**
         * Update device status.
         * @param {function({"success":boolean}):void} callback Callback for informing result.
         */
        cardReaderDev.devUpdateStatus = function (callback) {
            const functionName = "UpdateStatus4CardReader";
            const requestMsg = {
                "function": functionName,
                "args": {
                    "argAccessToken": "reserved",
                    "argAlias": cardReaderDev.alias
                }
            };
            return cardReaderDev.sendAndRecvMsg(requestMsg, function (responseMsg) {
                if (responseMsg.result !== 0 || responseMsg.data !== ValuesDef.APIReturnCode.Success) {
                    console.error(functionName + " --> Result: [" + responseMsg.result + "], data: [" + responseMsg.data + "].");
                    callback({ "success": false });
                    return;
                }

                callback({ "success": true });
            });
        };

        /**
         * Get device status info
         * @param {function({"success":boolean,"data":{"m_deviceState":number, "m_mediaState":number, "m_retainBin":number, "m_chipPower":number, "m_usCard":number}}):void} callback Callback for informing result.
         */
        cardReaderDev.devGetInfo = function (callback) {
            const functionName = "GetInfo4CardReader";
            const requestMsg = {
                "function": functionName,
                "args": {
                    "argAccessToken": "reserved",
                    "argAlias": cardReaderDev.alias
                }
            };
            return cardReaderDev.sendAndRecvMsg(requestMsg, function (responseMsg) {
                if (responseMsg.result !== 0 || responseMsg.data === null) {
                    console.error(functionName + " --> Result: [" + responseMsg.result + "], data: [" + responseMsg.data + "].");
                    callback({ "success": false });
                    return;
                }

                callback({ "success": true, "data": responseMsg.data });
            });
        };

        /**
         * Read raw data asynchronously.
         * @param {function({"success":boolean}):void} callback Callback for informing result.
         */
        cardReaderDev.devReadRawDataAsyn = function (callback) {
            const functionName = "ReadRawDataAsyn";
            const requestMsg = {
                "function": functionName,
                "args": {
                    "argAccessToken": "reserved",
                    "argAlias": cardReaderDev.alias
                }
            };
            return cardReaderDev.sendAndRecvMsg(requestMsg, function (responseMsg) {
                if (responseMsg.result !== 0 || responseMsg.data !== ValuesDef.APIReturnCode.Success) {
                    console.error(functionName + " --> Result: [" + responseMsg.result + "], data: [" + responseMsg.data + "].");
                    callback({ "success": false });
                    return;
                }

                callback({ "success": true });
            });
        };

        /**
         * Cancel Read Raw Data.
         * @param {function({"success":boolean}):void} callback Callback for informing result.
         * */
        cardReaderDev.devCancelReadRawData = function (callback) {
            const functionName = "CancelReadRawData";
            const requestMsg = {
                "function": functionName,
                "args": {
                    "argAccessToken": "reserved",
                    "argAlias": cardReaderDev.alias
                }
            };
            return cardReaderDev.sendAndRecvMsg(requestMsg, function (responseMsg) {
                if (responseMsg.result !== 0 || responseMsg.data !== ValuesDef.APIReturnCode.Success) {
                    console.error(functionName + " --> Result: [" + responseMsg.result + "], data: [" + responseMsg.data + "].");
                    callback({ "success": false });
                    return;
                }

                callback({ "success": true });
            });
        };

        /**
         * Eject card.
         * @param {function({"success":boolean}):void} callback Callback for informing result.
         * */
        cardReaderDev.devEjectCard = function (callback) {
            const functionName = "EjectCard4CardReader";
            const requestMsg = {
                "function": functionName,
                "args": {
                    "argAccessToken": "reserved",
                    "argAlias": cardReaderDev.alias
                }
            };
            return cardReaderDev.sendAndRecvMsg(requestMsg, function (responseMsg) {
                if (responseMsg.result !== 0 || responseMsg.data !== ValuesDef.APIReturnCode.Success) {
                    console.error(functionName + " --> Result: [" + responseMsg.result + "], data: [" + responseMsg.data + "].");
                    callback({ "success": false });
                    return;
                }

                callback({ "success": true });
            });
        };

        /**
         * Retain card.
         * @param {function({"success":boolean}):void} callback Callback for informing result.
         * */
        cardReaderDev.devRetainCard = function (callback) {
            const functionName = "RetainCard4CardReader";
            const requestMsg = {
                "function": functionName,
                "args": {
                    "argAccessToken": "reserved",
                    "argAlias": cardReaderDev.alias
                }
            };
            return cardReaderDev.sendAndRecvMsg(requestMsg, function (responseMsg) {
                if (responseMsg.result !== 0 || responseMsg.data !== ValuesDef.APIReturnCode.Success) {
                    console.error(functionName + " --> Result: [" + responseMsg.result + "], data: [" + responseMsg.data + "].");
                    callback({ "success": false });
                    return;
                }

                callback({ "success": true });
            });
        };

        /**
         * Exchange data with IC chip.
         * @param {string} input Input data (Hex string).
         * @param {function({"success":boolean, "output":string}):void} callback Callback for informing result.
         * */
        cardReaderDev.devChipIO = function (input, callback) {
            const functionName = "ChipIO4CardReader";
            const requestMsg = {
                "function": functionName,
                "args": {
                    "argAccessToken": "reserved",
                    "argAlias": cardReaderDev.alias,
                    "argInputData": input,
                    "argRevData": ""
                }
            };
            return cardReaderDev.sendAndRecvMsg(requestMsg, function (responseMsg) {
                if (responseMsg.result !== 0 || responseMsg.data !== ValuesDef.APIReturnCode.Success) {
                    console.error(functionName + " --> Result: [" + responseMsg.result + "], data: [" + responseMsg.data + "].");
                    callback({ "success": false });
                    return;
                }

                callback({ "success": true, "output": responseMsg.args.argRevData });
            });
        };

        return cardReaderDev;
    };
}

//dat.haman add 20220908
function IDReaderDevice() {
    /**
     * Create a new ID Reader device instance.
     * @param {function(any):boolean} sendMsg Handler for sending message
     * @param {string} name Name of device
     * @param {string} alias Alias of device
     * @returns New ID Reader device instance.
     */
    this.createNew = function (sendMsg, name, alias) {
        const idReaderDev = (new DeviceBase()).createNew(sendMsg, name, alias);

        /**
         * Reset device.
         * @param {function({"success":boolean}):void} callback Callback for informing result.
         */
        idReaderDev.devReset = function (callback) {
            const functionName = "Reset4IDCard";
            const requestMsg = {
                "function": functionName,
                "args": {
                    "argAccessToken": "reserved",
                    "argAlias": idReaderDev.alias
                }
            };
            return idReaderDev.sendAndRecvMsg(requestMsg, function (responseMsg) {
                if (responseMsg.result !== 0 || responseMsg.data !== ValuesDef.APIReturnCode.Success) {
                    console.error(functionName + " --> Result: [" + responseMsg.result + "], data: [" + responseMsg.data + "].");
                    callback({ "success": false });
                    return;
                }

                callback({ "success": true });
            });
        };

        /**
         * Get device status info
         * @param {function({"success":boolean,"data":{"m_deviceState":number, "m_mediaState":number, "m_retainBin":number, "m_chipPower":number, "m_usCard":number}}):void} callback Callback for informing result.
         */
        idReaderDev.devGetInfo = function (callback) {
            const functionName = "GetInfo4IDCard";
            const requestMsg = {
                "function": functionName,
                "args": {
                    "argAccessToken": "reserved",
                    "argAlias": idReaderDev.alias
                }
            };
            return idReaderDev.sendAndRecvMsg(requestMsg, function (responseMsg) {
                if (responseMsg.result !== 0 || responseMsg.data === null) {
                    console.error(functionName + " --> Result: [" + responseMsg.result + "], data: [" + responseMsg.data + "].");
                    callback({ "success": false });
                    return;
                }

                callback({ "success": true, "data": responseMsg.data });
            });
        };

        /**
         * Scan ID Card asynchronously.
         * @param {function({"success":boolean}):void} callback Callback for informing result.
         */
        idReaderDev.devScan4IDCardAsyn = function (callback) {
            const functionName = "Scan4IDCardAsyn";
            const requestMsg = {
                "function": functionName,
                "args": {
                    "argAccessToken": "reserved",
                    "argAlias": idReaderDev.alias
                }
            };
            return idReaderDev.sendAndRecvMsg(requestMsg, function (responseMsg) {
                if (responseMsg.result !== 0 || responseMsg.data !== ValuesDef.APIReturnCode.Success) {
                    console.error(functionName + " --> Result: [" + responseMsg.result + "], data: [" + responseMsg.data + "].");
                    callback({ "success": false });
                    return;
                }

                callback({ "success": true });
            });
        };

        /**
         * Cancel Scan Data.
         * @param {function({"success":boolean}):void} callback Callback for informing result.
         * */
        idReaderDev.devCancelScan = function (callback) {
            const functionName = "CancelScan";
            const requestMsg = {
                "function": functionName,
                "args": {
                    "argAccessToken": "reserved",
                    "argAlias": idReaderDev.alias
                }
            };
            return idReaderDev.sendAndRecvMsg(requestMsg, function (responseMsg) {
                if (responseMsg.result !== 0 || responseMsg.data !== ValuesDef.APIReturnCode.Success) {
                    console.error(functionName + " --> Result: [" + responseMsg.result + "], data: [" + responseMsg.data + "].");
                    callback({ "success": false });
                    return;
                }

                callback({ "success": true });
            });
        };

        /**
         * Eject card.
         * @param {function({"success":boolean}):void} callback Callback for informing result.
         * */
        idReaderDev.devEjectCard = function (callback) {
            const functionName = "EjectCard";
            const requestMsg = {
                "function": functionName,
                "args": {
                    "argAccessToken": "reserved",
                    "argAlias": idReaderDev.alias
                }
            };
            return idReaderDev.sendAndRecvMsg(requestMsg, function (responseMsg) {
                if (responseMsg.result !== 0 || responseMsg.data !== ValuesDef.APIReturnCode.Success) {
                    console.error(functionName + " --> Result: [" + responseMsg.result + "], data: [" + responseMsg.data + "].");
                    callback({ "success": false });
                    return;
                }

                callback({ "success": true });
            });
        };

        /**
         * Retain card.
         * @param {function({"success":boolean}):void} callback Callback for informing result.
         * */
        idReaderDev.devRetainCard = function (callback) {
            const functionName = "RetainCard";
            const requestMsg = {
                "function": functionName,
                "args": {
                    "argAccessToken": "reserved",
                    "argAlias": idReaderDev.alias
                }
            };
            return idReaderDev.sendAndRecvMsg(requestMsg, function (responseMsg) {
                if (responseMsg.result !== 0 || responseMsg.data !== ValuesDef.APIReturnCode.Success) {
                    console.error(functionName + " --> Result: [" + responseMsg.result + "], data: [" + responseMsg.data + "].");
                    callback({ "success": false });
                    return;
                }

                callback({ "success": true });
            });
        };

        return idReaderDev;
    };
}
//dat.haman add 20220908

function PINDevice() {
    /**
     * Create a new PIN Pad device instance.
     * @param {function(any):boolean} sendMsg Handler for sending message
     * @param {string} name Name of device
     * @param {string} alias Alias of device
     * @returns New PIN Pad device instance.
     */
    this.createNew = function (sendMsg, name, alias) {
        const pinDev = (new DeviceBase()).createNew(sendMsg, name, alias);

        /**
         * Reset device.
         * @param {function({"success":boolean}):void} callback Callback for informing result.
         */
        pinDev.devReset = function (callback) {
            const functionName = "Reset4EPP";
            const requestMsg = {
                "function": functionName,
                "args": {
                    "argAccessToken": "reserved",
                    "argAlias": pinDev.alias
                }
            };
            return pinDev.sendAndRecvMsg(requestMsg, function (responseMsg) {
                if (responseMsg.result !== 0 || responseMsg.data !== ValuesDef.APIReturnCode.Success) {
                    console.error(functionName + " --> Result: [" + responseMsg.result + "], data: [" + responseMsg.data + "].");
                    callback({ "success": false });
                    return;
                }

                callback({ "success": true });
            });
        };

        /**
         * Update device status.
         * @param {function({"success":boolean}):void} callback Callback for informing result.
         */
        pinDev.devUpdateStatus = function (callback) {
            const functionName = "UpdateStatus4EPP";
            const requestMsg = {
                "function": functionName,
                "args": {
                    "argAccessToken": "reserved",
                    "argAlias": pinDev.alias
                }
            };
            return pinDev.sendAndRecvMsg(requestMsg, function (responseMsg) {
                if (responseMsg.result !== 0 || responseMsg.data !== ValuesDef.APIReturnCode.Success) {
                    console.error(functionName + " --> Result: [" + responseMsg.result + "], data: [" + responseMsg.data + "].");
                    callback({ "success": false });
                    return;
                }

                callback({ "success": true });
            });
        };

        /**
         * Get device status info
         * @param {function({"success":boolean,"data":{"m_deviceState":number, "m_mediaState":number, "m_encStat":string}}):void} callback Callback for informing result.
         */
        pinDev.devGetInfo = function (callback) {
            const functionName = "GetInfo4EPP";
            const requestMsg = {
                "function": functionName,
                "args": {
                    "argAccessToken": "reserved",
                    "argAlias": pinDev.alias
                }
            };
            return pinDev.sendAndRecvMsg(requestMsg, function (responseMsg) {
                if (responseMsg.result !== 0 || responseMsg.data === null) {
                    console.error(functionName + " --> Result: [" + responseMsg.result + "], data: [" + responseMsg.data + "].");
                    callback({ "success": false });
                    return;
                }

                callback({ "success": true, "data": responseMsg.data });
            });
        };

        /**
         * Get PIN asynchronously.
         * @param minLen {number} Minimum length of PIN.
         * @param maxLen {number} Maximum length of PIN.
         * @param autoEnd {number} 1: AutoEnd, 0:NoAutoEnd
         * @param activeKeys {string} Active keys. Format: "1,2,3,4,5,6,7,8,9,0,00,.,ENTER,CANCEL,CLEAR,BACKSPACE".
         * @param terminateKeys {string} Termination keys. Format: "CANCEL".
         * @param {function({"success":boolean}):void} callback Callback for informing result.
         */
        pinDev.devGetPinAsyn = function (minLen, maxLen, autoEnd, activeKeys, terminateKeys, callback) {
            const functionName = "GetPinAsyn";
            const requestMsg = {
                "function": functionName,
                "args": {
                    "argAccessToken": "reserved",
                    "argAlias": pinDev.alias,
                    "argMinLen": minLen,
                    "argMaxLen": maxLen,
                    "argAutoEnd": autoEnd,
                    "argMaskChar": 1,
                    "argActiveKeys": activeKeys,
                    "argTerminateKeys": terminateKeys
                }
            };
            return pinDev.sendAndRecvMsg(requestMsg, function (responseMsg) {
                if (responseMsg.result !== 0 || responseMsg.data !== ValuesDef.APIReturnCode.Success) {
                    console.error(functionName + " --> Result: [" + responseMsg.result + "], data: [" + responseMsg.data + "].");
                    callback({ "success": false });
                    return;
                }

                callback({ "success": true });
            });
        };

        /**
         * Cancel Get PIN.
         * @param {function({"success":boolean}):void} callback Callback for informing result.
         * */
        pinDev.devCancelGetPin = function (callback) {
            const functionName = "CancelGetPin";
            const requestMsg = {
                "function": functionName,
                "args": {
                    "argAccessToken": "reserved",
                    "argAlias": pinDev.alias
                }
            };
            return pinDev.sendAndRecvMsg(requestMsg, function (responseMsg) {
                if (responseMsg.result !== 0 || responseMsg.data !== ValuesDef.APIReturnCode.Success) {
                    console.error(functionName + " --> Result: [" + responseMsg.result + "], data: [" + responseMsg.data + "].");
                    callback({ "success": false });
                    return;
                }

                callback({ "success": true });
            });
        };

        /**
         * Get data asynchronously.
         * @param maxLen {number} Maximum length of PIN.
         * @param autoEnd {number} 1: AutoEnd, 0:NoAutoEnd
         * @param activeKeys {string} Active keys. Format: "1,2,3,4,5,6,7,8,9,0,00,.,ENTER,CANCEL,CLEAR,BACKSPACE".
         * @param terminateKeys {string} Termination keys. Format: "CANCEL".
         * @param {function({"success":boolean}):void} callback Callback for informing result.
         */
        pinDev.devGetDataAsyn = function (maxLen, autoEnd, activeKeys, terminateKeys, callback) {
            const functionName = "GetDataAsyn";
            const requestMsg = {
                "function": functionName,
                "args": {
                    "argAccessToken": "reserved",
                    "argAlias": pinDev.alias,
                    "argMaxLen": maxLen,
                    "argAutoEnd": autoEnd,
                    "argActivekeys": activeKeys,
                    "argTerminalKeys": terminateKeys
                }
            };
            return pinDev.sendAndRecvMsg(requestMsg, function (responseMsg) {
                if (responseMsg.result !== 0 || responseMsg.data !== ValuesDef.APIReturnCode.Success) {
                    console.error(functionName + " --> Result: [" + responseMsg.result + "], data: [" + responseMsg.data + "].");
                    callback({ "success": false });
                    return;
                }

                callback({ "success": true });
            });
        };

        /**
         * Cancel Get Data.
         * @param {function({"success":boolean}):void} callback Callback for informing result.
         * */
        pinDev.devCancelGetData = function (callback) {
            const functionName = "CancelGetData";
            const requestMsg = {
                "function": functionName,
                "args": {
                    "argAccessToken": "reserved",
                    "argAlias": pinDev.alias
                }
            };
            return pinDev.sendAndRecvMsg(requestMsg, function (responseMsg) {
                if (responseMsg.result !== 0 || responseMsg.data !== ValuesDef.APIReturnCode.Success) {
                    console.error(functionName + " --> Result: [" + responseMsg.result + "], data: [" + responseMsg.data + "].");
                    callback({ "success": false });
                    return;
                }

                callback({ "success": true });
            });
        };

        /**
         * Get PIN block.
         * @param pinBlockCustomerData {string} The customer data should be an ASCII string. Used for ANSI,
         * ISO-0 and ISO-1 algorithm to build the formatted PIN. For ANSI and ISO-0 the PAN (Primary Account Number,
         * without the check number) is supplied, for ISO-1 a ten digit transaction field is required.
         * If not used a null is required.
         * @param pinBlockXorData {string} If the formatted PIN is encrypted twice to build the resulting PIN block,
         * this data can be used to modify the result of the first encryption by an XOR-operation.
         * If this value is null no XOR-operation will be performed.
         * If the formatted PIN is not encrypted twice (i.e. if keyEncKeyName is null) this parameter is ignored.
         * @param pinBlockPaddingData {number} Specifies the padding character. The valid range is 0x00 to 0x0F.
         * Only the least significant nibble is used.This field is ignored for PIN block formats with fixed, sequential or random padding.
         * @param pinBlockFormat {string} Specifies the format of the PIN block. Possible values are:
         * "IBM3624", "ANSI", "ISO0", "ISO1", "ECI2", "ECI3", "VISA", "DIEBOLD", "DIEBOLDCO","VISA3", "BANKSYS", "EMV", "ISO3", "AP".
         * @param pinKeyName {string} Specifies the key used to encrypt the formatted PIN for the first time, NULL if no encryption is required.
         * If this specifies a double-length or triple-length key, triple DES encryption will be performed.
         * The key referenced by lpsKey must have the WFS_PIN_USEFUNCTION or WFS_PIN_USEPINREMOTE attribute.
         * If this specifies an RSA key, RSA encryption will be performed.
         * @param keyEncKeyName {string} Specifies the key used to format the once encrypted formatted PIN, NULL if no second encryption required.
         * The key referenced by lpsKeyEncKey must have the WFS_PIN_USEFUNCTION or WFS_PIN_USEPINREMOTE attribute.
         * If this specifies a double-length or triple-length key, triple DES encryption will be performed.
         * @param timeout {number} Timeout in 'ms'.
         * @param {function({"success":boolean,"data":string}):void} callback Callback for informing result.
         * */
        pinDev.devGetPinBlock = function (pinBlockCustomerData, pinBlockXorData, pinBlockPaddingData, pinBlockFormat, pinKeyName, keyEncKeyName, timeout, callback) {
            const functionName = "GetPinBlock";
            const requestMsg = {
                "function": functionName,
                "args": {
                    "argAccessToken": "reserved",
                    "argAlias": pinDev.alias,
                    "argStrCustomerData": pinBlockCustomerData,
                    "argStrXORData": pinBlockXorData,
                    "argiPadding": pinBlockPaddingData,
                    "argStrFormat": pinBlockFormat,
                    "argStrKey": pinKeyName,
                    "argStrEncKey": keyEncKeyName,
                    "argTimeout": timeout
                }
            };
            return pinDev.sendAndRecvMsg(requestMsg, function (responseMsg) {
                if (responseMsg.result !== 0 || responseMsg.data === null) {
                    console.error(functionName + " --> Result: [" + responseMsg.result + "], data: [" + responseMsg.data + "].");
                    callback({ "success": false });
                    return;
                }

                callback({ "success": true, "data": responseMsg.data });
            });
        };

        /**
         * Import key.
         * @param {string} keyName Specifies the name of key being loaded.
         * @param {string} keyValue Specifies the value of key to be loaded.<br/>
         * Hexadecimal string, e.g. "0123456789ABCDEF0123456789ABCDEF".
         * @param {string} keyUse Specifies the type of access for which the key can be used.<br/>
         * Possible values: "ALL", "FUNCTION", "MACING", "CRYPT", "KEYENCKEY", "SVENCKEY", "NODUPLICATE", "CONSTRUCT", "SECURECONSTRUCT", "SMALGORITHM", "ANSTR31MASTER", "PINLOCAL", "RSAPUBLIC", "RSAPRIVATE".<br/>
         * E.g. "CRYPT,KEYENCKEY".
         * @param {string} encKeyName Specifies a key name or a format name which was used to encrypt (in ECB mode) the key passed in 'keyValue'.
         * If it is null the key is loaded directly into the encryption module. It must be null if 'keyUse' contains "CONSTRUCT" or "SECURECONSTRUCT".
         * @param {function({"success":boolean,"data":string}):void} callback Callback for informing result.
         * */
        pinDev.devImportKey = function (keyName, keyValue, keyUse, encKeyName, callback) {
            const functionName = "ImportKey";
            const requestMsg = {
                "function": functionName,
                "args": {
                    "argAccessToken": "reserved",
                    "argAlias": pinDev.alias,
                    "argStrKeyName": keyName,
                    "argStrKeyValue": keyValue,
                    "argStrKeyUse": keyUse,
                    "argStrEncKeyName": encKeyName
                }
            };
            return pinDev.sendAndRecvMsg(requestMsg, function (responseMsg) {
                if (responseMsg.result !== 0 || responseMsg.data === null) {
                    console.error(functionName + " --> Result: [" + responseMsg.result + "], data: [" + responseMsg.data + "].");
                    callback({ "success": false });
                    return;
                }

                callback({ "success": true, "data": responseMsg.data });
            });
        };

        /**
         * Encrypt/decrypt data.
         * @param {string} mode Specifies to encrypt or decrypt. "E": encryption, "D": decryption, "R": random encryption.
         * @param {string} algorithm Specifies the encryption algorithm.<br/>
         * Possible values: "ECB", "CBC", "MAC", "RSA", "CFB", "ECMA", "3DESMAC", "3DESECB", "3DESCBC", "MAAMAC", "SMECB", "SMCBC", "SMMAC", "HMACSHA1", "TRIDESMAC2805", "SM4", "SM4MAC", "SM4CBC".
         * @param {string} keyName Specifies the name of the stored key. This value is ignored, if ‘mode’ equals “R”.
         * @param {number} paddingChar Specifies the padding character. This value is ignored, if ‘mode’ equals “R”. The valid character range is 0x00 to 0xFF.
         * @param {string} startValueKey Specifies the name of the stored key used to decrypt the 'startValue' to obtain the Initialization Vector.
         * If this parameter is null, 'startValue' is used as the Initialization Vector. This value is ignored, if ‘mode’ equals “R”.
         * @param {string} startValue DES and Triple DES initialization vector for CBC / CFB encryption and MACing.
         * If this parameter is null the default value for CBC / CFB / MAC is 16 hex digits 0x0. This value is ignored, if ‘mode’ equals “R”.
         * @param {string} cryptData Data to be encrypted or decrypted.
         * @param {function({"success":boolean,"data":string}):void} callback Callback for informing result.
         * */
        pinDev.devCrypt = function (mode, algorithm, keyName, paddingChar, startValueKey, startValue, cryptData, callback) {
            const functionName = "Crypt";
            const requestMsg = {
                "function": functionName,
                "args": {
                    "argAccessToken": "reserved",
                    "argAlias": pinDev.alias,
                    "argSrMode": mode,
                    "argStrAlgorithm": algorithm,
                    "argStrKeyName": keyName,
                    "argiPadChar": paddingChar,
                    "argStrIVName": startValueKey,
                    "argStrIVValue": startValue,
                    "argStrCryptData": cryptData
                }
            };
            return pinDev.sendAndRecvMsg(requestMsg, function (responseMsg) {
                if (responseMsg.result !== 0 || responseMsg.data === null) {
                    console.error(functionName + " --> Result: [" + responseMsg.result + "], data: [" + responseMsg.data + "].");
                    callback({ "success": false });
                    return;
                }

                callback({ "success": true, "data": responseMsg.data });
            });
        };

        /**
         * Get key details.
         * @param {function({"success":boolean,"data":{"bLoaded":boolean, "keyName":string, "keyUse":string}[]}):void} callback Callback for informing result.
         */
        pinDev.devGetKeyDetails = function (callback) {
            const functionName = "KeyDetails";
            const requestMsg = {
                "function": functionName,
                "args": {
                    "argAccessToken": "reserved",
                    "argAlias": pinDev.alias
                }
            };
            return pinDev.sendAndRecvMsg(requestMsg, function (responseMsg) {
                if (responseMsg.result !== 0 || responseMsg.data === null) {
                    console.error(functionName + " --> Result: [" + responseMsg.result + "], data: [" + responseMsg.data + "].");
                    callback({ "success": false });
                    return;
                }

                callback({ "success": true, "data": responseMsg.data });
            });
        };

        return pinDev;
    };
}

function CardDispenserDevice() {
    /**
     * Create a new Card Dispenser device instance.
     * @param {function(any):boolean} sendMsg Handler for sending message
     * @param {string} name Name of device
     * @param {string} alias Alias of device
     * @returns New Card Dispenser device instance.
     */
    this.createNew = function (sendMsg, name, alias) {
        const cardDispenserDev = (new DeviceBase()).createNew(sendMsg, name, alias);

        /**
         * Reset device.
         * @param {number} mode Reset Mode. Refer to ValuesDef.CardDispenserResetMode.
         * @param {function({"success":boolean}):void} callback Callback for informing result.
         */
        cardDispenserDev.devReset = function (mode, callback) {
            const functionName = "ResetCardDispense";
            const requestMsg = {
                "function": functionName,
                "args": {
                    "argAccessToken": "reserved",
                    "argAlias": cardDispenserDev.alias,
                    "argCommand": mode
                }
            };
            return cardDispenserDev.sendAndRecvMsg(requestMsg, function (responseMsg) {
                if (responseMsg.result !== 0 || responseMsg.data !== ValuesDef.APIReturnCode.Success) {
                    console.error(functionName + " --> Result: [" + responseMsg.result + "], data: [" + responseMsg.data + "].");
                    callback({ "success": false });
                    return;
                }

                callback({ "success": true });
            });
        };

        /**
         * Get device status info
         * @param {function({"success":boolean,"data":{"m_deviceState":number, "m_mediaState":number, "m_dispenserStatus":number, "m_shutterStatus":number, "m_transportStatus":number, "m_devPositionStatus":number}}):void} callback Callback for informing result.
         */
        cardDispenserDev.devGetInfo = function (callback) {
            const functionName = "GetInfoOfCardDispsense";
            const requestMsg = {
                "function": functionName,
                "args": {
                    "argAccessToken": "reserved",
                    "argAlias": cardDispenserDev.alias
                }
            };
            return cardDispenserDev.sendAndRecvMsg(requestMsg, function (responseMsg) {
                if (responseMsg.result !== 0 || responseMsg.data === null) {
                    console.error(functionName + " --> Result: [" + responseMsg.result + "], data: [" + responseMsg.data + "].");
                    callback({ "success": false });
                    return;
                }

                callback({ "success": true, "data": responseMsg.data });
            });
        };

        /**
         * Dispense card.
         * @param {number} supplyBin The number of the card unit from which the card should be dispensed. Refer to ValuesDef.CardDispenserSupplyBin.
         * @param {number} dispenseType If this field is set to 1 then the items will be moved to the exit slot, if it is 2 the items will be moved to the transport.<br/>
         * Refer to ValuesDef.CardDispenserDispenseType.
         * @param {function({"success":boolean}):void} callback Callback for informing result.
         */
        cardDispenserDev.devDispenseCard = function (supplyBin, dispenseType, callback) {
            const functionName = "DispenseCardEx";
            const requestMsg = {
                "function": functionName,
                "args": {
                    "argAccessToken": "reserved",
                    "argAlias": cardDispenserDev.alias,
                    "argSupplyBin": supplyBin,
                    "argType": dispenseType
                }
            };
            return cardDispenserDev.sendAndRecvMsg(requestMsg, function (responseMsg) {
                if (responseMsg.result !== 0 || responseMsg.data !== ValuesDef.APIReturnCode.Success) {
                    console.error(functionName + " --> Result: [" + responseMsg.result + "], data: [" + responseMsg.data + "].");
                    callback({ "success": false });
                    return;
                }

                callback({ "success": true });
            });
        };

        /**
         * Eject card.
         * @param {function({"success":boolean}):void} callback Callback for informing result.
         * */
        cardDispenserDev.devEjectCard = function (callback) {
            const functionName = "EjectCard4CardDispenser";
            const requestMsg = {
                "function": functionName,
                "args": {
                    "argAccessToken": "reserved",
                    "argAlias": cardDispenserDev.alias
                }
            };
            return cardDispenserDev.sendAndRecvMsg(requestMsg, function (responseMsg) {
                if (responseMsg.result !== 0 || responseMsg.data !== ValuesDef.APIReturnCode.Success) {
                    console.error(functionName + " --> Result: [" + responseMsg.result + "], data: [" + responseMsg.data + "].");
                    callback({ "success": false });
                    return;
                }

                callback({ "success": true });
            });
        };

        /**
         * Retain card.
         * @param {function({"success":boolean}):void} callback Callback for informing result.
         * */
        cardDispenserDev.devRetainCard = function (callback) {
            const functionName = "RetainCard4CardDispenser";
            const requestMsg = {
                "function": functionName,
                "args": {
                    "argAccessToken": "reserved",
                    "argAlias": cardDispenserDev.alias
                }
            };
            return cardDispenserDev.sendAndRecvMsg(requestMsg, function (responseMsg) {
                if (responseMsg.result !== 0 || responseMsg.data !== ValuesDef.APIReturnCode.Success) {
                    console.error(functionName + " --> Result: [" + responseMsg.result + "], data: [" + responseMsg.data + "].");
                    callback({ "success": false });
                    return;
                }

                callback({ "success": true });
            });
        };

        /**
         * Update status.<br/>
         * Before calling devGetCardUnitInfo, please call this function first.
         * @param {function({"success":boolean}):void} callback Callback for informing result.
         * */
        cardDispenserDev.devUpdateStatus = function (callback) {
            const functionName = "UpdateStatus4CardDispsense";
            const requestMsg = {
                "function": functionName,
                "args": {
                    "argAccessToken": "reserved",
                    "argAlias": cardDispenserDev.alias
                }
            };
            return cardDispenserDev.sendAndRecvMsg(requestMsg, function (responseMsg) {
                if (responseMsg.result !== 0 || responseMsg.data !== ValuesDef.APIReturnCode.Success) {
                    console.error(functionName + " --> Result: [" + responseMsg.result + "], data: [" + responseMsg.data + "].");
                    callback({ "success": false });
                    return;
                }

                callback({ "success": true });
            });
        };

        /**
         * Get card unit info
         * @param {string} number Card unit number. Refer to ValuesDef.CardDispenserSupplyBin.
         * @param {number} type Info type. Refer to ValuesDef.CardDispenserCardUnitInfoType.
         * @param {function({"success":boolean,"data":{string}}):void} callback Callback for informing result. <br/>
         * If parameter 'type' equals "2", returned 'data' will be "SUPPLYBIN" or "RETAINBIN".
         */
        cardDispenserDev.devGetCardUnitInfo = function (number, type, callback) {
            const functionName = "GetCardUnitInfo4CardDispenser";
            const requestMsg = {
                "function": functionName,
                "args": {
                    "argAccessToken": "reserved",
                    "argAlias": cardDispenserDev.alias,
                    "argNumber": number,
                    "argUnitType": type
                }
            };
            return cardDispenserDev.sendAndRecvMsg(requestMsg, function (responseMsg) {
                if (responseMsg.result !== 0 || responseMsg.data === null) {
                    console.error(functionName + " --> Result: [" + responseMsg.result + "], data: [" + responseMsg.data + "].");
                    callback({ "success": false });
                    return;
                }

                callback({ "success": true, "data": responseMsg.data });
            });
        };

        /**
         * Set card unit info.
         * @param {string} number Card unit number. Refer to ValuesDef.CardDispenserSupplyBin.
         * @param {number} type Info type. Refer to ValuesDef.CardDispenserCardUnitInfoType.
         * @param {string} value Value to be set.
         * @param {function({"success":boolean}):void} callback Callback for informing result.
         */
        cardDispenserDev.devSetCardUnitInfo = function (number, type, value, callback) {
            const functionName = "SetCUInfo4CardDispenser";
            const requestMsg = {
                "function": functionName,
                "args": {
                    "argAccessToken": "reserved",
                    "argAlias": cardDispenserDev.alias,
                    "argNumber": number,
                    "argUnitType": type,
                    "argValue": value
                }
            };
            return cardDispenserDev.sendAndRecvMsg(requestMsg, function (responseMsg) {
                if (responseMsg.result !== 0 || responseMsg.data !== ValuesDef.APIReturnCode.Success) {
                    console.error(functionName + " --> Result: [" + responseMsg.result + "], data: [" + responseMsg.data + "].");
                    callback({ "success": false });
                    return;
                }

                callback({ "success": true, "data": responseMsg.data });
            });
        };

        /**
         * Save card unit info after setting.
         * @param {function({"success":boolean}):void} callback Callback for informing result.
         */
        cardDispenserDev.devSaveCardUnitInfo = function (callback) {
            const functionName = "SetCardUnitInfo4CardDispenser";
            const requestMsg = {
                "function": functionName,
                "args": {
                    "argAccessToken": "reserved",
                    "argAlias": cardDispenserDev.alias,
                    "argNumber": "", //Useless parameter
                    "argUnitType": ValuesDef.CardDispenserCardUnitInfoType.COUNT //Useless parameter
                }
            };
            return cardDispenserDev.sendAndRecvMsg(requestMsg, function (responseMsg) {
                if (responseMsg.result !== 0 || responseMsg.data !== ValuesDef.APIReturnCode.Success) {
                    console.error(functionName + " --> Result: [" + responseMsg.result + "], data: [" + responseMsg.data + "].");
                    callback({ "success": false });
                    return;
                }

                callback({ "success": true, "data": responseMsg.data });
            });
        };

        return cardDispenserDev;
    };
}

function ReceiptPrinterDevice() {
    /**
     * Create a new Receipt Printer device instance.
     * @param {function(any):boolean} sendMsg Handler for sending message
     * @param {string} name Name of device
     * @param {string} alias Alias of device
     * @returns New Receipt Printer device instance.
     */
    this.createNew = function (sendMsg, name, alias) {
        const receiptPrinterDev = (new DeviceBase()).createNew(sendMsg, name, alias);

        /**
         * Reset device.
         * @param {function({"success":boolean}):void} callback Callback for informing result.
         */
        receiptPrinterDev.devReset = function (callback) {
            const functionName = "Reset4RPTR";
            const requestMsg = {
                "function": functionName,
                "args": {
                    "argAccessToken": "reserved",
                    "argAlias": receiptPrinterDev.alias
                }
            };
            return receiptPrinterDev.sendAndRecvMsg(requestMsg, function (responseMsg) {
                if (responseMsg.result !== 0 || responseMsg.data !== ValuesDef.APIReturnCode.Success) {
                    console.error(functionName + " --> Result: [" + responseMsg.result + "], data: [" + responseMsg.data + "].");
                    callback({ "success": false });
                    return;
                }

                callback({ "success": true });
            });
        };

        /**
         * Get device status info
         * @param {function({"success":boolean,"data":{"m_deviceState":number, "m_mediaState":number, "m_paperStatus":number}}):void} callback Callback for informing result.
         */
        receiptPrinterDev.devGetInfo = function (callback) {
            const functionName = "GetInfo4RPTR";
            const requestMsg = {
                "function": functionName,
                "args": {
                    "argAccessToken": "reserved",
                    "argAlias": receiptPrinterDev.alias
                }
            };
            return receiptPrinterDev.sendAndRecvMsg(requestMsg, function (responseMsg) {
                if (responseMsg.result !== 0 || responseMsg.data === null) {
                    console.error(functionName + " --> Result: [" + responseMsg.result + "], data: [" + responseMsg.data + "].");
                    callback({ "success": false });
                    return;
                }

                callback({ "success": true, "data": responseMsg.data });
            });
        };

        /**
         * Print raw data.
         * @param {string} content Raw data to be printed.
         * @param {function({"success":boolean}):void} callback Callback for informing result.
         */
        receiptPrinterDev.devPrintRawData = function (content, callback) {
            const functionName = "PrintRawData4RPTR";
            const requestMsg = {
                "function": functionName,
                "args": {
                    "argAccessToken": "reserved",
                    "argAlias": receiptPrinterDev.alias,
                    "argData": content
                }
            };
            return receiptPrinterDev.sendAndRecvMsg(requestMsg, function (responseMsg) {
                if (responseMsg.result !== 0 || responseMsg.data !== ValuesDef.APIReturnCode.Success) {
                    console.error(functionName + " --> Result: [" + responseMsg.result + "], data: [" + responseMsg.data + "].");
                    callback({ "success": false });
                    return;
                }

                callback({ "success": true });
            });
        };

        /**
         * Print form.
         * @param {string} formName Form name.
         * @param {string} fieldValues Field values, format: key=value#key=value.
         * @param {function({"success":boolean}):void} callback Callback for informing result.
         * */
        receiptPrinterDev.devPrintForm = function (formName, fieldValues, callback) {
            const functionName = "PrintForm4RPTR";
            const requestMsg = {
                "function": functionName,
                "args": {
                    "argAccessToken": "reserved",
                    "argAlias": receiptPrinterDev.alias,
                    "argFormName": formName,
                    "argFieldValues": fieldValues
                }
            };
            return receiptPrinterDev.sendAndRecvMsg(requestMsg, function (responseMsg) {
                if (responseMsg.result !== 0 || responseMsg.data !== ValuesDef.APIReturnCode.Success) {
                    console.error(functionName + " --> Result: [" + responseMsg.result + "], data: [" + responseMsg.data + "].");
                    callback({ "success": false });
                    return;
                }

                callback({ "success": true });
            });
        };

        /**
         * Print data.
         * @param {string[]} dataList Data list.
         * @param {function({"success":boolean}):void} callback Callback for informing result.
         * */
        receiptPrinterDev.devPrintData = function (dataList, callback) {
            const functionName = "PrintData4RPTR";
            const requestMsg = {
                "function": functionName,
                "args": {
                    "argAccessToken": "reserved",
                    "argAlias": receiptPrinterDev.alias,
                    "argData": dataList
                }
            };
            return receiptPrinterDev.sendAndRecvMsg(requestMsg, function (responseMsg) {
                if (responseMsg.result !== 0 || responseMsg.data !== ValuesDef.APIReturnCode.Success) {
                    console.error(functionName + " --> Result: [" + responseMsg.result + "], data: [" + responseMsg.data + "].");
                    callback({ "success": false });
                    return;
                }

                callback({ "success": true });
            });
        };

        /**
         * Cut paper.
         * @param {function({"success":boolean}):void} callback Callback for informing result.
         * */
        receiptPrinterDev.devCutPaper = function (callback) {
            const functionName = "CutPaper4RPTR";
            const requestMsg = {
                "function": functionName,
                "args": {
                    "argAccessToken": "reserved",
                    "argAlias": receiptPrinterDev.alias
                }
            };
            return receiptPrinterDev.sendAndRecvMsg(requestMsg, function (responseMsg) {
                if (responseMsg.result !== 0 || responseMsg.data !== ValuesDef.APIReturnCode.Success) {
                    console.error(functionName + " --> Result: [" + responseMsg.result + "], data: [" + responseMsg.data + "].");
                    callback({ "success": false });
                    return;
                }

                callback({ "success": true });
            });
        };

        /**
         * Retract paper.
         * @param {function({"success":boolean}):void} callback Callback for informing result.
         * */
        receiptPrinterDev.devRetractPaper = function (callback) {
            const functionName = "RetractPaper4RPTR";
            const requestMsg = {
                "function": functionName,
                "args": {
                    "argAccessToken": "reserved",
                    "argAlias": receiptPrinterDev.alias
                }
            };
            return receiptPrinterDev.sendAndRecvMsg(requestMsg, function (responseMsg) {
                if (responseMsg.result !== 0 || responseMsg.data !== ValuesDef.APIReturnCode.Success) {
                    console.error(functionName + " --> Result: [" + responseMsg.result + "], data: [" + responseMsg.data + "].");
                    callback({ "success": false });
                    return;
                }

                callback({ "success": true });
            });
        };

        return receiptPrinterDev;
    };
}

function CameraDevice() {
    /**
     * Create a new Camera device instance.
     * @param {function(any):boolean} sendMsg Handler for sending message
     * @param {string} name Name of device
     * @param {string} alias Alias of device
     * @returns New Camera device instance.
     */
    this.createNew = function (sendMsg, name, alias) {
        const cameraDev = (new DeviceBase()).createNew(sendMsg, name, alias);

        /**
         * Reset device.
         * @param {function({"success":boolean}):void} callback Callback for informing result.
         */
        cameraDev.devReset = function (callback) {
            const functionName = "Reset4CAM";
            const requestMsg = {
                "function": functionName,
                "args": {
                    "argAccessToken": "reserved",
                    "argAlias": cameraDev.alias
                }
            };
            return cameraDev.sendAndRecvMsg(requestMsg, function (responseMsg) {
                if (responseMsg.result !== 0 || responseMsg.data !== ValuesDef.APIReturnCode.Success) {
                    console.error(functionName + " --> Result: [" + responseMsg.result + "], data: [" + responseMsg.data + "].");
                    callback({ "success": false });
                    return;
                }

                callback({ "success": true });
            });
        };

        /**
         * Update status.<br/>
         * Before calling devGetInfo, please call this function first.
         * @param {function({"success":boolean}):void} callback Callback for informing result.
         * */
        cameraDev.devUpdateStatus = function (callback) {
            const functionName = "UpdateStatus4CAM";
            const requestMsg = {
                "function": functionName,
                "args": {
                    "argAccessToken": "reserved",
                    "argAlias": cameraDev.alias
                }
            };
            return cameraDev.sendAndRecvMsg(requestMsg, function (responseMsg) {
                if (responseMsg.result !== 0 || responseMsg.data !== ValuesDef.APIReturnCode.Success) {
                    console.error(functionName + " --> Result: [" + responseMsg.result + "], data: [" + responseMsg.data + "].");
                    callback({ "success": false });
                    return;
                }

                callback({ "success": true });
            });
        };

        /**
         * Get device status info
         * @param {function({"success":boolean,"data":{"m_deviceState":number, "m_mediaState":number, "m_lastErrorCode":string}}):void} callback Callback for informing result.
         */
        cameraDev.devGetInfo = function (callback) {
            const functionName = "GetInfo4CAM";
            const requestMsg = {
                "function": functionName,
                "args": {
                    "argAccessToken": "reserved",
                    "argAlias": cameraDev.alias
                }
            };
            return cameraDev.sendAndRecvMsg(requestMsg, function (responseMsg) {
                if (responseMsg.result !== 0 || responseMsg.data === null) {
                    console.error(functionName + " --> Result: [" + responseMsg.result + "], data: [" + responseMsg.data + "].");
                    callback({ "success": false });
                    return;
                }

                callback({ "success": true, "data": responseMsg.data });
            });
        };

        /**
         * Start take picture.
         * @param {number} cameraIdx Camera index. Refer to ValuesDef.CameraIndex.
         * @param {{"x":number, "y":number, "width":number, "height":number}} windowPosition Video window start position.
         * @param {number} timeout Timeout in ms.
         * @param {function({"success":boolean}):void} callback Callback for informing result.
         */
        cameraDev.devStartTakePicture = function (cameraIdx, windowPosition, timeout, callback) {
            const functionName = "StartTakePicture";
            const requestMsg = {
                "function": functionName,
                "args": {
                    "argAccessToken": "reserved",
                    "argAlias": cameraDev.alias,
                    "argName": cameraIdx,
                    "argPos": windowPosition,
                    "argTimeout": timeout
                }
            };
            return cameraDev.sendAndRecvMsg(requestMsg, function (responseMsg) {
                if (responseMsg.result !== 0 || responseMsg.data !== ValuesDef.APIReturnCode.Success) {
                    console.error(functionName + " --> Result: [" + responseMsg.result + "], data: [" + responseMsg.data + "].");
                    callback({ "success": false });
                    return;
                }

                callback({ "success": true });
            });
        };

        /**
         * Take picture.
         * @param {number} cameraIdx Camera index. Refer to ValuesDef.CameraIndex.
         * @param {string} path Image file saving path.
         * @param {function({"success":boolean}):void} callback Callback for informing result.
         * */
        cameraDev.devTakePicture = function (cameraIdx, path, callback) {
            const functionName = "TakePictureWithInputPath";
            const requestMsg = {
                "function": functionName,
                "args": {
                    "argAccessToken": "reserved",
                    "argAlias": cameraDev.alias,
                    "argName": cameraIdx,
                    "argPath": path
                }
            };
            return cameraDev.sendAndRecvMsg(requestMsg, function (responseMsg) {
                if (responseMsg.result !== 0 || responseMsg.data !== ValuesDef.APIReturnCode.Success) {
                    console.error(functionName + " --> Result: [" + responseMsg.result + "], data: [" + responseMsg.data + "].");
                    callback({ "success": false });
                    return;
                }

                callback({ "success": true });
            });
        };

        /**
         * Stop take picture.
         * @param {function({"success":boolean}):void} callback Callback for informing result.
         */
        cameraDev.devStopTakePicture = function (callback) {
            const functionName = "StopTakePicture";
            const requestMsg = {
                "function": functionName,
                "args": {
                    "argAccessToken": "reserved",
                    "argAlias": cameraDev.alias
                }
            };
            return cameraDev.sendAndRecvMsg(requestMsg, function (responseMsg) {
                if (responseMsg.result !== 0 || responseMsg.data !== ValuesDef.APIReturnCode.Success) {
                    console.error(functionName + " --> Result: [" + responseMsg.result + "], data: [" + responseMsg.data + "].");
                    callback({ "success": false });
                    return;
                }

                callback({ "success": true });
            });
        };

        return cameraDev;
    };
}

function FeedChannelDevice() {
    /**
     * Create a new Feed Channel device instance.
     * @param {function(any):boolean} sendMsg Handler for sending message
     * @param {string} name Name of device
     * @param {string} alias Alias of device
     * @returns New Feed Channel device instance.
     */
    this.createNew = function (sendMsg, name, alias) {
        const feedChannelDev = (new DeviceBase()).createNew(sendMsg, name, alias);

        /**
         * Reset device.
         * @param {function({"success":boolean}):void} callback Callback for informing result.
         */
        feedChannelDev.devReset = function (callback) {
            const functionName = "Reset4FeedChannel";
            const requestMsg = {
                "function": functionName,
                "args": {
                    "argAccessToken": "reserved",
                    "argAlias": feedChannelDev.alias
                }
            };
            return feedChannelDev.sendAndRecvMsg(requestMsg, function (responseMsg) {
                if (responseMsg.result !== 0 || responseMsg.data !== ValuesDef.APIReturnCode.Success) {
                    console.error(functionName + " --> Result: [" + responseMsg.result + "], data: [" + responseMsg.data + "].");
                    callback({ "success": false });
                    return;
                }

                callback({ "success": true });
            });
        };

        /**
         * Get device status info
         * @param {function({"success":boolean,"info":{
         * "m_deviceState":number,
         * "m_mediaState":number,
         * "retractBinState":number,
         * "retractBinCount":number
         * }}):void} callback Callback for informing result.<br/>
         * Refer to ValuesDef.FeedChannelRetractBinState for possible values of "retractBinState".
         */
        feedChannelDev.devGetInfo = function (callback) {
            const functionName = "GetInfo4FeedChannel";
            const requestMsg = {
                "function": functionName,
                "args": {
                    "argAccessToken": "reserved",
                    "argAlias": feedChannelDev.alias
                }
            };
            return feedChannelDev.sendAndRecvMsg(requestMsg, function (responseMsg) {
                if (responseMsg.result !== 0 || responseMsg.data === null) {
                    console.error(functionName + " --> Result: [" + responseMsg.result + "], data: [" + responseMsg.data + "].");
                    callback({ "success": false });
                    return;
                }

                callback({ "success": true, "info": responseMsg.data });
            });
        };

        /**
         * Eject paper.
         * @param {function({"success":boolean}):void} callback Callback for informing result.
         */
        feedChannelDev.devEjectPaper = function (callback) {
            const functionName = "EjectPaper";
            const requestMsg = {
                "function": functionName,
                "args": {
                    "argAccessToken": "reserved",
                    "argAlias": feedChannelDev.alias
                }
            };
            return feedChannelDev.sendAndRecvMsg(requestMsg, function (responseMsg) {
                if (responseMsg.result !== 0 || responseMsg.data !== ValuesDef.APIReturnCode.Success) {
                    console.error(functionName + " --> Result: [" + responseMsg.result + "], data: [" + responseMsg.data + "].");
                    callback({ "success": false });
                    return;
                }

                callback({ "success": true });
            });
        };

        /**
         * Retract paper.
         * @param {function({"success":boolean}):void} callback Callback for informing result.
         */
        feedChannelDev.devRetractPaper = function (callback) {
            const functionName = "RetractPaper4FeedChannel";
            const requestMsg = {
                "function": functionName,
                "args": {
                    "argAccessToken": "reserved",
                    "argAlias": feedChannelDev.alias
                }
            };
            return feedChannelDev.sendAndRecvMsg(requestMsg, function (responseMsg) {
                if (responseMsg.result !== 0 || responseMsg.data !== ValuesDef.APIReturnCode.Success) {
                    console.error(functionName + " --> Result: [" + responseMsg.result + "], data: [" + responseMsg.data + "].");
                    callback({ "success": false });
                    return;
                }

                callback({ "success": true });
            });
        };

        /**
         * Feed paper and read image asynchronously.
         * @param {{
         * "ReadFrontImage":boolean,
         * "ReadBackImage":boolean,
         * "ReadCodeLine":boolean,
         * "FrontImagePath":string,
         * "BackImagePath":string,
         * "FrontImageColorFormat":number,
         * "BackImageColorFormat":number,
         * "CodeLineFormat":number,
         * "Timeout":number}} args Parameters for reading image.<br/>
         * Refer to ValuesDef.FeedChannelImageColorFormat for possible values of "FrontImageColorFormat" and "BackImageColorFormat".
         * Refer to ValuesDef.FeedChannelCodeLineFormat for possible values of "CodeLineFormat".
         * @param {function({"success":boolean}):void} callback Callback for informing result.
         */
        feedChannelDev.devFeedPaperAndReadImageAsyn = function (args, callback) {
            const functionName = "FeedPaperAndReadImageAsyn";
            const requestMsg = {
                "function": functionName,
                "args": {
                    "argAccessToken": "reserved",
                    "argAlias": feedChannelDev.alias,
                    "argFeedPaperAndReadImageInArgs": args
                }
            };
            return feedChannelDev.sendAndRecvMsg(requestMsg, function (responseMsg) {
                if (responseMsg.result !== 0 || responseMsg.data !== ValuesDef.APIReturnCode.Success) {
                    console.error(functionName + " --> Result: [" + responseMsg.result + "], data: [" + responseMsg.data + "].");
                    callback({ "success": false });
                    return;
                }

                callback({ "success": true });
            });
        };

        /**
         * Feed paper without reading image asynchronously.
         * @param {function({"success":boolean}):void} callback Callback for informing result.
         */
        feedChannelDev.devFeedPaperWithoutReadImageAsyn = function (callback) {
            const functionName = "FeedPaperWithoutReadImageAsyn";
            const requestMsg = {
                "function": functionName,
                "args": {
                    "argAccessToken": "reserved",
                    "argAlias": feedChannelDev.alias
                }
            };
            return feedChannelDev.sendAndRecvMsg(requestMsg, function (responseMsg) {
                if (responseMsg.result !== 0 || responseMsg.data !== ValuesDef.APIReturnCode.Success) {
                    console.error(functionName + " --> Result: [" + responseMsg.result + "], data: [" + responseMsg.data + "].");
                    callback({ "success": false });
                    return;
                }

                callback({ "success": true });
            });
        };

        /**
         * Cancel feeding paper.
         * @param {function({"success":boolean}):void} callback Callback for informing result.
         */
        feedChannelDev.devCancelFeedPaper = function (callback) {
            const functionName = "CancelFeedPaper";
            const requestMsg = {
                "function": functionName,
                "args": {
                    "argAccessToken": "reserved",
                    "argAlias": feedChannelDev.alias
                }
            };
            return feedChannelDev.sendAndRecvMsg(requestMsg, function (responseMsg) {
                if (responseMsg.result !== 0 || responseMsg.data !== ValuesDef.APIReturnCode.Success) {
                    console.error(functionName + " --> Result: [" + responseMsg.result + "], data: [" + responseMsg.data + "].");
                    callback({ "success": false });
                    return;
                }

                callback({ "success": true });
            });
        };

        /**
         * Reset retract bin count.
         * @param {function({"success":boolean}):void} callback Callback for informing result.
         */
        feedChannelDev.devResetCount = function (callback) {
            const functionName = "ResetCount4FeedChannel";
            const requestMsg = {
                "function": functionName,
                "args": {
                    "argAccessToken": "reserved",
                    "argAlias": feedChannelDev.alias
                }
            };
            return feedChannelDev.sendAndRecvMsg(requestMsg, function (responseMsg) {
                if (responseMsg.result !== 0 || responseMsg.data !== ValuesDef.APIReturnCode.Success) {
                    console.error(functionName + " --> Result: [" + responseMsg.result + "], data: [" + responseMsg.data + "].");
                    callback({ "success": false });
                    return;
                }

                callback({ "success": true });
            });
        };

        /**
         * Update Status. Before getting status info, please call this function.
         * @param {function({"success":boolean}):void} callback Callback for informing result.
         */
        feedChannelDev.devUpdateStatus = function (callback) {
            const functionName = "UpdateStatus4FeedChannel";
            const requestMsg = {
                "function": functionName,
                "args": {
                    "argAccessToken": "reserved",
                    "argAlias": feedChannelDev.alias
                }
            };
            return feedChannelDev.sendAndRecvMsg(requestMsg, function (responseMsg) {
                if (responseMsg.result !== 0 || responseMsg.data !== ValuesDef.APIReturnCode.Success) {
                    console.error(functionName + " --> Result: [" + responseMsg.result + "], data: [" + responseMsg.data + "].");
                    callback({ "success": false });
                    return;
                }

                callback({ "success": true });
            });
        };

        /**
         * Media control.
         * @param {string} ctrlType Media control type.<br/>
         * Possible values: "RESETMANNEREJECT", "RESETMANNERRETRACT", "RESETMANNERSPECIFYBYSP", "MEDIACTRLRETRACT", "MEDIACTRLATPFORWARD", "MEDIACTRLATPBACKWARD", "MEDIAFLUSHCTRLATPFORWARD", "MEDIAFLUSHCTRLATPBACKWARD".
         * @param {function({"success":boolean}):void} callback Callback for informing result.
         */
        feedChannelDev.devMediaControl = function (ctrlType, callback) {
            const functionName = "MediaControl4FeedChannel";
            const requestMsg = {
                "function": functionName,
                "args": {
                    "argAccessToken": "reserved",
                    "argAlias": feedChannelDev.alias,
                    "ctrlType": ctrlType
                }
            };
            return feedChannelDev.sendAndRecvMsg(requestMsg, function (responseMsg) {
                if (responseMsg.result !== 0 || responseMsg.data !== ValuesDef.APIReturnCode.Success) {
                    console.error(functionName + " --> Result: [" + responseMsg.result + "], data: [" + responseMsg.data + "].");
                    callback({ "success": false });
                    return;
                }

                callback({ "success": true });
            });
        };

        return feedChannelDev;
    };
}

function CDMDevice() {
    /**
     * Create a new CDM device instance.
     * @param {function(any):boolean} sendMsg Handler for sending message
     * @param {string} name Name of device
     * @param {string} alias Alias of device
     * @returns New CDM device instance.
     */
    this.createNew = function (sendMsg, name, alias) {
        const cdmDev = (new DeviceBase()).createNew(sendMsg, name, alias);

        /**
         * Reset device.
         * @param {number} retractArea This field is used if items are to be moved to the stacker, the transport, a retract cash unit or to item cassettes.
         * Refer to ValuesDef.CDMCIMResetRetractArea.
         * @param {function({"success":boolean}):void} callback Callback for informing result.
         */
        cdmDev.devReset = function (retractArea, callback) {
            const functionName = "Reset4CDM";
            const requestMsg = {
                "function": functionName,
                "args": {
                    "argAccessToken": "reserved",
                    "argAlias": cdmDev.alias,
                    "argArea": retractArea
                }
            };
            return cdmDev.sendAndRecvMsg(requestMsg, function (responseMsg) {
                if (responseMsg.result !== 0 || responseMsg.data !== ValuesDef.APIReturnCode.Success) {
                    console.error(functionName + " --> Result: [" + responseMsg.result + "], data: [" + responseMsg.data + "].");
                    callback({ "success": false });
                    return;
                }

                callback({ "success": true });
            });
        };

        /**
         * Update Status. Before getting status info, please call this function.
         * @param {function({"success":boolean}):void} callback Callback for informing result.
         */
        cdmDev.devUpdateStatus = function (callback) {
            const functionName = "UpdateStatus4CDM";
            const requestMsg = {
                "function": functionName,
                "args": {
                    "argAccessToken": "reserved",
                    "argAlias": cdmDev.alias
                }
            };
            return cdmDev.sendAndRecvMsg(requestMsg, function (responseMsg) {
                if (responseMsg.result !== 0 || responseMsg.data !== ValuesDef.APIReturnCode.Success) {
                    console.error(functionName + " --> Result: [" + responseMsg.result + "], data: [" + responseMsg.data + "].");
                    callback({ "success": false });
                    return;
                }

                callback({ "success": true });
            });
        };

        /**
         * Get device status info
         * @param {function({"success":boolean,"data":{
         * "m_deviceState":number,
         * "m_statusOfDispenser":number,
         * "m_isEmpty4IntermediaStacker":boolean,
         * "m_isEmpty4OutPosition":boolean,
         * "m_isEmpty4Transport":boolean,
         * "m_statusOfShutter":number,
         * "m_statusOfIntermediaStacker":number,
         * "m_statusOfTransport":number,
         * "m_statusOfOutPosition":number
         * }}):void} callback Callback for informing result.
         */
        cdmDev.devGetInfo = function (callback) {
            const functionName = "GetInfo4CDM";
            const requestMsg = {
                "function": functionName,
                "args": {
                    "argAccessToken": "reserved",
                    "argAlias": cdmDev.alias
                }
            };
            return cdmDev.sendAndRecvMsg(requestMsg, function (responseMsg) {
                if (responseMsg.result !== 0 || responseMsg.data === null) {
                    console.error(functionName + " --> Result: [" + responseMsg.result + "], data: [" + responseMsg.data + "].");
                    callback({ "success": false });
                    return;
                }

                callback({ "success": true, "data": responseMsg.data });
            });
        };

        /**
         * Denominate notes.
         * @param {number} amount Amount.
         * @param {string} currencyId Currency ID.
         * @param {function({"success":boolean,"denomination":Map<string,number>}):void} callback Callback for informing result.
         */
        cdmDev.devDenominate = function (amount, currencyId, callback) {
            const functionName = "Denominate1";
            const requestMsg = {
                "function": functionName,
                "args": {
                    "argAccessToken": "reserved",
                    "argAlias": cdmDev.alias,
                    "argAmount": amount,
                    "argCurrencyID": currencyId,
                    "argOutDenomination": null
                }
            };
            return cdmDev.sendAndRecvMsg(requestMsg, function (responseMsg) {
                if (responseMsg.result !== 0 || responseMsg.data !== ValuesDef.APIReturnCode.Success) {
                    console.error(functionName + " --> Result: [" + responseMsg.result + "], data: [" + responseMsg.data + "].");
                    callback({ "success": false });
                    return;
                }

                callback({
                    "success": true,
                    "denomination": ObjectToMap(responseMsg.args.argOutDenomination)
                });
            });
        };

        /**
         * Dispense notes.
         * @param {Map<string,int>} inDenomination Input denomination info.
         * @param {function({"success":boolean,"denomination":Map<string,number>}):void} callback Callback for informing result.
         */
        cdmDev.devDispense = function (inDenomination, callback) {
            const functionName = "Dispense1";
            const requestMsg = {
                "function": functionName,
                "args": {
                    "argAccessToken": "reserved",
                    "argAlias": cdmDev.alias,
                    "argInDenomination": MapToObject(inDenomination),
                    "argOutDenomination": null
                }
            };
            return cdmDev.sendAndRecvMsg(requestMsg, function (responseMsg) {
                if (responseMsg.result !== 0 || responseMsg.data !== ValuesDef.APIReturnCode.Success) {
                    console.error(functionName + " --> Result: [" + responseMsg.result + "], data: [" + responseMsg.data + "].");
                    callback({ "success": false });
                    return;
                }

                callback({
                    "success": true,
                    "denomination": ObjectToMap(responseMsg.args.argOutDenomination)
                });
            });
        };

        /**
         * Dispense notes with error code
         * @param {Map<string,int>} inDenomination Input denomination info.
         * @param {function({"success":boolean,"denomination":Map<string,number>}):void} callback Callback for informing result.
         */
        cdmDev.devDispenseWithErrorCode = function (inDenomination, callback) {
            const functionName = "Dispense1";
            const requestMsg = {
                "function": functionName,
                "args": {
                    "argAccessToken": "reserved",
                    "argAlias": cdmDev.alias,
                    "argInDenomination": MapToObject(inDenomination),
                    "argOutDenomination": null,
                    "argLogicErrorCode": 0,
                    "argPhysicalErrorCode": ""
                }
            };
            return cdmDev.sendAndRecvMsg(requestMsg, function (responseMsg) {
                if (responseMsg.result !== 0 || responseMsg.data !== ValuesDef.APIReturnCode.Success) {
                    console.error(functionName + " --> Result: [" + responseMsg.result + "], data: [" + responseMsg.data + "].");
                    callback({ "success": false, "data": { "denomination": null, "logicErrorCode": responseMsg.args.argLogicErrorCode, "physicalErrorCode": responseMsg.args.argPhysicalErrorCode } });
                    return;
                }

                callback({
                    "success": true,
                    "data": { "denomination": ObjectToMap(responseMsg.args.argOutDenomination), "logicErrorCode": responseMsg.args.argLogicErrorCode, "physicalErrorCode": responseMsg.args.argPhysicalErrorCode }
                });
            });
        };

        /**
         * Present notes.
         * @param {function({"success":boolean}):void} callback Callback for informing result.
         */
        cdmDev.devPresent = function (callback) {
            const functionName = "Present4CDM";
            const requestMsg = {
                "function": functionName,
                "args": {
                    "argAccessToken": "reserved",
                    "argAlias": cdmDev.alias
                }
            };
            return cdmDev.sendAndRecvMsg(requestMsg, function (responseMsg) {
                if (responseMsg.result !== 0 || responseMsg.data !== ValuesDef.APIReturnCode.Success) {
                    console.error(functionName + " --> Result: [" + responseMsg.result + "], data: [" + responseMsg.data + "].");
                    callback({ "success": false });
                    return;
                }

                callback({ "success": true });
            });
        };


        /**
         * Present notes.
         * @param {function({"success":boolean}):void} callback Callback for informing result.
         */
        cdmDev.devPresentWithErrorCode = function (callback) {
            const functionName = "Present4CDM";
            const requestMsg = {
                "function": functionName,
                "args": {
                    "argAccessToken": "reserved",
                    "argAlias": cdmDev.alias,
                    "argLogicErrorCode": 0,
                    "argPhysicalErrorCode": ""
                }
            };
            return cdmDev.sendAndRecvMsg(requestMsg, function (responseMsg) {
                if (responseMsg.result !== 0 || responseMsg.data !== ValuesDef.APIReturnCode.Success) {
                    console.error(functionName + " --> Result: [" + responseMsg.result + "], data: [" + responseMsg.data + "].");
                    callback({ "success": false, "data": { "logicErrorCode": responseMsg.args.argLogicErrorCode, "physicalErrorCode": responseMsg.args.argPhysicalErrorCode } });
                    return;
                }

                callback({ "success": true, "data": { "logicErrorCode": responseMsg.args.argLogicErrorCode, "physicalErrorCode": responseMsg.args.argPhysicalErrorCode } });
            });
        };

        /**
         * Reject notes.
         * @param {function({"success":boolean}):void} callback Callback for informing result.
         */
        cdmDev.devReject = function (callback) {
            const functionName = "Reject4CDM";
            const requestMsg = {
                "function": functionName,
                "args": {
                    "argAccessToken": "reserved",
                    "argAlias": cdmDev.alias
                }
            };
            return cdmDev.sendAndRecvMsg(requestMsg, function (responseMsg) {
                if (responseMsg.result !== 0 || responseMsg.data !== ValuesDef.APIReturnCode.Success) {
                    console.error(functionName + " --> Result: [" + responseMsg.result + "], data: [" + responseMsg.data + "].");
                    callback({ "success": false });
                    return;
                }

                callback({ "success": true });
            });
        };

        /**
         * Retract notes.
         * @param {function({"success":boolean}):void} callback Callback for informing result.
         */
        cdmDev.devRetract = function (callback) {
            const functionName = "Retract4CDM";
            const requestMsg = {
                "function": functionName,
                "args": {
                    "argAccessToken": "reserved",
                    "argAlias": cdmDev.alias
                }
            };
            return cdmDev.sendAndRecvMsg(requestMsg, function (responseMsg) {
                if (responseMsg.result !== 0 || responseMsg.data !== ValuesDef.APIReturnCode.Success) {
                    console.error(functionName + " --> Result: [" + responseMsg.result + "], data: [" + responseMsg.data + "].");
                    callback({ "success": false });
                    return;
                }

                callback({ "success": true });
            });
        };

        /**
         * Retract notes 2.
         * @param {function({"success":boolean}):void} callback Callback for informing result.
         */
        cdmDev.devRetract2 = function (retractArea, callback) {
            const functionName = "Retract4CDM";
            const requestMsg = {
                "function": functionName,
                "args": {
                    "argAccessToken": "reserved",
                    "argAlias": cdmDev.alias,
                    "argRetractArea": retractArea
                }
            };
            return cdmDev.sendAndRecvMsg(requestMsg, function (responseMsg) {
                if (responseMsg.result !== 0 || responseMsg.data !== ValuesDef.APIReturnCode.Success) {
                    console.error(functionName + " --> Result: [" + responseMsg.result + "], data: [" + responseMsg.data + "].");
                    callback({ "success": false });
                    return;
                }

                callback({ "success": true });
            });
        };

        /**
         * Get physical cash unit IDs.
         * @param {function({"success":boolean,"ids":string[]}):void} callback Callback for informing result.<br/>
         * When accessing the information of a specific cash unit, you need to use this ID.
         */
        cdmDev.devGetPUIDs = function (callback) {
            const functionName = "GetPUIDs4CDM";
            const requestMsg = {
                "function": functionName,
                "args": {
                    "argAccessToken": "reserved",
                    "argAlias": cdmDev.alias
                }
            };
            return cdmDev.sendAndRecvMsg(requestMsg, function (responseMsg) {
                if (responseMsg.result !== 0 || responseMsg.data === null) {
                    console.error(functionName + " --> Result: [" + responseMsg.result + "], data: [" + responseMsg.data + "].");
                    callback({ "success": false });
                    return;
                }

                callback({ "success": true, "ids": responseMsg.data.split(',') });
            });
        };

        /**
         * Get physical cash unit info.
         * @param {string} unitId Cash unit ID.
         * @param {number} infoType Info type. Refer to ValuesDef.CDMCIMPUInfoType。
         * @param {function({"success":boolean,"info":string}):void} callback Callback for informing result.
         */
        cdmDev.devGetPUInfo = function (unitId, infoType, callback) {
            const functionName = "GetPUInfo4CDM";
            const requestMsg = {
                "function": functionName,
                "args": {
                    "argAccessToken": "reserved",
                    "argAlias": cdmDev.alias,
                    "argUnitID": unitId,
                    "argOpType": infoType
                }
            };
            return cdmDev.sendAndRecvMsg(requestMsg, function (responseMsg) {
                if (responseMsg.result !== 0 || responseMsg.data === null) {
                    console.error(functionName + " --> Result: [" + responseMsg.result + "], data: [" + responseMsg.data + "].");
                    callback({ "success": false });
                    return;
                }

                callback({ "success": true, "info": responseMsg.data });
            });
        };

        /**
         * Update physical cash unit info.
         * @param {string} unitId Cash unit ID.
         * @param {number} infoType Info type. Refer to ValuesDef.CDMCIMPUInfoType.
         * @param {string} info Info content.
         * @param {function({"success":boolean}):void} callback Callback for informing result.
         */
        cdmDev.devUpdatePUInfo = function (unitId, infoType, info, callback) {
            const functionName = "UpdatePUInfo4CDM";
            const requestMsg = {
                "function": functionName,
                "args": {
                    "argAccessToken": "reserved",
                    "argAlias": cdmDev.alias,
                    "argUnitID": unitId,
                    "argOpType": infoType,
                    "argValue": info
                }
            };
            return cdmDev.sendAndRecvMsg(requestMsg, function (responseMsg) {
                if (responseMsg.result !== 0 || responseMsg.data === null) {
                    console.error(functionName + " --> Result: [" + responseMsg.result + "], data: [" + responseMsg.data + "].");
                    callback({ "success": false });
                    return;
                }

                callback({ "success": true, "info": responseMsg.data });
            });
        };

        /**
         * Set cash unit info.
         * @param {function({"success":boolean}):void} callback Callback for informing result.
         */
        cdmDev.devSetCashUnitInfo = function (callback) {
            const functionName = "SetCashUnitInfo4CDM";
            const requestMsg = {
                "function": functionName,
                "args": {
                    "argAccessToken": "reserved",
                    "argAlias": cdmDev.alias
                }
            };
            return cdmDev.sendAndRecvMsg(requestMsg, function (responseMsg) {
                if (responseMsg.result !== 0 || responseMsg.data !== ValuesDef.APIReturnCode.Success) {
                    console.error(functionName + " --> Result: [" + responseMsg.result + "], data: [" + responseMsg.data + "].");
                    callback({ "success": false });
                    return;
                }

                callback({ "success": true });
            });
        };

        /**
         * Get cash unit info.
         * @param {function({"success":boolean,
         * "infoList":Array<{
         *   "m_unitID":string,
         *   "m_logicalID":number,
         *   "m_status":number,
         *   "m_unitType":number,
         *   "m_currencyID":string,
         *   "m_DenoValue":number,
         *   "m_remainCount":number,
         *   "m_initCount":number,
         *   "m_maxCapability":number,
         *   "m_minCapability":number,
         *   "m_rejectCount":number,
         *   "m_cashInCount":number,
         *   "m_cashOutCount":number,
         *   "m_physicalPosition":string
         * }>}):void} callback Callback for informing result.<br/>
         * Refer to "ValuesDef.CDMCIMCashUnitStatusInfo" for possible values of "m_status".<br/>
         * Refer to "ValuesDef.CDMCIMCashUnitType" for possible values of "m_unitType".<br/>
         */
        cdmDev.devGetCashUnitInfo = function (callback) {
            const functionName = "GetCashUnitInfo4CDM";
            const requestMsg = {
                "function": functionName,
                "args": {
                    "argAccessToken": "reserved",
                    "argAlias": cdmDev.alias
                }
            };
            return cdmDev.sendAndRecvMsg(requestMsg, function (responseMsg) {
                if (responseMsg.result !== 0 || responseMsg.data === null) {
                    console.error(functionName + " --> Result: [" + responseMsg.result + "], data: [" + responseMsg.data + "].");
                    callback({ "success": false });
                    return;
                }

                callback({ "success": true, "infoList": responseMsg.data });
            });
        };

        /**
         * Shutter control.
         * @param {boolean} isOpen true: Open. false:Close.
         * @param {function({"success":boolean}):void} callback Callback for informing result.
         */
        cdmDev.devShutterControl = function (isOpen, callback) {
            const functionName = "ShutterControl4CDM";
            const requestMsg = {
                "function": functionName,
                "args": {
                    "argAccessToken": "reserved",
                    "argAlias": cdmDev.alias,
                    "argIsOpen": isOpen
                }
            };
            return cdmDev.sendAndRecvMsg(requestMsg, function (responseMsg) {
                if (responseMsg.result !== 0 || responseMsg.data !== ValuesDef.APIReturnCode.Success) {
                    console.error(functionName + " --> Result: [" + responseMsg.result + "], data: [" + responseMsg.data + "].");
                    callback({ "success": false });
                    return;
                }

                callback({ "success": true });
            });
        };

        /**
         * Start exchange
         * @param {function({"success":boolean}):void} callback Callback for informing result.
         */
        cdmDev.devStartExchange = function (callback) {
            const functionName = "StartExchange4CDM";
            const requestMsg = {
                "function": functionName,
                "args": {
                    "argAccessToken": "reserved",
                    "argAlias": cdmDev.alias
                }
            };
            return cdmDev.sendAndRecvMsg(requestMsg, function (responseMsg) {
                if (responseMsg.result !== 0 || responseMsg.data !== ValuesDef.APIReturnCode.Success) {
                    console.error(functionName + " --> Result: [" + responseMsg.result + "], data: [" + responseMsg.data + "].");
                    callback({ "success": false });
                    return;
                }

                callback({ "success": true });
            });
        }

        /**
         * End exchange
         * @param {function({"success":boolean}):void} callback Callback for informing result.
         */
        cdmDev.devEndExchange = function (callback) {
            const functionName = "EndExchange4CDM";
            const requestMsg = {
                "function": functionName,
                "args": {
                    "argAccessToken": "reserved",
                    "argAlias": cdmDev.alias
                }
            };
            return cdmDev.sendAndRecvMsg(requestMsg, function (responseMsg) {
                if (responseMsg.result !== 0 || responseMsg.data !== ValuesDef.APIReturnCode.Success) {
                    console.error(functionName + " --> Result: [" + responseMsg.result + "], data: [" + responseMsg.data + "].");
                    callback({ "success": false });
                    return;
                }

                callback({ "success": true });
            });
        }

        /**
         * Start exchange
         * @param {function({"success":boolean}):void} callback Callback for informing result.
         */
        cdmDev.devStartExchange = function (callback) {
            const functionName = "StartExchange4CDM";
            const requestMsg = {
                "function": functionName,
                "args": {
                    "argAccessToken": "reserved",
                    "argAlias": cdmDev.alias
                }
            };
            return cdmDev.sendAndRecvMsg(requestMsg, function (responseMsg) {
                if (responseMsg.result !== 0 || responseMsg.data !== ValuesDef.APIReturnCode.Success) {
                    console.error(functionName + " --> Result: [" + responseMsg.result + "], data: [" + responseMsg.data + "].");
                    callback({ "success": false });
                    return;
                }

                callback({ "success": true });
            });
        }

        /**
         * End exchange
         * @param {function({"success":boolean}):void} callback Callback for informing result.
         */
        cdmDev.devEndExchange = function (callback) {
            const functionName = "EndExchange4CDM";
            const requestMsg = {
                "function": functionName,
                "args": {
                    "argAccessToken": "reserved",
                    "argAlias": cdmDev.alias
                }
            };
            return cdmDev.sendAndRecvMsg(requestMsg, function (responseMsg) {
                if (responseMsg.result !== 0 || responseMsg.data !== ValuesDef.APIReturnCode.Success) {
                    console.error(functionName + " --> Result: [" + responseMsg.result + "], data: [" + responseMsg.data + "].");
                    callback({ "success": false });
                    return;
                }

                callback({ "success": true });
            });
        }

        //dat.haman add June 21, 2022
        cdmDev.devCDMRetractDetails = function (callback) {
            const functionName = "CDMRetractDetails";
            const requestMsg = {
                "function": functionName,
                "args": {
                    "argAccessToken": "reserved"
                }
            };
            return cdmDev.sendAndRecvMsg(requestMsg, function (responseMsg) {
                if (responseMsg.result !== 0 || responseMsg.data === null) {
                    console.error(functionName + " --> Result: [" + responseMsg.result + "], data: [" + responseMsg.data + "].");
                    callback({ "success": false });
                    return;
                }

                callback({ "success": true, "data": responseMsg.data });
            });
        };

        return cdmDev;
    };
}

function CIMDevice() {
    /**
     * Create a new CIM device instance.
     * @param {function(any):boolean} sendMsg Handler for sending message
     * @param {string} name Name of device
     * @param {string} alias Alias of device
     * @returns New CIM device instance.
     */
    this.createNew = function (sendMsg, name, alias) {
        const cimDev = (new DeviceBase()).createNew(sendMsg, name, alias);

        /**
         * Reset device.
         * @param {number} retractArea This field is used if items are to be moved to the stacker, the transport, a retract cash unit or to item cassettes.
         * Refer to ValuesDef.CDMCIMResetRetractArea.
         * @param {function({"success":boolean}):void} callback Callback for informing result.
         */
        cimDev.devReset = function (retractArea, callback) {
            const functionName = "Reset4CIM";
            const requestMsg = {
                "function": functionName,
                "args": {
                    "argAccessToken": "reserved",
                    "argAlias": cimDev.alias,
                    "argArea": retractArea
                }
            };
            return cimDev.sendAndRecvMsg(requestMsg, function (responseMsg) {
                if (responseMsg.result !== 0 || responseMsg.data !== ValuesDef.APIReturnCode.Success) {
                    console.error(functionName + " --> Result: [" + responseMsg.result + "], data: [" + responseMsg.data + "].");
                    callback({ "success": false });
                    return;
                }

                callback({ "success": true });
            });
        };

        /**
         * Update Status. Before getting status info, please call this function.
         * @param {function({"success":boolean}):void} callback Callback for informing result.
         */
        cimDev.devUpdateStatus = function (callback) {
            const functionName = "UpdateStatus4CIM";
            const requestMsg = {
                "function": functionName,
                "args": {
                    "argAccessToken": "reserved",
                    "argAlias": cimDev.alias
                }
            };
            return cimDev.sendAndRecvMsg(requestMsg, function (responseMsg) {
                if (responseMsg.result !== 0 || responseMsg.data !== ValuesDef.APIReturnCode.Success) {
                    console.error(functionName + " --> Result: [" + responseMsg.result + "], data: [" + responseMsg.data + "].");
                    callback({ "success": false });
                    return;
                }

                callback({ "success": true });
            });
        };

        /**
         * Get device status info
         * @param {function({"success":boolean,"data":{
         * "m_deviceState":number,
         * "m_acceptorState":number,
         * "m_isEmpty4IntermediaStacker":boolean,
         * "m_isEmpty4OutPosition":boolean,
         * "m_isEmpty4Transport":boolean,
         * "m_statusOfInShutter":number,
         * "m_statusOfOutShutter":number,
         * "m_statusOfIntermediaStacker":number,
         * "m_statusOfTransport":number,
         * "m_statusOfOutPosition":number,
         * "m_reader":number
         * }}):void} callback Callback for informing result.<br/>
         * Refer to ValuesDef.CIMAcceptorStatus for possible values of "m_acceptorState".<br/>
         * Refer to ValuesDef.CDMCIMShutterStatus for possible values of "m_statusOfInShutter" and "m_statusOfOutShutter".<br/>
         * Refer to ValuesDef.CDMCIMIntermediaStackerStatus for possible values of "m_statusOfIntermediaStacker".<br/>
         * Refer to ValuesDef.CDMCIMTransportStatus for possible values of "m_statusOfTransport".<br/>
         * Refer to ValuesDef.CDMCIMOutPositionStatus for possible values of "m_statusOfOutPosition".<br/>
         * Refer to ValuesDef.CIMReaderStatus for possible values of "m_reader".<br/>
         */
        cimDev.devGetInfo = function (callback) {
            const functionName = "GetInfo4CIM";
            const requestMsg = {
                "function": functionName,
                "args": {
                    "argAccessToken": "reserved",
                    "argAlias": cimDev.alias
                }
            };
            return cimDev.sendAndRecvMsg(requestMsg, function (responseMsg) {
                if (responseMsg.result !== 0 || responseMsg.data === null) {
                    console.error(functionName + " --> Result: [" + responseMsg.result + "], data: [" + responseMsg.data + "].");
                    callback({ "success": false });
                    return;
                }

                callback({ "success": true, "data": responseMsg.data });
            });
        };

        cimDev.devGetCapability = function (callback) {
            const functionName = "GetCapability4CIM";
            const requestMsg = {
                "function": functionName,
                "args": {
                    "argAccessToken": "reserved",
                    "argAlias": cimDev.alias
                }
            };
            return cimDev.sendAndRecvMsg(requestMsg, function (responseMsg) {
                if (responseMsg.result !== 0 || responseMsg.data === null) {
                    console.error(functionName + " --> Result: [" + responseMsg.result + "], data: [" + responseMsg.data + "].");
                    callback({ "success": false });
                    return;
                }

                callback({ "success": true, "data": responseMsg.data });
            });
        };
        /**
         * Cash-in start.
         * @param {function({"success":boolean}):void} callback Callback for informing result.
         */
        cimDev.devCashInStart = function (callback) {
            const functionName = "CashInStart";
            const requestMsg = {
                "function": functionName,
                "args": {
                    "argAccessToken": "reserved",
                    "argAlias": cimDev.alias
                }
            };
            return cimDev.sendAndRecvMsg(requestMsg, function (responseMsg) {
                if (responseMsg.result !== 0 || responseMsg.data !== ValuesDef.APIReturnCode.Success) {
                    console.error(functionName + " --> Result: [" + responseMsg.result + "], data: [" + responseMsg.data + "].");
                    callback({ "success": false });
                    return;
                }

                callback({ "success": true });
            });
        };

        /**
         * Cash-in.
         * @param {function({"success":boolean,"noteList":{
         *     "m_currency":string,
         *     "m_denomination":string,
         *     "m_count":number,
         *     "m_noteID":number,
         *     "m_NoteType":number
         * }[]}):void} callback Callback for informing result.<br/>
         * Refer to ValuesDef.CIMCashInNoteType for possible values of "m_NoteType".
         */
        cimDev.devCashIn = function (callback) {
            const functionName = "CashIn";
            const requestMsg = {
                "function": functionName,
                "args": {
                    "argAccessToken": "reserved",
                    "argAlias": cimDev.alias,
                    "argNoteList": null
                }
            };
            return cimDev.sendAndRecvMsg(requestMsg, function (responseMsg) {
                if (responseMsg.result !== 0 || responseMsg.data !== ValuesDef.APIReturnCode.Success) {
                    console.error(functionName + " --> Result: [" + responseMsg.result + "], data: [" + responseMsg.data + "].");
                    callback({ "success": false });
                    return;
                }

                callback({
                    "success": true,
                    "noteList": responseMsg.args.argNoteList
                });
            });
        };

        cimDev.devCashInWithLogicErrorCode = function (callback) {
            const functionName = "CashIn";
            const requestMsg = {
                "function": functionName,
                "args": {
                    "argAccessToken": "reserved",
                    "argAlias": cimDev.alias,
                    "argLogicErrorCode": -1,
                    "argNoteList": null
                }
            };
            return cimDev.sendAndRecvMsg(requestMsg, function (responseMsg) {
                if (responseMsg.result !== 0 || responseMsg.data !== ValuesDef.APIReturnCode.Success) {
                    console.error(functionName + " --> Result: [" + responseMsg.result + "], data: [" + responseMsg.data + "].");
                    callback({ "success": false });
                    return;
                }

                callback({
                    "success": true,
                    "logicErrorCode": responseMsg.args.argLogicErrorCode,
                    "noteList": responseMsg.args.argNoteList
                });
            });
        }
        /**
         * Cash-in end.
         * @param {function({"success":boolean}):void} callback Callback for informing result.
         */
        cimDev.devCashInEnd = function (callback) {
            const functionName = "CashInEnd";
            const requestMsg = {
                "function": functionName,
                "args": {
                    "argAccessToken": "reserved",
                    "argAlias": cimDev.alias
                }
            };
            return cimDev.sendAndRecvMsg(requestMsg, function (responseMsg) {
                if (responseMsg.result !== 0 || responseMsg.data !== ValuesDef.APIReturnCode.Success) {
                    console.error(functionName + " --> Result: [" + responseMsg.result + "], data: [" + responseMsg.data + "].");
                    callback({ "success": false });
                    return;
                }

                callback({ "success": true });
            });
        };

        /**
         * Cash-in roll back.
         * @param {function({"success":boolean}):void} callback Callback for informing result.
         */
        cimDev.devCashInRollback = function (callback) {
            const functionName = "CashInRollback";
            const requestMsg = {
                "function": functionName,
                "args": {
                    "argAccessToken": "reserved",
                    "argAlias": cimDev.alias
                }
            };
            return cimDev.sendAndRecvMsg(requestMsg, function (responseMsg) {
                if (responseMsg.result !== 0 || responseMsg.data !== ValuesDef.APIReturnCode.Success) {
                    console.error(functionName + " --> Result: [" + responseMsg.result + "], data: [" + responseMsg.data + "].");
                    callback({ "success": false });
                    return;
                }

                callback({ "success": true });
            });
        };

        /**
         * Cancel cash-in.
         * @param {function({"success":boolean}):void} callback Callback for informing result.
         */
        cimDev.devCancelCashIn = function (callback) {
            const functionName = "CancelCashIn";
            const requestMsg = {
                "function": functionName,
                "args": {
                    "argAccessToken": "reserved",
                    "argAlias": cimDev.alias
                }
            };
            return cimDev.sendAndRecvMsg(requestMsg, function (responseMsg) {
                if (responseMsg.result !== 0 || responseMsg.data !== ValuesDef.APIReturnCode.Success) {
                    console.error(functionName + " --> Result: [" + responseMsg.result + "], data: [" + responseMsg.data + "].");
                    callback({ "success": false });
                    return;
                }

                callback({ "success": true });
            });
        };

        /**
         * Retract notes.
         * @param {number} retractArea This field is used if items are to be moved to the stacker, the transport, a retract cash unit or to item cassettes.<br/>
         * Refer to ValuesDef.CDMCIMResetRetractArea.
         * @param {function({"success":boolean}):void} callback Callback for informing result.
         */
        cimDev.devRetract = function (retractArea, callback) {
            const functionName = "Retract4CIM";
            const requestMsg = {
                "function": functionName,
                "args": {
                    "argAccessToken": "reserved",
                    "argAlias": cimDev.alias,
                    "argArea": retractArea
                }
            };
            return cimDev.sendAndRecvMsg(requestMsg, function (responseMsg) {
                if (responseMsg.result !== 0 || responseMsg.data !== ValuesDef.APIReturnCode.Success) {
                    console.error(functionName + " --> Result: [" + responseMsg.result + "], data: [" + responseMsg.data + "].");
                    callback({ "success": false });
                    return;
                }

                callback({ "success": true });
            });
        };

        /**
         * Get physical cash unit IDs.
         * @param {function({"success":boolean,"ids":string[]}):void} callback Callback for informing result.<br/>
         * When accessing the information of a specific cash unit, you need to use this ID.
         */
        cimDev.devGetPUIDs = function (callback) {
            const functionName = "GetPUIDs4CIM";
            const requestMsg = {
                "function": functionName,
                "args": {
                    "argAccessToken": "reserved",
                    "argAlias": cimDev.alias
                }
            };
            return cimDev.sendAndRecvMsg(requestMsg, function (responseMsg) {
                if (responseMsg.result !== 0 || responseMsg.data === null) {
                    console.error(functionName + " --> Result: [" + responseMsg.result + "], data: [" + responseMsg.data + "].");
                    callback({ "success": false });
                    return;
                }

                callback({ "success": true, "ids": responseMsg.data.split(',') });
            });
        };

        /**
         * Get physical cash unit info.
         * @param {string} unitId Cash unit ID.
         * @param {number} infoType Info type. Refer to ValuesDef.CDMCIMPUInfoType。
         * @param {function({"success":boolean,"info":string}):void} callback Callback for informing result.
         */
        cimDev.devGetPUInfo = function (unitId, infoType, callback) {
            const functionName = "GetPUInfoCIM";
            const requestMsg = {
                "function": functionName,
                "args": {
                    "argAccessToken": "reserved",
                    "argAlias": cimDev.alias,
                    "argUnitID": unitId,
                    "argOpType": infoType
                }
            };
            return cimDev.sendAndRecvMsg(requestMsg, function (responseMsg) {
                if (responseMsg.result !== 0 || responseMsg.data === null) {
                    console.error(functionName + " --> Result: [" + responseMsg.result + "], data: [" + responseMsg.data + "].");
                    callback({ "success": false });
                    return;
                }

                callback({ "success": true, "info": responseMsg.data });
            });
        };

        /**
         * Update physical cash unit info.
         * @param {string} unitId Cash unit ID.
         * @param {number} infoType Info type. Refer to ValuesDef.CDMCIMPUInfoType.
         * @param {string} info Info content.
         * @param {function({"success":boolean}):void} callback Callback for informing result.
         */
        cimDev.devUpdatePUInfo = function (unitId, infoType, info, callback) {
            const functionName = "UpdatePUInfo4CIM";
            const requestMsg = {
                "function": functionName,
                "args": {
                    "argAccessToken": "reserved",
                    "argAlias": cimDev.alias,
                    "argUnitID": unitId,
                    "argType": infoType,
                    "argValue": info
                }
            };
            return cimDev.sendAndRecvMsg(requestMsg, function (responseMsg) {
                if (responseMsg.result !== 0 || responseMsg.data === null) {
                    console.error(functionName + " --> Result: [" + responseMsg.result + "], data: [" + responseMsg.data + "].");
                    callback({ "success": false });
                    return;
                }

                callback({ "success": true, "info": responseMsg.data });
            });
        };

        /**
         * Get note info.
         * @param {string} noteId Note ID.
         * @param {string} infoType Info type.<br/>
         * Possible values: "CURRENCY", "VALUE", "RELEASE", "CONFIGURED".
         * @param {function({"success":boolean,"info":string}):void} callback Callback for informing result.
         */
        cimDev.devGetNoteInfo = function (noteId, infoType, callback) {
            const functionName = "GetNoteInfo4CIM";
            const requestMsg = {
                "function": functionName,
                "args": {
                    "argAccessToken": "reserved",
                    "argAlias": cimDev.alias,
                    "argNoteID": noteId,
                    "argType": infoType
                }
            };
            return cimDev.sendAndRecvMsg(requestMsg, function (responseMsg) {
                if (responseMsg.result !== 0 || responseMsg.data === null) {
                    console.error(functionName + " --> Result: [" + responseMsg.result + "], data: [" + responseMsg.data + "].");
                    callback({ "success": false });
                    return;
                }

                callback({ "success": true, "info": responseMsg.data });
            });
        };

        /**
         * Set cash unit info.
         * @param {function({"success":boolean}):void} callback Callback for informing result.
         */
        cimDev.devSetCashUnitInfo = function (callback) {
            const functionName = "SetCashUnitInfo4CIM";
            const requestMsg = {
                "function": functionName,
                "args": {
                    "argAccessToken": "reserved",
                    "argAlias": cimDev.alias
                }
            };
            return cimDev.sendAndRecvMsg(requestMsg, function (responseMsg) {
                if (responseMsg.result !== 0 || responseMsg.data !== ValuesDef.APIReturnCode.Success) {
                    console.error(functionName + " --> Result: [" + responseMsg.result + "], data: [" + responseMsg.data + "].");
                    callback({ "success": false });
                    return;
                }

                callback({ "success": true });
            });
        };

        /**
         * Get cash unit info.
         * @param {function({"success":boolean,
         * "infoList":Array<{
         *   "m_unitID":string,
         *   "m_logicalID":number,
         *   "m_status":number,
         *   "m_unitType":number,
         *   "m_currencyID":string,
         *   "m_DenoValue":number,
         *   "m_remainCount":number,
         *   "m_initCount":number,
         *   "m_maxCapability":number,
         *   "m_minCapability":number,
         *   "m_rejectCount":number,
         *   "m_cashInCount":number,
         *   "m_cashOutCount":number,
         *   "m_physicalPosition":string
         * }>}):void} callback Callback for informing result.<br/>
         * Refer to "ValuesDef.CDMCIMCashUnitStatusInfo" for possible values of "m_status".<br/>
         * Refer to "ValuesDef.CDMCIMCashUnitType" for possible values of "m_unitType".<br/>
         */
        cimDev.devGetCashUnitInfo = function (callback) {
            const functionName = "GetCashUnitInfo4CIM";
            const requestMsg = {
                "function": functionName,
                "args": {
                    "argAccessToken": "reserved",
                    "argAlias": cimDev.alias
                }
            };
            return cimDev.sendAndRecvMsg(requestMsg, function (responseMsg) {
                if (responseMsg.result !== 0 || responseMsg.data === null) {
                    console.error(functionName + " --> Result: [" + responseMsg.result + "], data: [" + responseMsg.data + "].");
                    callback({ "success": false });
                    return;
                }

                callback({ "success": true, "infoList": responseMsg.data });
            });
        };

        /**
         * Operate out shutter.
         * @param {boolean} isOpen true: Open. false:Close.
         * @param {function({"success":boolean}):void} callback Callback for informing result.
         */
        cimDev.devOperateOutShutter = function (isOpen, callback) {
            const functionName = "OperateOutShutter4CIM";
            const requestMsg = {
                "function": functionName,
                "args": {
                    "argAccessToken": "reserved",
                    "argAlias": cimDev.alias,
                    "argIsOpen": isOpen
                }
            };
            return cimDev.sendAndRecvMsg(requestMsg, function (responseMsg) {
                if (responseMsg.result !== 0 || responseMsg.data !== ValuesDef.APIReturnCode.Success) {
                    console.error(functionName + " --> Result: [" + responseMsg.result + "], data: [" + responseMsg.data + "].");
                    callback({ "success": false });
                    return;
                }

                callback({ "success": true });
            });
        };

        /**
         * Operate in shutter.
         * @param {boolean} isOpen true: Open. false:Close.
         * @param {function({"success":boolean}):void} callback Callback for informing result.
         */
        cimDev.devOperateInShutter = function (isOpen, callback) {
            const functionName = "OperateInShutter4CIM";
            const requestMsg = {
                "function": functionName,
                "args": {
                    "argAccessToken": "reserved",
                    "argAlias": cimDev.alias,
                    "argIsOpen": isOpen
                }
            };
            return cimDev.sendAndRecvMsg(requestMsg, function (responseMsg) {
                if (responseMsg.result !== 0 || responseMsg.data !== ValuesDef.APIReturnCode.Success) {
                    console.error(functionName + " --> Result: [" + responseMsg.result + "], data: [" + responseMsg.data + "].");
                    callback({ "success": false });
                    return;
                }

                callback({ "success": true });
            });
        };

        /**
         * Get last cash-in info.
         * @param {string} infoType Info type.<br/>
         * Possible values: "STATUS", "NOTES", "REFUSED".
         * @param {function({"success":boolean,"info":string}):void} callback Callback for informing result.
         */
        cimDev.devGetLastCashIn = function (infoType, callback) {
            const functionName = "GetLastCashIn";
            const requestMsg = {
                "function": functionName,
                "args": {
                    "argAccessToken": "reserved",
                    "argAlias": cimDev.alias,
                    "argOpType": infoType
                }
            };
            return cimDev.sendAndRecvMsg(requestMsg, function (responseMsg) {
                if (responseMsg.result !== 0 || responseMsg.data === null) {
                    console.error(functionName + " --> Result: [" + responseMsg.result + "], data: [" + responseMsg.data + "].");
                    callback({ "success": false });
                    return;
                }

                callback({ "success": true, "info": responseMsg.data });
            });
        };

        /**
         * Get supported deposit denominations.
         * @param {string} currency Currency ID.
         * @param {function({"success":boolean,"noteIdList":string[]}):void} callback Callback for informing result.
         */
        cimDev.devGetSupportedDepDeno = function (currency, callback) {
            const functionName = "GetDepositDeno";
            const requestMsg = {
                "function": functionName,
                "args": {
                    "argAccessToken": "reserved",
                    "argAlias": cimDev.alias,
                    "argCurrency": currency,
                    "argNoteIDList": null
                }
            };
            return cimDev.sendAndRecvMsg(requestMsg, function (responseMsg) {
                if (responseMsg.result !== 0 || responseMsg.data !== ValuesDef.APIReturnCode.Success) {
                    console.error(functionName + " --> Result: [" + responseMsg.result + "], data: [" + responseMsg.data + "].");
                    callback({ "success": false });
                    return;
                }

                callback({
                    "success": true,
                    "noteIdList": responseMsg.args.argNoteIDList
                });
            });
        };

        /**
         * Start exchange
         * @param {function({"success":boolean}):void} callback Callback for informing result.
         */
        cimDev.devStartExchange = function (callback) {
            const functionName = "StartExchange4CIM";
            const requestMsg = {
                "function": functionName,
                "args": {
                    "argAccessToken": "reserved",
                    "argAlias": cimDev.alias
                }
            };
            return cimDev.sendAndRecvMsg(requestMsg, function (responseMsg) {
                if (responseMsg.result !== 0 || responseMsg.data !== ValuesDef.APIReturnCode.Success) {
                    console.error(functionName + " --> Result: [" + responseMsg.result + "], data: [" + responseMsg.data + "].");
                    callback({ "success": false });
                    return;
                }

                callback({ "success": true });
            });
        }

        /**
         * End exchange
         * @param {function({"success":boolean}):void} callback Callback for informing result.
         */
        cimDev.devEndExchange = function (callback) {
            const functionName = "EndExchange4CIM";
            const requestMsg = {
                "function": functionName,
                "args": {
                    "argAccessToken": "reserved",
                    "argAlias": cimDev.alias
                }
            };
            return cimDev.sendAndRecvMsg(requestMsg, function (responseMsg) {
                if (responseMsg.result !== 0 || responseMsg.data !== ValuesDef.APIReturnCode.Success) {
                    console.error(functionName + " --> Result: [" + responseMsg.result + "], data: [" + responseMsg.data + "].");
                    callback({ "success": false });
                    return;
                }

                callback({ "success": true });
            });
        }

        //dat.haman add June 15, 2022
        cimDev.devComposeRetractDetail = function (callback) {
            const functionName = "ComposeRetractDetail";
            const requestMsg = {
                "function": functionName,
                "args": {
                    "argAccessToken": "reserved"
                    //"argAlias": cimDev.alias
                }
            };
            return cimDev.sendAndRecvMsg(requestMsg, function (responseMsg) {
                if (responseMsg.result !== 0 || responseMsg.data === null) {
                    console.error(functionName + " --> Result: [" + responseMsg.result + "], data: [" + responseMsg.data + "].");
                    callback({ "success": false });
                    return;
                }

                callback({ "success": true, "data": responseMsg.data });
            });
        };

        return cimDev;
    };
}

function CRMDevice() {
    this.createNew = function (sendMsg, name, alias) {
        const crmDev = (new DeviceBase()).createNew(sendMsg, name, alias);

        crmDev.getNoteNumberListInfo = function (callback) {
            const functionName = "GetNoteNumberListInfo";
            const requestMsg = {
                "function": functionName,
                "args": {
                    "argAccessToken": "reserved"
                }
            };

            return crmDev.sendAndRecvMsg(requestMsg, function (responseMsg) {
                if (responseMsg.result !== 0 || responseMsg.data == null) {
                    console.error(functionName + " --> Result: [" + responseMsg.result + "], data: [" + responseMsg.data + "].");
                    callback({ "success": false });
                    return;
                }

                callback({ "success": true, "data": responseMsg.data });
            });
        };

        crmDev.getSTBCashUnitInfo = function (callback) {
            const functionName = "GetSTBCashUnitInfo";
            const requestMsg = {
                "function": functionName,
                "args": {
                    "argAccessToken": "reserved"
                }
            };

            return crmDev.sendAndRecvMsg(requestMsg, function (responseMsg) {
                if (responseMsg.result !== 0 || responseMsg.data == null) {
                    console.error(functionName + " --> Result: [" + responseMsg.result + "], data: [" + responseMsg.data + "].");
                    callback({ "success": false });
                    return;
                }
                callback({ "success": true, "data": responseMsg.data });
            });
        };

        crmDev.getSTBLastTransCashUnitInfo = function (callback) {
            const functionName = "GetSTBLastTransCashUnitInfo";
            const requestMsg = {
                "function": functionName,
                "args": {
                    "argAccessToken": "reserved"
                }
            };

            return crmDev.sendAndRecvMsg(requestMsg, function (responseMsg) {
                if (responseMsg.result !== 0 || responseMsg.data == null) {
                    console.error(functionName + " --> Result: [" + responseMsg.result + "], data: [" + responseMsg.data + "].");
                    callback({ "success": false });
                    return;
                }
                callback({ "success": true, "data": responseMsg.data });
            });
        };

        crmDev.createCashExchangeLog = function (callback) {
            const functionName = "CreateCashExchangeLog";
            const requestMsg = {
                "function": functionName,
                "args": {
                    "argAccessToken": "reserved"
                }
            };

            return crmDev.sendAndRecvMsg(requestMsg, function (responseMsg) {
                if (responseMsg.result !== 0 || responseMsg.data == null) {
                    console.error(functionName + " --> Result: [" + responseMsg.result + "], data: [" + responseMsg.data + "].");
                    callback({ "success": false });
                    return;
                }
                callback({ "success": true, "data": responseMsg.data });
            });
        };

        crmDev.saveCurrentSTBCashUnitInfo = function (callback) {
            const functionName = "SaveCurrentSTBCashUnitInfo";
            const requestMsg = {
                "function": functionName,
                "args": {
                    "argAccessToken": "reserved"
                }
            };

            return crmDev.sendAndRecvMsg(requestMsg, function (responseMsg) {
                if (responseMsg.result !== 0 || responseMsg.data !== ValuesDef.APIReturnCode.Success) {
                    console.error(functionName + " --> Result: [" + responseMsg.result + "], data: [" + responseMsg.data + "].");
                    callback({ "success": false });
                    return;
                }

                callback({ "success": true });
            });
        };

        crmDev.devGetCashUnitInfo = function (callback) {
            const functionName = "GetCashUnitInfo4CRM";
            const requestMsg = {
                "function": functionName,
                "args": {
                    "argAccessToken": "reserved"
                }
            };
            return crmDev.sendAndRecvMsg(requestMsg, function (responseMsg) {
                if (responseMsg.result !== 0 || responseMsg.data === null) {
                    console.error(functionName + " --> Result: [" + responseMsg.result + "], data: [" + responseMsg.data + "].");
                    callback({ "success": false });
                    return;
                }

                callback({ "success": true, "infoList": responseMsg.data });
            });
        };

        return crmDev;
    };
}

function BarcodeReaderDevice() {
    /**
     * Create a new Barcode Reader device instance.
     * @param {function(any):boolean} sendMsg Handler for sending message
     * @param {string} name Name of device
     * @param {string} alias Alias of device
     * @returns New Barcode Reader device instance.
     */
    this.createNew = function (sendMsg, name, alias) {
        const barcodeReaderDev = (new DeviceBase()).createNew(sendMsg, name, alias);

        /**
         * Reset device.
         * @param {function({"success":boolean}):void} callback Callback for informing result.
         */
        barcodeReaderDev.devReset = function (callback) {
            const functionName = "Reset4BCR";
            const requestMsg = {
                "function": functionName,
                "args": {
                    "argAccessToken": "reserved",
                    "argAlias": barcodeReaderDev.alias,
                    "argOption": 0
                }
            };
            return barcodeReaderDev.sendAndRecvMsg(requestMsg, function (responseMsg) {
                if (responseMsg.result !== 0 || responseMsg.data !== ValuesDef.APIReturnCode.Success) {
                    console.error(functionName + " --> Result: [" + responseMsg.result + "], data: [" + responseMsg.data + "].");
                    callback({ "success": false });
                    return;
                }

                callback({ "success": true });
            });
        };

        /**
         * Get device status info
         * @param {function({"success":boolean,"info":{
         * "m_deviceState":number,
         * "m_mediaState":number,
         * "m_scannerState":number,
         * "m_lastErrorCode":string
         * }}):void} callback Callback for informing result.<br/>
         * Refer to ValuesDef.BarcodeReaderScannerState for possible values of "data.m_scannerState".
         */
        barcodeReaderDev.devGetInfo = function (callback) {
            const functionName = "GetInfo4BCR";
            const requestMsg = {
                "function": functionName,
                "args": {
                    "argAccessToken": "reserved",
                    "argAlias": barcodeReaderDev.alias
                }
            };
            return barcodeReaderDev.sendAndRecvMsg(requestMsg, function (responseMsg) {
                if (responseMsg.result !== 0 || responseMsg.data === null) {
                    console.error(functionName + " --> Result: [" + responseMsg.result + "], data: [" + responseMsg.data + "].");
                    callback({ "success": false });
                    return;
                }

                callback({ "success": true, "info": responseMsg.data });
            });
        };

        /**
         * Update device status.
         * @param {function({"success":boolean}):void} callback Callback for informing result.
         */
        barcodeReaderDev.devUpdateStatus = function (callback) {
            const functionName = "UpdateStatus4BCR";
            const requestMsg = {
                "function": functionName,
                "args": {
                    "argAccessToken": "reserved",
                    "argAlias": barcodeReaderDev.alias
                }
            };
            return barcodeReaderDev.sendAndRecvMsg(requestMsg, function (responseMsg) {
                if (responseMsg.result !== 0 || responseMsg.data !== ValuesDef.APIReturnCode.Success) {
                    console.error(functionName + " --> Result: [" + responseMsg.result + "], data: [" + responseMsg.data + "].");
                    callback({ "success": false });
                    return;
                }

                callback({ "success": true });
            });
        };

        /**
         * Start reading barcode.
         * @param {string} codeList Code format list (each format separated by ';').<br/>
         * Possible values of code format:<br/>
         * "UNKNOWN", "EAN128", "EAN8", "EAN8_2", "EAN8_5", "EAN13", "EAN13_2", "EAN13_5",
         * "JAN13", "UPCA", "UPCE0", "UPCE0_2", "UPCE0_5", "UPCE1", "UPCE1_2", "UPCE1_5",
         * "UPCA_2", "UPCA_5", "CODABAR", "ITF", "11", "39", "49", "128", "MSI", "PLESSEY",
         * "STD2OF5", "STD2OF5_IATA", "PDF_417", "MICROPDF_417", "DATAMATRIX", "MAXICODE",
         * "CODEONE", "CHANNELCODE", "TELEPEN_ORIGINAL", "TELEPEN_AIM", "RSS", "RSS_EXPANDED",
         * "RSS_RESTRICTED", "COMPOSITE_CODE_A", "COMPOSITE_CODE_B", "COMPOSITE_CODE_C",
         * "POSICODE_A", "POSICODE_B", "TRIOPTIC_CODE_39", "CODABLOCK_F", "CODE_16K", "QRCODE",
         * "AZTEC", "UKPOST", "PLANET", "CANADIANPOST", "NETHERLANDSPOST", "JAPANESEPOST",
         * "CHINESEPOST", "KOREANPOST".
         * @param {function({"success":boolean}):void} callback Callback for informing result.
         */
        barcodeReaderDev.devStartRead = function (codeList, callback) {
            const functionName = "Scan4BCR";
            const requestMsg = {
                "function": functionName,
                "args": {
                    "argAccessToken": "reserved",
                    "argAlias": barcodeReaderDev.alias,
                    "codeList": codeList
                }
            };
            return barcodeReaderDev.sendAndRecvMsg(requestMsg, function (responseMsg) {
                if (responseMsg.result !== 0 || responseMsg.data !== ValuesDef.APIReturnCode.Success) {
                    console.error(functionName + " --> Result: [" + responseMsg.result + "], data: [" + responseMsg.data + "].");
                    callback({ "success": false });
                    return;
                }

                callback({ "success": true });
            });
        };

        /**
         * Cancel reading barcode.
         * @param {function({"success":boolean}):void} callback Callback for informing result.
         */
        barcodeReaderDev.devCancelRead = function (callback) {
            const functionName = "CancelRequest4BCR";
            const requestMsg = {
                "function": functionName,
                "args": {
                    "argAccessToken": "reserved",
                    "argAlias": barcodeReaderDev.alias
                }
            };
            return barcodeReaderDev.sendAndRecvMsg(requestMsg, function (responseMsg) {
                if (responseMsg.result !== 0 || responseMsg.data !== ValuesDef.APIReturnCode.Success) {
                    console.error(functionName + " --> Result: [" + responseMsg.result + "], data: [" + responseMsg.data + "].");
                    callback({ "success": false });
                    return;
                }

                callback({ "success": true });
            });
        };

        return barcodeReaderDev;
    };
}

function ContactlessCardReaderDevice() {
    /**
     * Create a new Contactless Card Reader device instance.
     * @param {function(any):boolean} sendMsg Handler for sending message
     * @param {string} name Name of device
     * @param {string} alias Alias of device
     * @returns New Contactless Card Reader device instance.
     */
    this.createNew = function (sendMsg, name, alias) {
        const contactlessCardReaderDev = (new DeviceBase()).createNew(sendMsg, name, alias);

        /**
         * Reset device.
         * @param {function({"success":boolean}):void} callback Callback for informing result.
         */
        contactlessCardReaderDev.devReset = function (callback) {
            const functionName = "Reset4ContactLessIDC";
            const requestMsg = {
                "function": functionName,
                "args": {
                    "argAccessToken": "reserved",
                    "argAlias": contactlessCardReaderDev.alias
                }
            };
            return contactlessCardReaderDev.sendAndRecvMsg(requestMsg, function (responseMsg) {
                if (responseMsg.result !== 0 || responseMsg.data !== ValuesDef.APIReturnCode.Success) {
                    console.error(functionName + " --> Result: [" + responseMsg.result + "], data: [" + responseMsg.data + "].");
                    callback({ "success": false });
                    return;
                }

                callback({ "success": true });
            });
        };

        /**
         * Get device status info
         * @param {function({
         * "success":boolean,
         * "info":{"m_deviceState":number,
         * "m_mediaState":number,
         * "m_retainBin":number,
         * "m_chipPower":number,
         * "m_usCard":number
         * }}):void} callback Callback for informing result.
         */
        contactlessCardReaderDev.devGetInfo = function (callback) {
            const functionName = "GetStatusInfo4ContactLessIDC";
            const requestMsg = {
                "function": functionName,
                "args": {
                    "argAccessToken": "reserved",
                    "argAlias": contactlessCardReaderDev.alias
                }
            };
            return contactlessCardReaderDev.sendAndRecvMsg(requestMsg, function (responseMsg) {
                if (responseMsg.result !== 0 || responseMsg.data === null) {
                    console.error(functionName + " --> Result: [" + responseMsg.result + "], data: [" + responseMsg.data + "].");
                    callback({ "success": false });
                    return;
                }

                callback({ "success": true, "info": responseMsg.data });
            });
        };

        /**
         * Read raw data asynchronously.
         * @param {function({"success":boolean}):void} callback Callback for informing result.
         */
        contactlessCardReaderDev.devReadRawDataAsyn = function (callback) {
            const functionName = "ReadRawDataAsyn4ContactLessIDC";
            const requestMsg = {
                "function": functionName,
                "args": {
                    "argAccessToken": "reserved",
                    "argAlias": contactlessCardReaderDev.alias
                }
            };
            return contactlessCardReaderDev.sendAndRecvMsg(requestMsg, function (responseMsg) {
                if (responseMsg.result !== 0 || responseMsg.data !== ValuesDef.APIReturnCode.Success) {
                    console.error(functionName + " --> Result: [" + responseMsg.result + "], data: [" + responseMsg.data + "].");
                    callback({ "success": false });
                    return;
                }

                callback({ "success": true });
            });
        };

        /**
         * Cancel Read Raw Data.
         * @param {function({"success":boolean}):void} callback Callback for informing result.
         * */
        contactlessCardReaderDev.devCancelReadRawData = function (callback) {
            const functionName = "CancelReadRawData4ContactLessIDC";
            const requestMsg = {
                "function": functionName,
                "args": {
                    "argAccessToken": "reserved",
                    "argAlias": contactlessCardReaderDev.alias
                }
            };
            return contactlessCardReaderDev.sendAndRecvMsg(requestMsg, function (responseMsg) {
                if (responseMsg.result !== 0 || responseMsg.data !== ValuesDef.APIReturnCode.Success) {
                    console.error(functionName + " --> Result: [" + responseMsg.result + "], data: [" + responseMsg.data + "].");
                    callback({ "success": false });
                    return;
                }

                callback({ "success": true });
            });
        };

        /**
         * Configure EMV terminal data.
         * @param {string} terminalData EMV terminal data which is going to be configured. If set to null, eCAT will automatically assemble the data according to the configuration files in the "\Config\EMVContactless" directory.
         * @param {function({"success":boolean}):void} callback Callback for informing result.
         * */
        contactlessCardReaderDev.devEMVClessConfig = function (terminalData, callback) {
            const functionName = "EmvClessConfig4ContactLessIDC";
            const requestMsg = {
                "function": functionName,
                "args": {
                    "argAccessToken": "reserved",
                    "argAlias": contactlessCardReaderDev.alias,
                    "terminalData": terminalData
                }
            };
            return contactlessCardReaderDev.sendAndRecvMsg(requestMsg, function (responseMsg) {
                if (responseMsg.result !== 0 || responseMsg.data !== ValuesDef.APIReturnCode.Success) {
                    console.error(functionName + " --> Result: [" + responseMsg.result + "], data: [" + responseMsg.data + "].");
                    callback({ "success": false });
                    return;
                }

                callback({ "success": true });
            });
        };

        /**
         * Perform EMV transaction asynchronously.
         * @param {string} tlvData Tag-Length-Value data. If set to null, eCAT will automatically assemble the data according to the configuration files in the "\Config\EMVContactless" directory.
         * @param {function({"success":boolean}):void} callback Callback for informing result.
         * */
        contactlessCardReaderDev.devEmvClessPerformTransactionAsyn = function (tlvData, callback) {
            const functionName = "EmvClessPerformTransactionAsyn4ContactLessIDC";
            const requestMsg = {
                "function": functionName,
                "args": {
                    "argAccessToken": "reserved",
                    "argAlias": contactlessCardReaderDev.alias,
                    "tLVData": tlvData
                }
            };
            return contactlessCardReaderDev.sendAndRecvMsg(requestMsg, function (responseMsg) {
                if (responseMsg.result !== 0 || responseMsg.data !== ValuesDef.APIReturnCode.Success) {
                    console.error(functionName + " --> Result: [" + responseMsg.result + "], data: [" + responseMsg.data + "].");
                    callback({ "success": false });
                    return;
                }

                callback({ "success": true });
            });
        };

        /**
         * Update device status.
         * @param {function({"success":boolean}):void} callback Callback for informing result.
         */
        contactlessCardReaderDev.devUpdateStatus = function (callback) {
            const functionName = "UpdateStatus4ContactLessIDC";
            const requestMsg = {
                "function": functionName,
                "args": {
                    "argAccessToken": "reserved",
                    "argAlias": contactlessCardReaderDev.alias
                }
            };
            return contactlessCardReaderDev.sendAndRecvMsg(requestMsg, function (responseMsg) {
                if (responseMsg.result !== 0 || responseMsg.data !== ValuesDef.APIReturnCode.Success) {
                    console.error(functionName + " --> Result: [" + responseMsg.result + "], data: [" + responseMsg.data + "].");
                    callback({ "success": false });
                    return;
                }

                callback({ "success": true });
            });
        };

        return contactlessCardReaderDev;
    };
}

function FingerVeinScannerDevice() {
    /**
     * Create a new Finger Vein Scanner device instance.
     * @param {function(any):boolean} sendMsg Handler for sending message
     * @param {string} name Name of device
     * @param {string} alias Alias of device
     * @returns New Finger Vein Scanner device instance.
     */
    this.createNew = function (sendMsg, name, alias) {
        const fingerVeinScannerDev = (new DeviceBase()).createNew(sendMsg, name, alias);

        /**
         * Reset device.
         * @param {function({"success":boolean}):void} callback Callback for informing result.
         */
        fingerVeinScannerDev.devReset = function (callback) {
            const functionName = "Reset4Fingervein";
            const requestMsg = {
                "function": functionName,
                "args": {
                    "argAccessToken": "reserved",
                    "argAlias": fingerVeinScannerDev.alias
                }
            };
            return fingerVeinScannerDev.sendAndRecvMsg(requestMsg, function (responseMsg) {
                if (responseMsg.result !== 0 || responseMsg.data !== ValuesDef.APIReturnCode.Success) {
                    console.error(functionName + " --> Result: [" + responseMsg.result + "], data: [" + responseMsg.data + "].");
                    callback({ "success": false });
                    return;
                }

                callback({ "success": true });
            });
        };

        /**
         * Get device status info
         * @param {function({"success":boolean,"info":{
         * "m_deviceState":number,
         * "m_mediaState":number,
         * "m_lastErrorCode":string
         * }}):void} callback Callback for informing result.
         */
        fingerVeinScannerDev.devGetInfo = function (callback) {
            const functionName = "GetInfo4Fingervein";
            const requestMsg = {
                "function": functionName,
                "args": {
                    "argAccessToken": "reserved",
                    "argAlias": fingerVeinScannerDev.alias
                }
            };
            return fingerVeinScannerDev.sendAndRecvMsg(requestMsg, function (responseMsg) {
                if (responseMsg.result !== 0 || responseMsg.data === null) {
                    console.error(functionName + " --> Result: [" + responseMsg.result + "], data: [" + responseMsg.data + "].");
                    callback({ "success": false });
                    return;
                }

                callback({ "success": true, "info": responseMsg.data });
            });
        };

        /**
         * Start scanning finger vein.
         * @param {number} type 0: Register, 1: Verify.
         * @param {function({"success":boolean}):void} callback Callback for informing result.
         */
        fingerVeinScannerDev.devStartScan = function (type, callback) {
            const functionName = "ScanAsyn4Fingervein";
            const requestMsg = {
                "function": functionName,
                "args": {
                    "argAccessToken": "reserved",
                    "argAlias": fingerVeinScannerDev.alias,
                    "argScanFingerVeinType": type
                }
            };
            return fingerVeinScannerDev.sendAndRecvMsg(requestMsg, function (responseMsg) {
                if (responseMsg.result !== 0 || responseMsg.data !== ValuesDef.APIReturnCode.Success) {
                    console.error(functionName + " --> Result: [" + responseMsg.result + "], data: [" + responseMsg.data + "].");
                    callback({ "success": false });
                    return;
                }

                callback({ "success": true });
            });
        };

        /**
         * Cancel scanning finger vein.
         * @param {function({"success":boolean}):void} callback Callback for informing result.
         */
        fingerVeinScannerDev.devCancelScan = function (callback) {
            const functionName = "CancelScan4Fingervein";
            const requestMsg = {
                "function": functionName,
                "args": {
                    "argAccessToken": "reserved",
                    "argAlias": fingerVeinScannerDev.alias
                }
            };
            return fingerVeinScannerDev.sendAndRecvMsg(requestMsg, function (responseMsg) {
                if (responseMsg.result !== 0 || responseMsg.data !== ValuesDef.APIReturnCode.Success) {
                    console.error(functionName + " --> Result: [" + responseMsg.result + "], data: [" + responseMsg.data + "].");
                    callback({ "success": false });
                    return;
                }

                callback({ "success": true });
            });
        };

        /**
         * Update device status.
         * @param {function({"success":boolean}):void} callback Callback for informing result.
         */
        fingerVeinScannerDev.devUpdateStatus = function (callback) {
            const functionName = "UpdateStatus4Fingervein";
            const requestMsg = {
                "function": functionName,
                "args": {
                    "argAccessToken": "reserved",
                    "argAlias": fingerVeinScannerDev.alias
                }
            };
            return fingerVeinScannerDev.sendAndRecvMsg(requestMsg, function (responseMsg) {
                if (responseMsg.result !== 0 || responseMsg.data !== ValuesDef.APIReturnCode.Success) {
                    console.error(functionName + " --> Result: [" + responseMsg.result + "], data: [" + responseMsg.data + "].");
                    callback({ "success": false });
                    return;
                }

                callback({ "success": true });
            });
        };

        return fingerVeinScannerDev;
    };
}

function PassportScannerDevice() {
    /**
     * Create a new Passport Scanner device instance.
     * @param {function(any):boolean} sendMsg Handler for sending message
     * @param {string} name Name of device
     * @param {string} alias Alias of device
     * @returns New Passport Scanner device instance.
     */
    this.createNew = function (sendMsg, name, alias) {
        const passportReaderDev = (new DeviceBase()).createNew(sendMsg, name, alias);

        /**
         * Reset device.
         * @param {function({"success":boolean}):void} callback Callback for informing result.
         */
        passportReaderDev.devReset = function (callback) {
            const functionName = "Reset4Passport";
            const requestMsg = {
                "function": functionName,
                "args": {
                    "argAccessToken": "reserved",
                    "argAlias": passportReaderDev.alias
                }
            };
            return passportReaderDev.sendAndRecvMsg(requestMsg, function (responseMsg) {
                if (responseMsg.result !== 0 || responseMsg.data !== ValuesDef.APIReturnCode.Success) {
                    console.error(functionName + " --> Result: [" + responseMsg.result + "], data: [" + responseMsg.data + "].");
                    callback({ "success": false });
                    return;
                }

                callback({ "success": true });
            });
        };

        /**
         * Get device status info
         * @param {function({"success":boolean,"info":{
         * "m_deviceState":number,
         * "m_mediaState":number,
         * "m_lastErrorCode":string
         * }}):void} callback Callback for informing result.
         */
        passportReaderDev.devGetInfo = function (callback) {
            const functionName = "GetInfo4Passport";
            const requestMsg = {
                "function": functionName,
                "args": {
                    "argAccessToken": "reserved",
                    "argAlias": passportReaderDev.alias
                }
            };
            return passportReaderDev.sendAndRecvMsg(requestMsg, function (responseMsg) {
                if (responseMsg.result !== 0 || responseMsg.data === null) {
                    console.error(functionName + " --> Result: [" + responseMsg.result + "], data: [" + responseMsg.data + "].");
                    callback({ "success": false });
                    return;
                }

                callback({ "success": true, "info": responseMsg.data });
            });
        };

        /**
         * Scan passport.
         * @param {number} option Manufacture, 16: GRG, 23:ARH.
         * @param {function({"success":boolean}):void} callback Callback for informing result.
         * @param {number} timeout Timeout in ms.
         */
        passportReaderDev.devStartScan = function (callback, option, timeout) {

            option = option || 16;
            timeout = timeout || -1;

            const functionName = "ScanImage4PassportAsyn";
            const requestMsg = {
                "function": functionName,
                "args": {
                    "argAccessToken": "reserved",
                    "argAlias": passportReaderDev.alias,
                    "argOptions": option,
                    "argTimeout": timeout
                }
            };
            return passportReaderDev.sendAndRecvMsg(requestMsg, function (responseMsg) {
                if (responseMsg.result !== 0 || responseMsg.data !== ValuesDef.APIReturnCode.Success) {
                    console.error(functionName + " --> Result: [" + responseMsg.result + "], data: [" + responseMsg.data + "].");
                    callback({ "success": false });
                    return;
                }

                callback({ "success": true });
            });
        };

        /**
         * Cancel scanning passport.
         * @param {function({"success":boolean}):void} callback Callback for informing result.
         */
        passportReaderDev.devCancelScan = function (callback) {
            const functionName = "CancelScanImage4Passport";
            const requestMsg = {
                "function": functionName,
                "args": {
                    "argAccessToken": "reserved",
                    "argAlias": passportReaderDev.alias
                }
            };
            return passportReaderDev.sendAndRecvMsg(requestMsg, function (responseMsg) {
                if (responseMsg.result !== 0 || responseMsg.data !== ValuesDef.APIReturnCode.Success) {
                    console.error(functionName + " --> Result: [" + responseMsg.result + "], data: [" + responseMsg.data + "].");
                    callback({ "success": false });
                    return;
                }

                callback({ "success": true });
            });
        };

        /**
         * Update device status.
         * @param {function({"success":boolean}):void} callback Callback for informing result.
         */
        passportReaderDev.devUpdateStatus = function (callback) {
            const functionName = "UpdateStatus4Passport";
            const requestMsg = {
                "function": functionName,
                "args": {
                    "argAccessToken": "reserved",
                    "argAlias": passportReaderDev.alias
                }
            };
            return passportReaderDev.sendAndRecvMsg(requestMsg, function (responseMsg) {
                if (responseMsg.result !== 0 || responseMsg.data !== ValuesDef.APIReturnCode.Success) {
                    console.error(functionName + " --> Result: [" + responseMsg.result + "], data: [" + responseMsg.data + "].");
                    callback({ "success": false });
                    return;
                }

                callback({ "success": true });
            });
        };

        return passportReaderDev;
    };
}

function DocumentPrinterDevice() {
    /**
     * Create a new Document Printer device instance.
     * @param {function(any):boolean} sendMsg Handler for sending message
     * @param {string} name Name of device
     * @param {string} alias Alias of device
     * @returns New Document Printer device instance.
     */
    this.createNew = function (sendMsg, name, alias) {
        const docPtrDev = (new DeviceBase()).createNew(sendMsg, name, alias);

        /**
         * Reset device.
         * @param {function({"success":boolean}):void} callback Callback for informing result.
         */
        docPtrDev.devReset = function (callback) {
            const functionName = "Reset4DocPrint";
            const requestMsg = {
                "function": functionName,
                "args": {
                    "argAccessToken": "reserved",
                    "argAlias": docPtrDev.alias
                }
            };
            return docPtrDev.sendAndRecvMsg(requestMsg, function (responseMsg) {
                if (responseMsg.result !== 0 || responseMsg.data !== ValuesDef.APIReturnCode.Success) {
                    console.error(functionName + " --> Result: [" + responseMsg.result + "], data: [" + responseMsg.data + "].");
                    callback({ "success": false });
                    return;
                }

                callback({ "success": true });
            });
        };

        /**
         * Get device status info
         * @param {function({"success":boolean,"info":{
         * "m_deviceState":number,
         * "m_mediaState":number,
         * "m_lastErrorCode":string,
         * "m_PAPERUPPERState":number,
         * "m_PAPERLOWERState":number,
         * "m_PAPEREXTERNALState":number,
         * "m_PAPERAUXState":number,
         * "m_PAPERAUX2State":number,
         * "m_PAPERPARKState":number,
         * "m_TonerState":number,
         * "m_InkState":number,
         * "m_LampState":number,
         * }}):void} callback Callback for informing result.<br/>
         * Refer to ValuesDef.DocPrinterPaperSourceState for possible values of "m_PAPER***".<br/>
         * Refer to ValuesDef.DocPrinterTonerState for possible values of "m_TonerState".<br/>
         * Refer to ValuesDef.DocPrinterInkState for possible values of "m_InkState".<br/>
         * Refer to ValuesDef.DocPrinterLampState for possible values of "m_LampState".
         */
        docPtrDev.devGetInfo = function (callback) {
            const functionName = "GetInfo4DocPrint";
            const requestMsg = {
                "function": functionName,
                "args": {
                    "argAccessToken": "reserved",
                    "argAlias": docPtrDev.alias
                }
            };
            return docPtrDev.sendAndRecvMsg(requestMsg, function (responseMsg) {
                if (responseMsg.result !== 0 || responseMsg.data === null) {
                    console.error(functionName + " --> Result: [" + responseMsg.result + "], data: [" + responseMsg.data + "].");
                    callback({ "success": false });
                    return;
                }

                callback({ "success": true, "info": responseMsg.data });
            });
        };

        /**
         * Update device status.
         * @param {function({"success":boolean}):void} callback Callback for informing result.
         */
        docPtrDev.devUpdateStatus = function (callback) {
            const functionName = "UpdateStatus4DocPrint";
            const requestMsg = {
                "function": functionName,
                "args": {
                    "argAccessToken": "reserved",
                    "argAlias": docPtrDev.alias
                }
            };
            return docPtrDev.sendAndRecvMsg(requestMsg, function (responseMsg) {
                if (responseMsg.result !== 0 || responseMsg.data !== ValuesDef.APIReturnCode.Success) {
                    console.error(functionName + " --> Result: [" + responseMsg.result + "], data: [" + responseMsg.data + "].");
                    callback({ "success": false });
                    return;
                }

                callback({ "success": true });
            });
        };

        /**
         * Print document.
         * @param {string} filePath Path of file which is going to be printed.
         * @param {boolean} duplex Whether to print on both sides.
         * @param {number} paperSource Paper source.<br/>
         * Refer to ValuesDef.DocPrinterPaperSource for possible values.
         * @param {function({"success":boolean}):void} callback Callback for informing result.
         */
        docPtrDev.devPrintDocument = function (filePath, duplex, paperSource, callback) {
            const functionName = "WithoutStamp4DocPrint";
            const requestMsg = {
                "function": functionName,
                "args": {
                    "argAccessToken": "reserved",
                    "argAlias": docPtrDev.alias,
                    "argFileUrl": filePath,
                    "argDuplex": duplex ? 2 : 1,
                    "papersource": paperSource
                }
            };
            return docPtrDev.sendAndRecvMsg(requestMsg, function (responseMsg) {
                if (responseMsg.result !== 0 || responseMsg.data !== ValuesDef.APIReturnCode.Success) {
                    console.error(functionName + " --> Result: [" + responseMsg.result + "], data: [" + responseMsg.data + "].");
                    callback({ "success": false });
                    return;
                }

                callback({ "success": true });
            });
        };

        return docPtrDev;
    };
}

function DeviceManager() {
    /**
     * Create a new device manager instance.
     * @param {function(any):boolean} sendMsg Handler for sending message
     * @returns New device manager instance.
     */
    this.createNew = function (sendMsg) {
        const deviceManager = {};
        const devList = [];

        /**
         * Sensor and Indicator Unit
         * */
        deviceManager.siu = (new SIUDevice()).createNew(sendMsg, SIUDeviceName, SIUDeviceAlias);
        devList.push(deviceManager.siu);

        /**
         * Card Reader
         * */
        deviceManager.cardReader = (new CardReaderDevice()).createNew(sendMsg, CardReaderDeviceName, CardReaderDeviceAlias);
        devList.push(deviceManager.cardReader);

        /**
         * PIN Pad
         * */
        deviceManager.pin = (new PINDevice()).createNew(sendMsg, PINDeviceName, PINDeviceAlias);
        devList.push(deviceManager.pin);

        /**
         * Card Dispenser
         * */
        deviceManager.cardDispenser = (new CardDispenserDevice()).createNew(sendMsg, CRDDeviceName, CRDDeviceAlias);
        devList.push(deviceManager.cardDispenser);

        /**
         * Receipt Printer
         * */
        deviceManager.receiptPrinter = (new ReceiptPrinterDevice()).createNew(sendMsg, RPTRDeviceName, RPTRDeviceAlias);
        devList.push(deviceManager.receiptPrinter);

        /**
         * Document Scanner (XFS Class: CAM)
         * */
        deviceManager.documentScanner = (new CameraDevice()).createNew(sendMsg, DocScannerDeviceName, DocScannerDeviceAlias);
        devList.push(deviceManager.documentScanner);

        /**
         * Feed Channel (A4 Paper Scanner, XFS Class: PTR)
         * */
        deviceManager.feedChannel = (new FeedChannelDevice()).createNew(sendMsg, FeedChannelDeviceName, FeedChannelDeviceAlias);
        devList.push(deviceManager.feedChannel);

        /**
         * Cash Dispenser
         * */
        deviceManager.cdm = (new CDMDevice()).createNew(sendMsg, CDMDeviceName, CDMDeviceAlias);
        devList.push(deviceManager.cdm);

        /**
         * Cash Acceptor
         * */
        deviceManager.cim = (new CIMDevice()).createNew(sendMsg, CIMDeviceName, CIMDeviceAlias);
        devList.push(deviceManager.cim);


        /**
        * CRM
        **/
        deviceManager.crm = (new CRMDevice()).createNew(sendMsg, CRMDeviceName, CRMDeviceAlias);
        devList.push(deviceManager.crm);


        /**
         * Barcode Reader
         * */
        deviceManager.barcodeReader = (new BarcodeReaderDevice()).createNew(sendMsg, BCRDeviceName, BCRDeviceAlias);
        devList.push(deviceManager.barcodeReader);

        /**
         * Contactless Card Reader
         * */
        deviceManager.contactlessCardReader = (new ContactlessCardReaderDevice()).createNew(sendMsg, ContactlessCardReaderDeviceName, ContactlessCardReaderDeviceAlias);
        devList.push(deviceManager.contactlessCardReader);

        /**
         * Finger Vein Scanner
         * */
        deviceManager.fingerVeinScanner = (new FingerVeinScannerDevice()).createNew(sendMsg, FingerVeinDeviceName, FingerVeinDeviceAlias);
        devList.push(deviceManager.fingerVeinScanner);

        /**
         * Passport Scanner
         * */
        deviceManager.passportScanner = (new PassportScannerDevice()).createNew(sendMsg, PassportDeviceName, PassportDeviceAlias);
        devList.push(deviceManager.passportScanner);

        /**
         * Binocular Camera (XFS Class: CAM)
         * */
        deviceManager.binocularCamera = (new CameraDevice()).createNew(sendMsg, BinocularCameraDeviceName, BinocularCameraDeviceAlias);
        devList.push(deviceManager.binocularCamera);

        /**
         * Document printer.
         * */
        deviceManager.documentPrinter = (new DocumentPrinterDevice()).createNew(sendMsg, DocPrinterDeviceName, DocPrinterDeviceAlias);
        devList.push(deviceManager.documentPrinter);

        /**
        * ID Reader
        **/
        deviceManager.IDReader = (new IDReaderDevice()).createNew(sendMsg, IDReaderDeviceName, IDReaderDeviceAlias);
        devList.push(deviceManager.IDReader);

        /**
         * Handle received message.
         * @param {any} msg Received message.
         * @returns {number} 0: handled, 1: unhandled, 2: Illegal message
         */
        deviceManager.onMsgRecv = function (msg) {
            for (let i = 0; i < devList.length; i++) {
                const dev = devList[i];
                const result = dev.onMsgRecv(msg);
                if (result === 0 || result === 2) {
                    return result;
                }
            }

            return 1;
        };

        return deviceManager;
    };
}

function ServiceBase() {

    /**
     * Create a new service instance.
     * @param {function(any):boolean} sendMsg Handler for sending message
     * @param {string} name Name of service
     * @returns New service instance.
     */
    this.createNew = function (sendMsg, name) {
        const service = (new InterfaceBase()).createNew(sendMsg);
        service.name = name;

        service.canFireDevEvent = function (evt) {
            return false;
        };

        service.canFireDevEvent = function (evt) {
            return evt.deviceName === service.name;
        };

        return service;
    };
}

function EMVService() {

    /**
     * Create a new EMV service instance.
     * @param {function(any):boolean} sendMsg Handler for sending message
     * @returns New EMV service instance.
     */
    this.createNew = function (sendMsg) {
        const emvService = (new ServiceBase()).createNew(sendMsg, "EMVService");

        /**
         * Set terminal AID parameters.<br/>
         * Update or add a new parameter information related to AID each time. When the same AID exists in the original registry, update it, otherwise add an AID configuration item in the registry.
         * @param {string} aidParam Application parameter information. Parameter TLV data, the format is:<br/>
         * "T,L,V" separated by a comma (,), and each "T,L,V" separated by vertical bar (|), as shown below:<br/>
         * "Tag,Length,Value|Tag,Length,Value|Tag,Length,Value|Tag,Length,Value".<br/>
         * Only the following Tag settings are supported:<br>
         *     9F06 (application identifier, AID), DF01 (application selection indicator, ASI), DF11 (TAC-Default), DF12 (TAC-Online), DF13 (TAC-Denial), DF15 (biased randomly selected threshold),
         *     9F1B (terminal floor limit), DF16 (biased randomly selected maximum target percentage), DF17 (random target percentage), DF14 (default DDOL), 9F08 (application version number)
         * @param {function({"success":boolean,"returnCode":number}):void} callback Callback for informing result.<br/>
         * Please refer to ValuesDef.EMVServiceReturnCode for possible values of "returnCode".
         */
        emvService.setAIDParam = function (aidParam, callback) {
            const functionName = "SetAIDParam";
            const requestMsg = {
                "function": functionName,
                "args": {
                    "argAccessToken": "reserved",
                    "argAIDParam": aidParam
                }
            };
            return emvService.sendAndRecvMsg(requestMsg, function (responseMsg) {
                if (responseMsg.result !== 0 || responseMsg.data === null) {
                    console.error(functionName + " --> Result: [" + responseMsg.result + "], data: [" + responseMsg.data + "].");
                    callback({ "success": false });
                    return;
                }

                callback({ "success": true, "returnCode": responseMsg.data });
            });
        };

        /**
         * Get tag.
         * @param {string} tag Tag name.
         * @param {function({"success":boolean,"data":string}):void} callback Callback for informing result.
         */
        emvService.getTag = function (tag, callback) {
            const functionName = "GetTag";
            const requestMsg = {
                "function": functionName,
                "args": {
                    "argAccessToken": "reserved",
                    "argTag": tag
                }
            };
            return emvService.sendAndRecvMsg(requestMsg, function (responseMsg) {
                if (responseMsg.result !== 0 || responseMsg.data === null) {
                    console.error(functionName + " --> Result: [" + responseMsg.result + "], data: [" + responseMsg.data + "].");
                    callback({ "success": false });
                    return;
                }

                callback({ "success": true, "data": responseMsg.data });
            });
        };

        /**
         * Set tag.
         * @param {string} tag Tag name.
         * @param {string} data Data.
         * @param {function({"success":boolean,"returnCode":number}):void} callback Callback for informing result.<br/>
         * Please refer to ValuesDef.EMVServiceReturnCode for possible values of "returnCode".
         */
        emvService.setTag = function (tag, data, callback) {
            const functionName = "SetTag";
            const requestMsg = {
                "function": functionName,
                "args": {
                    "argAccessToken": "reserved",
                    "argTag": tag,
                    "argData": data
                }
            };
            return emvService.sendAndRecvMsg(requestMsg, function (responseMsg) {
                if (responseMsg.result !== 0 || responseMsg.data === null) {
                    console.error(functionName + " --> Result: [" + responseMsg.result + "], data: [" + responseMsg.data + "].");
                    callback({ "success": false });
                    return;
                }

                callback({ "success": true, "returnCode": responseMsg.data });
            });
        };

        /**
         * Get data.
         * @param {string} tag Tag name.
         * @param {function({"success":boolean,"data":string}):void} callback Callback for informing result.
         */
        emvService.getData = function (tag, callback) {
            const functionName = "EMVGetData";
            const requestMsg = {
                "function": functionName,
                "args": {
                    "argAccessToken": "reserved",
                    "argTag": tag
                }
            };
            return emvService.sendAndRecvMsg(requestMsg, function (responseMsg) {
                if (responseMsg.result !== 0 || responseMsg.data === null) {
                    console.error(functionName + " --> Result: [" + responseMsg.result + "], data: [" + responseMsg.data + "].");
                    callback({ "success": false });
                    return;
                }

                callback({ "success": true, "data": responseMsg.data });
            });
        };

        /**
         * Build application candidates.
         * @param {function({"success":boolean,"returnCode":number}):void} callback Callback for informing result.<br/>
         * Please refer to ValuesDef.EMVServiceReturnCode for possible values of "returnCode".
         */
        emvService.buildAppCandidates = function (callback) {
            const functionName = "BuildAppCandidates";
            const requestMsg = {
                "function": functionName,
                "args": {
                    "argAccessToken": "reserved"
                }
            };
            return emvService.sendAndRecvMsg(requestMsg, function (responseMsg) {
                if (responseMsg.result !== 0 || responseMsg.data === null) {
                    console.error(functionName + " --> Result: [" + responseMsg.result + "], data: [" + responseMsg.data + "].");
                    callback({ "success": false });
                    return;
                }

                callback({ "success": true, "returnCode": responseMsg.data });
            });
        };

        /**
         * Get application count.
         * @param {function({"success":boolean,"count":number}):void} callback Callback for informing result.
         */
        emvService.getAppCount = function (callback) {
            const functionName = "GetAppCount";
            const requestMsg = {
                "function": functionName,
                "args": {
                    "argAccessToken": "reserved"
                }
            };
            return emvService.sendAndRecvMsg(requestMsg, function (responseMsg) {
                if (responseMsg.result !== 0 || responseMsg.data === null) {
                    console.error(functionName + " --> Result: [" + responseMsg.result + "], data: [" + responseMsg.data + "].");
                    callback({ "success": false });
                    return;
                }

                callback({ "success": true, "count": responseMsg.data });
            });
        };

        /**
         * Get list of applications supported by both of terminal and card.
         * @param {function({"success":boolean,"appList":string}):void} callback Callback for informing result.<br/>
         * "appList": Application list, each application is separated by "|", each property of one application is separated by ",", for example:<br/>
         * AID,Version,Priority,IssuerCodeTableIndex,Name,PreferredName,Label,Language,rfu|AID,Version,Priority,IssuerCodeTableIndex,Name,PreferredName,Label,Language,rfu
         */
        emvService.getApplicationList = function (callback) {
            const functionName = "GetApplicationList";
            const requestMsg = {
                "function": functionName,
                "args": {
                    "argAccessToken": "reserved"
                }
            };
            return emvService.sendAndRecvMsg(requestMsg, function (responseMsg) {
                if (responseMsg.result !== 0 || responseMsg.data === null) {
                    console.error(functionName + " --> Result: [" + responseMsg.result + "], data: [" + responseMsg.data + "].");
                    callback({ "success": false });
                    return;
                }

                callback({ "success": true, "appList": responseMsg.data });
            });
        };

        /**
         * Select application by index.
         * @param {number} index Application index.
         * @param {function({"success":boolean,"returnCode":number}):void} callback Callback for informing result.<br/>
         * Please refer to ValuesDef.EMVServiceReturnCode for possible values of "returnCode".
         */
        emvService.selectApplication = function (index, callback) {
            const functionName = "ApplicationSelected";
            const requestMsg = {
                "function": functionName,
                "args": {
                    "argAccessToken": "reserved",
                    "argIndex": index
                }
            };
            return emvService.sendAndRecvMsg(requestMsg, function (responseMsg) {
                if (responseMsg.result !== 0 || responseMsg.data === null) {
                    console.error(functionName + " --> Result: [" + responseMsg.result + "], data: [" + responseMsg.data + "].");
                    callback({ "success": false });
                    return;
                }

                callback({ "success": true, "returnCode": responseMsg.data });
            });
        };

        /**
         * Initialize application.
         * @param {function({"success":boolean,"returnCode":number}):void} callback Callback for informing result.<br/>
         * Please refer to ValuesDef.EMVServiceReturnCode for possible values of "returnCode".
         */
        emvService.initApplication = function (callback) {
            const functionName = "ApplicationInitialised";
            const requestMsg = {
                "function": functionName,
                "args": {
                    "argAccessToken": "reserved"
                }
            };
            return emvService.sendAndRecvMsg(requestMsg, function (responseMsg) {
                if (responseMsg.result !== 0 || responseMsg.data === null) {
                    console.error(functionName + " --> Result: [" + responseMsg.result + "], data: [" + responseMsg.data + "].");
                    callback({ "success": false });
                    return;
                }

                callback({ "success": true, "returnCode": responseMsg.data });
            });
        };

        /**
         * Load application.
         * @param {function({"success":boolean,"returnCode":number}):void} callback Callback for informing result.<br/>
         * Please refer to ValuesDef.EMVServiceReturnCode for possible values of "returnCode".
         */
        emvService.loadApplication = function (callback) {
            const functionName = "ApplicationLoaded";
            const requestMsg = {
                "function": functionName,
                "args": {
                    "argAccessToken": "reserved"
                }
            };
            return emvService.sendAndRecvMsg(requestMsg, function (responseMsg) {
                if (responseMsg.result !== 0 || responseMsg.data === null) {
                    console.error(functionName + " --> Result: [" + responseMsg.result + "], data: [" + responseMsg.data + "].");
                    callback({ "success": false });
                    return;
                }

                callback({ "success": true, "returnCode": responseMsg.data });
            });
        };

        /**
         * Processing.
         * @param {function({"success":boolean,"returnCode":number}):void} callback Callback for informing result.<br/>
         * Please refer to ValuesDef.EMVServiceReturnCode for possible values of "returnCode".
         */
        emvService.process = function (callback) {
            const functionName = "Processing";
            const requestMsg = {
                "function": functionName,
                "args": {
                    "argAccessToken": "reserved"
                }
            };
            return emvService.sendAndRecvMsg(requestMsg, function (responseMsg) {
                if (responseMsg.result !== 0 || responseMsg.data === null) {
                    console.error(functionName + " --> Result: [" + responseMsg.result + "], data: [" + responseMsg.data + "].");
                    callback({ "success": false });
                    return;
                }

                callback({ "success": true, "returnCode": responseMsg.data });
            });
        };

        /**
         * Online processing.
         * @param {function({"success":boolean,"returnCode":number}):void} callback Callback for informing result.<br/>
         * Please refer to ValuesDef.EMVServiceReturnCode for possible values of "returnCode".
         */
        emvService.onlineProcess = function (callback) {
            const functionName = "OnlineProcessing";
            const requestMsg = {
                "function": functionName,
                "args": {
                    "argAccessToken": "reserved"
                }
            };
            return emvService.sendAndRecvMsg(requestMsg, function (responseMsg) {
                if (responseMsg.result !== 0 || responseMsg.data === null) {
                    console.error(functionName + " --> Result: [" + responseMsg.result + "], data: [" + responseMsg.data + "].");
                    callback({ "success": false });
                    return;
                }

                callback({ "success": true, "returnCode": responseMsg.data });
            });
        };

        /**
         * Set host response data.
         * @param {string} recvData Data.
         * @param {function({"success":boolean,"returnCode":number}):void} callback Callback for informing result.<br/>
         * Please refer to ValuesDef.EMVServiceReturnCode for possible values of "returnCode".
         */
        emvService.setHostResponseData = function (recvData, callback) {
            const functionName = "SetHostResponseData";
            const requestMsg = {
                "function": functionName,
                "args": {
                    "argAccessToken": "reserved",
                    "argRevData": recvData
                }
            };
            return emvService.sendAndRecvMsg(requestMsg, function (responseMsg) {
                if (responseMsg.result !== 0 || responseMsg.data === null) {
                    console.error(functionName + " --> Result: [" + responseMsg.result + "], data: [" + responseMsg.data + "].");
                    callback({ "success": false });
                    return;
                }

                callback({ "success": true, "returnCode": responseMsg.data });
            });
        };

        /**
         * Completed.
         * @param {function({"success":boolean,"returnCode":number,"ac":number}):void} callback Callback for informing result.<br/>
         * Please refer to ValuesDef.EMVServiceReturnCode for possible values of "returnCode".
         */
        emvService.completed = function (callback) {
            const functionName = "Completed";
            const requestMsg = {
                "function": functionName,
                "args": {
                    "argAccessToken": "reserved",
                    "argAC": 0 //output parameter
                }
            };
            return emvService.sendAndRecvMsg(requestMsg, function (responseMsg) {
                if (responseMsg.result !== 0 || responseMsg.data === null) {
                    console.error(functionName + " --> Result: [" + responseMsg.result + "], data: [" + responseMsg.data + "].");
                    callback({ "success": false });
                    return;
                }

                callback({ "success": true, "returnCode": responseMsg.data, "ac": responseMsg.args.argAC });
            });
        };

        /**
         * Read application log.
         * @param {function({"success":boolean,"returnCode":number,"log":string}):void} callback Callback for informing result.<br/>
         * Please refer to ValuesDef.EMVServiceReturnCode for possible values of "returnCode".
         */
        emvService.readApplicationLog = function (callback) {
            const functionName = "ApplicationLogRead";
            const requestMsg = {
                "function": functionName,
                "args": {
                    "argAccessToken": "reserved",
                    "argLogData": "" //output parameter
                }
            };
            return emvService.sendAndRecvMsg(requestMsg, function (responseMsg) {
                if (responseMsg.result !== 0 || responseMsg.data === null) {
                    console.error(functionName + " --> Result: [" + responseMsg.result + "], data: [" + responseMsg.data + "].");
                    callback({ "success": false });
                    return;
                }

                callback({
                    "success": true,
                    "returnCode": responseMsg.data,
                    "log": responseMsg.args.argLogData
                });
            });
        };

        /**
         * Parse TLV string to TLV list (usually the 55 filed that host return)
         * @param {string} smartCardData: TLV string((usually the 55 filed that host return))
         * @param {function({"success":boolean,"argList":List<TLVElem>,}):void} callback Callback for informing result.<br/>
         * argList: TLV list.
         */
        emvService.parseTLV = function (smartCardData, callback) {
            const functionName = "EMVParseTLV";
            const requestMsg = {
                "function": functionName,
                "args": {
                    "argAccessToken": "reserved",
                    "argSmartCardData": smartCardData,
                    "argList": null
                }
            };
            return emvService.sendAndRecvMsg(requestMsg, function (responseMsg) {
                if (responseMsg.result !== 0 || responseMsg.data === null) {
                    console.error(functionName + " --> Result: [" + responseMsg.result + "], data: [" + responseMsg.data + "].");
                    callback({ "success": false });
                    return;
                }

                callback({ "success": true, "recvMsg": responseMsg.args.argList });
            });
        };

        /**
         * EMV online authorisation
         * @param {function({"success":boolean, "eAC":short}):void} callback Callback for informing result.</br>
         * "eAC": reference to EnumICReturn.
         */
        emvService.onlineAuth = function (callback) {
            const functionName = "EmvOnlineAuthorisation";
            const requestMsg = {
                "function": functionName,
                "args": {
                    "argAccessToken": "reserved",
                    "eAC": 0
                }
            };
            return emvService.sendAndRecvMsg(requestMsg, function (responseMsg) {
                if (responseMsg.result !== 0 || responseMsg.data !== ValuesDef.APIReturnCode.Success) {
                    console.error(functionName + " --> Result: [" + responseMsg.result + "], data: [" + responseMsg.data + "].");
                    callback({ "success": false });
                    return;
                }

                callback({ "success": true, "recvMsg": responseMsg.args.eAC });
            });
        };

        emvService.buildHostResponseData = function (smartCardData, callback) {
            const functionName = "BuildHostResponseData";
            const requestMsg = {
                "function": functionName,
                "args": {
                    "argAccessToken": "reserved",
                    "argSmartCardData": smartCardData,
                    "argRevData": null
                }
            };
            return emvService.sendAndRecvMsg(requestMsg, function (responseMsg) {
                if (responseMsg.result !== 0 || responseMsg.data !== ValuesDef.APIReturnCode.Success) {
                    console.error(functionName + " --> Result: [" + responseMsg.result + "], data: [" + responseMsg.data + "].");
                    callback({ "success": false });
                    return;
                }

                callback({ "success": true, "recvMsg": responseMsg.args.argRevData });
            });
        };
        return emvService;
    };
}

function GeneralService() {

    /**
     * Create a new general service instance.
     * @param {function(any):boolean} sendMsg Handler for sending message
     * @returns New general service instance.
     */
    this.createNew = function (sendMsg) {
        const generalService = (new ServiceBase()).createNew(sendMsg, "GeneralService");

        /**
         * Begin transaction.
         * @param {function({"success":boolean}):void} callback Callback for informing result.
         */
        generalService.beginTransaction = function (callback) {
            const functionName = "BeginTransaction";
            const requestMsg = {
                "function": functionName,
                "args": {
                    "argAccessToken": "reserved"
                }
            };
            return generalService.sendAndRecvMsg(requestMsg, function (responseMsg) {
                if (responseMsg.result !== 0 || responseMsg.data !== ValuesDef.APIReturnCode.Success) {
                    console.error(functionName + " --> Result: [" + responseMsg.result + "], data: [" + responseMsg.data + "].");
                    callback({ "success": false });
                    return;
                }

                callback({ "success": true });
            });
        };

        /**
         * End transaction.
         * @param {function({"success":boolean}):void} callback Callback for informing result.
         */
        generalService.endTransaction = function (callback) {
            const functionName = "EndTransaction";
            const requestMsg = {
                "function": functionName,
                "args": {
                    "argAccessToken": "reserved"
                }
            };
            return generalService.sendAndRecvMsg(requestMsg, function (responseMsg) {
                if (responseMsg.result !== 0 || responseMsg.data !== ValuesDef.APIReturnCode.Success) {
                    console.error(functionName + " --> Result: [" + responseMsg.result + "], data: [" + responseMsg.data + "].");
                    callback({ "success": false });
                    return;
                }

                callback({ "success": true });
            });
        };

        /**
         * Query terminal configuration.
         * @param {function({"success":boolean,
         * "config":{
         * "m_ATMNumber":string,
         * "m_bankNumber":string,
         * "m_branchNumber":string,
         * "m_ATMType":string,
         * "m_vendor":string,
         * "m_vendorName":string,
         * "m_secondNumber":string
         * }}):void} callback Callback for informing result.
         */
        generalService.queryTerminalConfig = function (callback) {
            const functionName = "QueryTerminalConfig";
            const requestMsg = {
                "function": functionName,
                "args": {
                    "argAccessToken": "reserved"
                }
            };
            return generalService.sendAndRecvMsg(requestMsg, function (responseMsg) {
                if (responseMsg.result !== 0 || responseMsg.data === null) {
                    console.error(functionName + " --> Result: [" + responseMsg.result + "], data: [" + responseMsg.data + "].");
                    callback({ "success": false });
                    return;
                }

                callback({ "success": true, "config": responseMsg.data });
            });
        };

        /**
         * Read file. The file size cannot over 20MB.
         * @param {string} filePath File path.
         * @param {function({"success":boolean,
         * "file":{
         * "originalPath":string,
         * "fileName":string,
         * "contentInBase64":string,
         * "checksum":string
         * }}):void} callback Callback for informing result.<br/>
         * file.originalPath: Full path of original file.<br/>
         * file.fileName: File name with extension name.<br/>
         * file.contentInBase64: File content in base64 format without line breaks.<br/>
         * file.checksum: SHA256 checksum of original file, characters in lower case.
         */
        generalService.readFile = function (filePath, callback) {
            const functionName = "ReadFile";
            const requestMsg = {
                "function": functionName,
                "args": {
                    "argAccessToken": "reserved",
                    "argFilePath": filePath,
                    "argFile": null
                }
            };
            return generalService.sendAndRecvMsg(requestMsg, function (responseMsg) {
                if (responseMsg.result !== 0 || responseMsg.data !== ValuesDef.APIReturnCode.Success) {
                    console.error(functionName + " --> Result: [" + responseMsg.result + "], data: [" + responseMsg.data + "].");
                    callback({ "success": false });
                    return;
                }

                callback({ "success": true, "file": responseMsg.args.argFile });
            });
        };

        /**
         * Save a file to local.
         * @param {{
         * "originalPath":string,
         * "fileName":string,
         * "contentInBase64":string,
         * "checksum":string
         * }} file File content.
         * @param {function({"success":boolean,"filePath":string}):void} callback Callback for informing result.<br/>
         * "filePath": Full path of the saved file.
         */
        generalService.saveFile = function (file, callback) {
            const functionName = "SaveFile";
            const requestMsg = {
                "function": functionName,
                "args": {
                    "argAccessToken": "reserved",
                    "argFile": file,
                    "argFilePath": ""
                }
            };
            return generalService.sendAndRecvMsg(requestMsg, function (responseMsg) {
                if (responseMsg.result !== 0 || responseMsg.data !== ValuesDef.APIReturnCode.Success) {
                    console.error(functionName + " --> Result: [" + responseMsg.result + "], data: [" + responseMsg.data + "].");
                    callback({ "success": false });
                    return;
                }

                callback({ "success": true, "filePath": responseMsg.args.argFilePath });
            });
        };

        /**
         * Delete a file.
         * @param {string} filePath Path of file which is going to be deleted.
         * @param {function({"success":boolean}):void} callback
         * @return {boolean}
         */
        generalService.deleteFile = function (filePath, callback) {
            const functionName = "DeleteFile";
            const requestMsg = {
                "function": functionName,
                "args": {
                    "argAccessToken": "reserved",
                    "argFilePath": filePath
                }
            };
            return generalService.sendAndRecvMsg(requestMsg, function (responseMsg) {
                if (responseMsg.result !== 0 || responseMsg.data !== ValuesDef.APIReturnCode.Success) {
                    console.error(functionName + " --> Result: [" + responseMsg.result + "], data: [" + responseMsg.data + "].");
                    callback({ "success": false });
                    return;
                }

                callback({ "success": true });
            });
        };

        /**
         * Get mode(state) of eCAT.
         * @param {function({"success":boolean, "mode":string}):void} callback Possible values of "mode": "Unknown", "Powerup", "InService", "OutOfService", "Offline", "Maintenance".
         * @return {boolean}
         */
        generalService.getMode = function (callback) {
            const functionName = "GetMode4Common";
            const requestMsg = {
                "function": functionName,
                "args": {
                    "argAccessToken": "reserved",
                    "argMode": ""
                }
            };
            return generalService.sendAndRecvMsg(requestMsg, function (responseMsg) {
                if (responseMsg.result !== 0 || responseMsg.data !== ValuesDef.APIReturnCode.Success) {
                    console.error(functionName + " --> Result: [" + responseMsg.result + "], data: [" + responseMsg.data + "].");
                    callback({ "success": false });
                    return;
                }

                callback({ "success": true, "mode": responseMsg.args.argMode });
            });
        };

        /**
         * Write Log.
         * @param {string} loggerName: name of logger.
         * @param {number} logLevel: name of logger. @param {number} index Log level index. Please use values defined in ValuesDef.LogLevelIndex.
         * @param {string} logContent: log content.
         * @param {function({"success":boolean}):void} callback
         * @return {boolean}
         */
        generalService.writeLog = function (loggerName, logLevel, logContent, callback) {
            const functionName = "WriteLog";
            const requestMsg = {
                "function": functionName,
                "args": {
                    "argAccessToken": "reserved",
                    "loggerName": loggerName,
                    "logLevel": logLevel,
                    "logContent": logContent
                }
            };
            return generalService.sendAndRecvMsg(requestMsg, function (responseMsg) {
                if (responseMsg.result !== 0 || responseMsg.data !== ValuesDef.APIReturnCode.Success) {
                    console.error(functionName + " --> Result: [" + responseMsg.result + "], data: [" + responseMsg.data + "].");
                    callback({ "success": false });
                    return;
                }

                callback({ "success": true });
            });
        };

        generalService.stbNeedSaveCashLog = function (callback) {
            const functionName = "STBNeedSaveCashLog";
            const requestMsg = {
                "function": functionName,
                "args": {
                    "argAccessToken": "reserved",
                    "argReason": "0"
                }
            };
            return generalService.sendAndRecvMsg(requestMsg, function (responseMsg) {
                if (responseMsg.result !== 0 || responseMsg.data !== ValuesDef.APIReturnCode.Success) {
                    console.error(functionName + " --> Result: [" + responseMsg.result + "], data: [" + responseMsg.data + "].");
                    callback({ "success": false });
                    return;
                }

                callback({ "success": true, "data": responseMsg.args.argReason });
            });
        };

        //dat.haman add 20221103
        generalService.handleHostCommand = function (cmdType, callback) {
            const functionName = "HandleHostCommand";
            const requestMsg = {
                "function": functionName,
                "args": {
                    "argAccessToken": "reserved",
                    "argCommand": cmdType
                }
            };
            return generalService.sendAndRecvMsg(requestMsg, function (responseMsg) {
                if (responseMsg.result !== 0 || responseMsg.data !== ValuesDef.APIReturnCode.Success) {
                    console.error(functionName + " --> Result: [" + responseMsg.result + "], data: [" + responseMsg.data + "].");
                    callback({ "success": false });
                    return;
                }

                callback({ "success": true });
            });
        };

        //dat.haman add 20221128
        generalService.setThirdPartyAppState = function (tpaState, callback) {
            const functionName = "SetThirdPartyAppState";
            const requestMsg = {
                "function": functionName,
                "args": {
                    "argAccessToken": "reserved",
                    "argThirdPartyAppState": tpaState
                }
            };
            return generalService.sendAndRecvMsg(requestMsg, function (responseMsg) {
                if (responseMsg.result !== 0 || responseMsg.data !== ValuesDef.APIReturnCode.Success) {
                    console.error(functionName + " --> Result: [" + responseMsg.result + "], data: [" + responseMsg.data + "].");
                    callback({ "success": false });
                    return;
                }

                callback({ "success": true });
            });
        };
        //dat.haman end 20221128

        return generalService;
    };
}

function XDCEMVService() {

    /**
     * Create a new XDCEMV service instance.
     * @param {function(any):boolean} sendMsg Handler for sending message
     * @returns New NDC service instance.
     */
    this.createNew = function (sendMsg) {
        const xdcemvService = (new ServiceBase()).createNew(sendMsg, "XDCEMVService");

        /**
         * Update EMV configuration through configure file
         * @param {function({"success":boolean}):void} callback Callback for informing result.
         */
        xdcemvService.updateConfig = function (callback) {
            const functionName = "XDCEMVUpdateConfig";
            const requestMsg = {
                "function": functionName,
                "args": {
                    "argAccessToken": "reserved",
                }
            };
            return xdcemvService.sendAndRecvMsg(requestMsg, function (responseMsg) {
                if (responseMsg.result !== 0 || responseMsg.data !== ValuesDef.APIReturnCode.Success) {
                    console.error(functionName + " --> Result: [" + responseMsg.result + "], data: [" + responseMsg.data + "].");
                    callback({ "success": false });
                    return;
                }

                callback({ "success": true });
            });
        };

        /**
         * Check the if the card is the EMV card by track 2 data
         * @param {string} track2: The track2 data of the card.
         * @param {function({"success":boolean, "argResult":boolean}):void} callback Callback for informing result.</br>
         * "argResult": the true of false result if the card is the EMV card.
         */
        xdcemvService.chipPresent = function (track2, callback) {
            const functionName = "XDCEMVChipPresent";
            const requestMsg = {
                "function": functionName,
                "args": {
                    "argAccessToken": "reserved",
                    "argTrace2Data": track2,
                    "argResult": false
                }
            };
            return xdcemvService.sendAndRecvMsg(requestMsg, function (responseMsg) {
                if (responseMsg.result !== 0 || responseMsg.data !== ValuesDef.APIReturnCode.Success) {
                    console.error(functionName + " --> Result: [" + responseMsg.result + "], data: [" + responseMsg.data + "].");
                    callback({ "success": false });
                    return;
                }

                callback({ "success": true, "recvMsg": responseMsg.args.argResult });
            });
        };

        /**
         * Get tag name list by input tag name
         * @param {string} tagname: tag name.
         * @param {function({"success":boolean, "argTagList":List<string>}):void} callback Callback for informing result.</br>
         * "argTagList": tag name list.
         */
        xdcemvService.getTagNameList = function (tagname, callback) {
            const functionName = "XDCEMVGetTagNameStringToList";
            const requestMsg = {
                "function": functionName,
                "args": {
                    "argAccessToken": "reserved",
                    "tagNameStr": tagname,
                    "argTagList": null
                }
            };
            return xdcemvService.sendAndRecvMsg(requestMsg, function (responseMsg) {
                if (responseMsg.result !== 0 || responseMsg.data !== ValuesDef.APIReturnCode.Success) {
                    console.error(functionName + " --> Result: [" + responseMsg.result + "], data: [" + responseMsg.data + "].");
                    callback({ "success": false });
                    return;
                }

                callback({ "success": true, "recvMsg": responseMsg.args.argTagList });
            });
        };

        /**
         * Enable transaction request message includes EMV data
         * @param {bool} enable: true-> enable to add EMV data; false-> not enable to add EMV data
         * @param {function({"success":boolean}):void} callback Callback for informing result.</br>
         */
        xdcemvService.enableReqMsg = function (enable, callback) {
            const functionName = "XDCEMVEnableReqMsg";
            const requestMsg = {
                "function": functionName,
                "args": {
                    "argAccessToken": "reserved",
                    "argEnable": enable,
                }
            };
            return xdcemvService.sendAndRecvMsg(requestMsg, function (responseMsg) {
                if (responseMsg.result !== 0 || responseMsg.data !== ValuesDef.APIReturnCode.Success) {
                    console.error(functionName + " --> Result: [" + responseMsg.result + "], data: [" + responseMsg.data + "].");
                    callback({ "success": false });
                    return;
                }

                callback({ "success": true });
            });
        };

        //dat.haman add July 02, 2022
        xdcemvService.setICCTransactionData = function (stateNumber, callback) {
            const functionName = "SetICCTransactionData";
            const requestMsg = {
                "function": functionName,
                "args": {
                    "argAccessToken": "reserved",
                    "argStateNumber": stateNumber
                    /*"argCurType":curType,
                    "argTxnType":txnType,
                    "argAmtAuthSrc":amtAuthSrc,
                    "argAmtOtherSrc":amtOtherSrc*/
                }
            };
            return xdcemvService.sendAndRecvMsg(requestMsg, function (responseMsg) {
                if (responseMsg.result !== 0 || responseMsg.data !== ValuesDef.APIReturnCode.Success) {
                    console.error(functionName + " --> Result: [" + responseMsg.result + "], data: [" + responseMsg.data + "].");
                    callback({ "success": false });
                    return;
                }

                callback({ "success": true });
            });
        };
        //dat.haman add July 02, 2022

        /**
         * Do necessary operation before EMV authorisation online
         * @param {function({"success":boolean, "eAC":short}):void} callback Callback for informing result.</br>
         * "eAC": reference to EnumICReturn.
         */
        xdcemvService.operationBeforeAuth = function (callback) {
            const functionName = "BeforeEmvOnlineAuthorisation";
            const requestMsg = {
                "function": functionName,
                "args": {
                    "argAccessToken": "reserved",
                    "eAC": 0
                }
            };
            return xdcemvService.sendAndRecvMsg(requestMsg, function (responseMsg) {
                if (responseMsg.result !== 0 || responseMsg.data !== ValuesDef.APIReturnCode.Success) {
                    console.error(functionName + " --> Result: [" + responseMsg.result + "], data: [" + responseMsg.data + "].");
                    callback({ "success": false });
                    return;
                }

                callback({ "success": true, "recvMsg": responseMsg.args.eAC });
            });
        };

        return xdcemvService;
    };
}

function NDCService() {

    /**
     * Create a new NDC service instance.
     * @param {function(any):boolean} sendMsg Handler for sending message
     * @returns New NDC service instance.
     */
    this.createNew = function (sendMsg) {
        const ndcService = (new ServiceBase()).createNew(sendMsg, "NDCService");

        /**
         * Request NDC transaction.
         * @param {{
         * "OperationCode":string,
         * "Amount":string,
         * "BufferB":string,
         * "BufferC":string,
         * "BufferW":string,
         * "Track1":string,
         * "Track2":string,
         * "Track3":string,
         * "PINBlock":string,
         * }} sentMsg Sent message.
         * @param {function({"success":boolean,
         * "recvMsg":{
         * "NextState":string,
         * "ScreenDisplay":string,
         * "FunctionIdentifier":string,
         * "ScreenUpdateData":string,
         * "TransactionSerialNumber":int?,
         * "CardReturnFlag":bool?,
         * "DictDenoTypeNoteDispensed":Dictionary<int, int>,
         * "ListPrintData":List<XDCPrinterData>
         * }}):void} callback Callback for informing result.<br/>
         */
        ndcService.requestTransaction = function (sentMsg, callback) {
            const functionName = "NDCTransactionRequest";
            const requestMsg = {
                "function": functionName,
                "args": {
                    "argAccessToken": "reserved",
                    "argSent": sentMsg,
                    "argRecv": null,
                    "argOutErrorCode": 0
                }
            };
            return ndcService.sendAndRecvMsg(requestMsg, function (responseMsg) {
                if (responseMsg.result !== 0 || responseMsg.data !== ValuesDef.APIReturnCode.Success) {
                    console.error(functionName + " --> Result: [" + responseMsg.result + "], data: [" + responseMsg.data + "]");
                    callback({ "success": false, "retCode": responseMsg.args.argOutErrorCode });
                    return;
                }

                callback({ "success": true, "recvMsg": responseMsg.args.argRecv, "retCode": responseMsg.args.argOutErrorCode });
            });
        };


        /**
         * Request FIT Data from Card Info.
         * @param {{
         * "Track1":string,
         * "Track2":string,
         * "Track3":string
         * }} sentMsg Sent message.
         * @param {function({"success":boolean, "recvMsg":Object}):void} callback Callback for informing result.<br/>
         * "recvMsg": Fit data from NDC host.
         */
        ndcService.getFitDataFromCardInfo = function (sentMsg, callback) {
            const functionName = "NDCGetFitDataFromCardInfo";
            const requestMsg = {
                "function": functionName,
                "args": {
                    "argAccessToken": "reserved",
                    "argSent": sentMsg,
                    "argRecv": null
                }
            };
            return ndcService.sendAndRecvMsg(requestMsg, function (responseMsg) {
                if (responseMsg.result !== 0 || responseMsg.data !== ValuesDef.APIReturnCode.Success) {
                    console.error(functionName + " --> Result: [" + responseMsg.result + "], data: [" + responseMsg.data + "].");
                    callback({ "success": false });
                    return;
                }

                callback({ "success": true, "recvMsg": responseMsg.args.argRecv });
            });
        };

        /**
         * Request All FIT Data.
         * @param {function({"success":boolean}):void} callback Callback for informing result.<br/>
         * "recvMsg": Fit(Financial Institution Table) Data from NDC host.
         */
        ndcService.getFitData = function (callback) {
            const functionName = "NDCGetFitData";
            const requestMsg = {
                "function": functionName,
                "args": {
                    "argAccessToken": "reserved",
                    "argRecv": null
                }
            };
            return ndcService.sendAndRecvMsg(requestMsg, function (responseMsg) {
                if (responseMsg.result !== 0 || responseMsg.data !== ValuesDef.APIReturnCode.Success) {
                    console.error(functionName + " --> Result: [" + responseMsg.result + "], data: [" + responseMsg.data + "].");
                    callback({ "success": false });
                    return;
                }

                callback({ "success": true, "recvMsg": responseMsg.args.argRecv });
            });
        };

        /*
         * 
         */
        ndcService.sendSolicitedMsg = function (templateMsg, kernelFuncCmd, dicVar, callback) {
            const functionName = "SendSolicitedMsg";
            const requestMsg = {
                "function": functionName,
                "args": {
                    "argAccessToken": "reserved",
                    "argTemplateMsg": templateMsg,
                    "argKernelFuncCommand": kernelFuncCmd,
					"argDicVariable": dicVar,
                    "argRecv": null,
                    "argOutErrorCode": 0
                }
            };

            return ndcService.sendAndRecvMsg(requestMsg, function (responseMsg) {
                if (responseMsg.result !== 0 || responseMsg.data !== ValuesDef.APIReturnCode.Success) {
                    console.error(functionName + " --> Result: [" + responseMsg.result + "], data: [" + responseMsg.data + "]");
                    callback({ "success": false, "retCode": responseMsg.args.argOutErrorCode });
                    return;
                }

                callback({ "success": true, "recvMsg": responseMsg.args.argRecv, "retCode": responseMsg.args.argOutErrorCode });
            });
        };

        ndcService.sendNDCMsg = function (msg, dicVar, callback) {
            const functionName = "SendMsg";
            const requestMsg = {
                "function": functionName,
                "args": {
                    "argAccessToken": "reserved",
                    "argMsgType": msg,
                    "argDicVariable": dicVar
                }
            };

            return ndcService.sendAndRecvMsg(requestMsg, function (responseMsg) {
                if (responseMsg.result !== 0 || responseMsg.data !== ValuesDef.APIReturnCode.Success) {
                    console.error(functionName + " --> Result: [" + responseMsg.result + "], data: [" + responseMsg.data + "]");
                    callback({ "success": false });
                    return;
                }

                callback({ "success": true });
            });
        };

        //dat.haman add 20221209
        ndcService.sendNDCSpecificMsg = function (msg, callback) {
            const functionName = "SendSpecificMsg";
            const requestMsg = {
                "function": functionName,
                "args": {
                    "argAccessToken": "reserved",
                    "argSpecificMsg": msg
                }
            };

            return ndcService.sendAndRecvMsg(requestMsg, function (responseMsg) {
                if (responseMsg.result !== 0 || responseMsg.data !== ValuesDef.APIReturnCode.Success) {
                    console.error(functionName + " --> Result: [" + responseMsg.result + "], data: [" + responseMsg.data + "]");
                    callback({ "success": false });
                    return;
                }

                callback({ "success": true });
            });
        };

        //dat.haman add 20221209
        ndcService.sendNDCSpecificUnsolicitedMsg = function (msg, needWait, callback) {
            const functionName = "SendSpecificUnsolicitedMsg";
            const requestMsg = {
                "function": functionName,
                "args": {
                    "argAccessToken": "reserved",
                    "argSpecificMsg": msg,
                    "argNeedWait": needWait
                }
            };

            return ndcService.sendAndRecvMsg(requestMsg, function (responseMsg) {
                if (responseMsg.result !== 0 || responseMsg.data !== ValuesDef.APIReturnCode.Success) {
                    console.error(functionName + " --> Result: [" + responseMsg.result + "], data: [" + responseMsg.data + "]");
                    callback({ "success": false });
                    return;
                }

                callback({ "success": true });
            });
        };

        //dat.haman add 20221208
        ndcService.hardwareUpdateDevInfo = function (devName, callback) {
            const functionName = "UpdateHardwareDevInfo";
            const requestMsg = {
                "function": functionName,
                "args": {
                    "argAccessToken": "reserved",
                    "argObjDevice": devName
                }
            };

            return ndcService.sendAndRecvMsg(requestMsg, function (responseMsg) {
                if (responseMsg.result !== 0 || responseMsg.data !== ValuesDef.APIReturnCode.Success) {
                    console.error(functionName + " --> Result: [" + responseMsg.result + "], data: [" + responseMsg.data + "]");
                    callback({ "success": false });
                    return;
                }

                callback({ "success": true });
            });
        };
        //dat.haman end 20221208

        //dat.haman add 20221212
        ndcService.sendNDCUnsolicitedMsg = function (msg, dicVar, needWait, callback) {
            const functionName = "SendUnsolicitedMsg";
            const requestMsg = {
                "function": functionName,
                "args": {
                    "argAccessToken": "reserved",
                    "argMsgType": msg,
                    "argDicVariable": dicVar,
                    "argNeedWait": needWait
                }
            };

            return ndcService.sendAndRecvMsg(requestMsg, function (responseMsg) {
                if (responseMsg.result !== 0 || responseMsg.data !== ValuesDef.APIReturnCode.Success) {
                    console.error(functionName + " --> Result: [" + responseMsg.result + "], data: [" + responseMsg.data + "]");
                    callback({ "success": false });
                    return;
                }

                callback({ "success": true });
            });
        };
        //dat.haman end 20221212

        //dat.haman add 20221212
        ndcService.ndcConvertDispensedResultByType = function (dictDispenseResultByCassette, callback) {
            const functionName = "NDCConvertDispensedResultByType";
            const requestMsg = {
                "function": functionName,
                "args": {
                    "argAccessToken": "reserved",
                    "argDictDispenseResultByCassette": dictDispenseResultByCassette,
                    "argDictDispenseResultByType": null,
                    "argDispenseResultByTypeStr": ""
                }
            };

            return ndcService.sendAndRecvMsg(requestMsg, function (responseMsg) {
                if (responseMsg.result !== 0 || responseMsg.data !== ValuesDef.APIReturnCode.Success) {
                    console.error(functionName + " --> Result: [" + responseMsg.result + "], data: [" + responseMsg.data + "]");
                    callback({ "success": false, "data": { "dictDispenseResultByType": responseMsg.args.argDictDispenseResultByType, "dispenseResultByTypeStr": responseMsg.args.argDispenseResultByTypeStr } });
                    return;
                }

                callback({ "success": true, "data": { "dictDispenseResultByType": responseMsg.args.argDictDispenseResultByType, "dispenseResultByTypeStr": responseMsg.args.argDispenseResultByTypeStr}});
        });
    };
    //dat.haman end 20221212

    return ndcService;
};
}

function AdWebViewService() {

    /**
     * Create a new AdWebView service instance.
     * @param {function(any):boolean} sendMsg Handler for sending message
     * @returns New AdWebView service instance.
     */
    this.createNew = function (sendMsg) {
        const adWebViewService = (new ServiceBase()).createNew(sendMsg, "AdWebViewService");

        /**
         * Show Ad.
         * @param {string} url Name of screen or web url.
         * @param {function({"success":boolean}):void} callback
         * @return {boolean}
         */
        adWebViewService.switchAD = function (url, callback) {
            const functionName = "SwitchAD";
            const requestMsg = {
                "function": functionName,
                "args": {
                    "argUI": url,
                }
            };
            return adWebViewService.sendAndRecvMsg(requestMsg, function (responseMsg) {
                if (responseMsg.result !== 0 || responseMsg.data !== ValuesDef.APIReturnCode.Success) {
                    console.error(functionName + " --> Result: [" + responseMsg.result + "], data: [" + responseMsg.data + "].");
                    callback({ "success": false });
                    return;
                }

                callback({ "success": true });
            });
        };

        return adWebViewService;
    };
}

//dat.haman add July 11, 2022
function OCRService() {
    this.createNew = function (sendMsg) {
        const ocrService = (new ServiceBase()).createNew(sendMsg, "OCRService");

        ocrService.buildOCRInfo = function (cmdType, callback) {
            const functionName = "BuildOCRInfo";
            const requestMsg = {
                "function": functionName,
                "args": {
                    "argAccessToken": "reserved",
                    "argCommandType": cmdType,
                    "argOCRInfo": null
                }
            };
            return ocrService.sendAndRecvMsg(requestMsg, function (responseMsg) {
                if (responseMsg.result !== 0 || responseMsg.data !== ValuesDef.APIReturnCode.Success) {
                    console.error(functionName + " --> Result: [" + responseMsg.result + "], data: [" + responseMsg.data + "].");
                    callback({ "success": false });
                    return;
                }

                callback({ "success": true, "ocrinfo": responseMsg.args.argOCRInfo });
            });
        };

        return ocrService;
    };
}
//dat.haman end July 11, 2022


//dat.haman add July 21, 2022
function HiKVisionDVRRecordService() {
    this.createNew = function (sendMsg) {
        const hiKVisionDVRRecordService = (new ServiceBase()).createNew(sendMsg, "HiKVisionDVRRecordService");

        //===================DVR_Login===========================================
        hiKVisionDVRRecordService.dvr_Login = function (dvrIP, dvrPort, dvrUserName, dvrPassword, callback) {
            const functionName = "DVR_Login";
            const requestMsg = {
                "function": functionName,
                "args": {
                    "argAccessToken": "reserved",
                    "argDVRIP": dvrIP,
                    "argPort": dvrPort,
                    "argDVRUserName": dvrUserName,
                    "argDVRPassword": dvrPassword
                }
            };
            //result is success if call function not exception
            //data is return value of function call
            return hiKVisionDVRRecordService.sendAndRecvMsg(requestMsg, function (responseMsg) {
                if (responseMsg.result !== 0 || responseMsg.data !== ValuesDef.APIReturnCode.Success) {
                    console.error(functionName + " --> Result: [" + responseMsg.result + "], data: [" + responseMsg.data + "].");
                    callback({ "success": false });
                    return;
                }

                callback({ "success": true });
            });
        };
        //===================DVR_Login===========================================

        //===================DVR_Logout===========================================
        hiKVisionDVRRecordService.dvr_Logout = function (callback) {
            const functionName = "DVR_Logout";
            const requestMsg = {
                "function": functionName,
                "args": {
                    "argAccessToken": "reserved"
                }
            };
            //result is success if call function not exception
            //data is return value of function call
            return hiKVisionDVRRecordService.sendAndRecvMsg(requestMsg, function (responseMsg) {
                if (responseMsg.result !== 0 || responseMsg.data !== ValuesDef.APIReturnCode.Success) {
                    console.error(functionName + " --> Result: [" + responseMsg.result + "], data: [" + responseMsg.data + "].");
                    callback({ "success": false });
                    return;
                }

                callback({ "success": true });
            });
        };
        //===================DVR_Logout===========================================

        //===================StartDVRRecord===========================================
        hiKVisionDVRRecordService.startDVRRecord = function (camChannel, callback) {
            const functionName = "StartDVRRecord";
            const requestMsg = {
                "function": functionName,
                "args": {
                    "argAccessToken": "reserved",
                    "argBoxChannel": camChannel
                }
            };
            //result is success if call function not exception
            //data is return value of function call
            return hiKVisionDVRRecordService.sendAndRecvMsg(requestMsg, function (responseMsg) {
                if (responseMsg.result !== 0 || responseMsg.data !== ValuesDef.APIReturnCode.Success) {
                    console.error(functionName + " --> Result: [" + responseMsg.result + "], data: [" + responseMsg.data + "].");
                    callback({ "success": false });
                    return;
                }

                callback({ "success": true });
            });
        };
        //===================StartDVRRecord===========================================

        //===================StopDVRRecord===========================================
        hiKVisionDVRRecordService.stopDVRRecord = function (camChannel, callback) {
            const functionName = "StopDVRRecord";
            const requestMsg = {
                "function": functionName,
                "args": {
                    "argAccessToken": "reserved",
                    "argBoxChannel": camChannel
                }
            };
            //result is success if call function not exception
            //data is return value of function call
            return hiKVisionDVRRecordService.sendAndRecvMsg(requestMsg, function (responseMsg) {
                if (responseMsg.result !== 0 || responseMsg.data !== ValuesDef.APIReturnCode.Success) {
                    console.error(functionName + " --> Result: [" + responseMsg.result + "], data: [" + responseMsg.data + "].");
                    callback({ "success": false });
                    return;
                }

                callback({ "success": true });
            });
        };
        //===================StopDVRRecord===========================================

        //===================StartRemoteRecord===========================================
        hiKVisionDVRRecordService.startRemoteRecord = function (camChannel, folderPath, fileName, callback) {
            const functionName = "StartRemoteRecord";
            const requestMsg = {
                "function": functionName,
                "args": {
                    "argAccessToken": "reserved",
                    "argBoxChannel": camChannel,
                    "argFolderPath": folderPath,
                    "argFileName": fileName
                }
            };
            //result is success if call function not exception
            //data is return value of function call
            return hiKVisionDVRRecordService.sendAndRecvMsg(requestMsg, function (responseMsg) {
                if (responseMsg.result !== 0 || responseMsg.data !== ValuesDef.APIReturnCode.Success) {
                    console.error(functionName + " --> Result: [" + responseMsg.result + "], data: [" + responseMsg.data + "].");
                    callback({ "success": false });
                    return;
                }

                callback({ "success": true });
            });
        };
        //===================StartRemoteRecord===========================================

        //===================StopRemoteRecord===========================================
        hiKVisionDVRRecordService.stopRemoteRecord = function (camChannel, callback) {
            const functionName = "StopRemoteRecord";
            const requestMsg = {
                "function": functionName,
                "args": {
                    "argAccessToken": "reserved",
                    "argBoxChannel": camChannel
                }
            };
            //result is success if call function not exception
            //data is return value of function call
            return hiKVisionDVRRecordService.sendAndRecvMsg(requestMsg, function (responseMsg) {
                if (responseMsg.result !== 0 || responseMsg.data !== ValuesDef.APIReturnCode.Success) {
                    console.error(functionName + " --> Result: [" + responseMsg.result + "], data: [" + responseMsg.data + "].");
                    callback({ "success": false });
                    return;
                }

                callback({ "success": true });
            });
        };
        //===================StopRemoteRecord===========================================

        //===================CaptureImage===========================================
        hiKVisionDVRRecordService.captureImage = function (camChannel, textdata, folderPath, imgFileName, callback) {
            const functionName = "CaptureImage";
            const requestMsg = {
                "function": functionName,
                "args": {
                    "argAccessToken": "reserved",
                    "argBoxChannel": camChannel,
                    "argTextData": textdata,
                    "argFolderPath": folderPath,
                    "argImgFileName": imgFileName
                }
            };
            //result is success if call function not exception
            //data is return value of function call
            return hiKVisionDVRRecordService.sendAndRecvMsg(requestMsg, function (responseMsg) {
                if (responseMsg.result !== 0 || responseMsg.data !== ValuesDef.APIReturnCode.Success) {
                    console.error(functionName + " --> Result: [" + responseMsg.result + "], data: [" + responseMsg.data + "].");
                    callback({ "success": false });
                    return;
                }

                callback({ "success": true });
            });
        };
        //===================CaptureImage===========================================

        //===================dvr_GetChannelInfo===========================================
        hiKVisionDVRRecordService.dvr_GetChannelInfo = function (camChannel, callback) {
            const functionName = "DVR_GetChannelInfo";
            const requestMsg = {
                "function": functionName,
                "args": {
                    "argAccessToken": "reserved",
                    "argBoxChannel": camChannel,
                    "argDVRCamInfo": null
                }
            };
            //result is success if call function not exception
            //data is return value of function call
            return hiKVisionDVRRecordService.sendAndRecvMsg(requestMsg, function (responseMsg) {
                if (responseMsg.result !== 0 || responseMsg.data !== ValuesDef.APIReturnCode.Success) {
                    console.error(functionName + " --> Result: [" + responseMsg.result + "], data: [" + responseMsg.data + "].");
                    callback({ "success": false });
                    return;
                }

                callback({ "success": true, "channelInfo": responseMsg.args.argDVRCamInfo });
            });
        };
        //===================dvr_GetChannelInfo===========================================

        return hiKVisionDVRRecordService;
    };
}
//dat.haman end July 11, 2022

function EndPointService() {

    /**
     * Create a new AdWebView service instance.
     * @param {function(any):boolean} sendMsg Handler for sending message
     * @returns New AdWebView service instance.
     */
    this.createNew = function (sendMsg) {
        const endPointService = (new ServiceBase()).createNew(sendMsg, "EndPointService");

        /**
         * Register EndPoint
         * @param {string} name Name of current EndPoint.
         * @param {function({"success":boolean}):void} callback
         * @return {boolean}
         */
        endPointService.registerEndPoint = function (name, callback) {
            const functionName = "RegisterEndPoint";
            const requestMsg = {
                "function": functionName,
                "args": {
                    "endPointName": name
                }
            };
            return endPointService.sendAndRecvMsg(requestMsg, function (responseMsg) {
                if (responseMsg.result !== 0 || responseMsg.data !== ValuesDef.APIReturnCode.Success) {
                    console.error(functionName + " --> Result: [" + responseMsg.result + "], data: [" + responseMsg.data + "].");
                    callback({ "success": false });
                    return;
                }

                callback({ "success": true });
            });
        };

        /**
         * Unregister EndPoint
         * @param {function({"success":boolean}):void} callback
         * @return {boolean}
         */
        endPointService.unregisterEndPoint = function (callback) {
            const functionName = "UnregisterEndPoint";
            const requestMsg = {
                "function": functionName,
                "args": {}
            };
            return endPointService.sendAndRecvMsg(requestMsg, function (responseMsg) {
                if (responseMsg.result !== 0 || responseMsg.data !== ValuesDef.APIReturnCode.Success) {
                    console.error(functionName + " --> Result: [" + responseMsg.result + "], data: [" + responseMsg.data + "].");
                    callback({ "success": false });
                    return;
                }

                callback({ "success": true });
            });
        };

        /**
         * operateFunction
         * @param {function({"success":boolean}):void} callback
         * @return {boolean}
         */
        endPointService.operateFunction = function (functionName, args, callback) {
            const requestMsg = {
                'function': functionName,
                'args': args,
            }
            return endPointService.sendAndRecvMsg(requestMsg, function (responseMsg) {
                if (responseMsg.result !== 0 || responseMsg.data !== ValuesDef.APIReturnCode.Success) {
                    console.error(functionName + ' --> Result: [' + responseMsg.result + '], data: [' + responseMsg.data + '].')
                    callback({ 'success': false })
                    return
                }

                callback({ 'success': true })
            })
        }

        /**
         * Send message to EndPoint. Before calling this function, you must register current EndPoint first.
         * @param {string} dest Name of destination EndPoint (it must be registered).
         * @param {any} content Content to be send.
         * @param {function({"success":boolean}):void} callback
         * @return {boolean}
         */
        endPointService.sendMsgToEndPoint = function (dest, content, callback) {
            const functionName = "SendMsgToEndPoint";
            const requestMsg = {
                "function": functionName,
                "args": {
                    "endPointDst": dest,
                    "payload": content
                }
            };
            return endPointService.sendAndRecvMsg(requestMsg, function (responseMsg) {
                if (responseMsg.result !== 0 || responseMsg.data !== ValuesDef.APIReturnCode.Success) {
                    console.error(functionName + " --> Result: [" + responseMsg.result + "], data: [" + responseMsg.data + "].");
                    callback({ "success": false });
                    return;
                }

                callback({ "success": true });
            });
        };

        return endPointService;
    };
}

function ServiceManager() {
    /**
     * Create a new service manager instance.
     * @param {function(any):boolean} sendMsg Handler for sending message
     * @returns New service manager instance.
     */
    this.createNew = function (sendMsg) {
        const serviceManager = {};
        const serviceList = [];

        /**
         * EMV Service
         * */
        serviceManager.emvService = (new EMVService()).createNew(sendMsg);
        serviceList.push(serviceManager.emvService);

        /**
         * General Service
         * */
        serviceManager.generalService = (new GeneralService()).createNew(sendMsg);
        serviceList.push(serviceManager.generalService);

        /**
         * XDCEMV Service
         * */
        serviceManager.xdcemvService = (new XDCEMVService()).createNew(sendMsg);
        serviceList.push(serviceManager.xdcemvService);

        /**
         * NDC Service
         * */
        serviceManager.ndcService = (new NDCService()).createNew(sendMsg);
        serviceList.push(serviceManager.ndcService);

        /**
         * AdWebView Service
         * */
        serviceManager.adWebViewService = (new AdWebViewService()).createNew(sendMsg);
        serviceList.push(serviceManager.adWebViewService);

        //dat.haman add July 11, 2022
        /**
        *	OCRService Service
        **/
        serviceManager.ocrService = (new OCRService()).createNew(sendMsg);
        serviceList.push(serviceManager.ocrService);
        //dat.haman add July 11, 2022

        //dat.haman add July 22, 2022
        serviceManager.hiKVisionDVRRecordService = (new HiKVisionDVRRecordService()).createNew(sendMsg);
        serviceList.push(serviceManager.hiKVisionDVRRecordService);

        /**
         * EndPoint Service
         * */
        serviceManager.endPointService = (new EndPointService()).createNew(sendMsg);
        serviceList.push(serviceManager.endPointService);

        /**
         * Handle received message.
         * @param {any} msg Received message.
         * @returns {number} 0: handled, 1: unhandled, 2: Illegal message
         */
        serviceManager.onMsgRecv = function (msg) {
            for (let i = 0; i < serviceList.length; i++) {
                const service = serviceList[i];
                const result = service.onMsgRecv(msg);
                if (result === 0 || result === 2) {
                    return result;
                }
            }

            return 1;
        };

        return serviceManager;
    };
}

/**
 * Get property name by value.
 * @param {any} obj The target object (enumeration-like).
 * @param {any} value The target value.
 * @returns {string} Property name. Return empty string is property not found.
 */
function GetPropertyNameByValue(obj, value) {
    let result = "";

    const arr = Object.keys(obj);
    try {
        arr.forEach(function (element) {
            if (value === obj[element]) {
                result = element;
                throw 1;
            }
        });
    } catch (err) {
    }

    return result;
}

/**
 * Get property value by name.
 * @param {any} obj The target object (enumeration-like).
 * @param {string} name The target name.
 * @returns {any} Property value. Exception will be thrown if property not found.
 */
function GetPropertyValueByNameIgnoreCase(obj, name) {
    let value = null;
    let found = false;

    const arr = Object.keys(obj);
    try {
        arr.forEach(function (element) {
            if (name.toUpperCase() === element.toUpperCase()) {
                value = obj[element];
                throw 1;
            }
        });
    } catch (err) {
        if (err === 1) {
            found = true;
        } else {
            throw err;
        }
    }

    if (!found) {
        throw "Property \'" + name + "\' not found!";
    }
    return value;
}

function ECATEvent() {
    this.createNew = function () {
        const instance = {};
        const handlerSet = new Set();

        /**
         * Subscribe this event.
         * @param {function({"deviceName":string, "alias":string, "eventName":string, "data":any}):void} func Event handler.
         */
        instance.subscribe = function (func) {
            try {
                handlerSet.add(func);
            } catch (err) {
            }
        };

        /**
         * Unsubscribe this event.
         * @param {function({"deviceName":string, "alias":string, "eventName":string, "data":any}):void} func Event handler.
         */
        instance.unsubscribe = function (func) {
            try {
                handlerSet.delete(func);
            } catch (err) {
            }
        };

        /**
         * Fire this event.
         * @param {{"deviceName":string, "alias":string, "eventName":string, "data":any}} evt Event object.
         */
        instance.fire = function (evt) {
            handlerSet.forEach(function (handler) {
                try {
                    handler(evt);
                } catch (err) {
                }
            });
        }

        instance.clear = function () {
            handlerSet.clear();
        }
        return instance;
    };
}

/**
 * Convert object to Map.
 * @param {any} obj object.
 * @returns {Map} Map object.
 */
function ObjectToMap(obj) {
    const map = new Map();
    for (let item in obj) {
        map.set(item, obj[item]);
    }
    return map;
}

/**
 * Convert object to Map.
 * @param {Map} map object.
 * @returns {any} Object.
 */
function MapToObject(map) {
    const obj = {};
    map.forEach(function (value, key, map) {
        obj[key] = value;
    })
    return obj;
}