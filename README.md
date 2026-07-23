# 🌦️ Weather Intelligence Application

A modern and intelligent weather forecasting web application that delivers real-time weather conditions, hourly analytics, extended forecasts, and AI-powered weather insights. Built with React, TypeScript, Vite, Tailwind CSS, and Open-Meteo APIs, the application provides an engaging and responsive user experience for weather monitoring and planning. 

## ✨ Features

### 🔍 Smart City Search
- Search for cities worldwide with autocomplete suggestions.
- Quick access to popular cities.
- Browser geolocation support with "My Location".
- User-friendly error handling for invalid locations.

### 🌡️ Current Weather Dashboard
View comprehensive weather information including:
- Current temperature
- Feels-like temperature
- Humidity
- Atmospheric pressure
- Wind speed and direction
- UV Index
- Dew point
- Sunrise and sunset timings
- Weather condition indicators

Supports temperature and wind unit conversions for better accessibility.

### 📈 Interactive Weather Analytics
Analyze weather trends through dynamic charts:
- Temperature trends
- Precipitation probability
- Wind speed analysis
- UV Index tracking

Built using interactive visualizations for improved data understanding.

### 📅 7-Day Weather Forecast
Receive detailed weather forecasts including:
- Daily high and low temperatures
- Rain probability
- Wind information
- Weather conditions
- Forecast summaries

Perfect for planning travel, outdoor activities, and daily schedules.

### 🤖 AI-Powered Weather Intelligence
Leverages Google Gemini AI to provide:
- Personalized weather summaries
- Clothing recommendations
- Outdoor activity suggestions
- Interactive weather question answering

Making weather information more actionable and user-friendly.

---

## 🛠️ Tech Stack

### Frontend
- React
- TypeScript
- Vite
- Tailwind CSS
- Recharts

### APIs
- Open-Meteo Geocoding API
- Open-Meteo Forecast API
- Google Gemini AI API

### Development Tools
- Git & GitHub
- npm / Bun

## ☁️ Deploying to Cloudflare Pages

This application is deployed using **Cloudflare Pages** for fast, secure, and scalable hosting.

### Prerequisites

- GitHub account
- Cloudflare account
- Project pushed to a GitHub repository

### Deployment Steps

#### 1. Push Project to GitHub

```bash
git add .
git commit -m "Initial Commit"
git push origin main
```

#### 2. Create a Cloudflare Pages Project

1. Login to https://dash.cloudflare.com
2. Navigate to **Workers & Pages**.
3. Click **Create Application**.
4. Select **Pages**.
5. Choose **Connect to Git**.
6. Authorize GitHub access if prompted.
7. Select the repository:
   ```
   Weather-Intelligence-Application
   ```

#### 3. Configure Build Settings

Use the following settings:

```text
Framework Preset: Vite
Build Command: npm run build
Build Output Directory: dist
Root Directory: /
Node Version: 18 or later
```


#### 5. Deploy

Click **Save and Deploy**.

Cloudflare will:

- Install project dependencies
- Run the build process
- Generate production assets
- Publish the site automatically

After deployment, Cloudflare provides a URL similar to:

```text
https://your-project.pages.dev
```

### Continuous Deployment

Cloudflare Pages supports automatic deployments.

Whenever changes are pushed to the main branch:

```bash
git add .
git commit -m "Updated application"
git push origin main
```

Cloudflare automatically rebuilds and redeploys the latest version without any manual intervention.

### Live Demo

🔗 Production URL:

https://weather-intelligence-application-6kg.pages.dev/

### Troubleshooting

#### Build Fails

Ensure dependencies are installed correctly:

```bash
npm install
```

Verify the project builds locally:

```bash
npm run build
```


#### Blank Page After Deployment

Check:

```text
Build Output Directory = dist
Framework Preset = Vite
```

And verify there are no console errors in the browser developer tools.

### Deployment Architecture

```text
GitHub Repository
        │
        ▼
Cloudflare Pages Build
        │
        ▼
Vite Production Build
        │
        ▼
Cloudflare Global CDN
        │
        ▼
End Users
```

### Benefits of Cloudflare Pages

✅ Global CDN delivery

✅ Automatic HTTPS

✅ GitHub integration

✅ Continuous deployment

✅ Free hosting for personal projects

✅ Fast build and deployment pipeline


## 📖 How to Use

### Search Weather by City
1. Enter a city name in the search bar.
2. Select a city from the suggested list.
3. View current conditions and forecast information instantly.

### Use Current Location
1. Click the **My Location** button.
2. Allow location access in your browser.
3. Weather information for your current location will be displayed.

### View Forecast Analytics
- Explore hourly weather trends using interactive charts.
- Switch between temperature, precipitation, wind, and UV analytics.
- Review upcoming weather conditions using the 7-day forecast section.

### Use AI Weather Insights
- Obtain weather summaries.
- Receive clothing recommendations.
- Plan outdoor activities based on forecast conditions.
- Ask weather-related questions through the AI assistant.

---

## 🌍 Data Sources

- Open-Meteo Geocoding API
- Open-Meteo Forecast API
- Google Gemini AI API

---

## 📌 Key Benefits

✅ Real-time weather data  
✅ Global location support  
✅ AI-powered weather recommendations  
✅ Interactive and responsive UI  
✅ Detailed hourly and weekly forecasts  
✅ Modern analytics dashboard

---

## 👩‍💻 Author

**Swetha Mathavan**

GitHub: https://github.com/swethamathavan-alt
