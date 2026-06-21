// TripPlanner.jsx - Using Grok API
import { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";

const BUDGET_OPTIONS = [
  { val: "budget", icon: "💰", name: "Budget", desc: "Keep costs low" },
  { val: "moderate", icon: "💳", name: "Moderate", desc: "Average spend" },
  { val: "luxury", icon: "💎", name: "Luxury", desc: "No limits" },
];

const GROUP_OPTIONS = [
  { val: "solo", icon: "🧳", name: "Solo", desc: "Just me" },
  { val: "couple", icon: "❤️", name: "Couple", desc: "Two travelers" },
  { val: "family", icon: "🏠", name: "Family", desc: "Kids included" },
  { val: "friends", icon: "👥", name: "Friends", desc: "Group adventure" },
];

const labelStyle = {
  display: "block",
  fontSize: 13,
  fontWeight: 600,
  color: "#333",
  marginBottom: 8,
};

const inputStyle = {
  width: "100%",
  padding: "10px 14px",
  fontSize: 14,
  border: "1px solid #d0d0d0",
  borderRadius: 10,
  outline: "none",
  background: "#fff",
  color: "#111",
};

function SelectCard({ option, selected, onSelect }) {
  return (
    <button
      onClick={() => onSelect(option.val)}
      style={{
        border: selected ? "1.5px solid #185FA5" : "1px solid #d0d0d0",
        borderRadius: 12,
        padding: "14px 12px",
        background: selected ? "#E6F1FB" : "#fff",
        cursor: "pointer",
        textAlign: "left",
        transition: "all 0.15s",
        flex: "1 1 120px",
      }}
    >
      <div style={{ fontSize: 22, marginBottom: 6 }}>{option.icon}</div>
      <div style={{ fontSize: 14, fontWeight: 600, color: selected ? "#185FA5" : "#111" }}>
        {option.name}
      </div>
      <div style={{ fontSize: 12, color: "#666", marginTop: 2 }}>{option.desc}</div>
    </button>
  );
}

// ====================== IMAGE HELPERS ======================
const getValidImageUrl = (url) => {
  if (!url) return getFallbackImage("");

  // Block all broken domains
  const badDomains = [
    'goa-restaurants.com',
    'goa-beach-shacks.com',
    'goa-adventure.com',
    'goa-hotels.com',
    'goa-cruise.com'
  ];

  if (badDomains.some(domain => url.includes(domain))) {
    return getFallbackImage(url);
  }

  return url;
};

const getFallbackImage = (activityName = "") => {
  const name = activityName.toLowerCase();

  if (name.includes("restaurant") || name.includes("food") || name.includes("dinner") || name.includes("lunch")) {
    return "https://picsum.photos/id/1015/400/300";
  }
  if (name.includes("beach") || name.includes("shack") || name.includes("palolem") || name.includes("calangute")) {
    return "https://picsum.photos/id/133/400/300";
  }
  if (name.includes("kayak") || name.includes("adventure") || name.includes("parasail") || name.includes("water")) {
    return "https://picsum.photos/id/1018/400/300";
  }
  if (name.includes("hotel") || name.includes("stay") || name.includes("resort") || name.includes("breakfast")) {
    return "https://picsum.photos/id/1074/400/300";
  }
  if (name.includes("cruise") || name.includes("boat") || name.includes("river")) {
    return "https://picsum.photos/id/1016/400/300";
  }
  if (name.includes("temple") || name.includes("church")) {
    return "https://picsum.photos/id/1020/400/300";
  }

  // Default
  return "https://picsum.photos/id/1015/400/300";
};

// Suppress annoying DevTools warning
if (process.env.NODE_ENV === 'development') {
  const originalConsoleError = console.error;
  console.error = (...args) => {
    if (typeof args[0] === 'string' && 
        args[0].includes('A listener indicated an asynchronous response')) {
      return;
    }
    originalConsoleError.apply(console, args);
  };
}

export default function TripPlanner() {
  const navigate = useNavigate();

  const [dest, setDest] = useState("");
  const [days, setDays] = useState("");
  const [budget, setBudget] = useState(null);
  const [group, setGroup] = useState(null);
  const [itinerary, setItinerary] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [resultTitle, setResultTitle] = useState("");

  const [searchQuery, setSearchQuery] = useState("");
  const [suggestions, setSuggestions] = useState([]);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [isSearching, setIsSearching] = useState(false);
  const searchTimeout = useRef(null);
  const dropdownRef = useRef(null);

  const searchLocation = async (query) => {
    if (!query || query.length < 2) { 
      setSuggestions([]); 
      return; 
    }
    setIsSearching(true);
    try {
      const response = await fetch(
        `https://nominatim.openstreetmap.org/search?q=${encodeURIComponent(query)}&format=jsonv2&addressdetails=1&limit=5`
      );
      if (!response.ok) throw new Error("Search failed");
      const data = await response.json();
      setSuggestions(data);
      setShowSuggestions(true);
    } catch (err) {
      console.error("Location search error:", err);
      setSuggestions([]);
    } finally {
      setIsSearching(false);
    }
  };

  useEffect(() => {
    clearTimeout(searchTimeout.current);
    searchTimeout.current = setTimeout(() => searchLocation(searchQuery), 300);
    return () => clearTimeout(searchTimeout.current);
  }, [searchQuery]);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target))
        setShowSuggestions(false);
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleLocationSelect = (location) => {
    const displayName = location.display_name || location.name;
    setDest(displayName);
    setSearchQuery(displayName);
    setShowSuggestions(false);
    setSuggestions([]);
  };

  async function generate() {
    setError("");
    setItinerary(null);

    if (!dest.trim()) return setError("Please enter a destination.");
    if (!days || Number(days) < 1 || Number(days) > 30) {
      return setError("Please enter a number of days between 1 and 30.");
    }
    if (!budget) return setError("Please select a budget level.");
    if (!group) return setError("Please select who you're traveling with.");

    setLoading(true);
    setResultTitle(`${days}-day itinerary · ${dest}`);

    const PROMPT = `
Generate a travel plan for:

Location: ${dest}
Duration: ${days} days
Traveler Type: ${group}
Budget: ${budget}

Return the response strictly as a single valid JSON object with camelCase keys.

Structure:
{
  "tripNote": "",
  "hotelOptions": [ { "hotelName": "", "hotelAddress": "", "priceRange": "", "imageUrl": "", "rating": "", "description": "", "coordinates": { "latitude": 0, "longitude": 0 } } ],
  "itinerary": [ { "dayNumber": 1, "theme": "", "activities": [ { "activityName": "", "description": "", "imageUrl": "", "ticketPrice": "", "timeRange": "", "timeToTravel": "", "coordinates": { "latitude": 0, "longitude": 0 } } ] } ]
}

Requirements: At least 3 hotels, realistic coordinates, real places, multiple activities per day, ONLY valid JSON, no markdown.
`;

    try {
      const response = await fetch('http://localhost:3001/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: PROMPT })
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || data.error || "Failed to generate itinerary");
      }

      const tripData = JSON.parse(data.reply);

      localStorage.setItem(
        "tripData",
        JSON.stringify({
          title: `${days}-day itinerary · ${dest}`,
          data: tripData,
        })
      );

      setItinerary(tripData);
      navigate("/trip-result");

    } catch (err) {
      console.error(err);
      setError(err.message || "Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "linear-gradient(135deg, #e8f4e8 0%, #d6eaf8 100%)",
        display: "flex",
        alignItems: "flex-start",
        justifyContent: "center",
        padding: "40px 16px",
        fontFamily: "system-ui, -apple-system, sans-serif",
      }}
    >
      <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>

      <div
        style={{
          width: "100%",
          maxWidth: 640,
          background: "rgba(255,255,255,0.92)",
          borderRadius: 20,
          boxShadow: "0 4px 40px rgba(0,0,0,0.10)",
          padding: "36px 32px",
        }}
      >
        <div style={{ marginBottom: 28 }}>
          <h1 style={{ fontSize: 26, fontWeight: 700, color: "#0a2540", marginBottom: 6 }}>
            ✈️ AI Trip Planner
          </h1>
          <p style={{ fontSize: 14, color: "#555" }}>
            Tell us your preferences and get a personalized itinerary instantly.
          </p>
        </div>

        {/* Destination */}
        <div style={{ marginBottom: 20, position: "relative" }} ref={dropdownRef}>
          <label style={labelStyle}>Destination</label>
          <input
            value={searchQuery}
            onChange={(e) => { setSearchQuery(e.target.value); setDest(e.target.value); }}
            onFocus={() => searchQuery.length >= 2 && setShowSuggestions(true)}
            placeholder="e.g. Tokyo, Japan"
            style={{ ...inputStyle, boxSizing: "border-box" }}
          />

          {showSuggestions && suggestions.length > 0 && (
            <div
              style={{
                position: "absolute", top: "100%", left: 0, right: 0,
                background: "white", border: "1px solid #d0d0d0", borderRadius: 8,
                maxHeight: 300, overflowY: "auto", zIndex: 1000,
                boxShadow: "0 4px 12px rgba(0,0,0,0.1)", marginTop: 4,
              }}
            >
              {suggestions.map((loc, idx) => (
                <div
                  key={idx}
                  onClick={() => handleLocationSelect(loc)}
                  style={{ padding: "10px 14px", cursor: "pointer", borderBottom: "1px solid #f0f0f0", fontSize: 14 }}
                  onMouseEnter={(e) => (e.currentTarget.style.background = "#f5f5f5")}
                  onMouseLeave={(e) => (e.currentTarget.style.background = "white")}
                >
                  <div style={{ fontWeight: 500 }}>{loc.name}</div>
                  <div style={{ fontSize: 12, color: "#666" }}>
                    {loc.display_name?.split(",").slice(1).join(",").trim()}
                  </div>
                </div>
              ))}
            </div>
          )}
          {isSearching && <div style={{ fontSize: 12, color: "#666", marginTop: 4 }}>Searching...</div>}
        </div>

        {/* Number of Days */}
        <div style={{ marginBottom: 20 }}>
          <label style={labelStyle}>Number of days</label>
          <input
            type="number" min="1" max="30" value={days}
            onChange={(e) => setDays(e.target.value)}
            placeholder="e.g. 5"
            style={{ ...inputStyle, maxWidth: 160, boxSizing: "border-box" }}
          />
        </div>

        {/* Budget */}
        <div style={{ marginBottom: 20 }}>
          <label style={labelStyle}>Budget</label>
          <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
            {BUDGET_OPTIONS.map((opt) => (
              <SelectCard key={opt.val} option={opt} selected={budget === opt.val} onSelect={setBudget} />
            ))}
          </div>
        </div>

        {/* Traveling With */}
        <div style={{ marginBottom: 24 }}>
          <label style={labelStyle}>Traveling with</label>
          <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
            {GROUP_OPTIONS.map((opt) => (
              <SelectCard key={opt.val} option={opt} selected={group === opt.val} onSelect={setGroup} />
            ))}
          </div>
        </div>

        {/* Error */}
        {error && (
          <p style={{ color: "#c0392b", fontSize: 13, marginBottom: 12, background: "#fde8e8", padding: "10px", borderRadius: 6 }}>
            ❌ {error}
          </p>
        )}

        {/* Generate Button */}
        <button
          onClick={generate}
          disabled={loading}
          style={{
            width: "100%", padding: "14px", fontSize: 15, fontWeight: 600,
            borderRadius: 10, border: "none",
            background: loading ? "#aac4e0" : "#185FA5",
            color: "#fff", cursor: loading ? "not-allowed" : "pointer",
            display: "flex", alignItems: "center", justifyContent: "center",
            gap: 8, transition: "background 0.15s",
          }}
        >
          {loading ? (
            <>
              <span style={{
                width: 16, height: 16,
                border: "2px solid rgba(255,255,255,0.3)", borderTopColor: "#fff",
                borderRadius: "50%", display: "inline-block",
                animation: "spin 0.7s linear infinite",
              }} />
              Planning your trip…
            </>
          ) : "✨ Generate my itinerary"}
        </button>

        {/* Results Preview */}
        {(itinerary || loading) && (
          <div style={{ marginTop: 28, border: "1px solid #d0dce8", borderRadius: 14, overflow: "hidden" }}>
            <div style={{ padding: "12px 18px", background: "#f0f6fb", borderBottom: "1px solid #d0dce8", fontWeight: 600, fontSize: 14, color: "#185FA5" }}>
              📅 {resultTitle}
            </div>

            <div style={{ padding: "24px 20px", background: "#fff", lineHeight: 1.7 }}>
              {loading ? (
                <p>Generating your personalized itinerary...</p>
              ) : (
                <>
                  {itinerary?.itinerary && itinerary.itinerary.length > 0 && (
                    <div>
                      <h3 style={{ marginBottom: 20, color: "#0a2540", fontSize: 18 }}>
                        🗓️ Day-wise Itinerary
                      </h3>

                      {itinerary.itinerary.map((day, dayIndex) => (
                        <div key={dayIndex} style={{ marginBottom: 32 }}>
                          <div style={{
                            fontSize: 18,
                            fontWeight: 700,
                            color: "#185FA5",
                            marginBottom: 12,
                            borderBottom: "2px solid #e0e7f5",
                            paddingBottom: 8,
                          }}>
                            Day {day.dayNumber} — {day.theme}
                          </div>

                          <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
                            {day.activities.map((activity, actIdx) => (
                              <div key={actIdx} style={{
                                display: "flex",
                                gap: 16,
                                padding: "16px",
                                border: "1px solid #f0f0f0",
                                borderRadius: 12,
                                background: "#fff",
                              }}>
                                <div style={{
                                  flexShrink: 0,
                                  width: 80,
                                  height: 60,
                                  borderRadius: 8,
                                  overflow: "hidden",
                                  background: "#eee",
                                }}>
                                  {activity.imageUrl ? (
                                    <img
                                      src={getValidImageUrl(activity.imageUrl)}
                                      alt={activity.activityName}
                                      style={{
                                        width: "100%",
                                        height: "100%",
                                        objectFit: "cover",
                                      }}
                                      onError={(e) => {
                                        e.target.onerror = null;
                                        e.target.src = getFallbackImage(activity.activityName);
                                      }}
                                    />
                                  ) : (
                                    <div style={{
                                      width: "100%",
                                      height: "100%",
                                      display: "flex",
                                      alignItems: "center",
                                      justifyContent: "center",
                                      fontSize: 24,
                                    }}>
                                      📍
                                    </div>
                                  )}
                                </div>

                                <div style={{ flex: 1 }}>
                                  <div style={{
                                    fontWeight: 600,
                                    fontSize: 16,
                                    marginBottom: 4,
                                  }}>
                                    {activity.activityName}
                                  </div>

                                  <div style={{
                                    fontSize: 13,
                                    color: "#666",
                                    marginBottom: 6,
                                  }}>
                                    {activity.timeRange} • {activity.timeToTravel}
                                  </div>

                                  <div style={{
                                    color: "#333",
                                    fontSize: 14,
                                    lineHeight: 1.6,
                                  }}>
                                    {activity.description}
                                  </div>

                                  {activity.ticketPrice && (
                                    <div style={{
                                      marginTop: 8,
                                      fontWeight: 500,
                                      color: "#185FA5",
                                    }}>
                                      Ticket: {activity.ticketPrice}
                                    </div>
                                  )}
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}