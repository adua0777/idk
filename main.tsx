import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  BookOpen, 
  BarChart3, 
  FileText, 
  HelpCircle, 
  Search, 
  Droplets,
  Download,
  Eye,
  ChevronDown,
  ChevronUp,
  CheckCircle2,
  Menu,
  X
} from 'lucide-react';
import { 
  LineChart, 
  Line, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  Legend, 
  ResponsiveContainer,
  AreaChart,
  Area
} from 'recharts';
import { 
  THEORY_DATA, 
  CHART_SAMPLES, 
  DOCUMENTS, 
  QUIZ_DATA 
} from './constants.tsx';

// --- Components ---

const Navbar = ({ activeTab, setActiveTab }: { activeTab: string, setActiveTab: (t: string) => void }) => {
  const [isOpen, setIsOpen] = useState(false);
  const tabs = [
    { id: 'home', label: 'Trang chủ', icon: <Droplets className="w-4 h-4" /> },
    { id: 'theory', label: 'Lý thuyết', icon: <BookOpen className="w-4 h-4" /> },
    { id: 'charts', label: 'Biểu đồ', icon: <BarChart3 className="w-4 h-4" /> },
    { id: 'docs', label: 'Tài liệu', icon: <FileText className="w-4 h-4" /> },
    { id: 'quiz', label: 'Ôn tập', icon: <HelpCircle className="w-4 h-4" /> },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-[#0f0c29]/80 backdrop-blur-lg border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center gap-2 cursor-pointer" onClick={() => setActiveTab('home')}>
            <div className="p-2 bg-env-green rounded-lg">
              <Droplets className="text-primary w-6 h-6" />
            </div>
            <span className="font-bold text-xl tracking-tight hidden sm:block">EnvStudy <span className="text-env-green">DThU</span></span>
          </div>
          
          <div className="hidden md:block">
            <div className="flex items-baseline space-x-4">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`nav-link flex items-center gap-2 ${activeTab === tab.id ? 'bg-env-green text-primary font-semibold' : 'text-gray-300 hover:text-white'}`}
                >
                  {tab.icon}
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          <div className="md:hidden">
            <button onClick={() => setIsOpen(!isOpen)} className="p-2 text-gray-400 hover:text-white">
              {isOpen ? <X /> : <Menu />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-secondary border-b border-white/10"
          >
            <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => { setActiveTab(tab.id); setIsOpen(false); }}
                  className={`block w-full text-left px-3 py-2 rounded-md text-base font-medium ${activeTab === tab.id ? 'bg-env-green text-primary' : 'text-gray-300 hover:bg-white/10'}`}
                >
                  <div className="flex items-center gap-2">
                    {tab.icon}
                    {tab.label}
                  </div>
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Hero = ({ onNavigate }: { onNavigate: (t: string) => void }) => {
  return (
    <div className="relative pt-32 pb-20 px-4 overflow-hidden">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full -z-10 opacity-20">
        <div className="absolute top-20 left-1/4 w-64 h-64 bg-env-green rounded-full blur-[120px]"></div>
        <div className="absolute bottom-20 right-1/4 w-96 h-96 bg-purple-600 rounded-full blur-[150px]"></div>
      </div>

      <div className="max-w-4xl mx-auto text-center">
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-4xl md:text-6xl font-extrabold mb-6 leading-tight"
        >
          Hệ thống hỗ trợ học tập <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-env-green to-blue-400">
            Xử lý nước thải
          </span>
        </motion.h1>
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="text-gray-400 text-lg md:text-xl mb-10 max-w-2xl mx-auto"
        >
          Nền tảng ôn tập hiện đại dành cho sinh viên ngành Khoa học Môi trường - Trường Đại học Đồng Tháp.
        </motion.p>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="relative max-w-xl mx-auto mb-12"
        >
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
          <input 
            type="text" 
            placeholder="Tìm kiếm lý thuyết, biểu đồ, tài liệu..." 
            className="glass-input w-full pl-12 py-4 text-lg"
          />
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-3xl mx-auto">
          {[
            { id: 'theory', label: 'Lý thuyết', icon: <BookOpen />, color: 'text-blue-400' },
            { id: 'charts', label: 'Biểu đồ', icon: <BarChart3 />, color: 'text-env-green' },
            { id: 'docs', label: 'Tài liệu', icon: <FileText />, color: 'text-purple-400' },
            { id: 'quiz', label: 'Ôn tập', icon: <HelpCircle />, color: 'text-orange-400' },
          ].map((item, idx) => (
            <motion.button
              key={item.id}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => onNavigate(item.id)}
              className="glass-card p-6 flex flex-col items-center gap-3 transition-all hover:bg-white/20"
            >
              <div className={`${item.color}`}>{item.icon}</div>
              <span className="font-medium">{item.label}</span>
            </motion.button>
          ))}
        </div>
      </div>
    </div>
  );
};

const TheoryPage = () => {
  const [expanded, setExpanded] = useState<string | null>(null);

  return (
    <div className="max-w-5xl mx-auto px-4 py-20">
      <h2 className="text-3xl font-bold mb-10 flex items-center gap-3">
        <BookOpen className="text-env-green" /> Kiến thức lý thuyết
      </h2>
      
      <div className="space-y-6">
        {THEORY_DATA.map((item) => (
          <motion.div 
            key={item.id}
            layout
            className="glass-card overflow-hidden"
          >
            <button 
              onClick={() => setExpanded(expanded === item.id ? null : item.id)}
              className="w-full p-6 flex items-center justify-between hover:bg-white/5 transition-colors"
            >
              <div className="flex items-center gap-4">
                <div className="p-3 bg-white/5 rounded-xl">
                  {item.icon}
                </div>
                <div className="text-left">
                  <h3 className="text-xl font-semibold">{item.title}</h3>
                  <span className="text-xs uppercase tracking-widest text-gray-500 font-bold">
                    {item.category === 'mechanical' ? 'Cơ học' : item.category === 'biological' ? 'Sinh học' : 'Hóa học'}
                  </span>
                </div>
              </div>
              {expanded === item.id ? <ChevronUp /> : <ChevronDown />}
            </button>
            
            <AnimatePresence>
              {expanded === item.id && (
                <motion.div 
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  className="px-6 pb-6 text-gray-300 leading-relaxed border-t border-white/5 pt-4"
                >
                  {item.content}
                  <div className="mt-4 flex gap-2">
                    <span className="px-3 py-1 bg-env-green/10 text-env-green text-xs rounded-full border border-env-green/20">Quan trọng</span>
                    <span className="px-3 py-1 bg-blue-400/10 text-blue-400 text-xs rounded-full border border-blue-400/20">Cơ bản</span>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

const ChartsPage = () => {
  const [isLoading, setIsLoading] = useState(true);

  React.useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 1500);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="max-w-6xl mx-auto px-4 py-20">
      <div className="flex flex-col md:flex-row md:items-center justify-between mb-10 gap-4">
        <h2 className="text-3xl font-bold flex items-center gap-3">
          <BarChart3 className="text-env-green" /> Biểu đồ & Số liệu
        </h2>
        <div className="flex gap-3">
          <select className="glass-input bg-secondary text-sm">
            <option>Nước thải sinh hoạt</option>
            <option>Nước thải công nghiệp</option>
          </select>
          <select className="glass-input bg-secondary text-sm">
            <option>6 tháng gần nhất</option>
            <option>1 năm gần nhất</option>
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="glass-card p-6"
        >
          <h3 className="text-lg font-semibold mb-6 text-gray-400">Chỉ số BOD & COD (mg/L)</h3>
          {isLoading ? (
            <div className="h-[300px] w-full bg-white/5 animate-pulse rounded-xl"></div>
          ) : (
            <div className="h-[300px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={CHART_SAMPLES}>
                  <defs>
                    <linearGradient id="colorBOD" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#4ade80" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="#4ade80" stopOpacity={0}/>
                    </linearGradient>
                    <linearGradient id="colorCOD" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#60a5fa" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="#60a5fa" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#ffffff10" vertical={false} />
                  <XAxis dataKey="name" stroke="#6b7280" fontSize={12} tickLine={false} axisLine={false} />
                  <YAxis stroke="#6b7280" fontSize={12} tickLine={false} axisLine={false} />
                  <Tooltip 
                    contentStyle={{ backgroundColor: '#16213e', border: '1px solid #ffffff20', borderRadius: '12px' }}
                    itemStyle={{ color: '#fff' }}
                  />
                  <Legend />
                  <Area type="monotone" dataKey="BOD" stroke="#4ade80" fillOpacity={1} fill="url(#colorBOD)" strokeWidth={3} />
                  <Area type="monotone" dataKey="COD" stroke="#60a5fa" fillOpacity={1} fill="url(#colorCOD)" strokeWidth={3} />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          )}
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="glass-card p-6"
        >
          <h3 className="text-lg font-semibold mb-6 text-gray-400">Chỉ số pH & TSS</h3>
          {isLoading ? (
            <div className="h-[300px] w-full bg-white/5 animate-pulse rounded-xl"></div>
          ) : (
            <div className="h-[300px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={CHART_SAMPLES}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#ffffff10" vertical={false} />
                  <XAxis dataKey="name" stroke="#6b7280" fontSize={12} tickLine={false} axisLine={false} />
                  <YAxis stroke="#6b7280" fontSize={12} tickLine={false} axisLine={false} />
                  <Tooltip 
                    contentStyle={{ backgroundColor: '#16213e', border: '1px solid #ffffff20', borderRadius: '12px' }}
                  />
                  <Legend />
                  <Line type="step" dataKey="pH" stroke="#f472b6" strokeWidth={3} dot={{ r: 4 }} />
                  <Line type="monotone" dataKey="TSS" stroke="#fbbf24" strokeWidth={3} dot={{ r: 4 }} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          )}
        </motion.div>
      </div>
    </div>
  );
};

const DocumentsPage = () => {
  const [favorites, setFavorites] = useState<Record<string, boolean>>({});

  const toggleFavorite = (id: string) => {
    setFavorites(prev => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <div className="max-w-5xl mx-auto px-4 py-20">
      <h2 className="text-3xl font-bold mb-10 flex items-center gap-3">
        <FileText className="text-env-green" /> Thư viện tài liệu PDF
      </h2>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {DOCUMENTS.map((doc) => (
          <motion.div 
            key={doc.id}
            whileHover={{ y: -5 }}
            className="glass-card p-6 flex flex-col justify-between relative overflow-hidden"
          >
            <button 
              onClick={() => toggleFavorite(doc.id)}
              className="absolute top-4 right-4 p-2 rounded-full hover:bg-white/10 transition-colors"
            >
              <motion.div animate={{ scale: favorites[doc.id] ? 1.2 : 1 }}>
                <CheckCircle2 className={`w-5 h-5 ${favorites[doc.id] ? 'text-env-green' : 'text-gray-500'}`} />
              </motion.div>
            </button>

            <div>
              <div className="w-12 h-12 bg-red-500/10 rounded-xl flex items-center justify-center mb-4">
                <FileText className="text-red-500" />
              </div>
              <h3 className="text-xl font-bold mb-2">{doc.title}</h3>
              <p className="text-gray-400 text-sm mb-6">{doc.description}</p>
            </div>
            
            <div className="flex gap-3">
              <button className="flex-1 flex items-center justify-center gap-2 py-2 bg-white/10 hover:bg-white/20 rounded-xl transition-all">
                <Eye className="w-4 h-4" /> Xem
              </button>
              <button className="flex-1 flex items-center justify-center gap-2 py-2 bg-env-green text-primary font-bold rounded-xl hover:bg-env-green/90 transition-all">
                <Download className="w-4 h-4" /> Tải về
              </button>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

const QuizPage = () => {
  const [showAnswers, setShowAnswers] = useState<Record<number, boolean>>({});

  const toggleAnswer = (id: number) => {
    setShowAnswers(prev => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-20">
      <h2 className="text-3xl font-bold mb-4 flex items-center gap-3">
        <HelpCircle className="text-env-green" /> Câu hỏi ôn tập
      </h2>
      <p className="text-gray-400 mb-10">Tự kiểm tra kiến thức với bộ câu hỏi trắc nghiệm và tự luận ngắn.</p>
      
      <div className="space-y-4">
        {QUIZ_DATA.map((item, idx) => (
          <motion.div 
            key={item.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.05 }}
            className="glass-card p-6"
          >
            <div className="flex items-start gap-4">
              <span className="w-8 h-8 flex-shrink-0 bg-env-green/20 text-env-green rounded-full flex items-center justify-center font-bold">
                {item.id}
              </span>
              <div className="flex-1">
                <h3 className="text-lg font-medium mb-4">{item.question}</h3>
                
                <AnimatePresence>
                  {showAnswers[item.id] && (
                    <motion.div 
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      className="bg-env-green/5 border-l-4 border-env-green p-4 rounded-r-lg mb-4"
                    >
                      <div className="flex items-center gap-2 text-env-green font-bold mb-1">
                        <CheckCircle2 className="w-4 h-4" /> Đáp án gợi ý:
                      </div>
                      <p className="text-gray-300 italic">{item.answer}</p>
                    </motion.div>
                  )}
                </AnimatePresence>

                <button 
                  onClick={() => toggleAnswer(item.id)}
                  className="text-sm font-bold text-env-green hover:underline flex items-center gap-1"
                >
                  {showAnswers[item.id] ? 'Ẩn đáp án' : 'Xem đáp án'}
                </button>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

// --- Main App ---

export default function App() {
  const [activeTab, setActiveTab] = useState('home');

  return (
    <div className="min-h-screen font-sans">
      <Navbar activeTab={activeTab} setActiveTab={setActiveTab} />
      
      <main>
        <AnimatePresence mode="wait">
          {activeTab === 'home' && (
            <motion.div 
              key="home"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <Hero onNavigate={setActiveTab} />
              
              {/* Quick Info Section */}
              <section className="max-w-7xl mx-auto px-4 py-20 grid grid-cols-1 md:grid-cols-3 gap-8">
                <div className="glass-card p-8 text-center">
                  <div className="w-16 h-16 bg-blue-500/10 rounded-2xl flex items-center justify-center mx-auto mb-6">
                    <Droplets className="text-blue-400 w-8 h-8" />
                  </div>
                  <h3 className="text-xl font-bold mb-4">Cập nhật liên tục</h3>
                  <p className="text-gray-400">Dữ liệu và lý thuyết được cập nhật theo giáo trình mới nhất của khoa.</p>
                </div>
                <div className="glass-card p-8 text-center">
                  <div className="w-16 h-16 bg-env-green/10 rounded-2xl flex items-center justify-center mx-auto mb-6">
                    <BarChart3 className="text-env-green w-8 h-8" />
                  </div>
                  <h3 className="text-xl font-bold mb-4">Trực quan hóa</h3>
                  <p className="text-gray-400">Các chỉ số môi trường phức tạp được thể hiện qua biểu đồ sinh động.</p>
                </div>
                <div className="glass-card p-8 text-center">
                  <div className="w-16 h-16 bg-purple-500/10 rounded-2xl flex items-center justify-center mx-auto mb-6">
                    <HelpCircle className="text-purple-400 w-8 h-8" />
                  </div>
                  <h3 className="text-xl font-bold mb-4">Ôn tập hiệu quả</h3>
                  <p className="text-gray-400">Hệ thống câu hỏi giúp sinh viên nắm vững kiến thức trọng tâm.</p>
                </div>
              </section>
            </motion.div>
          )}

          {activeTab === 'theory' && (
            <motion.div 
              key="theory"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
            >
              <TheoryPage />
            </motion.div>
          )}

          {activeTab === 'charts' && (
            <motion.div 
              key="charts"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
            >
              <ChartsPage />
            </motion.div>
          )}

          {activeTab === 'docs' && (
            <motion.div 
              key="docs"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
            >
              <DocumentsPage />
            </motion.div>
          )}

          {activeTab === 'quiz' && (
            <motion.div 
              key="quiz"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
            >
              <QuizPage />
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      <footer className="py-10 border-t border-white/10 text-center text-gray-500 text-sm">
        <p>© 2026 Khoa Khoa học Môi trường - Trường Đại học Đồng Tháp</p>
        <p className="mt-2">Thiết kế bởi Chuyên gia Lập trình Web</p>
      </footer>
    </div>
  );
}
