import React from 'react';
import "./StatusMessage.css"

const StatusMessage = ({ statusMessage }) => {
  const getStatusMessageClass = () => {
    if (statusMessage.includes('Error') || statusMessage.includes('error')) {
      return 'error';
    }
    if (statusMessage.includes('completado') || statusMessage.includes('Entrenamiento')) {
      return 'success';
    }
    return 'info';
  };

  if (!statusMessage) return null;

  return (
    <div className={`status-message ${getStatusMessageClass()}`}>
      {statusMessage}
    </div>
  );
};

export default StatusMessage;