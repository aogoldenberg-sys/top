import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageCircle, X, Send, User, Bot } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

interface Message {
  id: string;
  type: 'user' | 'bot';
  text: string;
  options?: string[];
}

const initialMessages: Message[] = [
  {
    id: '1',
    type: 'bot',
    text: 'Здравствуйте! Я AI-консультант Финансового Бюро. Готов помочь вам с вопросами по урегулированию долгов.',
    options: ['Цессия долга', 'Реструктуризация', 'Защита от коллекторов', 'Мировое соглашение'],
  },
];

const responses: Record<string, string> = {
  'Цессия долга': 'Цессия (переуступка долга) — это передача прав требования кредитору третьему лицу. Мы помогаем найти инвестора, который выкупит ваш долг со скидкой до 70%. Это позволяет закрыть долг быстрее и дешевле, чем через банкротство. Хотите узнать подробнее?',
  'Реструктуризация': 'Реструктуризация — это изменение условий кредита: снижение процентной ставки, увеличение срока, частичное списание. Мы ведём переговоры с банками и добиваемся наилучших условий для наших клиентов.',
  'Защита от коллекторов': 'Мы защищаем от незаконных действий коллекторов: оскорблений, угроз, звонков ночью, контактов с родственниками. Подаём жалобы в ЦБ РФ, Роспотребнадзор, прокуратуру. Останавливаем давление законными методами.',
  'Мировое соглашение': 'Мировое соглашение — это договорённость с кредитором о снижении суммы долга. Банк готов списать 30-70% долга, чтобы получить хоть часть денег. Мы подготавливаем все документы и ведём переговоры.',
  'по умолчанию': 'Спасибо за вопрос! Чтобы дать точный ответ, мне нужно больше информации о вашей ситуации. Предлагаю оставить заявку на бесплатную консультацию — наш специалист свяжется с вами и разберёт ваш случай детально.',
};

export function ChatBot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>(initialMessages);
  const [inputValue, setInputValue] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleOptionClick = (option: string) => {
    const userMessage: Message = {
      id: Date.now().toString(),
      type: 'user',
      text: option,
    };

    const botResponse: Message = {
      id: (Date.now() + 1).toString(),
      type: 'bot',
      text: responses[option] || responses['по умолчанию'],
      options: ['Оставить заявку', 'Задать другой вопрос', 'Позвонить'],
    };

    setMessages((prev) => [...prev, userMessage, botResponse]);
  };

  const handleSendMessage = () => {
    if (!inputValue.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      type: 'user',
      text: inputValue,
    };

    const botResponse: Message = {
      id: (Date.now() + 1).toString(),
      type: 'bot',
      text: responses['по умолчанию'],
      options: ['Оставить заявку', 'Задать другой вопрос'],
    };

    setMessages((prev) => [...prev, userMessage, botResponse]);
    setInputValue('');
  };

  const handleSpecialOption = (option: string) => {
    if (option === 'Оставить заявку') {
      const element = document.querySelector('#contact');
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
        setIsOpen(false);
      }
    } else if (option === 'Позвонить') {
      window.location.href = 'tel:+79250414603';
    } else {
      const botMessage: Message = {
        id: Date.now().toString(),
        type: 'bot',
        text: 'Что вас интересует?',
        options: ['Цессия долга', 'Реструктуризация', 'Защита от коллекторов', 'Мировое соглашение'],
      };
      setMessages((prev) => [...prev, botMessage]);
    }
  };

  return (
    <>
      {/* Chat Button */}
      <motion.button
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-6 right-6 z-50 w-14 h-14 bg-gradient-gold rounded-full flex items-center justify-center shadow-elevated hover:shadow-lg transition-shadow"
      >
        {isOpen ? (
          <X className="w-6 h-6 text-navy" />
        ) : (
          <MessageCircle className="w-6 h-6 text-navy" />
        )}
      </motion.button>

      {/* Chat Window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ duration: 0.3 }}
            className="fixed bottom-24 right-6 z-50 w-96 max-w-[calc(100vw-3rem)] bg-white rounded-2xl shadow-elevated overflow-hidden"
          >
            {/* Header */}
            <div className="bg-gradient-navy p-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-gradient-gold rounded-full flex items-center justify-center">
                  <Bot className="w-5 h-5 text-navy" />
                </div>
                <div>
                  <h3 className="text-white font-semibold">AI-Консультант</h3>
                  <p className="text-white/70 text-sm">Финансовое Бюро</p>
                </div>
              </div>
            </div>

            {/* Messages */}
            <div className="h-80 overflow-y-auto p-4 space-y-4 bg-gray-50">
              {messages.map((message) => (
                <div
                  key={message.id}
                  className={`flex gap-3 ${message.type === 'user' ? 'flex-row-reverse' : ''}`}
                >
                  <div
                    className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${
                      message.type === 'user'
                        ? 'bg-gold'
                        : 'bg-gradient-gold'
                    }`}
                  >
                    {message.type === 'user' ? (
                      <User className="w-4 h-4 text-navy" />
                    ) : (
                      <Bot className="w-4 h-4 text-navy" />
                    )}
                  </div>
                  <div
                    className={`max-w-[75%] p-3 rounded-2xl text-sm ${
                      message.type === 'user'
                        ? 'bg-navy text-white rounded-br-md'
                        : 'bg-white text-text-primary shadow-sm rounded-bl-md'
                    }`}
                  >
                    <p>{message.text}</p>
                    {message.options && (
                      <div className="mt-3 flex flex-wrap gap-2">
                        {message.options.map((option) => (
                          <button
                            key={option}
                            onClick={() =>
                              ['Оставить заявку', 'Позвонить', 'Задать другой вопрос'].includes(option)
                                ? handleSpecialOption(option)
                                : handleOptionClick(option)
                            }
                            className="px-3 py-1.5 bg-gold/10 text-navy text-xs font-medium rounded-full hover:bg-gold/20 transition-colors"
                          >
                            {option}
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              ))}
              <div ref={messagesEndRef} />
            </div>

            {/* Input */}
            <div className="p-4 bg-white border-t">
              <div className="flex gap-2">
                <Input
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleSendMessage()}
                  placeholder="Введите сообщение..."
                  className="flex-1"
                />
                <Button
                  onClick={handleSendMessage}
                  size="icon"
                  className="bg-gradient-gold text-navy hover:opacity-90"
                >
                  <Send className="w-4 h-4" />
                </Button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
