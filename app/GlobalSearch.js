'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import SearchAI from '../components/SearchAI';
import { sections } from '../components/data';

const fallbackAnswer =
  "I'm Everymedia's AI assistant. I can help you find information about our film campaigns, services, or agency story. Try asking 'What services do you offer?'";

export default function GlobalSearch() {
  const [searchQuery, setSearchQuery] = useState('');
  const [chatHistory, setChatHistory] = useState([]);
  const [typing, setTyping] = useState(false);
  const [hasContent, setHasContent] = useState(false);
  const [searchDark, setSearchDark] = useState(false);

  const searchWrapRef = useRef(null);
  const scrollAreaRef = useRef(null);
  const router = useRouter();

  const knowledgeBase = useMemo(
    () =>
      sections.map((section) => ({
        id: section.id,
        title: section.title,
        content: section.content,
      })),
    [],
  );

  useEffect(() => {
    const updateBarThemes = () => {
      const searchWrap = searchWrapRef.current;
      if (!searchWrap) return;
      const searchRect = searchWrap.getBoundingClientRect();
      const srCY = searchRect.top + searchRect.height / 2;
      let searchDarkState = false;

      document.querySelectorAll('[data-surface]').forEach((section) => {
        const rect = section.getBoundingClientRect();
        const surface = section.getAttribute('data-surface');
        if (surface === 'dark' && srCY >= rect.top && srCY <= rect.bottom) {
          searchDarkState = true;
        }
      });

      setSearchDark(searchDarkState);
    };

    const handleScroll = () => {
      updateBarThemes();
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll);
    window.addEventListener('resize', handleScroll);
    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
    };
  }, []);

  useEffect(() => {
    if (!scrollAreaRef.current) return;
    scrollAreaRef.current.scrollTop = scrollAreaRef.current.scrollHeight;
  }, [chatHistory, typing]);

  const findBestMatch = (query) => {
    const q = query.toLowerCase();
    let best = null;
    let bestScore = 0;

    knowledgeBase.forEach((item) => {
      let score = 0;
      if (item.title.toLowerCase().includes(q)) score += 50;
      query
        .toLowerCase()
        .split(' ')
        .filter((word) => word.length > 2)
        .forEach((word) => {
          const matches = item.content.toLowerCase().split(word).length - 1;
          score += matches * 5;
        });
      if (score > bestScore) {
        bestScore = score;
        best = item;
      }
    });

    return bestScore > 0 ? best : null;
  };

  const scrollToSection = (id) => {
    if (!id) return;
    const target = document.getElementById(id);
    if (!target) return;
    target.scrollIntoView({ behavior: 'smooth', block: 'center' });
    target.style.outline = '4px solid #7F00FF';
    target.style.outlineOffset = '10px';
    setTimeout(() => {
      if (target) target.style.outline = 'transparent';
    }, 3000);
  };

  const addMessage = (message) => {
    setChatHistory((prev) => [...prev, message]);
  };

  const handleSubmit = async (value = searchQuery) => {
    const query = value.trim();
    if (!query) return;
    addMessage({ role: 'user', text: query });
    setHasContent(true);
    setTyping(true);
    setSearchQuery('');

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ query }),
      });

      const result = await response.json();
      const answer = result.answer || fallbackAnswer;

      addMessage({ role: 'ai', text: answer });
      setTyping(false);

      if (result.slug) {
        router.push(result.slug);
      }
    } catch (error) {
      addMessage({ role: 'ai', text: fallbackAnswer });
      setTyping(false);
      // eslint-disable-next-line no-console
      console.error('Chat API error:', error);
    }
  };

  const handleQuickAsk = (query) => {
    handleSubmit(query);
  };

  const handleClearChat = () => {
    setChatHistory([]);
    setHasContent(false);
    setTyping(false);
  };

  return (
    <SearchAI
      searchWrapRef={searchWrapRef}
      scrollAreaRef={scrollAreaRef}
      searchQuery={searchQuery}
      onSearchQueryChange={setSearchQuery}
      onSubmit={() => handleSubmit()}
      onClearChat={handleClearChat}
      chatHistory={chatHistory}
      typing={typing}
      hasContent={hasContent}
      onQuickAsk={handleQuickAsk}
      searchDark={searchDark}
      onScrollToSection={scrollToSection}
    />
  );
}