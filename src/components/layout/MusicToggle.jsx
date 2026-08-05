import { motion } from 'framer-motion';
import { IoMusicalNotes, IoMusicalNotesOutline, IoVolumeMute, IoVolumeHigh } from 'react-icons/io5';

export default function MusicToggle({ isPlaying, isMuted, onToggleMusic, onToggleMute }) {
  return (
    <div className="fixed top-4 right-4 z-50 flex gap-2">
      <motion.button
        onClick={onToggleMusic}
        className="glass-strong rounded-full p-3 soft-shadow min-w-[44px] min-h-[44px] flex items-center justify-center text-soft-pink-deep hover:scale-105 transition-transform"
        whileTap={{ scale: 0.95 }}
        aria-label={isPlaying ? 'Pause music' : 'Play music'}
        title={isPlaying ? 'Pause music' : 'Play music'}
      >
        {isPlaying ? <IoMusicalNotes size={22} /> : <IoMusicalNotesOutline size={22} />}
      </motion.button>

      {isPlaying && (
        <motion.button
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          onClick={onToggleMute}
          className="glass-strong rounded-full p-3 soft-shadow min-w-[44px] min-h-[44px] flex items-center justify-center text-lavender-deep hover:scale-105 transition-transform"
          whileTap={{ scale: 0.95 }}
          aria-label={isMuted ? 'Unmute' : 'Mute'}
          title={isMuted ? 'Unmute' : 'Mute'}
        >
          {isMuted ? <IoVolumeMute size={22} /> : <IoVolumeHigh size={22} />}
        </motion.button>
      )}
    </div>
  );
}
