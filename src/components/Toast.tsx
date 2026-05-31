import { useEffect } from 'react';
import { CheckCircle, X } from 'lucide-react';

interface ToastProps {
  message: string;
  isVisible: boolean;
  onClose: () => void;
}

const Toast = ({ message, isVisible, onClose }: ToastProps) => {
  useEffect(() => {
    if (isVisible) {
      const timer = setTimeout(onClose, 5000);
      return () => clearTimeout(timer);
    }
  }, [isVisible, onClose]);

  if (!isVisible) return null;

  return (
    <div className="fixed top-24 right-4 z-[60] animate-slide-in">
      <div className="bg-white rounded-xl shadow-xl border border-gray-100 p-4 flex items-center gap-3 max-w-sm">
        <CheckCircle className="w-5 h-5 text-green-500 shrink-0" />
        <p className="text-sm text-gray-700">{message}</p>
        <button
          onClick={onClose}
          className="shrink-0 p-1 hover:bg-gray-100 rounded-lg transition-colors"
        >
          <X className="w-4 h-4 text-gray-500" />
        </button>
      </div>
    </div>
  );
};

export default Toast;
