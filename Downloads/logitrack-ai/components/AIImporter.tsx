import React, { useState } from 'react';
import { parseShipmentText } from '../services/geminiService';
import { ShipmentFormData } from '../types';
import { Sparkles, Loader2, ArrowRight } from 'lucide-react';

interface AIImporterProps {
  onImport: (data: Partial<ShipmentFormData>[]) => void;
  onClose: () => void;
}

export const AIImporter: React.FC<AIImporterProps> = ({ onImport, onClose }) => {
  const [text, setText] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleAnalyze = async () => {
    if (!text.trim()) return;
    
    setLoading(true);
    setError(null);
    
    try {
      const data = await parseShipmentText(text);
      if (data && data.length > 0) {
        onImport(data);
        onClose();
      } else {
        setError("Could not extract any shipment data. Please try being more specific.");
      }
    } catch (err) {
      setError("Failed to process with AI. Check API Key or try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-xl shadow-2xl max-w-lg w-full overflow-hidden">
        <div className="bg-gradient-to-r from-indigo-600 to-purple-600 p-6">
          <h3 className="text-white text-xl font-bold flex items-center gap-2">
            <Sparkles className="w-5 h-5" />
            AI Auto-Entry
          </h3>
          <p className="text-indigo-100 text-sm mt-1">
            Paste text from WeChat, email, or WhatsApp. We will format it for you.
          </p>
        </div>
        
        <div className="p-6">
          <textarea
            className="w-full h-40 p-4 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none resize-none text-sm"
            placeholder="Example: 'Received 20 pallets of Calcium Carbonate today at Uluchat. Net weight 15000kg. Container #8821.'"
            value={text}
            onChange={(e) => setText(e.target.value)}
          />
          
          {error && (
            <div className="mt-3 p-3 bg-red-50 text-red-700 text-sm rounded-lg border border-red-100">
              {error}
            </div>
          )}

          <div className="mt-6 flex justify-end space-x-3">
            <button
              onClick={onClose}
              className="px-4 py-2 text-gray-700 font-medium hover:bg-gray-100 rounded-lg transition-colors"
            >
              Cancel
            </button>
            <button
              onClick={handleAnalyze}
              disabled={loading || !text.trim()}
              className={`flex items-center gap-2 px-6 py-2 rounded-lg text-white font-medium transition-all ${
                loading || !text.trim()
                 ? 'bg-gray-400 cursor-not-allowed' 
                 : 'bg-indigo-600 hover:bg-indigo-700 shadow-lg hover:shadow-indigo-200'
              }`}
            >
              {loading ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  Thinking...
                </>
              ) : (
                <>
                  Process
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
