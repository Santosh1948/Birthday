import { useState, useCallback } from 'react';
import { AnimatePresence } from 'framer-motion';
import HeroSection from './components/sections/HeroSection';
import LetterSection from './components/sections/LetterSection';
import GallerySection from './components/sections/GallerySection';
import FunnyMomentsSection from './components/sections/FunnyMomentsSection';
import ReasonsSection from './components/sections/ReasonsSection';
import QuizSection from './components/sections/QuizSection';
import CakeSection from './components/sections/CakeSection';
import FinalSection from './components/sections/FinalSection';
import MusicToggle from './components/layout/MusicToggle';
import ProgressDots from './components/layout/ProgressDots';
import CutePopup from './components/ui/CutePopup';
import { useRandomPopup } from './hooks/useRandomPopup';
import { useMusic } from './hooks/useMusic';

const SECTIONS = [
  HeroSection,
  LetterSection,
  GallerySection,
  FunnyMomentsSection,
  ReasonsSection,
  QuizSection,
  CakeSection,
  FinalSection,
];

export default function App() {
  const [currentPage, setCurrentPage] = useState(0);
  const { popup } = useRandomPopup(currentPage > 0);
  const { isPlaying, isMuted, toggleMusic, toggleMute } = useMusic();

  const goToNext = useCallback(() => {
    setCurrentPage((prev) => Math.min(prev + 1, SECTIONS.length - 1));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const goToPage = useCallback((index) => {
    setCurrentPage(index);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const CurrentSection = SECTIONS[currentPage];
  const isFinal = currentPage === SECTIONS.length - 1;

  return (
    <div className="relative min-h-[100dvh] overflow-x-hidden">
      <MusicToggle
        isPlaying={isPlaying}
        isMuted={isMuted}
        onToggleMusic={toggleMusic}
        onToggleMute={toggleMute}
      />

      <CutePopup popup={popup} />

      <AnimatePresence mode="wait">
        <CurrentSection
          key={currentPage}
          onNext={isFinal ? undefined : goToNext}
        />
      </AnimatePresence>

      {!isFinal && (
        <ProgressDots
          current={currentPage}
          total={SECTIONS.length}
          onDotClick={goToPage}
        />
      )}
    </div>
  );
}
