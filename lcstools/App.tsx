
import React, { useState, useEffect } from 'react';
import { Layout } from './components/Layout';
import { Home } from './components/Home';
import { ToolRenderer } from './components/ToolRenderer';
import { About } from './components/About';
import { tools } from './constants';
import { Tool } from './types';

export default function App() {
  const [currentToolId, setCurrentToolId] = useState<string | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [isShowingFavorites, setIsShowingFavorites] = useState(false);
  const [isShowingAbout, setIsShowingAbout] = useState(false);
  const [favorites, setFavorites] = useState<string[]>(() => {
    const saved = localStorage.getItem('lcs_tools_favorites');
    return saved ? JSON.parse(saved) : [];
  });

  // Sync favorites with localStorage
  useEffect(() => {
    localStorage.setItem('lcs_tools_favorites', JSON.stringify(favorites));
  }, [favorites]);

  // Force dark mode and refined background on mount
  useEffect(() => {
    document.documentElement.classList.add('dark');
    document.body.classList.add('bg-gradient-refined');
  }, []);

  const handleSelectTool = (id: string) => {
    setCurrentToolId(id);
    setIsShowingFavorites(false);
    setIsShowingAbout(false);
    window.scrollTo(0, 0);
  };

  const toggleFavorite = (id: string) => {
    setFavorites(prev => 
      prev.includes(id) ? prev.filter(f => f !== id) : [...prev, id]
    );
  };

  const currentTool = tools.find(t => t.id === currentToolId);
  
  let viewType: 'home' | 'favorites' | 'tool' | 'about' = 'home';
  if (currentToolId) viewType = 'tool';
  else if (isShowingFavorites) viewType = 'favorites';
  else if (isShowingAbout) viewType = 'about';

  return (
    <Layout 
      currentView={viewType}
      onHome={() => {
        setCurrentToolId(null);
        setIsShowingFavorites(false);
        setIsShowingAbout(false);
        setSearchTerm('');
      }}
      onFavorites={() => {
        setCurrentToolId(null);
        setIsShowingFavorites(true);
        setIsShowingAbout(false);
        setSearchTerm('');
      }}
      onAbout={() => {
        setCurrentToolId(null);
        setIsShowingFavorites(false);
        setIsShowingAbout(true);
        setSearchTerm('');
      }}
      onCategory={(cat) => {
        setCurrentToolId(null);
        setIsShowingFavorites(false);
        setIsShowingAbout(false);
      }}
    >
      {viewType === 'tool' ? (
        <ToolRenderer 
          tool={currentTool!} 
          onBack={() => setCurrentToolId(null)} 
          isFavorite={favorites.includes(currentToolId!)}
          onToggleFavorite={() => toggleFavorite(currentToolId!)}
        />
      ) : viewType === 'about' ? (
        <About />
      ) : (
        <Home 
          searchTerm={searchTerm}
          setSearchTerm={setSearchTerm}
          onSelectTool={handleSelectTool}
          showOnlyFavorites={isShowingFavorites}
          favorites={favorites}
        />
      )}
    </Layout>
  );
}