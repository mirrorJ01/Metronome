import { useMetronome } from './hooks/useMetronome';
import { Pendulum } from './components/Pendulum';

function App() {
  const { bpm, setBpm, isPlaying, start, stop, volume, setVolume, beatCount } = useMetronome();

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-50 flex items-center justify-center p-4" style={{ fontFamily: 'Courier New, monospace' }}>
      <div className="text-center">
        <h1 className="text-6xl font-bold tracking-widest text-gray-900 mb-1" style={{ letterSpacing: '0.2em', fontFamily: 'Courier New, monospace' }}>
          ▮▮ METRO ▮▮
        </h1>
        <p className="text-gray-500 text-sm mb-16 tracking-widest" style={{ letterSpacing: '0.15em' }}>PIXEL TIMING ENGINE</p>
        
        {/* Pendulum */}
        <Pendulum beatCount={beatCount} bpm={bpm} />

        {/* BPM Control */}
        <div className="bg-white/40 backdrop-blur-sm border-2 border-gray-300 p-8 rounded-none mb-8 shadow-md" style={{ width: '320px', margin: '0 auto 32px' }}>
          <div className="text-7xl font-bold text-gray-900 mb-6 tracking-widest" style={{ fontFamily: 'Courier New, monospace', letterSpacing: '0.1em' }}>
            {String(bpm).padStart(3, '0')}
          </div>
          <input
            type="range"
            min="30"
            max="300"
            value={bpm}
            onChange={(e) => setBpm(parseInt(e.target.value))}
            className="w-full h-3 bg-gray-300 border border-gray-400 cursor-pointer mb-4"
            style={{ accentColor: '#1f2937' }}
            disabled={isPlaying}
          />
          <p className="text-gray-700 text-xs font-bold tracking-widest" style={{ letterSpacing: '0.2em' }}>B P M</p>
        </div>

        {/* Play Button - Pixel style */}
        <div className="mb-8">
          <button
            onClick={isPlaying ? stop : start}
            className={`px-12 py-4 border-2 font-bold text-sm tracking-widest transition-all ${
              isPlaying
                ? 'bg-red-600 text-white border-red-800 hover:bg-red-700'
                : 'bg-green-600 text-white border-green-800 hover:bg-green-700'
            }`}
            style={{
              fontFamily: 'Courier New, monospace',
              letterSpacing: '0.15em',
              boxShadow: '4px 4px 0px rgba(0, 0, 0, 0.2)',
            }}
          >
            {isPlaying ? '⏹ STOP' : '▶ START'}
          </button>
        </div>

        {/* Volume Control */}
        <div className="bg-white/40 backdrop-blur-sm border-2 border-gray-300 p-6 rounded-none" style={{ width: '320px', margin: '0 auto' }}>
          <label className="block text-gray-900 text-xs font-bold mb-3 tracking-widest" style={{ letterSpacing: '0.15em' }}>VOLUME</label>
          <input
            type="range"
            min="0"
            max="1"
            step="0.01"
            value={volume}
            onChange={(e) => setVolume(parseFloat(e.target.value))}
            className="w-full h-3 bg-gray-300 border border-gray-400 cursor-pointer"
            style={{ accentColor: '#1f2937' }}
          />
          <div className="text-gray-700 text-xs mt-3 font-bold tracking-wider">{String(Math.round(volume * 100)).padStart(3, '0')}%</div>
        </div>

        {/* Beat Display */}
        <div className="mt-8 text-gray-900 font-bold text-sm tracking-widest" style={{ fontFamily: 'Courier New, monospace', letterSpacing: '0.15em' }}>
          BEAT: <span className="text-lg text-indigo-600">{beatCount % 4 === 0 ? '1' : (beatCount % 4)}</span> / 4
        </div>
      </div>
    </div>
  );
}

export default App;