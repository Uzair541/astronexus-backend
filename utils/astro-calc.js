// ============================================================
// AstroNexus Backend - Astronomical Calculations
// ============================================================

function toJulianDate(date) {
  const y = date.getFullYear();
  const m = date.getMonth() + 1;
  const d = date.getDate() + date.getHours() / 24 + date.getMinutes() / 1440;
  return 367 * y
    - Math.floor(7 * (y + Math.floor((m + 9) / 12)) / 4)
    + Math.floor(275 * m / 9)
    + d + 1721013.5;
}

export function getMoonData(date = new Date()) {
  const jd = toJulianDate(date);
  let daysSinceNew = (jd - 2451549.5) % 29.53058867;
  if (daysSinceNew < 0) daysSinceNew += 29.53058867;
  const phase = daysSinceNew / 29.53058867;
  const illumination = Math.round((1 - Math.cos(phase * 2 * Math.PI)) / 2 * 100);

  let phaseName;
  if (phase < 0.03 || phase >= 0.97) phaseName = 'New Moon';
  else if (phase < 0.22) phaseName = 'Waxing Crescent';
  else if (phase < 0.28) phaseName = 'First Quarter';
  else if (phase < 0.47) phaseName = 'Waxing Gibbous';
  else if (phase < 0.53) phaseName = 'Full Moon';
  else if (phase < 0.72) phaseName = 'Waning Gibbous';
  else if (phase < 0.78) phaseName = 'Last Quarter';
  else phaseName = 'Waning Crescent';

  const daysUntilFull = phase < 0.5
    ? Math.round((0.5 - phase) * 29.53)
    : Math.round((1.5 - phase) * 29.53);

  const moonRise = ((phase * 24) + 6) % 24;
  const moonSet = (moonRise + 12) % 24;
  const fmt = (h) => `${String(Math.floor(h)).padStart(2,'0')}:${String(Math.round((h%1)*60)).padStart(2,'0')}`;

  return {
    phase: Math.round(phase * 10000) / 10000,
    phaseName,
    illumination,
    daysSinceNew: Math.round(daysSinceNew * 100) / 100,
    daysUntilFull,
    riseTime: fmt(moonRise),
    setTime: fmt(moonSet),
    age: Math.round(daysSinceNew * 10) / 10,
    julianDate: Math.round(jd * 100) / 100,
    timestamp: date.toISOString(),
  };
}

export function getPlanetData() {
  const now = new Date();
  const jd = toJulianDate(now);
  const T = (jd - 2451545.0) / 36525;

  return [
    { name: 'Mercury', symbol: '☿', color: '#b5b5b5', distanceAU: 0.39, orbitalPeriod: 88, currentDistance: +(0.77 + 0.53 * Math.sin(T * 26.09 + 0.8)).toFixed(2), visibility: 'Low', riseTime: '06:15', setTime: '18:30', magnitude: -0.5, moons: 0 },
    { name: 'Venus', symbol: '♀', color: '#f0c060', distanceAU: 0.72, orbitalPeriod: 225, currentDistance: +(0.72 + 0.48 * Math.abs(Math.sin(T * 10.21 + 1.2))).toFixed(2), visibility: 'Excellent', riseTime: '04:30', setTime: '17:00', magnitude: -4.2, moons: 0 },
    { name: 'Mars', symbol: '♂', color: '#ef4444', distanceAU: 1.52, orbitalPeriod: 687, currentDistance: +(0.52 + 1.5 * Math.abs(Math.sin(T * 5.53 + 2.1))).toFixed(2), visibility: 'Good', riseTime: '22:00', setTime: '10:30', magnitude: 0.2, moons: 2 },
    { name: 'Jupiter', symbol: '♃', color: '#f59e0b', distanceAU: 5.20, orbitalPeriod: 4333, currentDistance: +(4.2 + 1.0 * Math.sin(T * 0.831 + 0.5)).toFixed(2), visibility: 'Excellent', riseTime: '19:45', setTime: '07:15', magnitude: -2.8, moons: 95 },
    { name: 'Saturn', symbol: '♄', color: '#fbbf24', distanceAU: 9.58, orbitalPeriod: 10759, currentDistance: +(8.5 + 1.5 * Math.sin(T * 0.335 + 1.8)).toFixed(2), visibility: 'Good', riseTime: '21:30', setTime: '09:00', magnitude: 0.8, moons: 146 },
    { name: 'Uranus', symbol: '⛢', color: '#67e8f9', distanceAU: 19.2, orbitalPeriod: 30589, currentDistance: +(18.3 + 1.2 * Math.sin(T * 0.118 + 0.3)).toFixed(2), visibility: 'Low', riseTime: '01:00', setTime: '13:00', magnitude: 5.7, moons: 28 },
    { name: 'Neptune', symbol: '♆', color: '#3b82f6', distanceAU: 30.1, orbitalPeriod: 59800, currentDistance: +(29.0 + 1.5 * Math.sin(T * 0.06 + 0.9)).toFixed(2), visibility: 'Very Low', riseTime: '22:30', setTime: '10:45', magnitude: 7.9, moons: 16 },
  ];
}

export function getWeatherData() {
  const cloudCover = 25;
  const humidity = 65;
  const windSpeed = 12;
  const uvIndex = 3;

  let score = 100;
  score -= cloudCover * 0.8;
  score -= humidity > 70 ? 20 : 0;
  score -= windSpeed > 20 ? 15 : 0;
  score -= uvIndex > 5 ? 10 : 0;
  const visibilityScore = Math.max(0, Math.min(100, Math.round(score)));

  return {
    location: 'New York, USA',
    lat: 40.7128,
    lon: -74.0060,
    temperature: 18,
    feelsLike: 16,
    humidity,
    pressure: 1013,
    windSpeed,
    windDirection: 'NW',
    windDeg: 315,
    cloudCover,
    visibility: 9.5,
    uvIndex,
    dewPoint: 11,
    description: 'Partly cloudy',
    visibilityScore,
    forecast: [
      { day: 'Mon', high: 20, low: 12, cloudCover: 25, humidity: 62 },
      { day: 'Tue', high: 22, low: 14, cloudCover: 10, humidity: 55 },
      { day: 'Wed', high: 18, low: 11, cloudCover: 60, humidity: 72 },
      { day: 'Thu', high: 15, low: 9, cloudCover: 85, humidity: 80 },
      { day: 'Fri', high: 17, low: 10, cloudCover: 40, humidity: 68 },
      { day: 'Sat', high: 21, low: 13, cloudCover: 15, humidity: 58 },
      { day: 'Sun', high: 23, low: 15, cloudCover: 5, humidity: 50 },
    ],
    timestamp: new Date().toISOString(),
  };
}

export function getSpaceEvents() {
  return [
    { date: '2026-05-05', type: 'meteor_shower', name: 'Eta Aquariids', description: 'Up to 50 meteors/hour at peak', intensity: 'High' },
    { date: '2026-06-21', type: 'solstice', name: 'Summer Solstice', description: 'Longest day of the year', intensity: 'Medium' },
    { date: '2026-07-04', type: 'aphelion', name: 'Earth at Aphelion', description: 'Earth farthest from Sun', intensity: 'Low' },
    { date: '2026-08-12', type: 'meteor_shower', name: 'Perseids', description: 'Best meteor shower - up to 100/hour', intensity: 'High' },
    { date: '2026-09-23', type: 'equinox', name: 'Autumnal Equinox', description: 'Equal day and night', intensity: 'Medium' },
    { date: '2026-11-17', type: 'meteor_shower', name: 'Leonids', description: 'Up to 15 meteors/hour', intensity: 'Medium' },
    { date: '2026-12-13', type: 'meteor_shower', name: 'Geminids', description: 'Up to 120 meteors/hour - strongest of the year', intensity: 'Very High' },
    { date: '2026-12-21', type: 'solstice', name: 'Winter Solstice', description: 'Shortest day of the year', intensity: 'Medium' },
    { date: '2027-01-03', type: 'meteor_shower', name: 'Quadrantids', description: 'Brief but intense - up to 120/hour', intensity: 'High' },
  ];
}
