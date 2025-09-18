import React, { useState } from 'react';
import { X, Plus, Minus } from 'lucide-react';
import { useAppContext } from '../contexts/AppContext';
import toast from 'react-hot-toast';

export default function CreateMarketModal({ isOpen, onClose }) {
  const [question, setQuestion] = useState('');
  const [outcomes, setOutcomes] = useState(['Yes', 'No']);
  const [duration, setDuration] = useState('24');
  const [creatorCut, setCreatorCut] = useState('5');
  const { dispatch } = useAppContext();

  const addOutcome = () => {
    if (outcomes.length < 5) {
      setOutcomes([...outcomes, '']);
    }
  };

  const removeOutcome = (index) => {
    if (outcomes.length > 2) {
      setOutcomes(outcomes.filter((_, i) => i !== index));
    }
  };

  const updateOutcome = (index, value) => {
    const newOutcomes = [...outcomes];
    newOutcomes[index] = value;
    setOutcomes(newOutcomes);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!question.trim()) {
      toast.error('Please enter a question');
      return;
    }

    if (outcomes.some(outcome => !outcome.trim())) {
      toast.error('Please fill all outcome options');
      return;
    }

    const market = {
      marketId: Date.now().toString(),
      creatorId: 'creator-1',
      question: question.trim(),
      outcomes: outcomes.map((text, index) => ({
        id: `outcome-${index}`,
        text: text.trim(),
        pool: 0
      })),
      status: 'active',
      creationTimestamp: new Date().toISOString(),
      resolutionTimestamp: null,
      winningOutcomeId: null,
      poolAmount: 0,
      creatorCutPercentage: parseFloat(creatorCut),
      participantCount: 0
    };

    dispatch({ type: 'ADD_MARKET', payload: market });
    toast.success('Market created successfully!');
    
    // Reset form
    setQuestion('');
    setOutcomes(['Yes', 'No']);
    setDuration('24');
    setCreatorCut('5');
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-surface rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between p-6 border-b">
          <h2 className="text-xl font-semibold text-textPrimary">Create New Market</h2>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-md"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-6">
          <div>
            <label className="block text-sm font-medium text-textPrimary mb-2">
              Market Question
            </label>
            <input
              type="text"
              value={question}
              onChange={(e) => setQuestion(e.target.value)}
              placeholder="e.g., Will this stream reach 1000 viewers?"
              className="input-field"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-textPrimary mb-2">
              Outcome Options
            </label>
            <div className="space-y-3">
              {outcomes.map((outcome, index) => (
                <div key={index} className="flex items-center space-x-2">
                  <input
                    type="text"
                    value={outcome}
                    onChange={(e) => updateOutcome(index, e.target.value)}
                    placeholder={`Option ${index + 1}`}
                    className="input-field flex-1"
                    required
                  />
                  {outcomes.length > 2 && (
                    <button
                      type="button"
                      onClick={() => removeOutcome(index)}
                      className="p-2 text-red-500 hover:bg-red-50 rounded-md"
                    >
                      <Minus className="w-4 h-4" />
                    </button>
                  )}
                </div>
              ))}
              
              {outcomes.length < 5 && (
                <button
                  type="button"
                  onClick={addOutcome}
                  className="flex items-center space-x-2 text-accent hover:text-accent/80"
                >
                  <Plus className="w-4 h-4" />
                  <span>Add Option</span>
                </button>
              )}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-textPrimary mb-2">
                Duration (hours)
              </label>
              <select
                value={duration}
                onChange={(e) => setDuration(e.target.value)}
                className="input-field"
              >
                <option value="1">1 hour</option>
                <option value="6">6 hours</option>
                <option value="24">24 hours</option>
                <option value="168">1 week</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-textPrimary mb-2">
                Creator Cut (%)
              </label>
              <select
                value={creatorCut}
                onChange={(e) => setCreatorCut(e.target.value)}
                className="input-field"
              >
                <option value="2">2%</option>
                <option value="5">5%</option>
                <option value="10">10%</option>
              </select>
            </div>
          </div>

          <div className="flex space-x-3 pt-4">
            <button
              type="submit"
              className="btn-primary flex-1"
            >
              Create Market
            </button>
            <button
              type="button"
              onClick={onClose}
              className="px-6 py-2 border border-gray-300 rounded-md text-textSecondary hover:bg-gray-50"
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}