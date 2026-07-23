import { useMetronome } from './hooks/useMetronome';
import { Pendulum } from './components/Pendulum';

function App() {
  const {
    bpm,
    setBpm,
    isPlaying,
    start,
    stop,
    volume,
    setVolume,
    beatCount,
  } = useMetronome();

  return (
    <div className="min-h-screen bg-white flex items-center justify-center px-6 py-12">
      <div className="text-center max-w-xl w-full">

        {/* Heading */}
        <h1 className="text-6xl font-light tracking-tight text-gray-900">
          Metronome
        </h1>

        <p className="text-gray-400 text-lg mt-2 mb-16">
          Keep your rhythm in perfect time
        </p>

        {/* Pendulum */}
        <div className="mb-16">
          <Pendulum beatCount={beatCount} bpm={bpm} />
        </div>

        {/* BPM Card */}
        <div className="bg-white rounded-3xl shadow-xl shadow-gray-200/70 border border-gray-100 p-8 mb-8">

          <div className="text-6xl font-extralight text-gray-900">
            {bpm}
          </div>

          <div className="uppercase tracking-[0.3em] text-xs text-gray-400 mt-2 mb-6">
            BPM
          </div>

          <input
            type="range"
            min="30"
            max="300"
            value={bpm}
            disabled={isPlaying}
            onChange={(e) => setBpm(parseInt(e.target.value))}
            className="slider w-full"
          />
        </div>

        {/* Play Button */}
        <button
          onClick={isPlaying ? stop : start}
          className={`w-full rounded-2xl py-4 text-lg font-medium transition-all duration-300 shadow-lg ${
            isPlaying
              ? 'bg-gray-800 hover:bg-black text-white'
              : 'bg-gray-900 hover:bg-black text-white'
          }`}
        >
          {isPlaying ? 'Stop' : 'Start'}
        </button>

        {/* Volume Card */}
        <div className="bg-white rounded-3xl shadow-xl shadow-gray-200/70 border border-gray-100 p-8 mt-8">

          <div className="uppercase tracking-[0.3em] text-xs text-gray-400 mb-5">
            Volume
          </div>

          <input
            type="range"
            min="0"
            max="1"
            step="0.01"
            value={volume}
            onChange={(e) => setVolume(parseFloat(e.target.value))}
            className="slider w-full"
          />

          <div className="mt-5 text-2xl font-light text-gray-900">
            {Math.round(volume * 100)}%
          </div>
        </div>

        {/* Beat */}
        <div className="mt-10">

          <div className="uppercase tracking-[0.3em] text-xs text-gray-400">
            Beat
          </div>

          <div className="mt-2 text-4xl font-light text-gray-900">
            {beatCount % 4 === 0 ? 1 : (beatCount % 4) + 1}
            <span className="text-gray-400 text-2xl"> / 4</span>
          </div>

        </div>

      </div>
    </div>
  );
}

export default App;