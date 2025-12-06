import React, { useState, useEffect } from 'react';
import Layout from './components/Layout';
import Auth from './components/Auth';
import { Generator, Extractor, AccountManager, AccountChecker, RepetitionChecker } from './components/Tools';
import Numbers from './components/Numbers';
import Admin from './components/Admin';
import OTPViewer from './components/OTPViewer';
import { getCurrentUser, logout, getDashboardPosts } from './services/dataService';
import { User, DashboardPost } from './types';
import { Bell, Megaphone, Info } from 'lucide-react';

const DashboardHome: React.FC<{ user: User }> = ({ user }) => {
  const [posts, setPosts] = useState<DashboardPost[]>([]);

  useEffect(() => {
    setPosts(getDashboardPosts());
  }, []);

  return (
    <div className="max-w-4xl mx-auto py-8">
      <div className="text-center mb-12 animate-in fade-in slide-in-from-top-4">
        <h1 className="text-4xl md:text-5xl font-bold font-serif text-transparent bg-clip-text bg-gradient-to-r from-amber-300 via-yellow-500 to-amber-600 mb-4 drop-shadow-sm">
          Welcome Back, {user.name}
        </h1>
      </div>

      {posts.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-20 bg-neutral-900/30 rounded-2xl border border-neutral-800/50 border-dashed animate-in zoom-in duration-500">
            <div className="w-16 h-16 bg-neutral-800 rounded-full flex items-center justify-center mb-4 text-neutral-600">
                <Bell size={24} />
            </div>
            <p className="text-neutral-500 font-medium">No updates or announcements at the moment.</p>
        </div>
      ) : (
        <div className="space-y-6">
            {posts.map((post, idx) => (
                <div 
                    key={post.id} 
                    className="bg-neutral-900/80 backdrop-blur-md rounded-2xl border border-neutral-800 p-6 shadow-xl relative overflow-hidden group hover:border-amber-500/20 transition-all animate-in slide-in-from-bottom-4"
                    style={{ animationDelay: `${idx * 100}ms` }}
                >
                    <div className={`absolute top-0 left-0 w-1 h-full ${
                        post.type === 'Alert' ? 'bg-red-500' :
                        post.type === 'Update' ? 'bg-blue-500' :
                        'bg-amber-500'
                    }`}></div>

                    <div className="flex justify-between items-start mb-4 pl-4">
                        <div className="flex items-center gap-2">
                             {post.type === 'Alert' && <div className="bg-red-900/20 p-2 rounded-lg text-red-500"><Megaphone size={18} /></div>}
                             {post.type === 'Update' && <div className="bg-blue-900/20 p-2 rounded-lg text-blue-500"><Info size={18} /></div>}
                             {post.type === 'Welcome' && <div className="bg-amber-900/20 p-2 rounded-lg text-amber-500"><Bell size={18} /></div>}
                             {post.type === 'Info' && <div className="bg-neutral-800 p-2 rounded-lg text-neutral-400"><Info size={18} /></div>}
                             
                             <div>
                                <h3 className="text-xl font-bold text-amber-100">{post.title}</h3>
                                <span className="text-xs text-neutral-500">{new Date(post.date).toLocaleDateString()} • {new Date(post.date).toLocaleTimeString()}</span>
                             </div>
                        </div>
                    </div>
                    
                    <div className="pl-4 text-neutral-300 leading-relaxed whitespace-pre-wrap">
                        {post.content}
                    </div>
                </div>
            ))}
        </div>
      )}
    </div>
  );
};

const App: React.FC = () => {
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [activeTab, setActiveTab] = useState('dashboard');
  const [adminMode, setAdminMode] = useState(false);

  useEffect(() => {
    const user = getCurrentUser();
    if (user) setCurrentUser(user);
  }, []);

  const handleLogout = () => {
    logout();
    setCurrentUser(null);
    setActiveTab('dashboard');
  };

  // 1. Admin Mode - Separate Layout
  if (adminMode) {
    return (
        <div className="min-h-screen bg-black p-4">
            <Admin onExit={() => setAdminMode(false)} />
        </div>
    );
  }

  // 2. Auth Mode - No User
  if (!currentUser) {
    return <Auth onLogin={setCurrentUser} onAdminAccess={() => setAdminMode(true)} />;
  }

  // 3. User Dashboard Mode
  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard': return <DashboardHome user={currentUser} />;
      case 'generator': return <Generator />;
      case 'extractor': return <Extractor />;
      case 'repetition': return <RepetitionChecker />;
      case 'check': return <AccountChecker />;
      case 'accounts': return <AccountManager />;
      case 'numbers': return <Numbers />;
      case 'otp': return <OTPViewer />;
      default: return <DashboardHome user={currentUser} />;
    }
  };

  return (
    <Layout 
      activeTab={activeTab} 
      setActiveTab={setActiveTab} 
      onLogout={handleLogout}
    >
      {renderContent()}
    </Layout>
  );
};

export default App;