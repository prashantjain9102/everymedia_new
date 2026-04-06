export default function SearchAI({
  searchWrapRef,
  scrollAreaRef,
  searchQuery,
  onSearchQueryChange,
  onSubmit,
  onClearChat,
  chatHistory,
  typing,
  hasContent,
  onQuickAsk,
  searchDark,
  onScrollToSection,
}) {
  return (
    <div
      ref={searchWrapRef}
      className={`search-wrap ${hasContent ? 'has-content' : ''} ${searchDark ? 'search-dark' : ''}`}
      id="searchWrap"
    >
      <div className="search-bg-blobs">
        <div className="blob-1" />
        <div className="blob-2" />
      </div>
      <div className="search-inner">
        <div className="flex flex-wrap items-center gap-3">
          <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/85 shadow-sm" />
          <div className="flex-1 min-w-[220px]">
            <input
              className="s-inp w-full border-none bg-transparent text-sm text-stone-900 placeholder:text-stone-500 outline-none"
              id="sInp"
              type="text"
              placeholder="Ask Everymedia AI about our work, services..."
              value={searchQuery}
              onChange={(event) => onSearchQueryChange(event.target.value)}
              onKeyDown={(event) => event.key === 'Enter' && onSubmit()}
            />
          </div>
          <button
            className="s-btn inline-flex h-10 w-10 items-center justify-center rounded-full bg-stone-900 text-white transition hover:bg-stone-800"
            id="sBtn"
            onClick={onSubmit}
          >
            →
          </button>
          <button
            className="s-close inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/15 text-stone-900 transition hover:bg-white/25"
            id="sClose"
            onClick={onClearChat}
            title="Close chat"
          >
            ✕
          </button>
        </div>
        <div className="ai-box" id="aiBox">
          <div className="ai-divider my-4 h-px bg-stone-200/40" />
          <div ref={scrollAreaRef} className="ai-scroll-area" id="aiScroll">
            <div id="chatHistory">
              {!hasContent && (
                <div id="conversationStarters" className="py-5">
                  <div className="mb-3 text-[11px] uppercase tracking-[0.28em] text-stone-500">
                    Suggested Queries
                  </div>
                  <div className="flex flex-wrap gap-2">
                    <button
                      className="rounded-full border border-stone-200 bg-white/75 px-4 py-2 text-xs font-medium text-stone-700 transition hover:bg-stone-100"
                      type="button"
                      onClick={() => onQuickAsk('What services do you offer?')}
                    >
                      Services
                    </button>
                    <button
                      className="rounded-full border border-stone-200 bg-white/75 px-4 py-2 text-xs font-medium text-stone-700 transition hover:bg-stone-100"
                      type="button"
                      onClick={() => onQuickAsk('Tell me about your film campaigns')}
                    >
                      Film Work
                    </button>
                    <button
                      className="rounded-full border border-stone-200 bg-white/75 px-4 py-2 text-xs font-medium text-stone-700 transition hover:bg-stone-100"
                      type="button"
                      onClick={() => onQuickAsk('How can I contact the agency?')}
                    >
                      Contact Us
                    </button>
                    <button
                      className="rounded-full border border-stone-200 bg-white/75 px-4 py-2 text-xs font-medium text-stone-700 transition hover:bg-stone-100"
                      type="button"
                      onClick={() => onQuickAsk('What is your creative process?')}
                    >
                      Our Process
                    </button>
                  </div>
                </div>
              )}
              {chatHistory.map((item, index) => (
                <div
                  key={`${item.role}-${index}`}
                  className={`mb-5 rounded-[28px] border border-stone-200 bg-white/85 p-5 shadow-sm ${
                    item.role === 'ai' ? 'bg-stone-100/90' : 'bg-white'
                  }`}
                >
                  <div className="text-[11px] uppercase tracking-[0.3em] text-stone-500">
                    {item.role === 'user' ? 'You' : 'Everymedia AI'}
                  </div>
                  <div className="mt-3 text-sm leading-7 text-stone-900 ai-response">{item.text}</div>
                  {item.sectionId && item.role === 'ai' && (
                    <div className="mt-5 rounded-[28px] border border-stone-200 bg-white p-4 shadow-sm transition hover:border-stone-300 showcase-card">
                      <button
                        type="button"
                        onClick={() => onScrollToSection(item.sectionId)}
                        className="flex w-full items-center gap-4"
                      >
                        <div className="h-20 w-20 rounded-[28px] bg-stone-100" />
                        <div className="text-left showcase-txt">
                          <div className="text-sm font-semibold text-stone-900 showcase-title">Jump to section</div>
                          <div className="mt-1 text-xs uppercase tracking-[0.32em] text-stone-500 showcase-link">
                            View This Section ↓
                          </div>
                        </div>
                      </button>
                    </div>
                  )}
                </div>
              ))}
              {typing && (
                <div className="ai-typing-indicator mt-2 flex items-center gap-2">
                  <div className="dot h-2.5 w-2.5 rounded-full bg-stone-400 animate-pulse" />
                  <div className="dot h-2.5 w-2.5 rounded-full bg-stone-400 animate-pulse delay-200" />
                  <div className="dot h-2.5 w-2.5 rounded-full bg-stone-400 animate-pulse delay-400" />
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
