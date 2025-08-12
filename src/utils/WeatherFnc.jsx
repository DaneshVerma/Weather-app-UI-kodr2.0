export function weatherCodeToText(code) {
    const map = {
      0: "Clear Sky",
      1: "Mainly Clear",
      2: "Partly Cloudy",
      3: "Cloudy",
      45: "Fog",
      48: "Depositing Rime Fog",
      51: "Light Drizzle",
      53: "Moderate Drizzle",
      55: "Dense Drizzle",
      61: "Slight Rain",
      63: "Moderate Rain",
      65: "Heavy Rain",
      71: "Slight Snowfall",
      73: "Moderate Snowfall",
      75: "Heavy Snowfall",
    };
    return map[code] || "Unknown";
  }
  
  export function codeToIcon(code) {
    if (code === 0 || code === 1) return "sun";
    if (code === 2 || code === 3) return "cloud";
    if (code >= 51 && code <= 65) return "rain";
    if (code >= 71 && code <= 75) return "snow";
    return "cloud";
  }
  