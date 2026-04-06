/* Toast Component - Suyash | 24BCE2189 */
import React, { useEffect } from 'react';

function Toast_Suyash({ message, onClose, variant = 'success' }) {
  useEffect(() => {
    const timer_24BCE2189 = window.setTimeout(onClose, 2600);
    return () => window.clearTimeout(timer_24BCE2189);
  }, [onClose]);

  return (
    <div className={`toast-24BCE2189 toast-${variant}-24BCE2189`}>
      <span>{variant === 'warning' ? '!' : variant === 'info' ? 'i' : '✓'}</span>
      <span>{message}</span>
    </div>
  );
}

export default Toast_Suyash;
