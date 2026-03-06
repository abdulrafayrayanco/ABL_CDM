  const handleCashInWithRetries = async () => {
    try {
      console.log('🎯 Calling cashIn() - waiting for notes...');
      const result = await cashIn();
      
      // ✅ CRITICAL: Stop timer immediately when notes are received
      console.log('✅ Notes received - stopping timer immediately');
      stopTimer();
      
      setHasInsertedNote(true);
      setRetryAttempt(0);
      
      // Show rejected notes alert if any
      if (result?.summary?.rejectedCount > 0) {
        toast({
          title: 'Some Notes Rejected',
          description: `${result.summary.rejectedCount} notes were rejected by the device`,
          status: 'warning',
          duration: 4000
        });
      }
      
      return result;
    } catch (err) {
      const isTimeout = err.message === 'TIMEOUT' || (err.message && err.message.includes('cashIn timeout'));

      if (isTimeout) {
        console.log('⏰ Timeout reached - calling cashInEnd');
        
        try {
          await cashInEnd();
        } catch (e) {
          console.warn('cashInEnd failed but continuing');
        }

        const more = await showRetryPopup();
        if (!more) {
          await performFinalCancel();
          return null;
        }

        setRetryAttempt(prev => prev + 1);
        startTimer();
        return await handleCashInWithRetries();
      }

      throw err;
    }
  };