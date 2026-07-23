import { OpenMeteoForecastResponse, PlanningRecommendation } from '../types/weather';
import { getWeatherCondition } from './wmoCodes';

export function generateRecommendations(data: OpenMeteoForecastResponse): PlanningRecommendation[] {
  const recommendations: PlanningRecommendation[] = [];
  const current = data.current;
  const daily = data.daily;

  const currentCondition = getWeatherCondition(current.weather_code);
  const maxPrecipProb = Math.max(...(daily.precipitation_probability_max || [0]));
  const totalPrecipSum = (daily.precipitation_sum || []).reduce((a, b) => a + b, 0);
  const maxUv = Math.max(...(daily.uv_index_max || [0]));
  const currentTemp = current.temperature_2m;
  const maxTemp7Day = Math.max(...(daily.temperature_2m_max || [currentTemp]));
  const minTemp7Day = Math.min(...(daily.temperature_2m_min || [currentTemp]));
  const maxWind = Math.max(...(daily.wind_speed_10m_max || [current.wind_speed_10m]));

  // 1. Umbrella / Rain / Snow Advice
  const carriesUmbrella =
    current.precipitation > 0 ||
    currentCondition.category === 'rain' ||
    currentCondition.category === 'drizzle' ||
    currentCondition.category === 'thunderstorm' ||
    maxPrecipProb >= 50;

  if (carriesUmbrella) {
    recommendations.push({
      id: 'umbrella',
      title: 'Carry an Umbrella',
      description: `Rain or precipitation expected soon (${maxPrecipProb}% chance over the forecast period). Keep waterproof gear or an umbrella handy.`,
      category: 'umbrella',
      severity: maxPrecipProb > 75 ? 'alert' : 'warning',
      icon: 'Umbrella',
    });
  } else if (totalPrecipSum === 0 && maxPrecipProb < 20) {
    recommendations.push({
      id: 'umbrella-clear',
      title: 'No Rain Expected',
      description: 'Dry skies ahead for the week! Ideal for laundry drying, outdoor walks, and outdoor events without an umbrella.',
      category: 'umbrella',
      severity: 'positive',
      icon: 'CloudSun',
    });
  }

  // 2. Sunscreen & UV Protection
  if (maxUv >= 6 || (currentTemp > 25 && currentCondition.category === 'clear')) {
    recommendations.push({
      id: 'sunscreen',
      title: 'Wear Sunscreen & Sunglasses',
      description: `High UV Index detected (peak ${maxUv.toFixed(1)}). Apply SPF 30+ sunscreen, wear UV-blocking sunglasses, and seek shade during midday (11 AM - 3 PM).`,
      category: 'sunscreen',
      severity: maxUv >= 8 ? 'alert' : 'warning',
      icon: 'Sun',
    });
  } else if (maxUv >= 3) {
    recommendations.push({
      id: 'sunscreen-moderate',
      title: 'Moderate UV Exposure',
      description: `UV Index is around ${maxUv.toFixed(1)}. Skin protection recommended if spending more than 30 minutes outdoors.`,
      category: 'sunscreen',
      severity: 'info',
      icon: 'SunMedium',
    });
  }

  // 3. Clothing & Layering Advice
  const tempDiff = maxTemp7Day - minTemp7Day;
  if (currentTemp < 10) {
    recommendations.push({
      id: 'clothing-cold',
      title: 'Dress in Warm Thermal Layers',
      description: `Cold conditions with temperatures dropping to ${Math.round(minTemp7Day)}°C. Wear a thick insulated coat, gloves, and a beanie when stepping outside.`,
      category: 'clothing',
      severity: 'warning',
      icon: 'Shirt',
    });
  } else if (currentTemp >= 28) {
    recommendations.push({
      id: 'clothing-hot',
      title: 'Light Breathable Clothing & Hydration',
      description: `Hot weather with highs up to ${Math.round(maxTemp7Day)}°C. Wear lightweight cotton/linen attire and drink plenty of water throughout the day.`,
      category: 'clothing',
      severity: 'info',
      icon: 'Flame',
    });
  } else if (tempDiff > 10) {
    recommendations.push({
      id: 'clothing-layers',
      title: 'Layer Up for Temperature Shifts',
      description: `Significant variation between morning lows (${Math.round(minTemp7Day)}°C) and afternoon highs (${Math.round(maxTemp7Day)}°C). Wear comfortable removable layers.`,
      category: 'clothing',
      severity: 'info',
      icon: 'Layers',
    });
  }

  // 4. Wind & Air Safety
  if (current.wind_speed_10m > 30 || maxWind > 45) {
    recommendations.push({
      id: 'wind-alert',
      title: 'Breezy to Gusty Winds',
      description: `Wind gusts up to ${Math.round(maxWind)} km/h. Secure lightweight outdoor furniture and take care while biking or driving.`,
      category: 'wind',
      severity: 'warning',
      icon: 'Wind',
    });
  }

  // 5. Outdoor Fitness & Activity Window
  if (currentCondition.category !== 'thunderstorm' && maxPrecipProb < 40 && currentTemp >= 12 && currentTemp <= 26) {
    recommendations.push({
      id: 'fitness-ideal',
      title: 'Great Weather for Outdoor Activities',
      description: 'Pleasant temperatures and mild conditions make this an optimal window for running, cycling, hiking, or picnics.',
      category: 'fitness',
      severity: 'positive',
      icon: 'Activity',
    });
  } else if (currentCondition.category === 'thunderstorm') {
    recommendations.push({
      id: 'thunderstorm-warning',
      title: 'Indoor Alert: Thunderstorms Likely',
      description: 'Active lightning or severe thunderstorm risk. Stay indoors, avoid open fields, and postpone outdoor sports.',
      category: 'alert',
      severity: 'alert',
      icon: 'Zap',
    });
  }

  return recommendations;
}
