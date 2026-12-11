            <div className="flex justify-between items-center text-xs px-1">
              <span className="text-slate-400">Scratched: {scratchedPercent}%</span>
              {!cardRevealed ? (
                <button
                  onClick={revealScratchResult}
                  className="text-amber-300 font-bold underline"
                >
                  Reveal Now
                </button>
              ) : (
                <button
                  onClick={() => startScratcherGame(activeScratcher)}
                  className="px-3 py-1.5 rounded-xl bg-emerald-600 text-white font-bold"
                >
                  Play Again ({activeScratcher.gems} Gems)
                </button>
              )}
            </div>
          </div>
        </div>
      )}

      <nav className="fixed bottom-0 inset-x-0 z-40 bg-slate-950/95 backdrop-blur-md border-t border-slate-800 px-2 py-2">
        <div className="max-w-md mx-auto grid grid-cols-5 gap-1">
          {[
            { id: 'home', label: 'Home', icon: Home },
            { id: 'rewards', label: 'Rewards', icon: Gift },
            { id: 'invite', label: 'Invite', icon: Users },
            { id: 'history', label: 'History', icon: History },
            { id: 'earn', label: 'Store', icon: Zap }
          ].map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              onClick={() => setActiveTab(id)}
              className={`flex flex-col items-center justify-center py-1.5 rounded-xl text-[10px] font-bold transition-colors ${
                activeTab === id ? 'text-amber-300 bg-slate-900' : 'text-slate-500 hover:text-slate-300'
              }`}
            >
              <Icon className="w-4 h-4 mb-0.5" />
              <span>{label}</span>
            </button>
          ))}
        </div>
      </nav>
    </div>
  );
}
