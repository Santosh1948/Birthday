import { useState } from 'react';
import { motion } from 'framer-motion';
import PageWrapper from '../layout/PageWrapper';
import Button from '../ui/Button';
import Lightbox from '../ui/Lightbox';
import { galleryImages } from '../../data/content';
import { fadeInUp, cardHover } from '../../animations/variants';

export default function GallerySection({ onNext }) {
  const [lightbox, setLightbox] = useState(null);

  return (
    <PageWrapper>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="space-y-8"
      >
        <div className="text-center">
          <span className="text-3xl">📸</span>
          <h2 className="text-2xl sm:text-4xl font-bold text-gradient mt-3">
            Memory Gallery
          </h2>
          <p className="text-sm sm:text-base text-[#8b7a9a] mt-2">
            Humari kuch favourite yaadein... tap karke dekho ✨
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {galleryImages.map((img, i) => (
            <motion.button
              key={img.id}
              variants={cardHover}
              initial="rest"
              whileHover="hover"
              custom={i}
              onClick={() => setLightbox(img)}
              className="polaroid relative rounded-sm cursor-pointer text-left focus:outline-none focus:ring-2 focus:ring-soft-pink-deep/50"
              style={{ '--rotate': `${img.rotate}deg` }}
              aria-label={`View memory: ${img.caption}`}
            >
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.5 }}
              >
                <div className="overflow-hidden aspect-[4/3]">
                  <img
                    src={img.src}
                    alt={img.caption}
                    className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                    loading="lazy"
                  />
                </div>
                <p className="handwriting text-base sm:text-lg text-[#6b5b7a] text-center px-2 mt-3">
                  {img.caption}
                </p>
              </motion.div>
            </motion.button>
          ))}
        </div>

        <motion.div variants={fadeInUp} initial="hidden" whileInView="visible" viewport={{ once: true }} className="text-center pt-4">
          <Button onClick={onNext}>Funny Moments Dekho 😂</Button>
        </motion.div>
      </motion.div>

      <Lightbox
        image={lightbox?.src}
        caption={lightbox?.caption}
        onClose={() => setLightbox(null)}
      />
    </PageWrapper>
  );
}
