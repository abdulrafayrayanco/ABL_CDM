/**
 * Notes Alert System for Rejected Notes
 */
function NotesAlertSystem() {
    
    /**
     * Check notes status and show alert for rejected notes
     * @param {Array} notes - Array of notes with status
     */
    this.checkAndAlert = function(notes) {
        const rejectedNotes = notes.filter(note => note.status === 'rejected');
        
        if (rejectedNotes.length > 0) {
            this.showRejectedAlert(rejectedNotes);
        }
    };

    /**
     * Show alert for rejected notes
     * @param {Array} rejectedNotes - Array of rejected notes
     */
    this.showRejectedAlert = function(rejectedNotes) {
        const message = `${rejectedNotes.length} notes rejected!`;
        
        // Browser alert
        if (typeof alert !== 'undefined') {
            alert(message);
        }
        
        // Console log
        console.warn('REJECTED NOTES ALERT:', message);
        console.table(rejectedNotes);
    };

    /**
     * Process notes and trigger alert if any rejected
     * @param {Array} notes - Notes to process
     */
    this.processNotes = function(notes) {
        this.checkAndAlert(notes);
    };
}

// Usage example:
// const alertSystem = new NotesAlertSystem();
// alertSystem.processNotes([
//     {id: 1, status: 'accepted'},
//     {id: 2, status: 'rejected'},
//     {id: 3, status: 'rejected'}
// ]);