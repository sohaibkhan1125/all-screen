import React, { useState, useEffect } from 'react';
import './App.css';

const colors = [
  { name: 'Black', hex: '#000000', label: 'Make my screen black' },
  { name: 'White', hex: '#ffffff', label: 'Make my screen white' },
  { name: 'Green', hex: '#059669', label: 'Make my screen green' },
  { name: 'Blue', hex: '#2563eb', label: 'Make my screen blue' },
  { name: 'Red', hex: '#dc2626', label: 'Make my screen red' },
  { name: 'Purple', hex: '#7c3aed', label: 'Make my screen purple' },
];

const reasons = [
  { title: 'Save energy', description: 'Making your screen all black saves energy. This is especially true on OLED screens, where black pixels actually turn off.' },
  { title: 'As a prank', description: 'You can use this as a prank to pretend that the device is dead.' },
  { title: 'Check for dead pixels', description: 'A completely black screen makes it easier to spot dead pixels.' },
  { title: 'Stealth mode', description: "When you're in a dark room and you want to temporarily switch off the display light, this can be easier than putting your device into standby mode." },
  { title: 'Meditation', description: 'You can use this to meditate. Feel free to play your favorite meditation long while you heat it.' },
  { title: 'Better than standby mode', description: 'You get most of the benefits of being in standby mode, with your apps still running in the background.' },
  { title: 'Check if screen is OLED', description: 'You can use this to check if you actually have an OLED screen, as OLED screens dont emit light when set to black.' },
  { title: 'Use screen as mirror', description: 'Need to see who is behind you? A black screen can help you see reflections. Works better on glossy displays.' },
  { title: 'See the dust', description: 'Need to clean your screen, but dont want to turn it off? This will help you see all those dust particles.' },
  { title: 'Because it\'s cool', description: 'Instead of your music player or just let the stay stylish, black will never go out of fashion.' },
];

const faqs = [
  { question: 'Does it work on iOS devices?', answer: 'Yes. Online using a web browser, since iOS does not support native browser fullscreen.' },
  { question: 'Does it work with multiple screens?', answer: 'Yes.' },
  { question: 'Does it prevent standby mode?', answer: 'Yes, most browsers prevent the device from entering into standby when a video runs.' },
  { question: 'Does it work with multiple colors?', answer: 'Yes, feel free to choose any of the colors available.' },
  { question: 'Why make my screen all black?', answer: 'There are several reasons why you might want to make your screen black. Check the section above for some common examples.' },
  { question: 'I like this tool. How can I say thanks?', answer: 'Bookmark this page for later use and share it on social media to help it reach as many people as possible.' },
  { question: 'How does this work?', answer: 'It uses some very basic Javascript. The method is called requestFullscreen(). Works with most browsers, including iOS ones.' },
];

function App() {
  const [activeColor, setActiveColor] = useState(null);
  const [showReminder, setShowReminder] = useState(false);
  const [openFaq, setOpenFaq] = useState(null);

  useEffect(() => {
    const handleFullScreenChange = () => {
      if (!document.fullscreenElement) {
        setActiveColor(null);
      }
    };

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        exitFullScreen();
      }
    };

    document.addEventListener('fullscreenchange', handleFullScreenChange);
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.removeEventListener('fullscreenchange', handleFullScreenChange);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  const enterFullScreen = (color) => {
    setActiveColor(color);
    setShowReminder(true);
    if (document.documentElement.requestFullscreen) {
      document.documentElement.requestFullscreen().catch(() => {
        // Fallback for browsers that block auto-fullscreen
      });
    }
    setTimeout(() => setShowReminder(false), 3000);
  };

  const exitFullScreen = () => {
    setActiveColor(null);
    if (document.fullscreenElement) {
      document.exitFullscreen().catch(() => { });
    }
  };

  return (
    <div className="min-h-screen pb-20">
      {/* Fullscreen Overlay */}
      {activeColor && (
        <div
          className="fixed inset-0 z-50 cursor-none flex items-center justify-center"
          style={{ backgroundColor: activeColor }}
          onClick={exitFullScreen}
        >
          {showReminder && (
            <div className="exit-reminder">
              Press ESC to exit
            </div>
          )}
        </div>
      )}

      {/* Header */}
      <header className="pt-20 pb-16 text-center animate-fade-in">
        <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-4">
          ALL BLACK SCREEN
        </h1>
        <p className="text-xl text-slate-500 font-medium">
          Make your screen black.
        </p>
      </header>

      {/* Color Grid */}
      <main className="max-w-4xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-8 mb-32">
        {colors.map((color, index) => (
          <div
            key={color.name}
            className="premium-card p-6 flex items-center space-x-6 cursor-pointer group"
            onClick={() => enterFullScreen(color.hex)}
            style={{ animationDelay: `${index * 100}ms` }}
          >
            <div
              className="w-32 h-20 rounded-xl shadow-inner border border-black/5 flex-shrink-0 transition-transform group-hover:scale-105"
              style={{ backgroundColor: color.hex === '#ffffff' ? '#f8fafc' : color.hex, borderColor: color.hex === '#ffffff' ? '#e2e8f0' : 'transparent' }}
            />
            <div className="flex-grow">
              <h3 className="text-xl font-bold mb-1">{color.label}</h3>
              <p className="text-slate-400 text-sm">Click to enter full screen</p>
            </div>
          </div>
        ))}
      </main>

      {/* Why Section */}
      <section className="bg-white py-24 mb-32 border-y border-slate-100">
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="text-4xl font-bold text-center mb-16">Why make my screen black</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
            {reasons.map((reason, index) => (
              <div key={index} className="space-y-3">
                <h3 className="text-xl font-bold text-slate-900 leading-tight">
                  {reason.title}
                </h3>
                <p className="text-slate-500 leading-relaxed text-sm">
                  {reason.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="max-w-3xl mx-auto px-6 mb-32">
        <h2 className="text-4xl font-bold text-center mb-16">Frequently asked questions</h2>
        <div className="divide-y divide-slate-100">
          {faqs.map((faq, index) => (
            <div key={index} className="py-6">
              <button
                className="w-full text-left flex justify-between items-center group"
                onClick={() => setOpenFaq(openFaq === index ? null : index)}
              >
                <span className="text-lg font-semibold text-slate-800 group-hover:text-accent transition-colors">
                  {faq.question}
                </span>
                <span className={`transform transition-transform duration-300 ${openFaq === index ? 'rotate-180' : ''}`}>
                  <svg className="w-5 h-5 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </span>
              </button>
              <div className={`mt-4 overflow-hidden transition-all duration-300 ${openFaq === index ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'}`}>
                <p className="text-slate-600 leading-relaxed">
                  {faq.answer}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="text-center py-12 border-t border-slate-100">
        <p className="text-slate-400 text-sm">
          © {new Date().getFullYear()} Black Screen. All rights reserved.
        </p>
      </footer>
    </div>
  );
}

export default App;
