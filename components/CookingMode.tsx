import React, { useState, useEffect, useRef } from 'react';
import { Recipe } from '../types';
import { ArrowLeft, Volume2, VolumeX, RotateCcw, Clock } from 'lucide-react';

interface CookingModeProps {
  recipe: Recipe;
  onClose: () => void;
}

const CookingMode: React.FC<CookingModeProps> = ({ recipe, onClose }) => {
  const [currentStepIndex, setCurrentStepIndex] = useState(0);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [isCompleted, setIsCompleted] = useState(false);
  
  const step = recipe.steps[currentStepIndex];
  
  // TTS Setup
  const speak = (text: string) => {
    window.speechSynthesis.cancel(); // Stop any previous speech
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.rate = 0.9; // Slightly slower for clarity
    utterance.onend = () => setIsSpeaking(false);
    utterance.onstart = () => setIsSpeaking(true);
    window.speechSynthesis.speak(utterance);
  };

  const handleNext = () => {
    if (currentStepIndex < recipe.steps.length - 1) {
      setCurrentStepIndex(prev => prev + 1);
    } else {
      setIsCompleted(true);
    }
  };

  const handlePrev = () => {
    if (isCompleted) {
        setIsCompleted(false);
        return;
    }
    if (currentStepIndex > 0) {
      setCurrentStepIndex(prev => prev - 1);
    }
  };

  const handleSpeakToggle = () => {
    if (isSpeaking) {
      window.speechSynthesis.cancel();
      setIsSpeaking(false);
    } else {
      speak(step.instruction);
    }
  };

  // Auto-speak when step changes (optional, maybe too intrusive? let's make it manual or persistent toggle. 
  // For "hands-free", users usually want it to just read. Let's trigger once on mount if it's the first step, or on change.)
  useEffect(() => {
    // Only auto-speak if user "enabled" it, but for simplicity in this demo, let's just reset speaking state
    // We won't auto-speak to avoid annoyance, user must click the button.
    window.speechSynthesis.cancel();
    setIsSpeaking(false);
  }, [currentStepIndex]);

  useEffect(() => {
     // Cleanup on unmount
     return () => window.speechSynthesis.cancel();
  }, []);

  // Keyboard: arrows for the steps, Escape to leave
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight' && !isCompleted) handleNext();
      else if (e.key === 'ArrowLeft') handlePrev();
      else if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  });

  const rootRef = useRef<HTMLDivElement>(null);
  useEffect(() => { rootRef.current?.focus(); }, [isCompleted]);

  if (isCompleted) {
    return (
      <div className="cook" ref={rootRef} tabIndex={-1} role="dialog" aria-modal="true" aria-label="Finished cooking">
        <div className="done-body">
          <h2>Bon appétit</h2>
          <p>You’ve finished cooking {recipe.title}. Enjoy your meal.</p>
          <div>
            <button type="button" onClick={onClose} className="btn btn-next">Back to recipes</button>
            <button type="button" onClick={() => { setIsCompleted(false); setCurrentStepIndex(0); }} className="btn">
              <RotateCcw size={20} strokeWidth={1.75} /> Cook again
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="cook" ref={rootRef} tabIndex={-1} role="dialog" aria-modal="true" aria-label={`Cooking ${recipe.title}`}>
      <div className="cook-head">
        <button type="button" onClick={onClose} className="icon-btn" aria-label="Back to recipes">
          <ArrowLeft size={24} strokeWidth={1.75} />
        </button>
        <h2>{recipe.title}</h2>
        <span>Step {currentStepIndex + 1} of {recipe.steps.length}</span>
      </div>

      <div className="steps" aria-hidden="true">
        {recipe.steps.map((_, i) => <i key={i} className={i <= currentStepIndex ? 'on' : undefined} />)}
      </div>

      <div className="cook-body" aria-live="polite">
        {step.duration && <div className="timer"><Clock size={20} strokeWidth={1.75} /> {step.duration}</div>}
        <h1>{step.instruction}</h1>
      </div>

      <div className="cook-foot">
        <button type="button" onClick={handlePrev} disabled={currentStepIndex === 0} className="btn btn-back">Previous</button>
        <button type="button" onClick={handleSpeakToggle} className={isSpeaking ? 'btn speaking' : 'btn'} title="Read aloud">
          {isSpeaking ? <VolumeX size={24} strokeWidth={1.75} /> : <Volume2 size={24} strokeWidth={1.75} />}
          {isSpeaking ? 'Stop' : 'Read'}
        </button>
        <button type="button" onClick={handleNext} className="btn btn-next">
          {currentStepIndex < recipe.steps.length - 1 ? 'Next' : 'Finish'}
        </button>
      </div>
    </div>
  );
};

export default CookingMode;
