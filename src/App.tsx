import { useMetronome } from './hooks/useMetronome';
import { Pendulum } from './components/Pendulum';

function App() {
  const { bpm, setBpm, isPlaying, start, stop, volume, setVolume, beatCount } = useMetronome();

  return (
    <div className="min-h-screen bg-gradient-to-br from-white via-blue-50 to-indigo-50 flex items-center justify-center p-4">
      <div className="text-center">
        <h1 className="text-5xl font-light tracking-tight text-gray-900 mb-2">Metronome</h1>
        <p className="text-gray-400 text-sm mb-12">Keep your rhythm in perfect time</p>
        
        {/* Pendulum */}
        <Pendulum beatCount={beatCount} bpm={bpm} />

        {/* BPM Control */}
        <div className="bg-white/60 backdrop-blur-sm border border-gray-200/50 p-8 rounded-2xl mb-8 shadow-lg shadow-blue-100/30">
          <div className="text-7xl font-light text-indigo-600 mb-4 tracking-tight">{bpm}</div>
          <input
            type="range"
            min="30"
            max="300"
            value={bpm}
            onChange={(e) => setBpm(parseInt(e.target.value))}
            className="w-64 h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-indigo-600 mb-4"
            disabled={isPlaying}
          />
          <p className="text-gray-500 text-sm font-medium tracking-wider">BPM</p>
        </div>

        {/* Play Button */}
        <div className="mb-8">
          <button
            onClick={isPlaying ? stop : start}
            className={`px-10 py-4 rounded-full font-semibold text-lg transition-all duration-300 shadow-lg ${
              isPlaying
                ? 'bg-red-500 hover:bg-red-600 text-white shadow-red-200'
                : 'bg-indigo-600 hover:bg-indigo-700 text-white shadow-indigo-200'
            }`}
          >
            {isPlaying ? '⏹ Stop' : '▶ Start'}
          </button>
        </div>

        {/* Volume Control */}
        <div className="bg-white/60 backdrop-blur-sm border border-gray-200/50 p-6 rounded-2xl mb-8 shadow-lg shadow-blue-100/30 w-80 mx-auto">
          <label className="block text-gray-700 text-sm font-medium mb-3">Volume</label>
          <input
            type="range"
            min="0"
            max="1"
            step="0.01"
            value={volume}
            onChange={(e) => setVolume(parseFloat(e.target.value))}
            className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-indigo-600"
          />
          <div className="text-gray-500 text-xs mt-2">{Math.round(volume * 100)}%</div>
        </div>

        {/* Beat Display */}
        <div className="text-gray-600 font-light text-lg">
          Current Beat: <span className="font-semibold text-indigo-600">{beatCount % 4 === 0 ? '1' : (beatCount % 4) + 1}</span> of 4
        </div>
      </div>
    </div>
  );
}

export default App;