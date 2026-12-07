import test from 'node:test';
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const { estimateWeightedCost } = require('../../docs/js/open-meteo-client.js');
const SAFE_BUDGET = 6500;

const mainFields = {
  current: 'temperature_2m,relative_humidity_2m,apparent_temperature,precipitation,weather_code,cloud_cover,pressure_msl,wind_speed_10m,wind_direction_10m,wind_gusts_10m,is_day',
  hourly: 'temperature_2m,apparent_temperature,relative_humidity_2m,dew_point_2m,precipitation,precipitation_probability,weather_code,wind_speed_10m,wind_gusts_10m,wind_direction_10m,pressure_msl,cloud_cover,visibility,is_day,cape,lifted_index,convective_inhibition,uv_index,freezing_level_height',
  daily: 'weather_code,temperature_2m_max,temperature_2m_min,precipitation_sum,precipitation_probability_max,sunrise,sunset,wind_speed_10m_max',
};

function cost(query) {
  return estimateWeightedCost('https://api.open-meteo.com/v1/forecast?' + new URLSearchParams(query));
}

const costs = {
  mainModel: cost({ latitude: '30', longitude: '-90', ...mainFields, forecast_days: '7', past_days: '2', models: 'gfs_seamless' }),
  pressureGrid: cost({
    latitude: Array(361).fill('30').join(','), longitude: Array(361).fill('-90').join(','),
    hourly: 'pressure_msl,temperature_2m,dew_point_2m,wind_speed_10m,wind_direction_10m',
    past_hours: '12', forecast_hours: '24',
  }),
  appAloft: cost({ latitude: '30', longitude: '-90', current: 'wind_speed_10m,wind_direction_10m,wind_speed_925hPa,wind_direction_925hPa,wind_speed_850hPa,wind_direction_850hPa,wind_speed_700hPa,wind_direction_700hPa,wind_speed_500hPa,wind_direction_500hPa,wind_speed_300hPa,wind_direction_300hPa', forecast_days: '1' }),
  scannerConditions: cost({ latitude: '30', longitude: '-90', current: 'temperature_2m,relative_humidity_2m,precipitation,wind_speed_10m,wind_gusts_10m,uv_index', hourly: 'pressure_msl,visibility', past_hours: '4', forecast_hours: '1' }),
  scannerAloft: cost({ latitude: '30', longitude: '-90', current: 'wind_speed_10m,wind_direction_10m,wind_speed_925hPa,wind_direction_925hPa,wind_speed_850hPa,wind_direction_850hPa,wind_speed_700hPa,wind_direction_700hPa,wind_speed_500hPa,wind_direction_500hPa', forecast_days: '1' }),
  pointMeteogram: cost({ latitude: '30', longitude: '-90', hourly: 'temperature_2m,dew_point_2m,pressure_msl,wind_speed_10m,wind_direction_10m,precipitation', past_hours: '12', forecast_hours: '72' }),
  precipHistory: cost({ latitude: '30', longitude: '-90', daily: 'precipitation_sum', past_days: '30' }),
};

function simulate(hours, regions = 1) {
  const directDaily = [];
  const workerDaily = [];
  let day = -1, direct = 0, shared = 0, deferredGridChecks = 0, deferredRequests = 0;
  const lastGridAt = Array(regions).fill(-Infinity);
  const addShared = amount => {
    if (shared + amount > SAFE_BUDGET) { deferredRequests++; return false; }
    shared += amount;
    return true;
  };
  for (let minute = 0; minute < hours * 60; minute += 15) {
    const currentDay = Math.floor(minute / 1440);
    const minuteOfDay = minute % 1440;
    if (currentDay !== day) {
      if (day >= 0) { directDaily.push(direct); workerDaily.push(shared); }
      day = currentDay;
      direct = 0;
      shared = 0;
    }

    // Browser forecasts run on the app's existing hourly refresh; heavy
    // GFS/HRRR query costs are kept separate from the shared Worker pool.
    if (minuteOfDay % 60 === 0) {
      const requestCost = 2 * costs.mainModel;
      if (direct + requestCost <= SAFE_BUDGET) direct += requestCost;
    }
    if (minuteOfDay % 30 === 0) {
      if (direct + costs.pointMeteogram <= SAFE_BUDGET) direct += costs.pointMeteogram;
      for (let region = 0; region < regions; region++) {
        addShared(costs.appAloft);
        addShared(costs.scannerAloft);
      }
    }
    if (minuteOfDay % 360 === 0 && direct + costs.precipHistory <= SAFE_BUDGET) {
      direct += costs.precipHistory;
    }
    // The scanner runs more often, but compatible 15m/30m worker cache entries
    // make only these refreshes reach Open-Meteo.
    for (let region = 0; region < regions; region++) addShared(costs.scannerConditions);

    if (minuteOfDay % 30 === 0) {
      const ratio = shared / SAFE_BUDGET;
      const ttlMinutes = ratio >= 0.7 ? 360 : ratio >= 0.45 ? 240 : 120;
      for (let region = 0; region < regions; region++) {
        if (minute - lastGridAt[region] >= ttlMinutes) {
          if (addShared(costs.pressureGrid)) lastGridAt[region] = minute;
          else deferredGridChecks++;
        }
      }
    }
  }
  directDaily.push(direct);
  workerDaily.push(shared);
  return { directDaily, workerDaily, deferredGridChecks, deferredRequests };
}

test('24-hour and 48-hour normal use stays below the daily safe budget', () => {
  const day = simulate(24);
  const twoDays = simulate(48);
  assert.ok(day.directDaily.every(value => value < SAFE_BUDGET));
  assert.ok(day.workerDaily.every(value => value < SAFE_BUDGET));
  assert.ok(twoDays.directDaily.every(value => value < SAFE_BUDGET));
  assert.ok(twoDays.workerDaily.every(value => value < SAFE_BUDGET));
  console.log('[budget simulation] per day, one region:', {
    direct: Math.round(day.directDaily[0]),
    sharedWorker: Math.round(day.workerDaily[0]),
    safeBudget: SAFE_BUDGET,
  });
  console.log('[budget simulation] 48 hours total:', {
    direct: Math.round(twoDays.directDaily.reduce((a, b) => a + b, 0)),
    sharedWorker: Math.round(twoDays.workerDaily.reduce((a, b) => a + b, 0)),
    dailyMaximum: SAFE_BUDGET,
  });
});

test('four-region stress stays capped and defers pressure-grid refreshes', () => {
  const stress = simulate(48, 4);
  assert.ok(stress.workerDaily.every(value => value <= SAFE_BUDGET));
  assert.ok(stress.deferredGridChecks > 0);
});
