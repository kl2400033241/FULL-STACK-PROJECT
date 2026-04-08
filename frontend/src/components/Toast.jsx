import React, { useEffect } from 'react';
import '../styles/dashboard.css';

const Toast = ({ toasts, remove }) => {
  useEffect(() => {
    if (toasts.length) {
      const timer = setTimeout(() => {
        remove(toasts[0].id);
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, [toasts, remove]);

  return (
    <div className="toast-container">
      {toasts.map(t => (
        <div key={t.id} className="toast">
          {t.message}
        </div>
      ))}
    </div>
  );
};

export default Toast;