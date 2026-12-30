import { useState } from 'react';
import type { BlogPost } from './data/landingData';
import { HeroSection } from './components/HeroSection';
import { LogoBar } from './components/LogoBar';
import { ExpertiseSection } from './components/ExpertiseSection';
import { AboutAndCultureSection } from './components/AboutAndCultureSection';
import { TestimonialsSection } from './components/TestimonialsSection';
import { InsightsSection } from './components/InsightsSection';
import { FooterSection } from './components/FooterSection';
import { ArticleModal, VideoModal } from './components/Modals';

export default function App() {
  const [videoOpen, setVideoOpen] = useState(false);
  const [selectedPost, setSelectedPost] = useState<BlogPost | null>(null);

  return (
    <div className="min-h-screen w-full bg-[#0b0a0a] text-white">
      <main>
        <HeroSection onOpenVideo={() => setVideoOpen(true)} />
        <LogoBar />
        <ExpertiseSection />
        <AboutAndCultureSection />
        <TestimonialsSection />
        <InsightsSection onSelectPost={(post) => setSelectedPost(post)} />
      </main>

      <FooterSection />

      <VideoModal open={videoOpen} onClose={() => setVideoOpen(false)} />
      <ArticleModal
        post={selectedPost}
        onClose={() => setSelectedPost(null)}
      />
    </div>
  );
}
