import { useState } from "react";

const weatherData = {
  location: "Jakarta, Indonesia",
  temp: 31,
  humidity: 62,
  condition: "Partly Cloudy",
  feelsLike: 34,
  wind: 12,
  uv: 6,
};

const dryingWindows = [
  {
    id: 1,
    start: "06:00",
    end: "09:30",
    duration: 3.5,
    temp: 29,
    humidity: 55,
    condition: "Sunny",
    icon: "☀️",
    quality: "great",
  },
  {
    id: 2,
    start: "10:00",
    end: "13:00",
    duration: 3,
    temp: 33,
    humidity: 48,
    condition: "Clear & Windy",
    icon: "🌬️",
    quality: "great",
  },
  {
    id: 3,
    start: "14:00",
    end: "16:30",
    duration: 2.5,
    temp: 31,
    humidity: 60,
    condition: "Partly Cloudy",
    icon: "⛅",
    quality: "good",
  },
  {
    id: 4,
    start: "16:30",
    end: "18:00",
    duration: 1.5,
    temp: 28,
    humidity: 70,
    condition: "Mostly Cloudy",
    icon: "🌥️",
    quality: "okay",
  },
];

const clothesTypes = [
  { id: "thin", label: "Thin Shirts", emoji: "👕", baseDryHours: 1.5, desc: "T-shirts, blouses" },
  { id: "thick", label: "Thick Shirts", emoji: "👔", baseDryHours: 2.5, desc: "Polo, button-ups" },
  { id: "jeans", label: "Jeans / Pants", emoji: "👖", baseDryHours: 3.5, desc: "Denim, chinos" },
  { id: "towel", label: "Towels", emoji: "🛁", baseDryHours: 2, desc: "Bath towels, hand towels" },
  { id: "bedsheet", label: "Bedsheets", emoji: "🛏️", baseDryHours: 3, desc: "Sheets, pillowcases" },
  { id: "jacket", label: "Jacket / Hoodie", emoji: "🧥", baseDryHours: 5, desc: "Hoodies, light jackets" },
];

function qualityColor(q) {
  if (q === "great") return { bg: "bg-emerald-100", text: "text-emerald-800", dot: "bg-emerald-500" };
  if (q === "good") return { bg: "bg-blue-100", text: "text-blue-800", dot: "bg-blue-500" };
  return { bg: "bg-amber-100", text: "text-amber-800", dot: "bg-amber-500" };
}

function qualityLabel(q) {
  if (q === "great") return "Great";
  if (q === "good") return "Good";
  return "Okay";
}

function getAdjustedDryTime(baseHours, window) {
  let adjusted = baseHours;
  if (window.humidity > 65) adjusted *= 1.3;
  else if (window.humidity < 50) adjusted *= 0.85;
  if (window.temp > 32) adjusted *= 0.9;
  else if (window.temp < 28) adjusted *= 1.15;
  if (window.condition.includes("Windy")) adjusted *= 0.8;
  return Math.round(adjusted * 10) / 10;
}

function addHours(timeStr, hours) {
  const [h, m] = timeStr.split(":").map(Number);
  const totalMinutes = h * 60 + m + Math.round(hours * 60);
  const newH = Math.floor(totalMinutes / 60) % 24;
  const newM = totalMinutes % 60;
  return `${String(newH).padStart(2, "0")}:${String(newM).padStart(2, "0")}`;
}

export default function App() {
  const [selectedClothes, setSelectedClothes] = useState(null);
  const [showPicker, setShowPicker] = useState(false);
  const [selectedWindow, setSelectedWindow] = useState(null);

  const windowsToDisplay = selectedClothes
    ? dryingWindows.filter((w) => {
        const adjusted = getAdjustedDryTime(selectedClothes.baseDryHours, w);
        return w.duration >= adjusted;
      })
    : dryingWindows;

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#dbeeff] via-[#e8f4ff] to-[#f0f8ff] font-sans pb-32 md:pb-16 px-4 md:px-8 relative flex flex-col items-center">
      
      <div className="w-full max-w-[420px] md:max-w-[840px] mx-auto">
        {/* Header */}
        <div className="flex justify-between items-center pt-8 pb-6 w-full">
          <div className="text-[36px] md:text-[44px] font-bold text-[#1a3a5c] tracking-tight leading-none">Crisp</div>
          <div className="bg-white/70 border border-[#b4d2f0]/50 rounded-full px-4 py-1.5 text-[11px] font-semibold text-[#3a6ea8] backdrop-blur-md shadow-sm">
            {new Date().toLocaleDateString("en-US", { weekday: "short", month: "short", day: "numeric" })}
          </div>
        </div>

        {/* Desktop Grid Layout Wrapper */}
        <div className={`grid grid-cols-1 ${!selectedClothes ? "md:grid-cols-[minmax(320px,360px)_1fr]" : "md:max-w-[600px] md:mx-auto"} gap-6 md:gap-10 items-start w-full`}>
          
          {/* Left Column: Weather Card */}
          {!selectedClothes && (
            <div className="bg-gradient-to-br from-white/85 to-[#ebf8ff]/90 rounded-[24px] p-6 shadow-[0_8px_32px_rgba(100,160,220,0.18),inset_0_1px_0_rgba(255,255,255,0.8)] backdrop-blur-xl border border-[#c8e6ff]/60 flex flex-col gap-4">
              
              {/* Location */}
              <div className="flex items-center gap-1.5 self-start mb-1 opacity-90">
                <span className="text-[13px]">📍</span>
                <span className="text-[12px] text-[#3a6ea8] font-bold uppercase tracking-wider">{weatherData.location}</span>
              </div>

              {/* Temperature & Condition */}
              <div className="text-left flex flex-col items-start">
                <div className="text-[64px] md:text-[72px] font-light text-[#1a3a5c] leading-none tracking-tighter">
                  {weatherData.temp}°C
                </div>
                <div className="text-[16px] font-semibold text-[#3a6ea8] mt-2">{weatherData.condition}</div>
                <div className="text-[12px] text-[#7a9ab8] mt-1">Feels like {weatherData.feelsLike}°C</div>
              </div>

              {/* Stats */}
              <div className="flex w-full justify-between items-center mt-3 px-1 pt-2">
                <div className="flex flex-col items-center gap-0.5">
                  <span className="text-[16px] font-bold text-[#1a3a5c]">{weatherData.humidity}%</span>
                  <span className="text-[10px] text-[#7a9ab8] uppercase tracking-wider font-semibold">Humidity</span>
                </div>
                <div className="flex flex-col items-center gap-0.5">
                  <span className="text-[16px] font-bold text-[#1a3a5c]">{weatherData.wind}</span>
                  <span className="text-[10px] text-[#7a9ab8] uppercase tracking-wider font-semibold">km/h</span>
                </div>
                <div className="flex flex-col items-center gap-0.5">
                  <span className="text-[16px] font-bold text-[#1a3a5c]">{weatherData.uv}</span>
                  <span className="text-[10px] text-[#7a9ab8] uppercase tracking-wider font-semibold">UV Index</span>
                </div>
              </div>
            </div>
          )}

          {/* Right Column: Windows & Filter */}
          <div className="flex flex-col gap-4 w-full">
            
            {/* Section Title */}
            <div className="px-2 pb-1 text-left">
              <div className="text-[20px] md:text-[22px] font-extrabold text-[#1a3a5c]">Best Drying Times</div>
            </div>

            {/* Windows List */}
            <div className="flex flex-col gap-3">
              {windowsToDisplay.length === 0 ? (
                <div className="bg-white/50 border border-[#c8e6ff] border-dashed rounded-[20px] p-8 text-center text-[#7a9ab8] font-medium">
                  No crisping times available today for {selectedClothes.label.toLowerCase()}.
                </div>
              ) : (
                windowsToDisplay.map((w) => {
                  const colors = qualityColor(w.quality);
                  const adjustedTime = selectedClothes ? getAdjustedDryTime(selectedClothes.baseDryHours, w) : null;
                  const readyBy = selectedClothes ? addHours(w.start, adjustedTime) : null;

                  return (
                    <div
                      key={w.id}
                      className="bg-white/80 rounded-[20px] p-5 flex justify-between items-start shadow-[0_4px_20px_rgba(100,160,220,0.12),inset_0_1px_0_rgba(255,255,255,0.9)] border border-[#c8e6ff]/50 backdrop-blur-md transition-all duration-200 hover:-translate-y-1 hover:shadow-[0_8px_24px_rgba(100,160,220,0.15)] cursor-pointer"
                      onClick={() => setSelectedWindow(w)}
                    >
                      <div className="flex gap-4 items-start flex-1">
                        <div className="text-[28px] leading-none mt-1">{w.icon}</div>
                        <div>
                          <div className="text-[17px] font-bold text-[#1a3a5c] tracking-tight">
                            {w.start} – {w.end}
                          </div>
                          <div className="text-[13px] text-[#7a9ab8] mt-0.5">{w.condition}</div>
                          {selectedClothes && (
                            <div className="text-[13px] text-teal-700 mt-2 font-semibold bg-teal-50 px-2.5 py-1 rounded-md inline-block">
                              ✓ Crisp by {readyBy} <span className="font-normal opacity-80">({adjustedTime}h dry time)</span>
                            </div>
                          )}
                        </div>
                      </div>
                      <div className="flex flex-col items-end gap-2 shrink-0">
                        <div className={`flex items-center gap-1.5 rounded-xl px-3 py-1 text-[11px] font-extrabold tracking-wide ${colors.bg} ${colors.text}`}>
                          <span className={`w-1.5 h-1.5 rounded-full shrink-0 ${colors.dot}`} />
                          {qualityLabel(w.quality)}
                        </div>
                        <div className="text-[11px] text-[#7a9ab8] mt-1">
                          {w.temp}° · {w.humidity}% hum
                        </div>
                        <div className="text-[11px] text-[#3a6ea8] font-bold">{w.duration}h available</div>
                      </div>
                    </div>
                  );
                })
              )}
            </div>

            {/* Floating Filter Button Group */}
            <div className="fixed bottom-8 left-0 right-0 flex justify-center z-40 pointer-events-none md:static md:bottom-auto md:left-auto md:right-auto md:z-auto md:pt-4 md:pointer-events-auto px-4">
              <div className="flex items-center gap-2.5">
                <button
                  className="pointer-events-auto flex items-center justify-center gap-2 bg-white/90 backdrop-blur-xl border border-[#b4d2f0]/80 rounded-full px-8 py-3.5 text-[15px] font-bold text-[#3a6ea8] cursor-pointer whitespace-nowrap shadow-[0_12px_32px_rgba(100,160,220,0.35)] hover:scale-[1.02] active:scale-95 transition-all duration-200"
                  onClick={() => setShowPicker(true)}
                >
                  {selectedClothes ? (
                    <span>{selectedClothes.emoji} {selectedClothes.label}</span>
                  ) : (
                    <span>Pick your clothes</span>
                  )}
                </button>

                {selectedClothes && (
                  <button
                    className="pointer-events-auto flex items-center justify-center w-12 h-12 bg-white/90 backdrop-blur-xl border border-[#b4d2f0]/80 rounded-full text-[#7a9ab8] shadow-[0_12px_32px_rgba(100,160,220,0.35)] hover:scale-[1.02] hover:bg-red-50 hover:text-red-500 hover:border-red-200 active:scale-95 transition-all duration-200"
                    onClick={() => setSelectedClothes(null)}
                    aria-label="Clear filter"
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                      <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" />
                    </svg>
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Clothes Picker Modal (60vh) */}
      {showPicker && (
        <div className="fixed inset-0 bg-[#14325a]/40 backdrop-blur-sm flex items-end md:items-center justify-center z-50 p-0 md:p-4" onClick={() => setShowPicker(false)}>
          <div className="bg-gradient-to-b from-[#f0f8ff] to-white rounded-t-[32px] md:rounded-[32px] pt-3 w-full max-w-[440px] h-[60vh] md:h-auto md:max-h-[60vh] flex flex-col shadow-[0_-8px_40px_rgba(100,160,220,0.25)]" onClick={(e) => e.stopPropagation()}>
            
            {/* Sticky Header */}
            <div className="shrink-0 px-6">
              <div className="w-12 h-1.5 rounded-full bg-[#d0e4f4] mx-auto mb-5 md:hidden" />
              <div className="text-[22px] font-extrabold text-[#1a3a5c] mb-1 tracking-tight md:mt-4 text-left">
                Pick clothes to crisp
              </div>
              <div className="text-[14px] text-[#7a9ab8] mb-5 text-left leading-relaxed">
                We'll calculate the exact time needed for your fabric to get perfectly crisp.
              </div>
            </div>
            
            {/* Scrollable Content Area */}
            <div className="flex-1 overflow-y-auto px-6 pb-8">
              
              {selectedClothes && (
                <button
                  className="w-full mb-4 bg-white border-2 border-red-200 rounded-xl p-3 text-[14px] font-bold text-red-500 cursor-pointer hover:bg-red-50 transition-colors shrink-0 shadow-sm"
                  onClick={() => { setSelectedClothes(null); setShowPicker(false); }}
                >
                  Clear current selection
                </button>
              )}

              <div className="flex flex-col gap-3">
                {clothesTypes.map((c) => (
                  <button
                    key={c.id}
                    className={`border-2 rounded-[20px] p-4 flex items-center gap-4 text-left transition-all duration-200 ${
                      selectedClothes?.id === c.id
                        ? "bg-[#dbeeff]/90 border-blue-500 shadow-[0_0_0_4px_rgba(59,130,246,0.1)] scale-[1.02]"
                        : "bg-[#ebf8ff]/70 border-transparent hover:bg-[#dbeeff]/50"
                    }`}
                    onClick={() => {
                      setSelectedClothes(c);
                      setShowPicker(false);
                    }}
                  >
                    <div className="text-[38px] w-12 flex items-center justify-center shrink-0 leading-none pb-1">
                      {c.emoji}
                    </div>
                    <div className="flex-1">
                      <div className="text-[15px] font-bold text-[#1a3a5c] mb-0.5">{c.label}</div>
                      <div className="text-[12px] text-[#7a9ab8] leading-relaxed">{c.desc}</div>
                    </div>
                    <div className="text-[13px] font-bold text-[#3a6ea8] bg-blue-500/10 rounded-xl px-3 py-1.5 shrink-0">
                      ~{c.baseDryHours}h
                    </div>
                  </button>
                ))}
              </div>
            </div>

          </div>
        </div>
      )}

      {/* Window Detail Modal (60vh) */}
      {selectedWindow && (
        <div className="fixed inset-0 bg-[#14325a]/40 backdrop-blur-sm flex items-end md:items-center justify-center z-50 p-0 md:p-4" onClick={() => setSelectedWindow(null)}>
          <div className="bg-gradient-to-b from-[#f0f8ff] to-white rounded-t-[32px] md:rounded-[32px] pt-3 w-full max-w-[440px] h-[60vh] md:h-auto md:max-h-[60vh] flex flex-col shadow-[0_-8px_40px_rgba(100,160,220,0.25)]" onClick={(e) => e.stopPropagation()}>
            
            {/* Sticky Header/Handle */}
            <div className="shrink-0 px-6">
               <div className="w-12 h-1.5 rounded-full bg-[#d0e4f4] mx-auto mb-4 md:hidden" />
            </div>

            {/* Scrollable Content */}
            <div className="flex-1 overflow-y-auto px-6 pb-8">
              <div className="text-[48px] text-center mb-2 md:mt-2">{selectedWindow.icon}</div>
              <div className="text-[26px] font-extrabold text-[#1a3a5c] text-center tracking-tight">
                {selectedWindow.start} – {selectedWindow.end}
              </div>
              <div className="text-[15px] font-medium text-[#7a9ab8] text-center mb-6 mt-1">{selectedWindow.condition}</div>

              {selectedClothes ? (
                <div className="bg-gradient-to-br from-[#dbeeff] to-[#e8f4ff] rounded-[24px] p-6 mb-6 border border-[#b4d2f0]/50 shadow-sm">
                  <div className="text-[11px] font-extrabold text-[#3a6ea8] uppercase tracking-wider mb-3">Your Crisp Plan</div>
                  <div className="text-[17px] text-[#1a3a5c] leading-relaxed mb-2">
                    Hang your <strong>{selectedClothes.label.toLowerCase()}</strong> at{" "}
                    <strong>{selectedWindow.start}</strong>
                  </div>
                  <div className="text-[20px] font-extrabold text-teal-700 mb-3">
                    → Crisp by{" "}
                    <strong>
                      {addHours(
                        selectedWindow.start,
                        getAdjustedDryTime(selectedClothes.baseDryHours, selectedWindow)
                      )}
                    </strong>
                  </div>
                  <div className="text-[12px] text-[#5a7a9a] leading-relaxed bg-white/50 p-3 rounded-xl border border-white">
                    Estimated {getAdjustedDryTime(selectedClothes.baseDryHours, selectedWindow)}h based on{" "}
                    {selectedWindow.temp}°C, {selectedWindow.humidity}% humidity
                  </div>
                </div>
              ) : (
                <div className="bg-gradient-to-br from-[#dbeeff] to-[#e8f4ff] rounded-[24px] p-6 mb-6 border border-[#b4d2f0]/50">
                  <div className="text-[11px] font-extrabold text-[#3a6ea8] uppercase tracking-wider mb-2">Select clothes type</div>
                  <div className="text-[15px] text-[#1a3a5c] leading-relaxed mb-2">
                    Pick a clothes type to see your exact crisping plan
                  </div>
                  <button
                    className="bg-[#3b82f6] text-white border-none rounded-[14px] px-5 py-3 text-[14px] font-bold cursor-pointer mt-3 w-full hover:bg-blue-600 transition-colors shadow-md"
                    onClick={() => { setSelectedWindow(null); setShowPicker(true); }}
                  >
                    Choose clothes type →
                  </button>
                </div>
              )}

              <div className="flex justify-around bg-[#ebf8ff]/80 rounded-[20px] p-5 border border-[#c8e6ff]/40">
                {[
                  { val: `${selectedWindow.temp}°C`, label: "Temp" },
                  { val: `${selectedWindow.humidity}%`, label: "Humidity" },
                  { val: `${selectedWindow.duration}h`, label: "Available" },
                ].map((s) => (
                  <div key={s.label} className="text-center">
                    <div className="text-[18px] font-bold text-[#1a3a5c]">{s.val}</div>
                    <div className="text-[11px] text-[#7a9ab8] uppercase tracking-wider font-semibold mt-1">{s.label}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}