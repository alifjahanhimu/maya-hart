import { useEffect } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { X } from 'lucide-react';
import type { BlogPost } from '../data/landingData';

interface VideoModalProps {
  open: boolean;
  onClose: () => void;
}

export function VideoModal({ open, onClose }: VideoModalProps) {
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-[16px] backdrop-blur-sm"
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-label="Care Guide Introduction Video"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 8 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-[720px] overflow-hidden rounded-[16px] border border-[#2c2c2c] bg-[#191919] p-[24px] text-white shadow-2xl"
          >
            <div className="flex items-center justify-between gap-[16px]">
              <h3 className="font-display text-[22px] font-medium text-white">
                Care Guide — Introduction
              </h3>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close modal"
                className="flex size-[36px] cursor-pointer items-center justify-center rounded-full bg-[#2c2c2c] text-[#f3f3f3] transition-colors hover:bg-[#3a3a3a]"
              >
                <X className="size-[18px]" />
              </button>
            </div>

            <div className="relative mt-[16px] aspect-video w-full overflow-hidden rounded-[12px] bg-[#000314]">
              <img
                src="/assets/hero-video-thumb.png"
                alt="Care Guide team introduction"
                className="size-full object-cover opacity-80"
              />
              <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/45 p-[24px] text-center">
                <p className="font-display text-[24px] font-medium text-white">
                  People, Processes &amp; Technology
                </p>
                <p className="font-mono-body mt-[8px] max-w-[460px] text-[14px] leading-[1.6] text-[#cfcfcf]">
                  Serving global healthcare and growth-focused businesses from Dhaka since 2022 with dedicated back-office, engineering, and creative teams.
                </p>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

interface ArticleModalProps {
  post: BlogPost | null;
  onClose: () => void;
}

export function ArticleModal({ post, onClose }: ArticleModalProps) {
  useEffect(() => {
    if (!post) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [post, onClose]);

  return (
    <AnimatePresence>
      {post && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-[16px] backdrop-blur-sm"
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-label={post.title}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 8 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[88vh] w-full max-w-[640px] overflow-y-auto rounded-[16px] border border-[#2c2c2c] bg-[#191919] p-[24px] text-white shadow-2xl"
          >
            <div className="flex items-start justify-between gap-[16px]">
              <div className="flex items-center gap-[8px] text-[13px] text-[#cfcfcf]">
                <span>{post.date}</span>
                <span>•</span>
                <span>{post.readTime}</span>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close article"
                className="flex size-[36px] shrink-0 cursor-pointer items-center justify-center rounded-full bg-[#2c2c2c] text-[#f3f3f3] transition-colors hover:bg-[#3a3a3a]"
              >
                <X className="size-[18px]" />
              </button>
            </div>

            <img
              src={post.image}
              alt={post.title}
              className="mt-[16px] h-[240px] w-full rounded-[12px] object-cover"
            />

            <h3 className="font-display mt-[20px] text-[24px] font-medium leading-[1.25] text-white">
              {post.title}
            </h3>

            <p className="font-mono-body mt-[12px] text-[15px] leading-[1.6] text-[#cfcfcf]">
              {post.summary}
            </p>

            <ul className="font-mono-body mt-[16px] flex flex-col gap-[10px] border-t border-[#2c2c2c] pt-[16px] text-[14px] leading-[1.5] text-[#f3f3f3]">
              {post.highlights.map((item) => (
                <li key={item} className="flex items-start gap-[8px]">
                  <span className="mt-[6px] size-[6px] shrink-0 rounded-full bg-[#ff933d]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
