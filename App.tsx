import { useGameEngine } from './hooks/useGameEngine';
import { GameCanvas } from './components/GameCanvas';

export function App() {
  const { state, startGame, handleMouseMove, handleMouseDown, handleMouseUp } = useGameEngine();

  const powerColor = state.power < 40 ? 'bg-yellow-400' : state.power < 75 ? 'bg-green-500' : state.power < 90 ? 'bg-orange-500' : 'bg-red-500';
  const powerLabel = state.power < 40 ? 'Weak' : state.power < 75 ? 'Good' : state.power < 90 ? 'Strong' : 'MAX!';

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-900 via-gray-800 to-gray-900 flex flex-col items-center justify-center p-4 select-none">
      {/* Title */}
      <h1 className="text-4xl md:text-5xl font-black text-transparent bg-clip-text bg-gradient-to-r from-green-400 via-yellow-400 to-green-400 mb-4 tracking-tight drop-shadow-lg">
        ⚽ PENALTY SHOOTOUT
      </h1>

      {/* Scoreboard */}
      {state.phase !== 'MENU' && (
        <div className="w-full max-w-[800px] mb-3">
          <div className="flex items-center justify-between bg-gray-800/80 backdrop-blur rounded-xl px-4 py-3 border border-gray-700 shadow-lg">
            {/* Player side */}
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-blue-500 flex items-center justify-center text-white font-bold text-lg shadow-md">
                👤
              </div>
              <div>
                <div className="text-white font-bold text-sm">YOU</div>
                <div className="flex gap-1 mt-0.5">
                  {Array.from({ length: Math.max(state.maxRounds, state.playerShots.length) }).map((_, i) => (
                    <div
                      key={i}
                      className={`w-5 h-5 rounded-full text-xs flex items-center justify-center font-bold border ${
                        i < state.playerShots.length
                          ? state.playerShots[i]
                            ? 'bg-green-500 border-green-400 text-white'
                            : 'bg-red-500 border-red-400 text-white'
                          : 'bg-gray-700 border-gray-600 text-gray-500'
                      }`}
                    >
                      {i < state.playerShots.length ? (state.playerShots[i] ? '✓' : '✗') : (i + 1)}
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Score */}
            <div className="flex items-center gap-2">
              <span className="text-4xl font-black text-blue-400">{state.playerScore}</span>
              <span className="text-2xl text-gray-500 font-bold">-</span>
              <span className="text-4xl font-black text-amber-400">{state.aiScore}</span>
            </div>

            {/* AI side */}
            <div className="flex items-center gap-3 flex-row-reverse">
              <div className="w-10 h-10 rounded-full bg-amber-500 flex items-center justify-center text-white font-bold text-lg shadow-md">
                🤖
              </div>
              <div className="text-right">
                <div className="text-white font-bold text-sm">CPU</div>
                <div className="flex gap-1 mt-0.5 justify-end">
                  {Array.from({ length: Math.max(state.maxRounds, state.aiShots.length) }).map((_, i) => (
                    <div
                      key={i}
                      className={`w-5 h-5 rounded-full text-xs flex items-center justify-center font-bold border ${
                        i < state.aiShots.length
                          ? state.aiShots[i]
                            ? 'bg-green-500 border-green-400 text-white'
                            : 'bg-red-500 border-red-400 text-white'
                          : 'bg-gray-700 border-gray-600 text-gray-500'
                      }`}
                    >
                      {i < state.aiShots.length ? (state.aiShots[i] ? '✓' : '✗') : (i + 1)}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Round / Sudden death indicator */}
          <div className="text-center mt-2">
            {state.isSuddenDeath ? (
              <span className="text-yellow-400 font-bold text-sm animate-pulse">⚡ SUDDEN DEATH</span>
            ) : (
              <span className="text-gray-400 text-sm font-medium">Round {Math.min(state.round, state.maxRounds)} of {state.maxRounds}</span>
            )}
          </div>
        </div>
      )}

      {/* Game Canvas */}
      <div className="relative w-full max-w-[800px]">
        <GameCanvas
          state={state}
          onMouseMove={handleMouseMove}
          onMouseDown={handleMouseDown}
          onMouseUp={handleMouseUp}
        />

        {/* Power Meter Overlay */}
        {(state.phase === 'PLAYER_POWER' || state.phase === 'PLAYER_AIM') && (
          <div className="absolute right-3 top-3 bottom-3 w-10 flex flex-col items-center justify-end">
            <div className="relative w-6 h-full bg-gray-800/80 rounded-full border border-gray-600 overflow-hidden">
              <div
                className={`absolute bottom-0 left-0 right-0 ${powerColor} transition-all duration-75 rounded-full`}
                style={{ height: `${state.power}%` }}
              />
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="text-white text-[8px] font-bold writing-mode-vertical rotate-180"
                  style={{ writingMode: 'vertical-rl', textOrientation: 'mixed' }}>
                  POWER
                </span>
              </div>
            </div>
            {state.phase === 'PLAYER_POWER' && (
              <span className={`mt-1 text-xs font-bold ${
                state.power < 40 ? 'text-yellow-400' : state.power < 75 ? 'text-green-400' : state.power < 90 ? 'text-orange-400' : 'text-red-400'
              } animate-pulse`}>
                {powerLabel}
              </span>
            )}
          </div>
        )}

        {/* Menu Overlay */}
        {state.phase === 'MENU' && (
          <div className="absolute inset-0 bg-black/60 backdrop-blur-sm rounded-xl flex flex-col items-center justify-center">
            <div className="text-7xl mb-4">⚽</div>
            <h2 className="text-3xl font-black text-white mb-2">PENALTY SHOOTOUT</h2>
            <p className="text-gray-300 mb-6 text-center max-w-sm px-4">
              5 rounds of penalties. Aim with your mouse, click & hold to charge power, release to shoot!
            </p>
            <button
              onClick={startGame}
              className="px-8 py-3 bg-gradient-to-r from-green-500 to-emerald-600 text-white font-bold text-lg rounded-xl 
                shadow-lg shadow-green-500/30 hover:shadow-green-500/50 hover:scale-105 transition-all duration-200
                active:scale-95 cursor-pointer"
            >
              🏟️ KICK OFF
            </button>
            <div className="mt-6 text-gray-400 text-sm space-y-1 text-center">
              <p>🎯 <span className="text-gray-300">Mouse</span> = Aim</p>
              <p>🖱️ <span className="text-gray-300">Hold Click</span> = Charge Power</p>
              <p>🚀 <span className="text-gray-300">Release</span> = Shoot</p>
            </div>
          </div>
        )}

        {/* Game Over Overlay */}
        {state.phase === 'GAME_OVER' && (
          <div className="absolute inset-0 bg-black/70 backdrop-blur-sm rounded-xl flex flex-col items-center justify-center">
            <div className="text-6xl mb-3">
              {state.winner.includes('WIN') ? '🏆' : '😢'}
            </div>
            <h2 className={`text-4xl font-black mb-2 ${
              state.winner.includes('WIN') ? 'text-yellow-400' : 'text-red-400'
            }`}>
              {state.winner.includes('WIN') ? 'VICTORY!' : 'DEFEAT!'}
            </h2>
            <div className="text-white text-xl font-bold mb-1">
              {state.playerScore} - {state.aiScore}
            </div>
            <p className="text-gray-400 mb-6">
              {state.isSuddenDeath ? 'Decided in sudden death!' : `After ${state.maxRounds} rounds`}
            </p>
            <button
              onClick={startGame}
              className="px-8 py-3 bg-gradient-to-r from-blue-500 to-indigo-600 text-white font-bold text-lg rounded-xl 
                shadow-lg shadow-blue-500/30 hover:shadow-blue-500/50 hover:scale-105 transition-all duration-200
                active:scale-95 cursor-pointer"
            >
              🔄 PLAY AGAIN
            </button>
          </div>
        )}
      </div>

      {/* Instructions bar */}
      {state.phase !== 'MENU' && state.phase !== 'GAME_OVER' && (
        <div className="w-full max-w-[800px] mt-3">
          <div className={`text-center py-2 px-4 rounded-lg font-semibold text-sm ${
            state.message.includes('GOAL') || state.message.includes('SCORES')
              ? 'bg-green-500/20 text-green-400 border border-green-500/30'
              : state.message.includes('SAVED') || state.message.includes('MISSED')
              ? 'bg-red-500/20 text-red-400 border border-red-500/30'
              : state.message.includes('SUDDEN')
              ? 'bg-yellow-500/20 text-yellow-400 border border-yellow-500/30 animate-pulse'
              : 'bg-gray-800/60 text-gray-300 border border-gray-700'
          }`}>
            {state.message || (state.phase === 'PLAYER_AIM' ? '🎯 Move mouse to aim, then click and hold to charge power' : 
              state.phase === 'PLAYER_POWER' ? '💪 Release to shoot!' : '...')}
          </div>
        </div>
      )}

      {/* Footer */}
      <div className="mt-4 text-gray-600 text-xs">
        Best of 5 • Sudden Death if tied
      </div>
    </div>
  );
}
