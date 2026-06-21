// import { useState, useEffect } from "react";
// import { useLocation } from "react-router-dom";
// import "./TripResult.css";

// export default function TripResult() {
//   const location = useLocation();
  
//   const [tripData, setTripData] = useState(null);
//   const [loading, setLoading] = useState(true);
//   const [copied, setCopied] = useState(false);

//   useEffect(() => {
//     let data = location.state;
    
//     if (!data) {
//       const savedTrip = localStorage.getItem("current_trip");
//       if (savedTrip) {
//         try {
//           data = JSON.parse(savedTrip);
//         } catch (e) {
//           console.error("Error parsing trip data:", e);
//         }
//       }
//     }
    
//     if (data) {
//       setTripData(data);
//     }
    
//     setLoading(false);
//   }, [location.state]);

//   if (loading) {
//     return (
//       <div className="results-section">
//         <div className="results-content">
//           <div className="loading-container">
//             <span className="spinner" />
//             Loading your itinerary...
//           </div>
//         </div>
//       </div>
//     );
//   }

//   if (!tripData || !tripData.itinerary) {
//     return (
//       <div className="results-section">
//         <div className="results-content">
//           <div className="error-container">
//             <h2>No itinerary found</h2>
//             <p>Please generate a trip plan first.</p>
//             <button 
//               onClick={() => window.location.href = "/"}
//               className="error-btn"
//             >
//               Go to Trip Planner
//             </button>
//           </div>
//         </div>
//       </div>
//     );
//   }

//   const { itinerary, resultTitle, destination, days, budget, group } = tripData;

//   const handleCopy = () => {
//     navigator.clipboard.writeText(itinerary);
//     setCopied(true);
//     setTimeout(() => setCopied(false), 2000);
//   };

//   const handleDownload = () => {
//     const element = document.createElement("a");
//     const file = new Blob([itinerary], { type: "text/plain" });
//     element.href = URL.createObjectURL(file);
//     element.download = `${resultTitle || "itinerary"}.txt`;
//     document.body.appendChild(element);
//     element.click();
//     document.body.removeChild(element);
//   };

//   const handlePrint = () => {
//     const printWindow = window.open("", "_blank");
//     printWindow.document.write(`
//       <html>
//         <head>
//           <title>${resultTitle || "Itinerary"}</title>
//           <style>
//             body { font-family: Arial, sans-serif; padding: 40px; line-height: 1.8; max-width: 800px; margin: 0 auto; }
//             h1 { color: #2c3e50; border-bottom: 2px solid #4a90e2; padding-bottom: 10px; }
//             pre { white-space: pre-wrap; font-family: inherit; font-size: 14px; }
//           </style>
//         </head>
//         <body>
//           <h1>${resultTitle || "Your Itinerary"}</h1>
//           <div style="margin-bottom: 20px; color: #666; font-size: 14px;">
//             <p><strong>Destination:</strong> ${destination || "N/A"}</p>
//             <p><strong>Duration:</strong> ${days || "N/A"} days</p>
//             <p><strong>Budget:</strong> ${budget || "N/A"}</p>
//             <p><strong>Traveling With:</strong> ${group || "N/A"}</p>
//           </div>
//           <hr style="margin: 20px 0;" />
//           <pre style="white-space: pre-wrap; font-family: inherit; font-size: 14px;">${itinerary}</pre>
//         </body>
//       </html>
//     `);
//     printWindow.document.close();
//     setTimeout(() => printWindow.print(), 500);
//   };

//   const formatItinerary = (text) => {
//     if (!text) return null;
    
//     const lines = text.split('\n');
//     return lines.map((line, index) => {
//       if (line.startsWith('## ')) {
//         return <h2 key={index}>{line.replace('## ', '')}</h2>;
//       }
//       if (line.startsWith('### ')) {
//         return <h3 key={index}>{line.replace('### ', '')}</h3>;
//       }
//       if (line.startsWith('#### ')) {
//         return <h4 key={index}>{line.replace('#### ', '')}</h4>;
//       }
//       if (line.includes('**')) {
//         const parts = line.split(/\*\*(.*?)\*\*/g);
//         return (
//           <p key={index}>
//             {parts.map((part, i) => 
//               i % 2 === 1 ? <strong key={i}>{part}</strong> : part
//             )}
//           </p>
//         );
//       }
//       if (line.startsWith('- ')) {
//         return <li key={index}>{line.replace('- ', '')}</li>;
//       }
//       if (line.trim() === '') {
//         return <div key={index} className="empty-line" />;
//       }
//       return <p key={index}>{line}</p>;
//     });
//   };

//   return (
//     <div className="results-section">
//       <div className="results-header">
//         <div className="header-top" style={{ 
//           display: "flex", 
//           justifyContent: "space-between", 
//           alignItems: "center", 
//           flexWrap: "wrap", 
//           gap: "10px" 
//         }}>
//           <div>
//             <h2>📅 {resultTitle || "Your Itinerary"}</h2>
//             <div className="trip-meta">
//               <span>📍 {destination || "N/A"}</span>
//               <span className="separator">•</span>
//               <span>📆 {days || "N/A"} days</span>
//               <span className="separator">•</span>
//               <span>💰 {budget || "N/A"}</span>
//               <span className="separator">•</span>
//               <span>👥 {group || "N/A"}</span>
//             </div>
//           </div>
//           <div className="action-buttons">
//             <button
//               onClick={handleCopy}
//               className={`action-btn ${copied ? 'copied' : ''}`}
//             >
//               {copied ? "✅ Copied" : "📋 Copy"}
//             </button>
//             <button
//               onClick={handleDownload}
//               className="action-btn"
//             >
//               ⬇️ Download
//             </button>
//             <button
//               onClick={handlePrint}
//               className="action-btn"
//             >
//               🖨️ Print
//             </button>
//             <button
//               onClick={() => window.location.href = "/"}
//               className="action-btn primary"
//             >
//               ✏️ New Trip
//             </button>
//           </div>
//         </div>
//       </div>
      
//       <div className="results-content">
//         <div className="itinerary-text">
//           {formatItinerary(itinerary)}
//         </div>
//       </div>
//     </div>
//   );
// }




import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

export default function TripResult() {
  const navigate = useNavigate();

  const [trip, setTrip] = useState(null);

  useEffect(() => {
    const savedTrip = localStorage.getItem("tripData");

    if (savedTrip) {
      setTrip(JSON.parse(savedTrip));
    } else {
      navigate("/");
    }
  }, [navigate]);

  if (!trip) {
    return (
      <div style={{ padding: 40 }}>
        Loading...
      </div>
    );
  }

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#f5f7fb",
        padding: "40px 20px",
        fontFamily: "system-ui",
      }}
    >
      <div
        style={{
          maxWidth: 900,
          margin: "auto",
          background: "#fff",
          borderRadius: 20,
          padding: 30,
          boxShadow: "0 4px 20px rgba(0,0,0,0.1)",
        }}
      >
        <button
          onClick={() => navigate("/")}
          style={{
            marginBottom: 20,
            padding: "10px 20px",
            border: "none",
            borderRadius: 8,
            background: "#185FA5",
            color: "#fff",
            cursor: "pointer",
          }}
        >
          ← Back
        </button>

        <h1>{trip.title}</h1>

        {trip.data.tripNote && (
          <div
            style={{
              padding: 15,
              background: "#f4f4f4",
              borderRadius: 10,
              marginBottom: 30,
            }}
          >
            💡 {trip.data.tripNote}
          </div>
        )}

        <h2>🏨 Hotels</h2>

        {trip.data.hotelOptions?.map((hotel, index) => (
          <div
            key={index}
            style={{
              border: "1px solid #ddd",
              padding: 20,
              borderRadius: 12,
              marginBottom: 20,
            }}
          >
            <h3>{hotel.hotelName}</h3>
            <p>{hotel.hotelAddress}</p>
            <p>⭐ {hotel.rating}</p>
            <p>{hotel.priceRange}</p>
            <p>{hotel.description}</p>
          </div>
        ))}

        <h2>🗓️ Itinerary</h2>

        {trip.data.itinerary?.map((day) => (
          <div
            key={day.dayNumber}
            style={{
              marginBottom: 30,
              borderBottom: "1px solid #eee",
              paddingBottom: 20,
            }}
          >
            <h3>
              Day {day.dayNumber} — {day.theme}
            </h3>

            {day.activities.map((activity, index) => (
              <div
                key={index}
                style={{
                  marginTop: 15,
                  padding: 15,
                  border: "1px solid #eee",
                  borderRadius: 10,
                }}
              >
                <h4>{activity.activityName}</h4>

                <p>
                  {activity.timeRange} • {activity.timeToTravel}
                </p>

                <p>{activity.description}</p>

                {activity.ticketPrice && (
                  <p>
                    <strong>Ticket:</strong> {activity.ticketPrice}
                  </p>
                )}
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}