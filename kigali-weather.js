const url = "https://api.open-meteo.com/v1/forecast?latitude=-1.95&longitude=30.06&current=temperature_2m";

try {
  const response = await fetch(url, { signal: AbortSignal.timeout(8000) });
  if (!response.ok) throw new Error(`HTTP ${response.status}`);
  const { current } = await response.json();
  console.log(`Kigali: ${current.temperature_2m}°C`);
} catch (error) {
  console.error(`Could not get the weather. Check your connection. (${error.message})`);
  process.exitCode = 1;
}
