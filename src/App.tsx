import { useState } from "react";

export default function PerformanceLongevityApp() {
  const [view, setView] = useState("dashboard");
  const [selectedPlayer, setSelectedPlayer] = useState(null);
  const [shortlist, setShortlist] = useState([
    { name: "Patrik Svensson", pos: "RB", age: 31, longevity: 77, fit: "High" },
    { name: "Kristoffer Holm", pos: "CM", age: 31, longevity: 76, fit: "High" },
    { name: "Tobias Møller", pos: "FW", age: 31, longevity: 74, fit: "High" },
  ]);
  const [finderPreset, setFinderPreset] = useState(null);

  const navItems = [
    { id: "dashboard", label: "Dashboard" },
    { id: "matrix", label: "Matrix" },
    { id: "players", label: "Players" },
    { id: "shortlist", label: "Shortlist" },
    { id: "method", label: "Method" },
  ];

  return (
    <div className="min-h-screen bg-zinc-900 text-zinc-100 font-mono text-sm flex flex-col">
      {/* Top Bar */}
      <div className="border-b border-zinc-700 px-3 py-2 text-xs flex justify-between">
        <div>GAIS · Allsvenskan</div>
        <div>Longevity v0.9</div>
      </div>

      {/* Main Content */}
      <div className="flex-1 overflow-y-auto p-3">
        {view === "dashboard" && (
          <DashboardView
            onSelectRecommendation={(preset) => {
              setFinderPreset(preset);
              setView("players");
            }}
          />
        )}
        {view === "matrix" && <MatrixView />}
        {view === "players" && (
          <PlayerFinderView
            preset={finderPreset}
            shortlist={shortlist}
            onToggleShortlist={(p) => {
              setShortlist((prev) =>
                prev.find((x) => x.name === p.name)
                  ? prev.filter((x) => x.name !== p.name)
                  : [...prev, p]
              );
            }}
            onSelectPlayer={(p) => {
              setSelectedPlayer(p);
              setView("player");
            }}
          />
        )}

        {view === "player" && selectedPlayer && <PlayerProfileView player={selectedPlayer} onBack={() => setView("players")} />}
        {view === "shortlist" && (
          <ShortlistView
            shortlist={shortlist}
            onSelectPlayer={(p) => {
              setSelectedPlayer(p);
              setView("player");
            }}
          />
        )}

        {view === "method" && <MethodView />}
      </div>

      {/* Bottom Navigation */}
      <div className="border-t border-zinc-700 flex justify-around text-xs">
        {navItems.map((item) => (
          <button
            key={item.id}
            onClick={() => setView(item.id)}
            className={`flex-1 py-2 ${view === item.id ? "bg-zinc-800 text-emerald-400" : "text-zinc-400"}`}
          >
            {item.label}
          </button>
        ))}
      </div>
    </div>
  );
};

function DashboardView() {
  const squadOverview = [
    { label: "Goalkeepers", value: 82 },
    { label: "Defenders", value: 70 },
    { label: "Midfielders", value: 78 },
    { label: "Forwards", value: 66 },
  ];

  const riskAlerts = [
    "2 defenders above load threshold",
    "Limited depth at fullback",
  ];

  const recommendations = [
    "Rotation-safe RB (27–31)",
    "High-availability CM",
    "Low-risk squad forward",
  ];

  return (
    <div>
      <div className="mb-3 text-emerald-400">GAIS · Dashboard</div>

      {/* Position Groups */}
      <div className="border border-zinc-700 p-2 mb-3">
        <div className="text-zinc-300 mb-2">Squad Longevity by Position</div>
        {squadOverview.map((g, i) => (
          <div key={i} className="mb-2">
            <div className="flex justify-between text-xs">
              <span>{g.label}</span>
              <span>{g.value}</span>
            </div>
            <div className="h-2 bg-zinc-800">
              <div className="h-2 bg-emerald-500" style={{ width: `${g.value}%` }} />
            </div>
          </div>
        ))}
      </div>

      {/* Risk Alerts */}
      <div className="border border-zinc-700 p-2 mb-3">
        <div className="text-zinc-300 mb-1">Risk Alerts</div>
        <ul className="text-zinc-400 list-disc list-inside text-xs">
          {riskAlerts.map((r, i) => (
            <li key={i}>{r}</li>
          ))}
        </ul>
      </div>

      {/* Recommendations */}
      <div className="border border-zinc-700 p-2">
        <div className="text-zinc-300 mb-1">Recommended Profiles</div>
        <ul className="text-zinc-400 list-disc list-inside text-xs">
          {recommendations.map((rec, i) => (
            <li key={i}>{rec}</li>
          ))}
        </ul>
      </div>
    </div>
  );
}

function ShortlistView({ shortlist, onSelectPlayer }) {
  const maxReached = shortlist.length >= 5;

  return (
    <div>
      <div className="mb-2 text-emerald-400">Shortlist · Comparison</div>

      {shortlist.length === 0 && (
        <div className="text-zinc-400 text-xs">
          No players added yet. Add players from Player Finder to compare.
        </div>
      )}

      {shortlist.length > 0 && (
        <div className="mb-2 text-zinc-500 text-xs">
          {shortlist.length} / 5 players · Focused decision set
        </div>
      )}

      {shortlist.map((p, i) => (
        <div
          key={i}
          onClick={() => onSelectPlayer(p)}
          className="border border-zinc-700 p-2 mb-2 cursor-pointer hover:bg-zinc-800 text-xs"
        >
          <div className="flex justify-between items-center mb-1">
            <div className="text-zinc-200">{p.name}</div>
            <div className={
              p.fit === "High"
                ? "text-emerald-400"
                : p.fit === "Med"
                ? "text-yellow-400"
                : "text-zinc-500"
            }>
              {p.fit === "High" && "LOW RISK"}
              {p.fit === "Med" && "LOAD WATCH"}
              {p.fit === "Low" && "RISK"}
            </div>
          </div>

          <div className="text-zinc-400 mb-1">
            {p.pos} · Age {p.age}
          </div>

          <div className="grid grid-cols-3 gap-2 text-center">
            <div>
              <div className="text-zinc-500">Longevity</div>
              <div className="text-emerald-300">{p.longevity}</div>
            </div>
            <div>
              <div className="text-zinc-500">Availability</div>
              <div className="text-zinc-200">~80</div>
            </div>
            <div>
              <div className="text-zinc-500">Injury</div>
              <div className="text-zinc-200">Low</div>
            </div>
          </div>
        </div>
      ))}

      {maxReached && (
        <div className="mt-2 text-zinc-500 text-xs">
          Shortlist is full. Remove a player to add another.
        </div>
      )}

      {shortlist.length > 0 && (
        <div className="mt-3 text-zinc-400 text-xs">
          These players are suitable for further scouting or contract discussion
          based on performance longevity.
        </div>
      )}
    </div>
  );
}

function PlayerFinderView({ onSelectPlayer }) {
  const allPlayers = [
    // Central Midfielders
    { name: "Erik Johansson", pos: "CM", age: 28, longevity: 78, fit: "High" },
    { name: "Kristoffer Holm", pos: "CM", age: 31, longevity: 76, fit: "High" },
    { name: "Simon Dahl", pos: "CM", age: 27, longevity: 73, fit: "Med" },
    { name: "Jonas Ekström", pos: "CM", age: 32, longevity: 76, fit: "High" },
    { name: "Mikko Laine", pos: "CM", age: 25, longevity: 69, fit: "Low" },

    // Fullbacks
    { name: "Mads Nielsen", pos: "RB", age: 30, longevity: 74, fit: "High" },
    { name: "Rasmus Pedersen", pos: "RB", age: 29, longevity: 73, fit: "High" },
    { name: "Patrik Svensson", pos: "RB", age: 31, longevity: 77, fit: "High" },
    { name: "Anders Karlsson", pos: "LB", age: 27, longevity: 71, fit: "Med" },
    { name: "Lukas Niemi", pos: "LB", age: 30, longevity: 75, fit: "High" },

    // Centre Backs
    { name: "Henrik Søndergaard", pos: "CB", age: 32, longevity: 75, fit: "High" },
    { name: "Alexander Haug", pos: "CB", age: 29, longevity: 74, fit: "High" },
    { name: "Jonas Berg", pos: "CB", age: 26, longevity: 72, fit: "Med" },
    { name: "Mikael Torp", pos: "CB", age: 28, longevity: 71, fit: "Med" },

    // Forwards
    { name: "Jesper Nilsson", pos: "FW", age: 30, longevity: 72, fit: "Med" },
    { name: "Oskar Lind", pos: "FW", age: 29, longevity: 70, fit: "Med" },
    { name: "Emil Karlberg", pos: "FW", age: 28, longevity: 71, fit: "Med" },
    { name: "Tobias Møller", pos: "FW", age: 31, longevity: 74, fit: "High" },

    // Goalkeepers
    { name: "Johan Persson", pos: "GK", age: 33, longevity: 79, fit: "High" },
    { name: "Andreas Lund", pos: "GK", age: 29, longevity: 73, fit: "Med" },
  ];

  const [minLongevity, setMinLongevity] = useState(70);
  const [position, setPosition] = useState("All");

  const players = allPlayers.filter((p) => {
    return (
      p.longevity >= minLongevity &&
      (position === "All" || p.pos === position)
    );
  });

  return (
    <div>
      <div className="mb-2 text-emerald-400">Player Finder · GAIS Template</div>

      {/* Filters */}
      <div className="border border-zinc-700 p-2 mb-3 text-xs">
        <div className="mb-2 text-zinc-300">Filters</div>
        <div className="flex gap-2 mb-2">
          <label className="flex-1">
            <div className="text-zinc-400">Min Longevity</div>
            <input
              type="range"
              min={60}
              max={85}
              value={minLongevity}
              onChange={(e) => setMinLongevity(Number(e.target.value))}
              className="w-full"
            />
            <div className="text-zinc-500">{minLongevity}+</div>
          </label>

          <label className="flex-1">
            <div className="text-zinc-400">Position</div>
            <select
              value={position}
              onChange={(e) => setPosition(e.target.value)}
              className="w-full bg-zinc-800 border border-zinc-700"
            >
              <option>All</option>
              <option>CB</option>
              <option>RB</option>
              <option>LB</option>
              <option>CM</option>
              <option>FW</option>
            </select>
          </label>
        </div>
      </div>

      {/* Results */}
      <table className="w-full border border-zinc-700 border-collapse text-xs">
        <thead className="bg-zinc-800 sticky top-0">
          <tr>
            <th className="border border-zinc-700 px-1 py-1 text-left">Name</th>
            <th className="border border-zinc-700 px-1">Pos</th>
            <th className="border border-zinc-700 px-1">Age</th>
            <th className="border border-zinc-700 px-1">Lng</th>
            <th className="border border-zinc-700 px-1">Fit</th>
          </tr>
        </thead>
        <tbody>
          {players.map((p, i) => (
            <tr key={i} className="hover:bg-zinc-800 cursor-pointer" onClick={() => onSelectPlayer(p)}>
              <td className="border border-zinc-700 px-1 py-1">{p.name}</td>
              <td className="border border-zinc-700 px-1 text-center">{p.pos}</td>
              <td className="border border-zinc-700 px-1 text-center">{p.age}</td>
              <td className="border border-zinc-700 px-1 text-center text-emerald-300">{p.longevity}</td>
              <td className={`border border-zinc-700 px-1 text-center ${p.fit === "High" ? "text-emerald-400" : p.fit === "Med" ? "text-yellow-400" : "text-zinc-500"}`}>
                {p.fit}
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <div className="mt-2 text-zinc-500 text-xs">
        Showing {players.length} of {allPlayers.length} players
      </div>
    </div>
  );
}

function PlayerProfileView({ player, onBack }) {
  const usageHistory = [
    { season: "2022", minutes: 2680, starts: 30 },
    { season: "2023", minutes: 2550, starts: 28 },
    { season: "2024", minutes: 2620, starts: 29 },
  ];

  const riskFlags = [
    "Minor load spike risk",
    "Age curve approaching peak",
  ];

  return (
    <div>
      <button onClick={onBack} className="text-xs text-zinc-400 mb-2">← Back to Players</button>

      <div className="mb-2 text-emerald-400">{player.name}</div>
      <div className="text-xs text-zinc-400 mb-3">
        {player.pos} · Age {player.age} · GAIS Fit:{" "}
        <span className={player.fit === "High" ? "text-emerald-400" : "text-yellow-400"}>
          {player.fit}
        </span>
      </div>

      {/* Longevity Summary */}
      <div className="border border-zinc-700 p-2 mb-3">
        <div className="text-zinc-300 mb-1">Longevity Summary</div>
        <ul className="text-zinc-400 list-disc list-inside text-xs">
          <li>High availability across last 3 seasons</li>
          <li>Low injury recurrence</li>
          <li>Stable role usage</li>
        </ul>
      </div>

      {/* Key Metrics with Bars */}
      <div className="border border-zinc-700 p-2 mb-3">
        <div className="text-zinc-300 mb-2">Key Metrics</div>
        <MetricBar label="Longevity Score" value={player.longevity} />
        <MetricBar label="Availability Index" value={80} />
        <MetricBar label="Injury Risk" value={30} invert />
      </div>

      {/* Usage History */}
      <div className="border border-zinc-700 p-2 mb-3">
        <div className="text-zinc-300 mb-1">Usage History</div>
        <table className="w-full text-xs border border-zinc-700 border-collapse">
          <thead className="bg-zinc-800">
            <tr>
              <th className="border border-zinc-700 px-1 py-1 text-left">Season</th>
              <th className="border border-zinc-700 px-1">Minutes</th>
              <th className="border border-zinc-700 px-1">Starts</th>
            </tr>
          </thead>
          <tbody>
            {usageHistory.map((u, i) => (
              <tr key={i} className="hover:bg-zinc-800">
                <td className="border border-zinc-700 px-1 py-1">{u.season}</td>
                <td className="border border-zinc-700 px-1 py-1 text-center">{u.minutes}</td>
                <td className="border border-zinc-700 px-1 py-1 text-center">{u.starts}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Risk Flags */}
      <div className="border border-zinc-700 p-2 mb-3">
        <div className="text-zinc-300 mb-1">Risk Flags</div>
        <ul className="text-zinc-400 list-disc list-inside text-xs">
          {riskFlags.map((r, i) => (
            <li key={i}>{r}</li>
          ))}
        </ul>
      </div>

      {/* Scout Note */}
      <div className="border border-zinc-700 p-2">
        <div className="text-zinc-300 mb-1">Scout Note</div>
        <div className="text-zinc-400 text-xs">
          Reliable squad player profile. Suitable for long-term integration rather than resale-driven strategy.
        </div>
      </div>
    </div>
  );
}

function MetricBar({ label, value, invert = false }) {
  const displayValue = invert ? 100 - value : value;
  return (
    <div className="mb-2">
      <div className="flex justify-between text-xs">
        <span>{label}</span>
        <span>{value}</span>
      </div>
      <div className="h-2 bg-zinc-800">
        <div
          className="h-2 bg-emerald-500"
          style={{ width: `${displayValue}%` }}
        />
      </div>
    </div>
  );
}

function MatrixView() {
  const sections = [
    {
      title: "Availability & Minutes",
      rows: [
        ["Minutes Reliability", 79],
        ["Match Availability", 81],
        ["Start Rate", 76],
        ["Rotation Tolerance", 70],
      ],
    },
    {
      title: "Injury & Recovery",
      rows: [
        ["Injury Days / Season", 74],
        ["Re-injury Rate", 77],
        ["Recovery Speed", 72],
        ["Soft Tissue Risk", 69],
      ],
    },
    {
      title: "Longevity & Retention",
      rows: [
        ["Tenure Index", 75],
        ["Contract Stability", 78],
        ["Transfer Probability", 71],
        ["Role Stickiness", 74],
      ],
    },
  ];

  const [openSection, setOpenSection] = useState(0);

  return (
    <div>
      <div className="mb-2 text-emerald-400">Performance Longevity Matrix · GAIS</div>

      {sections.map((section, idx) => (
        <div key={idx} className="mb-3 border border-zinc-700">
          <button
            onClick={() => setOpenSection(openSection === idx ? -1 : idx)}
            className="w-full flex justify-between px-2 py-1 bg-zinc-800 text-xs"
          >
            <span>{section.title}</span>
            <span>{openSection === idx ? "–" : "+"}</span>
          </button>

          {openSection === idx && (
            <table className="w-full border-t border-zinc-700 text-xs">
              <tbody>
                {section.rows.map((r, i) => (
                  <tr key={i} className="hover:bg-zinc-800">
                    <td className="border-b border-zinc-700 px-2 py-1 text-left">{r[0]}</td>
                    <td className="border-b border-zinc-700 px-2 py-1 text-center text-emerald-300">{r[1]}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      ))}

      <div className="text-xs text-zinc-400">
        Total Performance Longevity Score: <span className="text-emerald-400">72</span>
      </div>
    </div>
  );
}

function MethodView() {
  return (
    <div>
      <div className="mb-3 text-emerald-400">Performance Longevity · Method</div>

      <div className="border border-zinc-700 p-3 mb-3 text-xs">
        <div className="text-zinc-300 mb-1">What this is</div>
        <div className="text-zinc-400">
          Performance Longevity focuses on players who stay available, maintain
          stable roles, and contribute consistently over multiple seasons.
        </div>
      </div>

      <div className="border border-zinc-700 p-3 mb-3 text-xs">
        <div className="text-zinc-300 mb-1">What this is not</div>
        <ul className="text-zinc-400 list-disc list-inside">
          <li>Not a potential or resale model</li>
          <li>Not youth or upside scouting</li>
          <li>Not single-season performance ranking</li>
        </ul>
      </div>

      <div className="border border-zinc-700 p-3 mb-3 text-xs">
        <div className="text-zinc-300 mb-2">The three pillars</div>
        <ul className="text-zinc-400 list-disc list-inside">
          <li><span className="text-zinc-200">Availability</span> – players who play week after week</li>
          <li><span className="text-zinc-200">Stability</span> – consistent roles, low variance</li>
          <li><span className="text-zinc-200">Longevity</span> – squad value over multiple seasons</li>
        </ul>
      </div>

      <div className="border border-zinc-700 p-3 text-xs">
        <div className="text-zinc-300 mb-1">How to use this</div>
        <ul className="text-zinc-400 list-disc list-inside">
          <li>Start with the Dashboard to identify squad risk</li>
          <li>Use the Matrix to understand structural issues</li>
          <li>Find replacement profiles in Player Finder</li>
          <li>Use Shortlist to support scouting and contract decisions</li>
        </ul>
      </div>
    </div>
  );
}

function Placeholder({ title }) {
  return (
    <div className="border border-zinc-700 p-3 text-zinc-400">
      {title} · Coming soon
    </div>
  );
}
