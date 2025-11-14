import axios from 'axios';
import { WeatherData } from '../types';
import logger from '../config/logger';

const WEATHER_API_KEY = process.env.WEATHER_API_KEY || '';
const WEATHER_API_URL = 'https://api.openweathermap.org/data/2.5';

export class WeatherService {
  /**
   * Get current weather for a location
   */
  async getCurrentWeather(latitude: number, longitude: number): Promise<WeatherData> {
    try {
      const response = await axios.get(`${WEATHER_API_URL}/weather`, {
        params: {
          lat: latitude,
          lon: longitude,
          appid: WEATHER_API_KEY,
          units: 'metric',
        },
      });

      const data = response.data;

      return {
        temperature: data.main.temp,
        humidity: data.main.humidity,
        rainfall: data.rain?.['1h'] || 0,
        windSpeed: data.wind.speed,
        description: data.weather[0].description,
        forecast: [],
      };
    } catch (error) {
      logger.error('Weather API error:', error);
      throw new Error('Failed to fetch weather data');
    }
  }

  /**
   * Get 7-day weather forecast
   */
  async getWeatherForecast(latitude: number, longitude: number): Promise<WeatherData> {
    try {
      const [currentWeather, forecastData] = await Promise.all([
        this.getCurrentWeather(latitude, longitude),
        axios.get(`${WEATHER_API_URL}/forecast`, {
          params: {
            lat: latitude,
            lon: longitude,
            appid: WEATHER_API_KEY,
            units: 'metric',
          },
        }),
      ]);

      const forecast = forecastData.data.list
        .filter((_: any, index: number) => index % 8 === 0) // Get one reading per day
        .slice(0, 7)
        .map((item: any) => ({
          date: new Date(item.dt * 1000).toISOString().split('T')[0],
          temp: item.main.temp,
          condition: item.weather[0].description,
        }));

      return {
        ...currentWeather,
        forecast,
      };
    } catch (error) {
      logger.error('Weather forecast error:', error);
      throw new Error('Failed to fetch weather forecast');
    }
  }

  /**
   * Detect severe weather conditions
   */
  async detectSevereWeather(latitude: number, longitude: number) {
    try {
      const weather = await this.getCurrentWeather(latitude, longitude);
      const alerts = [];

      // Check for extreme conditions
      if (weather.temperature > 40) {
        alerts.push({
          type: 'HEATWAVE',
          severity: 'HIGH',
          message: 'Extreme heat warning. Increase irrigation and provide shade for crops.',
        });
      }

      if (weather.temperature < 5) {
        alerts.push({
          type: 'FROST',
          severity: 'CRITICAL',
          message: 'Frost warning. Protect sensitive crops immediately.',
        });
      }

      if (weather.windSpeed > 40) {
        alerts.push({
          type: 'STORM',
          severity: 'HIGH',
          message: 'Strong wind warning. Secure structures and protect crops.',
        });
      }

      if (weather.rainfall > 50) {
        alerts.push({
          type: 'FLOOD',
          severity: 'CRITICAL',
          message: 'Heavy rainfall warning. Ensure proper drainage.',
        });
      }

      return alerts;
    } catch (error) {
      logger.error('Severe weather detection error:', error);
      throw new Error('Failed to detect severe weather');
    }
  }
}

export default new WeatherService();
