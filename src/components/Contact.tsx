import { useState, useEffect } from 'react';
import { Send, Calendar, Mail, MessageCircle, X } from 'lucide-react';
import { useTranslation } from 'react-i18next';

const Contact = () => {
  const { t } = useTranslation();
  const [showChat, setShowChat] = useState(false);
  const [messages, setMessages] = useState(() => ([
    {
      type: 'bot',
      message: t('contact.chat.initialMessage')
    }
  ]));
  const [inputMessage, setInputMessage] = useState('');
  const [isListening, setIsListening] = useState(false);

  useEffect(() => {
    if (showChat) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'auto';
    }
    return () => {
      document.body.style.overflow = 'auto';
    };
  }, [showChat]);

  // Actualizar el mensaje inicial cuando cambie el idioma
  useEffect(() => {
    setMessages([{
      type: 'bot',
      message: t('contact.chat.initialMessage')
    }]);
  }, [t]);

  const openCalendly = () => {
    window.open('https://calendly.com/alvaro-quiroga-tw/30min', '_blank');
  };

  const openWhatsApp = () => {
    const message = encodeURIComponent(t('contact.methods.whatsapp.message'));
    window.open(`https://wa.me/56942983302?text=${message}`, '_blank');
  };

  const startVoiceRecognition = () => {
    setIsListening(true);
    // Aquí iría la implementación de reconocimiento de voz
  };

  const stopVoiceRecognition = () => {
    setIsListening(false);
  };

  const sendMessage = () => {
    if (!inputMessage.trim()) return;

    const newMessages = [
      ...messages,
      { type: 'user', message: inputMessage },
      { 
        type: 'bot', 
        message: t('contact.chat.botResponse')
      }
    ];
    
    setMessages(newMessages);
    setInputMessage('');
  };

  return (
    <section id="contacto" className="py-20 relative overflow-hidden">
      <div className="container mx-auto px-6">
        {/* Título y descripción */}
        <div className="text-center mb-16">
          <h2 className="section-title text-4xl sm:text-5xl lg:text-6xl">
           <span className="text-gradient">{t('contact.title')}</span>
          </h2>
          <p className="text-xl sm:text-2xl text-white/70 mt-4 max-w-3xl mx-auto">
            {t('contact.description')}
          </p>
        </div>

        <div className="flex flex-col gap-12 max-w-4xl mx-auto">
         {/* AI Assistant Card */}
          <div className="w-full max-w-5xl mx-auto">
            <div className="bg-gradient-to-b from-[#0E1525] to-[#1C2333] rounded-2xl overflow-hidden shadow-2xl">
              <div className="flex flex-col md:flex-row">
                {/* Columna izquierda (30%) */}
                <div className="w-full md:w-[30%] p-8 flex flex-col items-center border-b md:border-b-0 md:border-r border-white/10 bg-gradient-to-b from-[#0E1525] to-[#1C2333]">
                  <div className="relative w-40 h-40">
                    <div className="absolute inset-0 rounded-full border-4 border-blue-500/30 animate-pulse"></div>
                    <img 
                      src="https://s3.us-east-1.amazonaws.com/neurona-global.com/img/NeuronIA.png" 
                      alt="NeuronIA" 
                      className="w-full h-full rounded-full border-4 border-blue-500/30 object-cover"
                    />
                  </div>
                  <div className="mt-6 bg-[#1C2333]/50 rounded-full px-4 py-2 flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-green-500 animate-ping"></div>
                    <span className="text-white/70 text-sm">{t('contact.chat.status')}</span>
                  </div>
                </div>

                {/* Columna derecha (70%) */}
                <div className="w-full md:w-[70%] p-8">
                  <div className="mb-6">
                    <h3 className="text-3xl font-semibold text-white mb-3">{t('contact.chat.title')}</h3>
                    <p className="text-base text-white/70">
                      {t('contact.chat.description')}
                    </p>
                  </div>

                  <div className="bg-[#1C2333]/50 rounded-xl p-4 mb-6 max-h-[300px] overflow-y-auto">
                    <div className="flex flex-col space-y-4">
                      {messages.map((message, index) => (
                        <div key={index} className={`flex items-start gap-3 ${message.type === 'user' ? 'flex-row-reverse' : ''}`}>
                          {message.type === 'bot' && (
                            <img 
                              src="https://s3.us-east-1.amazonaws.com/neurona-global.com/img/NeuronIA.png"
                              alt="NeuronIA" 
                              className="w-8 h-8 rounded-full border border-blue-500/30"
                            />
                          )}
                          <div className={`max-w-[80%] text-white/90 text-sm ${message.type === 'bot' ? 'bg-[#0E1525]/80' : 'bg-blue-600'} rounded-2xl px-4 py-2`}>
                            {message.message}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="relative">
                    <div className="bg-[#1C2333]/80 rounded-xl flex items-center px-4">
                      <input
                        type="text"
                        value={inputMessage}
                        onChange={(e) => setInputMessage(e.target.value)}
                        onKeyPress={(e) => e.key === 'Enter' && sendMessage()}
                        placeholder={t('contact.chat.inputPlaceholder')}
                        className="w-full bg-transparent text-white py-4 focus:outline-none text-sm"
                      />
                      <div className="flex items-center gap-2">
                        <button
                          onClick={startVoiceRecognition}
                          className={`p-2 rounded-lg transition-all ${isListening ? 'text-red-500' : 'text-white/60 hover:text-white'}`}
                        >
                          <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z"></path>
                            <path d="M19 10v2a7 7 0 0 1-14 0v-2"></path>
                            <line x1="12" y1="19" x2="12" y2="23"></line>
                            <line x1="8" y1="23" x2="16" y2="23"></line>
                          </svg>
                        </button>
                        <button
                          onClick={sendMessage}
                          className="bg-blue-500 hover:bg-blue-600 text-white rounded-lg p-2 transition-all"
                        >
                          <Send size={20} />
                        </button>
                      </div>
                    </div>

                    {isListening && (
                      <div className="absolute -bottom-24 left-0 right-0 bg-[#1C2333] rounded-lg p-4 text-center">
                        <div className="flex justify-center items-center gap-2 mb-2">
                          {[...Array(5)].map((_, i) => (
                            <div key={i} className="w-1 h-4 bg-blue-500 animate-pulse" style={{ animationDelay: `${i * 0.15}s` }} />
                          ))}
                        </div>
                        <p className="text-white/80 text-sm mb-2">{t('contact.chat.listening.status')}</p>
                        <button
                          onClick={stopVoiceRecognition}
                          className="text-white/60 text-sm hover:text-white"
                        >
                          {t('contact.chat.listening.stop')}
                        </button>
                      </div>
                    )}
                  </div>

                  <div className="flex flex-wrap items-center gap-6 mt-8">
                    <div className="flex items-center gap-2 text-white/60 text-sm">
                      <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <circle cx="12" cy="12" r="10"></circle>
                        <path d="M12 16v-4"></path>
                        <path d="M12 8h.01"></path>
                      </svg>
                      <span>{t('contact.chat.features.accurate')}</span>
                    </div>
                    <div className="flex items-center gap-2 text-white/60 text-sm">
                      <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path>
                      </svg>
                      <span>{t('contact.chat.features.secure')}</span>
                    </div>
                    <div className="flex items-center gap-2 text-white/60 text-sm">
                      <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <circle cx="12" cy="12" r="10"></circle>
                        <polyline points="12 6 12 12 16 14"></polyline>
                      </svg>
                      <span>{t('contact.chat.features.available')}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Methods */}
          <div className="w-full">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="product-card-glow bg-black/40 backdrop-blur-sm rounded-2xl p-6 border border-white/10 hover:bg-black/50 transition-all">
                <div className="flex flex-col items-center text-center">
                  <Calendar className="w-8 h-8 text-blue-400 mb-4" />
                  <h3 className="text-xl sm:text-2xl font-semibold text-white mb-2">{t('contact.methods.meeting.title')}</h3>
                  <p className="text-base text-white/70 mb-4">{t('contact.methods.meeting.description')}</p>
                  <button onClick={openCalendly} className="w-full btn-gradient py-2 px-4 rounded-lg flex items-center justify-center gap-2">
                    {t('contact.methods.meeting.button')}
                  </button>
                </div>
              </div>

              <div className="product-card-glow bg-black/40 backdrop-blur-sm rounded-2xl p-6 border border-white/10 hover:bg-black/50 transition-all">
                <div className="flex flex-col items-center text-center">
                  <Mail className="w-8 h-8 text-blue-400 mb-4" />
                  <h3 className="text-xl sm:text-2xl font-semibold text-white mb-2">{t('contact.methods.email.title')}</h3>
                  <p className="text-base text-white/70 mb-4">{t('contact.methods.email.description')}</p>
                  <p className="text-white/90 mb-4">{t('contact.methods.email.address')}</p>
                  <button 
                    onClick={() => window.location.href = 'mailto:' + t('contact.methods.email.address')} 
                    className="w-full bg-black/50 text-white py-2 px-4 rounded-lg border border-white/20 hover:bg-black/70 transition-all flex items-center justify-center gap-2"
                  >
                    {t('contact.methods.email.button')}
                  </button>
                </div>
              </div>

              <div className="product-card-glow bg-black/40 backdrop-blur-sm rounded-2xl p-6 border border-white/10 hover:bg-black/50 transition-all">
                <div className="flex flex-col items-center text-center">
                  <MessageCircle className="w-8 h-8 text-blue-400 mb-4" />
                  <h3 className="text-xl sm:text-2xl font-semibold text-white mb-2">{t('contact.methods.whatsapp.title')}</h3>
                  <p className="text-base text-white/70 mb-4">{t('contact.methods.whatsapp.description')}</p>
                  <button onClick={openWhatsApp} className="w-full bg-emerald-600 text-white py-2 px-4 rounded-lg hover:bg-emerald-700 transition-all flex items-center justify-center gap-2">
                    {t('contact.methods.whatsapp.button')}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;