import { useEffect, useState } from 'react';
const Timer = 3000;
export default function DeleteConfirmation({ onConfirm, onCancel }) {
  const [remainingTime, setRemainingTime] = useState(Timer);

  useEffect(() => {
    const interval = setInterval(() => {
      setRemainingTime((prevTime) => prevTime - 10);
    }, 10);
    return () => {
      clearInterval(interval);
    };
  }, []);
  useEffect(() => {
    const timer = setTimeout(() => {
      onConfirm();
    }, 3000);
    return () => {
      clearTimeout(timer);
    };
  }, [onConfirm]);
  return (
    console.log('testtt'),
    (
      <div id="delete-confirmation">
        <h2>Are you sure?</h2>
        <p>Do you really want to remove this place?</p>
        <div id="confirmation-actions">
          <button onClick={onCancel} className="button-text">
            No
          </button>
          <button onClick={onConfirm} className="button">
            Yes
          </button>
        </div>
        <progress max={Timer} value={remainingTime} />
      </div>
    )
  );
}
