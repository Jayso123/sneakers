import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { Check, ArrowRight, ArrowLeft } from 'lucide-react';
import api from '../lib/api';
import useAuthStore from '../store/authStore';
import { toast } from 'sonner';

const QUIZ_STEPS = [
  {
    id: 'brands',
    title: 'Select your top brands',
    subtitle: 'Which logos do you wear the most?',
    options: ['Nike', 'Adidas', 'Jordan', 'New Balance', 'Asics', 'Salomon', 'Converse', 'Vans'],
    type: 'multi'
  },
  {
    id: 'categories',
    title: 'What\'s your usual style?',
    subtitle: 'How do you rock your sneakers?',
    options: ['Lifestyle / Casual', 'Performance Running', 'Basketball', 'Skate / Street', 'High Fashion', 'Techwear / Gorpcore'],
    type: 'multi'
  },
  {
    id: 'price',
    title: 'Typical price range',
    subtitle: 'What do you usually spend on a fresh pair?',
    options: ['Under $100', '$100 - $150', '$150 - $250', '$250+', 'Price doesn\'t matter'],
    type: 'single'
  },
  {
    id: 'colors',
    title: 'Color preferences',
    subtitle: 'Pick 2 vibes you gravitate towards.',
    options: ['All Black Everything', 'Clean White', 'Earth Tones / Neutrals', 'Neon / Bright Pops', 'Pastels'],
    type: 'multi'
  }
];

const Quiz = () => {
  const [currentStep, setCurrentStep] = useState(0);
  const [answers, setAnswers] = useState({ brands: [], categories: [], price: '', colors: [] });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const navigate = useNavigate();
  const { user } = useAuthStore();

  const handleSelect = (option) => {
    const step = QUIZ_STEPS[currentStep];
    
    if (step.type === 'single') {
      setAnswers({ ...answers, [step.id]: option });
      // Auto advance on single select
      setTimeout(() => { if (currentStep < QUIZ_STEPS.length -1) setCurrentStep(prev => prev + 1) }, 300);
    } else {
      // Multi select toggle
      const currentSelection = answers[step.id] || [];
      const isSelected = currentSelection.includes(option);
      let newSelection;
      
      if (isSelected) {
        newSelection = currentSelection.filter(item => item !== option);
      } else {
        // Limit colors to 2 for example
        if (step.id === 'colors' && currentSelection.length >= 2) return;
        newSelection = [...currentSelection, option];
      }
      
      setAnswers({ ...answers, [step.id]: newSelection });
    }
  };

  const handleNext = () => {
    if (currentStep < QUIZ_STEPS.length - 1) {
      setCurrentStep(prev => prev + 1);
    } else {
      finishQuiz();
    }
  };

  const finishQuiz = async () => {
    setIsSubmitting(true);
    try {
      if (user) {
        await api.post('/users/quiz', answers);
        toast.success('Style DNA generated successfully!');
      } else {
        toast.success('Preferences saved locally. Log in to sync!');
      }
      navigate('/recommendations');
    } catch (error) {
      toast.error('Failed to save quiz results.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const step = QUIZ_STEPS[currentStep];
  const progress = ((currentStep + 1) / QUIZ_STEPS.length) * 100;

  return (
    <div className="min-h-screen pt-20 bg-dark flex flex-col">
      {/* Progress Bar */}
      <div className="w-full h-1 bg-white/5 fixed top-20 left-0 z-40">
        <motion.div 
          className="h-full bg-primary"
          initial={{ width: 0 }}
          animate={{ width: `${progress}%` }}
          transition={{ duration: 0.3 }}
        />
      </div>

      <div className="flex-grow flex items-center justify-center px-4 py-12 relative overflow-hidden">
        {/* Background glow */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/20 blur-[150px] rounded-full mix-blend-screen pointer-events-none" />

        <div className="w-full max-w-3xl relative z-10">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentStep}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
              className="text-center"
            >
              <h1 className="font-display font-bold text-4xl md:text-5xl mb-3">{step.title}</h1>
              <p className="text-muted text-lg mb-12">{step.subtitle}</p>

              <div className="flex flex-wrap justify-center gap-4">
                {step.options.map(option => {
                  const isSelected = step.type === 'single' 
                    ? answers[step.id] === option 
                    : answers[step.id].includes(option);

                  return (
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      key={option}
                      onClick={() => handleSelect(option)}
                      className={`px-6 py-4 rounded-2xl border-2 text-lg font-medium transition-all ${
                        isSelected 
                          ? 'border-primary bg-primary/20 text-white shadow-[0_0_20px_rgba(124,58,237,0.3)]' 
                          : 'border-white/10 bg-white/5 text-muted hover:border-white/30 hover:text-white'
                      } flex items-center gap-3`}
                    >
                      {option}
                      {isSelected && <Check className="w-5 h-5 text-primary" />}
                    </motion.button>
                  );
                })}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {/* Navigation Footer */}
      <div className="border-t border-white/5 bg-surface/80 backdrop-blur-md py-6 px-4">
        <div className="max-w-3xl mx-auto flex justify-between items-center">
          <button 
            onClick={() => setCurrentStep(prev => Math.max(0, prev - 1))}
            className={`flex items-center gap-2 font-medium transition-colors ${currentStep === 0 ? 'text-transparent pointer-events-none' : 'text-muted hover:text-white'}`}
          >
            <ArrowLeft className="w-5 h-5" /> Back
          </button>
          
          <button 
            onClick={handleNext}
            disabled={isSubmitting || (step.type === 'multi' ? answers[step.id].length === 0 : !answers[step.id])}
            className="flex items-center gap-2 px-8 py-3 bg-primary text-white rounded-full font-bold hover:bg-neon-purple transition-all disabled:opacity-50 disabled:cursor-not-allowed group"
          >
            {isSubmitting ? 'Generating AI Profile...' : (currentStep === QUIZ_STEPS.length - 1 ? 'Calculate DNA' : 'Next')}
            {!isSubmitting && <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />}
          </button>
        </div>
      </div>

    </div>
  );
};

export default Quiz;
