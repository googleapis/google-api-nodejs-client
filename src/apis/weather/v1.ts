// Copyright 2020 Google LLC
// Licensed under the Apache License, Version 2.0 (the "License");
// you may not use this file except in compliance with the License.
// You may obtain a copy of the License at
//
//    http://www.apache.org/licenses/LICENSE-2.0
//
// Unless required by applicable law or agreed to in writing, software
// distributed under the License is distributed on an "AS IS" BASIS,
// WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
// See the License for the specific language governing permissions and
// limitations under the License.

/* eslint-disable @typescript-eslint/no-explicit-any */
/* eslint-disable @typescript-eslint/no-unused-vars */
/* eslint-disable @typescript-eslint/no-empty-interface */
/* eslint-disable @typescript-eslint/no-namespace */
/* eslint-disable no-irregular-whitespace */

import {
  OAuth2Client,
  JWT,
  Compute,
  UserRefreshClient,
  BaseExternalAccountClient,
  GaxiosResponseWithHTTP2,
  GoogleConfigurable,
  createAPIRequest,
  MethodOptions,
  StreamMethodOptions,
  GlobalOptions,
  GoogleAuth,
  BodyResponseCallback,
  APIRequestContext,
} from 'googleapis-common';
import {Readable} from 'stream';

export namespace weather_v1 {
  export interface Options extends GlobalOptions {
    version: 'v1';
  }

  interface StandardParameters {
    /**
     * Auth client or API Key for the request
     */
    auth?:
      | string
      | OAuth2Client
      | JWT
      | Compute
      | UserRefreshClient
      | BaseExternalAccountClient
      | GoogleAuth;

    /**
     * V1 error format.
     */
    '$.xgafv'?: string;
    /**
     * OAuth access token.
     */
    access_token?: string;
    /**
     * Data format for response.
     */
    alt?: string;
    /**
     * JSONP
     */
    callback?: string;
    /**
     * Selector specifying which fields to include in a partial response.
     */
    fields?: string;
    /**
     * API key. Your API key identifies your project and provides you with API access, quota, and reports. Required unless you provide an OAuth 2.0 token.
     */
    key?: string;
    /**
     * OAuth 2.0 token for the current user.
     */
    oauth_token?: string;
    /**
     * Returns response with indentations and line breaks.
     */
    prettyPrint?: boolean;
    /**
     * Available to use for quota purposes for server-side applications. Can be any arbitrary string assigned to a user, but should not exceed 40 characters.
     */
    quotaUser?: string;
    /**
     * Legacy upload protocol for media (e.g. "media", "multipart").
     */
    uploadType?: string;
    /**
     * Upload protocol for media (e.g. "raw", "multipart").
     */
    upload_protocol?: string;
  }

  /**
   * Weather API
   *
   * weather.googleapis.com API.
   *
   * @example
   * ```js
   * const {google} = require('googleapis');
   * const weather = google.weather('v1');
   * ```
   */
  export class Weather {
    context: APIRequestContext;
    currentConditions: Resource$Currentconditions;
    forecast: Resource$Forecast;
    history: Resource$History;
    mapTypes: Resource$Maptypes;
    publicAlerts: Resource$Publicalerts;

    constructor(options: GlobalOptions, google?: GoogleConfigurable) {
      this.context = {
        _options: options || {},
        google,
      };

      this.currentConditions = new Resource$Currentconditions(this.context);
      this.forecast = new Resource$Forecast(this.context);
      this.history = new Resource$History(this.context);
      this.mapTypes = new Resource$Maptypes(this.context);
      this.publicAlerts = new Resource$Publicalerts(this.context);
    }
  }

  /**
   * Represents the atmospheric air pressure conditions.
   */
  export interface Schema$AirPressure {
    /**
     * The mean sea level air pressure in millibars.
     */
    meanSeaLevelMillibars?: number | null;
  }
  /**
   * Represents a set of changes in the current conditions over the last 24 hours.
   */
  export interface Schema$CurrentConditionsHistory {
    /**
     * The maximum (high) temperature in the past 24 hours.
     */
    maxTemperature?: Schema$Temperature;
    /**
     * The minimum (low) temperature in the past 24 hours.
     */
    minTemperature?: Schema$Temperature;
    /**
     * The total liquid water equivalent of all precipitation (rain, snow, ice, etc.) that is predicted to fall over a period of time. Note: QPF is an abbreviation for Quantitative Precipitation Forecast (please see the QuantitativePrecipitationForecast definition for more details).
     */
    qpf?: Schema$QuantitativePrecipitationForecast;
    /**
     * The amount of snow that is predicted to fall over a period of time, assuming no melting or compaction. Note: This is the actual snow amount, not its liquid water equivalent. QPF is an abbreviation for Quantitative Precipitation Forecast (please see the QuantitativePrecipitationForecast definition for more details).
     */
    snowQpf?: Schema$QuantitativePrecipitationForecast;
    /**
     * The current temperature minus the temperature 24 hours ago.
     */
    temperatureChange?: Schema$Temperature;
  }
  /**
   * Represents a link to a data source.
   */
  export interface Schema$DataSource {
    /**
     * The URL of the authority's website.
     */
    authorityUri?: string | null;
    /**
     * Official publisher name. Please note that while this field should be localized, it is not guaranteed that it will be.
     */
    name?: string | null;
    /**
     * Optional. The publisher of the alert.
     */
    publisher?: string | null;
  }
  /**
   * Represents a whole or partial calendar date, such as a birthday. The time of day and time zone are either specified elsewhere or are insignificant. The date is relative to the Gregorian Calendar. This can represent one of the following: * A full date, with non-zero year, month, and day values. * A month and day, with a zero year (for example, an anniversary). * A year on its own, with a zero month and a zero day. * A year and month, with a zero day (for example, a credit card expiration date). Related types: * google.type.TimeOfDay * google.type.DateTime * google.protobuf.Timestamp
   */
  export interface Schema$Date {
    /**
     * Day of a month. Must be from 1 to 31 and valid for the year and month, or 0 to specify a year by itself or a year and month where the day isn't significant.
     */
    day?: number | null;
    /**
     * Month of a year. Must be from 1 to 12, or 0 to specify a year without a month and day.
     */
    month?: number | null;
    /**
     * Year of the date. Must be from 1 to 9999, or 0 to specify a date without a year.
     */
    year?: number | null;
  }
  /**
   * Represents civil time (or occasionally physical time). This type can represent a civil time in one of a few possible ways: * When utc_offset is set and time_zone is unset: a civil time on a calendar day with a particular offset from UTC. * When time_zone is set and utc_offset is unset: a civil time on a calendar day in a particular time zone. * When neither time_zone nor utc_offset is set: a civil time on a calendar day in local time. The date is relative to the Proleptic Gregorian Calendar. If year, month, or day are 0, the DateTime is considered not to have a specific year, month, or day respectively. This type may also be used to represent a physical time if all the date and time fields are set and either case of the `time_offset` oneof is set. Consider using `Timestamp` message for physical time instead. If your use case also would like to store the user's timezone, that can be done in another field. This type is more flexible than some applications may want. Make sure to document and validate your application's limitations.
   */
  export interface Schema$DateTime {
    /**
     * Optional. Day of month. Must be from 1 to 31 and valid for the year and month, or 0 if specifying a datetime without a day.
     */
    day?: number | null;
    /**
     * Optional. Hours of day in 24 hour format. Should be from 0 to 23, defaults to 0 (midnight). An API may choose to allow the value "24:00:00" for scenarios like business closing time.
     */
    hours?: number | null;
    /**
     * Optional. Minutes of hour of day. Must be from 0 to 59, defaults to 0.
     */
    minutes?: number | null;
    /**
     * Optional. Month of year. Must be from 1 to 12, or 0 if specifying a datetime without a month.
     */
    month?: number | null;
    /**
     * Optional. Fractions of seconds in nanoseconds. Must be from 0 to 999,999,999, defaults to 0.
     */
    nanos?: number | null;
    /**
     * Optional. Seconds of minutes of the time. Must normally be from 0 to 59, defaults to 0. An API may allow the value 60 if it allows leap-seconds.
     */
    seconds?: number | null;
    /**
     * Time zone.
     */
    timeZone?: Schema$TimeZone;
    /**
     * UTC offset. Must be whole seconds, between -18 hours and +18 hours. For example, a UTC offset of -4:00 would be represented as { seconds: -14400 \}.
     */
    utcOffset?: string | null;
    /**
     * Optional. Year of date. Must be from 1 to 9999, or 0 if specifying a datetime without a year.
     */
    year?: number | null;
  }
  /**
   * Represents a daily forecast record at a given location.
   */
  export interface Schema$ForecastDay {
    /**
     * The forecasted weather conditions for the daytime part of the day (7am to 7pm local time). **Note:** This field is omitted for locations in Japan and South Korea. Use `full_day_forecast` instead.
     */
    daytimeForecast?: Schema$ForecastDayPart;
    /**
     * The local date in the time zone of the location (civil time) which this daily forecast is calculated for. This field may be used for display purposes on the client.
     */
    displayDate?: Schema$Date;
    /**
     * The maximum (high) feels-like temperature throughout the day. **Note:** This field returns an empty object for locations in Japan and South Korea.
     */
    feelsLikeMaxTemperature?: Schema$Temperature;
    /**
     * The minimum (low) feels-like temperature throughout the day. **Note:** This field returns an empty object for locations in Japan and South Korea.
     */
    feelsLikeMinTemperature?: Schema$Temperature;
    /**
     * Output only. The forecasted weather conditions for the full 24-hour day (12am to 12am next day, local time). **Note:** This field is only populated for locations in Japan and South Korea.
     */
    fullDayForecast?: Schema$ForecastDayPart;
    /**
     * The UTC time interval when this forecasted day is starts (inclusive) and ends (exclusive). A day starts at 7am and ends at 7am next day, local time. For example, if the local time zone is UTC-7, then the interval will start at the time `14:00:00.000Z` and end at the same hour the next day. **Note:** For locations in Japan and South Korea, `interval` spans the full 24-hour day from 12am (midnight) to 12am next day, local time, matching `full_day_forecast.interval`.
     */
    interval?: Schema$Interval;
    /**
     * The maximum heat index temperature throughout the day. **Note:** This field returns an empty object for locations in Japan and South Korea.
     */
    maxHeatIndex?: Schema$Temperature;
    /**
     * The maximum (high) temperature throughout the day.
     */
    maxTemperature?: Schema$Temperature;
    /**
     * The minimum (low) temperature throughout the day.
     */
    minTemperature?: Schema$Temperature;
    /**
     * The events related to the moon (e.g. moonrise, moonset).
     */
    moonEvents?: Schema$MoonEvents;
    /**
     * The forecasted weather conditions for the nighttime part of the day (7pm to 7am next day, local time). **Note:** This field is omitted for locations in Japan and South Korea. Use `full_day_forecast` instead.
     */
    nighttimeForecast?: Schema$ForecastDayPart;
    /**
     * The events related to the sun (e.g. sunrise, sunset).
     */
    sunEvents?: Schema$SunEvents;
  }
  /**
   * Represents a forecast record for a part of the day.
   */
  export interface Schema$ForecastDayPart {
    /**
     * Average cloud cover percent. **Note:** This field is omitted from the response for locations in Japan and South Korea.
     */
    cloudCover?: number | null;
    /**
     * The accumulated amount of ice for the part of the day.
     */
    iceThickness?: Schema$IceThickness;
    /**
     * The UTC date and time when this part of the day starts (inclusive) and ends (exclusive). A daytime part starts at 7am and ends at 7pm the same day, local time, and a nighttime part starts at 7pm and ends at 7am the next day, local time. For example: If the local time zone is UTC-7, then the daytime interval will start at the time `14:00:00.000Z` and end at `02:00:00.000Z` the next day and the nighttime interval will start at `02:00:00.000Z` the next day and end at `14:00:00.000Z` that same day. **Note:** When returned within `full_day_forecast` (for locations in Japan and South Korea), `interval` starts at 12am (midnight) and ends at 12am the next day, local time.
     */
    interval?: Schema$Interval;
    /**
     * The forecasted precipitation.
     */
    precipitation?: Schema$Precipitation;
    /**
     * The forecasted percent of relative humidity (values from 0 to 100).
     */
    relativeHumidity?: number | null;
    /**
     * The average thunderstorm probability. **Note:** This field is omitted from the response for locations in Japan and South Korea.
     */
    thunderstormProbability?: number | null;
    /**
     * The maximum forecasted ultraviolet (UV) index.
     */
    uvIndex?: number | null;
    /**
     * The forecasted weather condition.
     */
    weatherCondition?: Schema$WeatherCondition;
    /**
     * The average wind direction and maximum speed and gust.
     */
    wind?: Schema$Wind;
  }
  /**
   * Represents an hourly forecast record at a given location.
   */
  export interface Schema$ForecastHour {
    /**
     * The forecasted air pressure conditions.
     */
    airPressure?: Schema$AirPressure;
    /**
     * The forecasted percentage of the sky covered by clouds (values from 0 to 100). **Note:** This field is omitted from the response for locations in Japan and South Korea.
     */
    cloudCover?: number | null;
    /**
     * The forecasted dew point temperature.
     */
    dewPoint?: Schema$Temperature;
    /**
     * The local date and time in the time zone of the location (civil time) which this hourly forecast is calculated for. This field may be used for display purposes on the client. Note: this date will consist of the year, month, day, hour and offset from UTC.
     */
    displayDateTime?: Schema$DateTime;
    /**
     * The measure of how the temperature will feel like at the requested location.
     */
    feelsLikeTemperature?: Schema$Temperature;
    /**
     * The forecasted heat index temperature. **Note:** For locations in Japan and South Korea, `heatIndex` is returned for high temperatures and omitted otherwise.
     */
    heatIndex?: Schema$Temperature;
    /**
     * The forecasted ice thickness.
     */
    iceThickness?: Schema$IceThickness;
    /**
     * The one hour interval (in UTC time) this forecast data is valid for (the timestamps are rounded down to the closest hour).
     */
    interval?: Schema$Interval;
    /**
     * True if this hour is between the local sunrise (inclusive) and sunset (exclusive) times. Otherwise, it is nighttime (between the sunset and the next sunrise). Note: this hour will be considered as daytime or nighttime if the interval intersects with the local sunrise and sunset times respectively (e.g.: if the interval is from 5am to 6am and sunrise is at 5:59am, then is_daytime will be true).
     */
    isDaytime?: boolean | null;
    /**
     * The forecasted precipitation probability and amount of precipitation accumulated over the last hour.
     */
    precipitation?: Schema$Precipitation;
    /**
     * The forecasted percent of relative humidity (values from 0 to 100).
     */
    relativeHumidity?: number | null;
    /**
     * The forecasted temperature.
     */
    temperature?: Schema$Temperature;
    /**
     * The forecasted thunderstorm probability (values from 0 to 100). **Note:** This field is omitted from the response for locations in Japan and South Korea.
     */
    thunderstormProbability?: number | null;
    /**
     * The forecasted ultraviolet (UV) index.
     */
    uvIndex?: number | null;
    /**
     * The forecasted visibility. **Note:** This field returns an empty object for locations in Japan and South Korea.
     */
    visibility?: Schema$Visibility;
    /**
     * The foreacasted weather condition.
     */
    weatherCondition?: Schema$WeatherCondition;
    /**
     * The forecasted wet bulb temperature, lowest temperature achievable by evaporating water.
     */
    wetBulbTemperature?: Schema$Temperature;
    /**
     * The forecasted wind conditions.
     */
    wind?: Schema$Wind;
    /**
     * The forecasted wind chill, air temperature exposed on the skin. **Note:** For locations in Japan and South Korea, `windChill` is returned for very low temperatures and omitted otherwise.
     */
    windChill?: Schema$Temperature;
  }
  /**
   * Represents an hourly history record at a given location.
   */
  export interface Schema$HistoryHour {
    /**
     * The historical air pressure conditions.
     */
    airPressure?: Schema$AirPressure;
    /**
     * The historical percentage of the sky covered by clouds (values from 0 to 100).
     */
    cloudCover?: number | null;
    /**
     * The historical dew point temperature.
     */
    dewPoint?: Schema$Temperature;
    /**
     * The local date and time in the time zone of the location (civil time) which this hourly record is calculated for. This field may be used for display purposes on the client. Note: this date will consist of the year, month, day, hour and offset from UTC.
     */
    displayDateTime?: Schema$DateTime;
    /**
     * The measure of how the temperature felt like at the requested location.
     */
    feelsLikeTemperature?: Schema$Temperature;
    /**
     * The historical heat index temperature.
     */
    heatIndex?: Schema$Temperature;
    /**
     * The historical ice thickness.
     */
    iceThickness?: Schema$IceThickness;
    /**
     * The one hour interval (in UTC time) this historical data is valid for (the timestamps are rounded down to the closest hour).
     */
    interval?: Schema$Interval;
    /**
     * True if this hour is between the local sunrise (inclusive) and sunset (exclusive) times. Otherwise, it is nighttime (between the sunset and the next sunrise). Note: this hour will be considered as daytime or nighttime if the interval intersects with the local sunrise and sunset times respectively (e.g.: if the interval is from 5am to 6am and sunrise is at 5:59am, then is_daytime will be true).
     */
    isDaytime?: boolean | null;
    /**
     * The historical precipitation probability and amount of precipitation accumulated over the last hour.
     */
    precipitation?: Schema$Precipitation;
    /**
     * The historical percent of relative humidity (values from 0 to 100).
     */
    relativeHumidity?: number | null;
    /**
     * The historical temperature.
     */
    temperature?: Schema$Temperature;
    /**
     * The historical thunderstorm probability (values from 0 to 100).
     */
    thunderstormProbability?: number | null;
    /**
     * The historical ultraviolet (UV) index.
     */
    uvIndex?: number | null;
    /**
     * The historical visibility.
     */
    visibility?: Schema$Visibility;
    /**
     * The historical weather condition.
     */
    weatherCondition?: Schema$WeatherCondition;
    /**
     * The historical wet bulb temperature, lowest temperature achievable by evaporating water.
     */
    wetBulbTemperature?: Schema$Temperature;
    /**
     * The historical wind conditions.
     */
    wind?: Schema$Wind;
    /**
     * The historical wind chill, air temperature exposed on the skin.
     */
    windChill?: Schema$Temperature;
  }
  /**
   * Message that represents an arbitrary HTTP body. It should only be used for payload formats that can't be represented as JSON, such as raw binary or an HTML page. This message can be used both in streaming and non-streaming API methods in the request as well as the response. It can be used as a top-level request field, which is convenient if one wants to extract parameters from either the URL or HTTP template into the request fields and also want access to the raw HTTP body. Example: message GetResourceRequest { // A unique request id. string request_id = 1; // The raw HTTP body is bound to this field. google.api.HttpBody http_body = 2; \} service ResourceService { rpc GetResource(GetResourceRequest) returns (google.api.HttpBody); rpc UpdateResource(google.api.HttpBody) returns (google.protobuf.Empty); \} Example with streaming methods: service CaldavService { rpc GetCalendar(stream google.api.HttpBody) returns (stream google.api.HttpBody); rpc UpdateCalendar(stream google.api.HttpBody) returns (stream google.api.HttpBody); \} Use of this type only changes how the request and response bodies are handled, all other features will continue to work unchanged.
   */
  export interface Schema$HttpBody {
    /**
     * The HTTP Content-Type header value specifying the content type of the body.
     */
    contentType?: string | null;
    /**
     * The HTTP request/response body as raw binary.
     */
    data?: string | null;
    /**
     * Application specific response metadata. Must be set in the first response for streaming APIs.
     */
    extensions?: Array<{[key: string]: any}> | null;
  }
  /**
   * Represents ice thickness conditions.
   */
  export interface Schema$IceThickness {
    /**
     * The ice thickness value.
     */
    thickness?: number | null;
    /**
     * The code that represents the unit used to measure the ice thickness.
     */
    unit?: string | null;
  }
  /**
   * Represents a time interval, encoded as a Timestamp start (inclusive) and a Timestamp end (exclusive). The start must be less than or equal to the end. When the start equals the end, the interval is empty (matches no time). When both start and end are unspecified, the interval matches any time.
   */
  export interface Schema$Interval {
    /**
     * Optional. Exclusive end of the interval. If specified, a Timestamp matching this interval will have to be before the end.
     */
    endTime?: string | null;
    /**
     * Optional. Inclusive start of the interval. If specified, a Timestamp matching this interval will have to be the same or after the start.
     */
    startTime?: string | null;
  }
  /**
   * Localized variant of a text in a particular language.
   */
  export interface Schema$LocalizedText {
    /**
     * The text's BCP-47 language code, such as "en-US" or "sr-Latn". For more information, see http://www.unicode.org/reports/tr35/#Unicode_locale_identifier.
     */
    languageCode?: string | null;
    /**
     * Localized string in the language corresponding to language_code below.
     */
    text?: string | null;
  }
  /**
   * Response for the LookupCurrentConditions RPC - represents the current weather conditions at the requested location.
   */
  export interface Schema$LookupCurrentConditionsResponse {
    /**
     * The current air pressure conditions.
     */
    airPressure?: Schema$AirPressure;
    /**
     * The current percentage of the sky covered by clouds (values from 0 to 100). **Note:** This field is omitted from the response for locations in Japan and South Korea.
     */
    cloudCover?: number | null;
    /**
     * The changes in the current conditions over the last 24 hours.
     */
    currentConditionsHistory?: Schema$CurrentConditionsHistory;
    /**
     * Current time (UTC) associated with the returned data.
     */
    currentTime?: string | null;
    /**
     * The current dew point temperature.
     */
    dewPoint?: Schema$Temperature;
    /**
     * The measure of how the temperature currently feels like at the requested location.
     */
    feelsLikeTemperature?: Schema$Temperature;
    /**
     * The current heat index temperature. **Note:** For locations in Japan and South Korea, `heatIndex` is returned for high temperatures and omitted otherwise.
     */
    heatIndex?: Schema$Temperature;
    /**
     * True if the current time at the requested location is between the local sunrise (inclusive) and the sunset (exclusive) times. Otherwise, it is nighttime (between the sunset and the next sunrise).
     */
    isDaytime?: boolean | null;
    /**
     * The current precipitation probability and amount of precipitation accumulated over the last hour.
     */
    precipitation?: Schema$Precipitation;
    /**
     * The current percent of relative humidity (values from 0 to 100).
     */
    relativeHumidity?: number | null;
    /**
     * The current temperature.
     */
    temperature?: Schema$Temperature;
    /**
     * The current thunderstorm probability (values from 0 to 100). **Note:** This field is omitted from the response for locations in Japan and South Korea.
     */
    thunderstormProbability?: number | null;
    /**
     * The time zone at the requested location.
     */
    timeZone?: Schema$TimeZone;
    /**
     * The current ultraviolet (UV) index.
     */
    uvIndex?: number | null;
    /**
     * The current visibility. **Note:** This field returns an empty object for locations in Japan and South Korea.
     */
    visibility?: Schema$Visibility;
    /**
     * The current weather condition.
     */
    weatherCondition?: Schema$WeatherCondition;
    /**
     * The current wind conditions.
     */
    wind?: Schema$Wind;
    /**
     * The current wind chill, air temperature exposed on the skin. **Note:** For locations in Japan and South Korea, `windChill` is returned for very low temperatures and omitted otherwise.
     */
    windChill?: Schema$Temperature;
  }
  /**
   * Response for the LookupForecastDays RPC.
   */
  export interface Schema$LookupForecastDaysResponse {
    /**
     * The daily forecast records, according to the number of days and page size specified in the request.
     */
    forecastDays?: Schema$ForecastDay[];
    /**
     * The token to retrieve the next page.
     */
    nextPageToken?: string | null;
    /**
     * The time zone at the requested location.
     */
    timeZone?: Schema$TimeZone;
  }
  /**
   * Response for the LookupForecastHours RPC.
   */
  export interface Schema$LookupForecastHoursResponse {
    /**
     * The hourly forecast records, according to the number of hours and page size specified in the request.
     */
    forecastHours?: Schema$ForecastHour[];
    /**
     * The token to retrieve the next page. **Note:** For locations in Japan and South Korea, pagination terminates after 72 hours of forecast data have been returned.
     */
    nextPageToken?: string | null;
    /**
     * The time zone at the requested location.
     */
    timeZone?: Schema$TimeZone;
  }
  /**
   * Response for the LookupForecastMinutes RPC.
   */
  export interface Schema$LookupForecastMinutesResponse {
    /**
     * The token to retrieve the next page.
     */
    nextPageToken?: string | null;
    /**
     * The overall timeframe for the predictions.
     */
    overallPredictionTimeframe?: Schema$Interval;
    /**
     * The minute-level prediction segments.
     */
    segments?: Schema$PrecipitationSegment[];
    /**
     * The time zone at the requested location.
     */
    timeZone?: Schema$TimeZone;
  }
  /**
   * Response for the LookupHistoryHours RPC.
   */
  export interface Schema$LookupHistoryHoursResponse {
    /**
     * The hourly historical records, according to the number of hours and page size specified in the request.
     */
    historyHours?: Schema$HistoryHour[];
    /**
     * The token to retrieve the next page.
     */
    nextPageToken?: string | null;
    /**
     * The time zone at the requested location.
     */
    timeZone?: Schema$TimeZone;
  }
  /**
   * Response for the LookupPublicAlerts RPC.
   */
  export interface Schema$LookupPublicAlertsResponse {
    /**
     * A token that can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.
     */
    nextPageToken?: string | null;
    /**
     * The ISO_3166-1 alpha-2 code of the region corresponding to the location provided in the request. The region is stated using ISO_3166-1_alpha-2.
     */
    regionCode?: string | null;
    /**
     * The public weather alert records, according to the number of alerts and page size specified in the request.
     */
    weatherAlerts?: Schema$PublicAlerts[];
  }
  /**
   * Represents the events related to the moon (e.g. moonrise, moonset).
   */
  export interface Schema$MoonEvents {
    /**
     * Optional. The moon phase (a.k.a. lunar phase).
     */
    moonPhase?: string | null;
    /**
     * The time when the upper limb of the moon appears above the horizon (see https://en.wikipedia.org/wiki/Moonrise_and_moonset). NOTE: For most cases, there'll be a single moon rise time per day. In other cases, the list might be empty (e.g. when the moon rises after next day midnight). However, in unique cases (e.g. in polar regions), the list may contain more than one value. In these cases, the values are sorted in ascending order.
     */
    moonriseTimes?: string[] | null;
    /**
     * The time when the upper limb of the moon disappears below the horizon (see https://en.wikipedia.org/wiki/Moonrise_and_moonset). NOTE: For most cases, there'll be a single moon set time per day. In other cases, the list might be empty (e.g. when the moon sets after next day midnight). However, in unique cases (e.g. in polar regions), the list may contain more than one value. In these cases, the values are sorted in ascending order.
     */
    moonsetTimes?: string[] | null;
  }
  /**
   * Represents a set of precipitation values at a given location.
   */
  export interface Schema$Precipitation {
    /**
     * The probability of precipitation (values from 0 to 100).
     */
    probability?: Schema$PrecipitationProbability;
    /**
     * The total liquid water equivalent of all precipitation (rain, snow, ice, etc.) that is predicted to fall over a period of time. Note: QPF is an abbreviation for Quantitative Precipitation Forecast (please see the QuantitativePrecipitationForecast definition for more details).
     */
    qpf?: Schema$QuantitativePrecipitationForecast;
    /**
     * The amount of snow that is predicted to fall over a period of time, assuming no melting or compaction. Note: This is the actual snow amount, not its liquid water equivalent. QPF is an abbreviation for Quantitative Precipitation Forecast (please see the QuantitativePrecipitationForecast definition for more details).
     */
    snowQpf?: Schema$QuantitativePrecipitationForecast;
  }
  /**
   * Represents the probability of precipitation at a given location.
   */
  export interface Schema$PrecipitationProbability {
    /**
     * A percentage from 0 to 100 that indicates the chances of precipitation.
     */
    percent?: number | null;
    /**
     * Optional. A code that indicates the type of precipitation.
     */
    type?: string | null;
  }
  /**
   * Represents a segment of precipitation forecast data.
   */
  export interface Schema$PrecipitationSegment {
    /**
     * Precipitation intensity of the segment.
     */
    intensity?: string | null;
    /**
     * The chance of precipitation. Values are in percentages ranging from 0 to 100.
     */
    probability?: number | null;
    /**
     * Quantitative precipitation forecast
     */
    qpf?: Schema$QuantitativePrecipitationForecast;
    /**
     * Snow quantitative precipitation forecast
     */
    snowfallAmount?: Schema$QuantitativePrecipitationForecast;
    /**
     * The timeframe relevant to the segment.
     */
    timeFrame?: Schema$Interval;
    /**
     * The type of precipitation.
     */
    type?: string | null;
  }
  /**
   * Represents the public weather alerts.
   */
  export interface Schema$PublicAlerts {
    /**
     * The unique identifier for this alert.
     */
    alertId?: string | null;
    /**
     * The localized title for the alert.
     */
    alertTitle?: Schema$LocalizedText;
    /**
     * The name of the area where the alert is issued.
     */
    areaName?: string | null;
    /**
     * Optional. The certainty of the alert.
     */
    certainty?: string | null;
    /**
     * Details of the publisher that issued the alert.
     */
    dataSource?: Schema$DataSource;
    /**
     * The latest text describing the alert as issued by the official authority. Please note that while this field should be localized, it is not guaranteed that it will be.
     */
    description?: string | null;
    /**
     * Optional. The type of weather event.
     */
    eventType?: string | null;
    /**
     * The expiration time of the event.
     */
    expirationTime?: string | null;
    /**
     * Instructions recommended by the publisher. Please note that while this field should be localized, it is not guaranteed that it will be.
     */
    instruction?: string[] | null;
    /**
     * A GeoJSON representation of the areas where the alert is issued. The GeoJSON data must be in RFC 7946 format and represent either a Polygon (for a single contiguous area) or a MultiPolygon (for multiple distinct areas). Example: { "type": "Polygon", "coordinates": [ [ [-1, -1], [-1, 0], [0, 0], [-1, -1] ] ] \} A sample MultiPolygon GeoJson string looks like: { "type": "MultiPolygon", "coordinates": [ [ [0, 0], [-1, 0], [-1, 1], [0, 0] ], [ [0, 0], [-2, 0], [-2, 2], [0, 0] ] ] \}
     */
    polygon?: string | null;
    /**
     * Safety recommendations directive to the user, these can be provided by the publisher or other authorities.
     */
    safetyRecommendations?: Schema$SafetyRecommendation[];
    /**
     * Optional. The severity level of the alert.
     */
    severity?: string | null;
    /**
     * The start time of the event.
     */
    startTime?: string | null;
    /**
     * The time zone offset from UTC for the location of the alert. The value is formatted as a string ending in 's', e.g., "-14400s" for 4 hours behind UTC.
     */
    timezoneOffset?: string | null;
    /**
     * Optional. The urgency of the alert.
     */
    urgency?: string | null;
  }
  /**
   * Represents the expected amount of melted precipitation accumulated over a specified time period over a specified area (reference: https://en.wikipedia.org/wiki/Quantitative_precipitation_forecast) - usually abbreviated QPF for short.
   */
  export interface Schema$QuantitativePrecipitationForecast {
    /**
     * The amount of precipitation, measured as liquid water equivalent, that has accumulated over a period of time.
     */
    quantity?: number | null;
    /**
     * The code of the unit used to measure the amount of accumulated precipitation.
     */
    unit?: string | null;
  }
  /**
   * Represents a safety recommendation.
   */
  export interface Schema$SafetyRecommendation {
    /**
     * A directive to the user. Please note that while this field should be localized, it is not guaranteed that it will be.
     */
    directive?: string | null;
    /**
     * An optional subtext for the directive, which may contain additional context for the user. Please note that while this field should be localized, it is not guaranteed that it will be.
     */
    subtext?: string | null;
  }
  /**
   * Represents the events related to the sun (e.g. sunrise, sunset).
   */
  export interface Schema$SunEvents {
    /**
     * The time when the sun rises. NOTE: In some unique cases (e.g. north of the artic circle) there may be no sunrise time for a day. In these cases, this field will be unset.
     */
    sunriseTime?: string | null;
    /**
     * The time when the sun sets. NOTE: In some unique cases (e.g. north of the artic circle) there may be no sunset time for a day. In these cases, this field will be unset.
     */
    sunsetTime?: string | null;
  }
  /**
   * Represents a temperature value.
   */
  export interface Schema$Temperature {
    /**
     * The temperature value (in degrees) in the specified unit.
     */
    degrees?: number | null;
    /**
     * Optional. The code for the unit used to measure the temperature value.
     */
    unit?: string | null;
  }
  /**
   * Represents a time zone from the [IANA Time Zone Database](https://www.iana.org/time-zones).
   */
  export interface Schema$TimeZone {
    /**
     * IANA Time Zone Database time zone. For example "America/New_York".
     */
    id?: string | null;
    /**
     * Optional. IANA Time Zone Database version number. For example "2019a".
     */
    version?: string | null;
  }
  /**
   * Represents visibility conditions, the distance at which objects can be discerned.
   */
  export interface Schema$Visibility {
    /**
     * The visibility distance in the specified unit.
     */
    distance?: number | null;
    /**
     * The code that represents the unit used to measure the distance.
     */
    unit?: string | null;
  }
  /**
   * Represents a weather condition for a given location at a given period of time. Disclaimer: Weather icons and condition codes are subject to change. Google may introduce new codes and icons or update existing ones as needed. We encourage you to refer to this documentation regularly for the most up-to-date information.
   */
  export interface Schema$WeatherCondition {
    /**
     * The textual description for this weather condition (localized).
     */
    description?: Schema$LocalizedText;
    /**
     * The base URI for the icon not including the file type extension. To display the icon, append a theme if desired and the file type extension (`.png` or `.svg`) to this URI. By default, the icon is light themed, but `_dark` can be appended for dark mode. For example: "https://maps.gstatic.com/weather/v1/dust.svg" or "https://maps.gstatic.com/weather/v1/dust_dark.svg", where `icon_base_uri` is "https://maps.gstatic.com/weather/v1/dust". **Note:** For weather condition types returned only in Japan and South Korea, `icon_base_uri` returns the `not_available` icon URI.
     */
    iconBaseUri?: string | null;
    /**
     * The type of weather condition.
     */
    type?: string | null;
  }
  /**
   * Represents a set of wind properties.
   */
  export interface Schema$Wind {
    /**
     * The direction of the wind, the angle it is coming from.
     */
    direction?: Schema$WindDirection;
    /**
     * The wind gust (sudden increase in the wind speed). **Note:** Wind gust is not supported for locations in Japan and South Korea across the `currentConditions`, `forecast.hours`, and `forecast.days` endpoints. It is omitted from the `Wind` object.
     */
    gust?: Schema$WindSpeed;
    /**
     * The speed of the wind.
     */
    speed?: Schema$WindSpeed;
  }
  /**
   * Represents the direction from which the wind originates.
   */
  export interface Schema$WindDirection {
    /**
     * Optional. The code that represents the cardinal direction from which the wind is blowing.
     */
    cardinal?: string | null;
    /**
     * The direction of the wind in degrees (values from 0 to 360).
     */
    degrees?: number | null;
  }
  /**
   * Represents the speed of the wind.
   */
  export interface Schema$WindSpeed {
    /**
     * Optional. The code that represents the unit used to measure the wind speed.
     */
    unit?: string | null;
    /**
     * The value of the wind speed.
     */
    value?: number | null;
  }

  export class Resource$Currentconditions {
    context: APIRequestContext;
    constructor(context: APIRequestContext) {
      this.context = context;
    }

    /**
     * Returns the current weather conditions at a given location.
     * @example
     * ```js
     * // Before running the sample:
     * // - Enable the API at:
     * //   https://console.developers.google.com/apis/api/weather.googleapis.com
     * // - Login into gcloud by running:
     * //   ```sh
     * //   $ gcloud auth application-default login
     * //   ```
     * // - Install the npm module by running:
     * //   ```sh
     * //   $ npm install googleapis
     * //   ```
     *
     * const {google} = require('googleapis');
     * const weather = google.weather('v1');
     *
     * async function main() {
     *   const auth = new google.auth.GoogleAuth({
     *     // Scopes can be specified either as an array or as a single, space-delimited string.
     *     scopes: ['https://www.googleapis.com/auth/cloud-platform'],
     *   });
     *
     *   // Acquire an auth client, and bind it to all future calls
     *   const authClient = await auth.getClient();
     *   google.options({auth: authClient});
     *
     *   // Do the magic
     *   const res = await weather.currentConditions.lookup({
     *     // Optional. Allows the client to choose the language for the response. If data cannot be provided for that language, the API uses the closest match. Allowed values rely on the IETF BCP-47 standard. The default value is "en".
     *     languageCode: 'placeholder-value',
     *     // The latitude in degrees. It must be in the range [-90.0, +90.0].
     *     'location.latitude': 'placeholder-value',
     *     // The longitude in degrees. It must be in the range [-180.0, +180.0].
     *     'location.longitude': 'placeholder-value',
     *     // Optional. The units system to use for the returned weather conditions. If not provided, the returned weather conditions will be in the metric system (default = METRIC).
     *     unitsSystem: 'placeholder-value',
     *   });
     *   console.log(res.data);
     *
     *   // Example response
     *   // {
     *   //   "airPressure": {},
     *   //   "cloudCover": 0,
     *   //   "currentConditionsHistory": {},
     *   //   "currentTime": "my_currentTime",
     *   //   "dewPoint": {},
     *   //   "feelsLikeTemperature": {},
     *   //   "heatIndex": {},
     *   //   "isDaytime": false,
     *   //   "precipitation": {},
     *   //   "relativeHumidity": 0,
     *   //   "temperature": {},
     *   //   "thunderstormProbability": 0,
     *   //   "timeZone": {},
     *   //   "uvIndex": 0,
     *   //   "visibility": {},
     *   //   "weatherCondition": {},
     *   //   "wind": {},
     *   //   "windChill": {}
     *   // }
     * }
     *
     * main().catch(e => {
     *   console.error(e);
     *   throw e;
     * });
     *
     * ```
     *
     * @param params - Parameters for request
     * @param options - Optionally override request options, such as `url`, `method`, and `encoding`.
     * @param callback - Optional callback that handles the response.
     * @returns A promise if used with async/await, or void if used with a callback.
     */
    lookup(
      params: Params$Resource$Currentconditions$Lookup,
      options: StreamMethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Readable>>;
    lookup(
      params?: Params$Resource$Currentconditions$Lookup,
      options?: MethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Schema$LookupCurrentConditionsResponse>>;
    lookup(
      params: Params$Resource$Currentconditions$Lookup,
      options: StreamMethodOptions | BodyResponseCallback<Readable>,
      callback: BodyResponseCallback<Readable>
    ): void;
    lookup(
      params: Params$Resource$Currentconditions$Lookup,
      options:
        | MethodOptions
        | BodyResponseCallback<Schema$LookupCurrentConditionsResponse>,
      callback: BodyResponseCallback<Schema$LookupCurrentConditionsResponse>
    ): void;
    lookup(
      params: Params$Resource$Currentconditions$Lookup,
      callback: BodyResponseCallback<Schema$LookupCurrentConditionsResponse>
    ): void;
    lookup(
      callback: BodyResponseCallback<Schema$LookupCurrentConditionsResponse>
    ): void;
    lookup(
      paramsOrCallback?:
        | Params$Resource$Currentconditions$Lookup
        | BodyResponseCallback<Schema$LookupCurrentConditionsResponse>
        | BodyResponseCallback<Readable>,
      optionsOrCallback?:
        | MethodOptions
        | StreamMethodOptions
        | BodyResponseCallback<Schema$LookupCurrentConditionsResponse>
        | BodyResponseCallback<Readable>,
      callback?:
        | BodyResponseCallback<Schema$LookupCurrentConditionsResponse>
        | BodyResponseCallback<Readable>
    ):
      | void
      | Promise<GaxiosResponseWithHTTP2<Schema$LookupCurrentConditionsResponse>>
      | Promise<GaxiosResponseWithHTTP2<Readable>> {
      let params = (paramsOrCallback ||
        {}) as Params$Resource$Currentconditions$Lookup;
      let options = (optionsOrCallback || {}) as MethodOptions;

      if (typeof paramsOrCallback === 'function') {
        callback = paramsOrCallback;
        params = {} as Params$Resource$Currentconditions$Lookup;
        options = {};
      }

      if (typeof optionsOrCallback === 'function') {
        callback = optionsOrCallback;
        options = {};
      }

      const rootUrl = options.rootUrl || 'https://weather.googleapis.com/';
      const parameters = {
        options: Object.assign(
          {
            url: (rootUrl + '/v1/currentConditions:lookup').replace(
              /([^:]\/)\/+/g,
              '$1'
            ),
            method: 'GET',
            apiVersion: '',
          },
          options
        ),
        params,
        requiredParams: [],
        pathParams: [],
        context: this.context,
      };
      if (callback) {
        createAPIRequest<Schema$LookupCurrentConditionsResponse>(
          parameters,
          callback as BodyResponseCallback<unknown>
        );
      } else {
        return createAPIRequest<Schema$LookupCurrentConditionsResponse>(
          parameters
        );
      }
    }
  }

  export interface Params$Resource$Currentconditions$Lookup extends StandardParameters {
    /**
     * Optional. Allows the client to choose the language for the response. If data cannot be provided for that language, the API uses the closest match. Allowed values rely on the IETF BCP-47 standard. The default value is "en".
     */
    languageCode?: string;
    /**
     * The latitude in degrees. It must be in the range [-90.0, +90.0].
     */
    'location.latitude'?: number;
    /**
     * The longitude in degrees. It must be in the range [-180.0, +180.0].
     */
    'location.longitude'?: number;
    /**
     * Optional. The units system to use for the returned weather conditions. If not provided, the returned weather conditions will be in the metric system (default = METRIC).
     */
    unitsSystem?: string;
  }

  export class Resource$Forecast {
    context: APIRequestContext;
    days: Resource$Forecast$Days;
    hours: Resource$Forecast$Hours;
    minutes: Resource$Forecast$Minutes;
    constructor(context: APIRequestContext) {
      this.context = context;
      this.days = new Resource$Forecast$Days(this.context);
      this.hours = new Resource$Forecast$Hours(this.context);
      this.minutes = new Resource$Forecast$Minutes(this.context);
    }
  }

  export class Resource$Forecast$Days {
    context: APIRequestContext;
    constructor(context: APIRequestContext) {
      this.context = context;
    }

    /**
     * Returns up to 10 days of daily forecasts at a given location, starting from the current day.
     * @example
     * ```js
     * // Before running the sample:
     * // - Enable the API at:
     * //   https://console.developers.google.com/apis/api/weather.googleapis.com
     * // - Login into gcloud by running:
     * //   ```sh
     * //   $ gcloud auth application-default login
     * //   ```
     * // - Install the npm module by running:
     * //   ```sh
     * //   $ npm install googleapis
     * //   ```
     *
     * const {google} = require('googleapis');
     * const weather = google.weather('v1');
     *
     * async function main() {
     *   const auth = new google.auth.GoogleAuth({
     *     // Scopes can be specified either as an array or as a single, space-delimited string.
     *     scopes: ['https://www.googleapis.com/auth/cloud-platform'],
     *   });
     *
     *   // Acquire an auth client, and bind it to all future calls
     *   const authClient = await auth.getClient();
     *   google.options({auth: authClient});
     *
     *   // Do the magic
     *   const res = await weather.forecast.days.lookup({
     *     // Optional. Limits the amount of total days to fetch starting from the current day - a value from 1 to 10 (inclusive). The default value is the maximum allowed value of 10.
     *     days: 'placeholder-value',
     *     // Optional. Allows the client to choose the language for the response. If data cannot be provided for that language, the API uses the closest match. Allowed values rely on the IETF BCP-47 standard. The default value is "en".
     *     languageCode: 'placeholder-value',
     *     // The latitude in degrees. It must be in the range [-90.0, +90.0].
     *     'location.latitude': 'placeholder-value',
     *     // The longitude in degrees. It must be in the range [-180.0, +180.0].
     *     'location.longitude': 'placeholder-value',
     *     // Optional. The maximum number of daily forecast records to return per page - a value from 1 to 10 (inclusive). The default value is 5.
     *     pageSize: 'placeholder-value',
     *     // Optional. A page token received from a previous request. It is used to retrieve the subsequent page.
     *     pageToken: 'placeholder-value',
     *     // Optional. The units system to use for the returned weather conditions. If not provided, the returned weather conditions will be in the metric system (default = METRIC).
     *     unitsSystem: 'placeholder-value',
     *   });
     *   console.log(res.data);
     *
     *   // Example response
     *   // {
     *   //   "forecastDays": [],
     *   //   "nextPageToken": "my_nextPageToken",
     *   //   "timeZone": {}
     *   // }
     * }
     *
     * main().catch(e => {
     *   console.error(e);
     *   throw e;
     * });
     *
     * ```
     *
     * @param params - Parameters for request
     * @param options - Optionally override request options, such as `url`, `method`, and `encoding`.
     * @param callback - Optional callback that handles the response.
     * @returns A promise if used with async/await, or void if used with a callback.
     */
    lookup(
      params: Params$Resource$Forecast$Days$Lookup,
      options: StreamMethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Readable>>;
    lookup(
      params?: Params$Resource$Forecast$Days$Lookup,
      options?: MethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Schema$LookupForecastDaysResponse>>;
    lookup(
      params: Params$Resource$Forecast$Days$Lookup,
      options: StreamMethodOptions | BodyResponseCallback<Readable>,
      callback: BodyResponseCallback<Readable>
    ): void;
    lookup(
      params: Params$Resource$Forecast$Days$Lookup,
      options:
        MethodOptions | BodyResponseCallback<Schema$LookupForecastDaysResponse>,
      callback: BodyResponseCallback<Schema$LookupForecastDaysResponse>
    ): void;
    lookup(
      params: Params$Resource$Forecast$Days$Lookup,
      callback: BodyResponseCallback<Schema$LookupForecastDaysResponse>
    ): void;
    lookup(
      callback: BodyResponseCallback<Schema$LookupForecastDaysResponse>
    ): void;
    lookup(
      paramsOrCallback?:
        | Params$Resource$Forecast$Days$Lookup
        | BodyResponseCallback<Schema$LookupForecastDaysResponse>
        | BodyResponseCallback<Readable>,
      optionsOrCallback?:
        | MethodOptions
        | StreamMethodOptions
        | BodyResponseCallback<Schema$LookupForecastDaysResponse>
        | BodyResponseCallback<Readable>,
      callback?:
        | BodyResponseCallback<Schema$LookupForecastDaysResponse>
        | BodyResponseCallback<Readable>
    ):
      | void
      | Promise<GaxiosResponseWithHTTP2<Schema$LookupForecastDaysResponse>>
      | Promise<GaxiosResponseWithHTTP2<Readable>> {
      let params = (paramsOrCallback ||
        {}) as Params$Resource$Forecast$Days$Lookup;
      let options = (optionsOrCallback || {}) as MethodOptions;

      if (typeof paramsOrCallback === 'function') {
        callback = paramsOrCallback;
        params = {} as Params$Resource$Forecast$Days$Lookup;
        options = {};
      }

      if (typeof optionsOrCallback === 'function') {
        callback = optionsOrCallback;
        options = {};
      }

      const rootUrl = options.rootUrl || 'https://weather.googleapis.com/';
      const parameters = {
        options: Object.assign(
          {
            url: (rootUrl + '/v1/forecast/days:lookup').replace(
              /([^:]\/)\/+/g,
              '$1'
            ),
            method: 'GET',
            apiVersion: '',
          },
          options
        ),
        params,
        requiredParams: [],
        pathParams: [],
        context: this.context,
      };
      if (callback) {
        createAPIRequest<Schema$LookupForecastDaysResponse>(
          parameters,
          callback as BodyResponseCallback<unknown>
        );
      } else {
        return createAPIRequest<Schema$LookupForecastDaysResponse>(parameters);
      }
    }
  }

  export interface Params$Resource$Forecast$Days$Lookup extends StandardParameters {
    /**
     * Optional. Limits the amount of total days to fetch starting from the current day - a value from 1 to 10 (inclusive). The default value is the maximum allowed value of 10.
     */
    days?: number;
    /**
     * Optional. Allows the client to choose the language for the response. If data cannot be provided for that language, the API uses the closest match. Allowed values rely on the IETF BCP-47 standard. The default value is "en".
     */
    languageCode?: string;
    /**
     * The latitude in degrees. It must be in the range [-90.0, +90.0].
     */
    'location.latitude'?: number;
    /**
     * The longitude in degrees. It must be in the range [-180.0, +180.0].
     */
    'location.longitude'?: number;
    /**
     * Optional. The maximum number of daily forecast records to return per page - a value from 1 to 10 (inclusive). The default value is 5.
     */
    pageSize?: number;
    /**
     * Optional. A page token received from a previous request. It is used to retrieve the subsequent page.
     */
    pageToken?: string;
    /**
     * Optional. The units system to use for the returned weather conditions. If not provided, the returned weather conditions will be in the metric system (default = METRIC).
     */
    unitsSystem?: string;
  }

  export class Resource$Forecast$Hours {
    context: APIRequestContext;
    constructor(context: APIRequestContext) {
      this.context = context;
    }

    /**
     * Returns up to 240 hours of hourly forecasts at a given location, starting from the current hour. **Note:** For locations in Japan and South Korea, the maximum available hourly forecast horizon is 72 hours (3 days).
     * @example
     * ```js
     * // Before running the sample:
     * // - Enable the API at:
     * //   https://console.developers.google.com/apis/api/weather.googleapis.com
     * // - Login into gcloud by running:
     * //   ```sh
     * //   $ gcloud auth application-default login
     * //   ```
     * // - Install the npm module by running:
     * //   ```sh
     * //   $ npm install googleapis
     * //   ```
     *
     * const {google} = require('googleapis');
     * const weather = google.weather('v1');
     *
     * async function main() {
     *   const auth = new google.auth.GoogleAuth({
     *     // Scopes can be specified either as an array or as a single, space-delimited string.
     *     scopes: ['https://www.googleapis.com/auth/cloud-platform'],
     *   });
     *
     *   // Acquire an auth client, and bind it to all future calls
     *   const authClient = await auth.getClient();
     *   google.options({auth: authClient});
     *
     *   // Do the magic
     *   const res = await weather.forecast.hours.lookup({
     *     // Optional. Limits the amount of total hours to fetch starting from the current hour - a value from 1 to 240 (inclusive). The default is the maximum allowed value of 240.
     *     hours: 'placeholder-value',
     *     // Optional. Allows the client to choose the language for the response. If data cannot be provided for that language, the API uses the closest match. Allowed values rely on the IETF BCP-47 standard. The default value is "en".
     *     languageCode: 'placeholder-value',
     *     // The latitude in degrees. It must be in the range [-90.0, +90.0].
     *     'location.latitude': 'placeholder-value',
     *     // The longitude in degrees. It must be in the range [-180.0, +180.0].
     *     'location.longitude': 'placeholder-value',
     *     // Optional. The maximum number of hourly forecast records to return per page - a value from 1 to 24 (inclusive). The default is the maximum allowed value of 24.
     *     pageSize: 'placeholder-value',
     *     // Optional. A page token received from a previous request. It is used to retrieve the subsequent page.
     *     pageToken: 'placeholder-value',
     *     // Optional. The units system to use for the returned weather conditions. If not provided, the returned weather conditions will be in the metric system (default = METRIC).
     *     unitsSystem: 'placeholder-value',
     *   });
     *   console.log(res.data);
     *
     *   // Example response
     *   // {
     *   //   "forecastHours": [],
     *   //   "nextPageToken": "my_nextPageToken",
     *   //   "timeZone": {}
     *   // }
     * }
     *
     * main().catch(e => {
     *   console.error(e);
     *   throw e;
     * });
     *
     * ```
     *
     * @param params - Parameters for request
     * @param options - Optionally override request options, such as `url`, `method`, and `encoding`.
     * @param callback - Optional callback that handles the response.
     * @returns A promise if used with async/await, or void if used with a callback.
     */
    lookup(
      params: Params$Resource$Forecast$Hours$Lookup,
      options: StreamMethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Readable>>;
    lookup(
      params?: Params$Resource$Forecast$Hours$Lookup,
      options?: MethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Schema$LookupForecastHoursResponse>>;
    lookup(
      params: Params$Resource$Forecast$Hours$Lookup,
      options: StreamMethodOptions | BodyResponseCallback<Readable>,
      callback: BodyResponseCallback<Readable>
    ): void;
    lookup(
      params: Params$Resource$Forecast$Hours$Lookup,
      options:
        | MethodOptions
        | BodyResponseCallback<Schema$LookupForecastHoursResponse>,
      callback: BodyResponseCallback<Schema$LookupForecastHoursResponse>
    ): void;
    lookup(
      params: Params$Resource$Forecast$Hours$Lookup,
      callback: BodyResponseCallback<Schema$LookupForecastHoursResponse>
    ): void;
    lookup(
      callback: BodyResponseCallback<Schema$LookupForecastHoursResponse>
    ): void;
    lookup(
      paramsOrCallback?:
        | Params$Resource$Forecast$Hours$Lookup
        | BodyResponseCallback<Schema$LookupForecastHoursResponse>
        | BodyResponseCallback<Readable>,
      optionsOrCallback?:
        | MethodOptions
        | StreamMethodOptions
        | BodyResponseCallback<Schema$LookupForecastHoursResponse>
        | BodyResponseCallback<Readable>,
      callback?:
        | BodyResponseCallback<Schema$LookupForecastHoursResponse>
        | BodyResponseCallback<Readable>
    ):
      | void
      | Promise<GaxiosResponseWithHTTP2<Schema$LookupForecastHoursResponse>>
      | Promise<GaxiosResponseWithHTTP2<Readable>> {
      let params = (paramsOrCallback ||
        {}) as Params$Resource$Forecast$Hours$Lookup;
      let options = (optionsOrCallback || {}) as MethodOptions;

      if (typeof paramsOrCallback === 'function') {
        callback = paramsOrCallback;
        params = {} as Params$Resource$Forecast$Hours$Lookup;
        options = {};
      }

      if (typeof optionsOrCallback === 'function') {
        callback = optionsOrCallback;
        options = {};
      }

      const rootUrl = options.rootUrl || 'https://weather.googleapis.com/';
      const parameters = {
        options: Object.assign(
          {
            url: (rootUrl + '/v1/forecast/hours:lookup').replace(
              /([^:]\/)\/+/g,
              '$1'
            ),
            method: 'GET',
            apiVersion: '',
          },
          options
        ),
        params,
        requiredParams: [],
        pathParams: [],
        context: this.context,
      };
      if (callback) {
        createAPIRequest<Schema$LookupForecastHoursResponse>(
          parameters,
          callback as BodyResponseCallback<unknown>
        );
      } else {
        return createAPIRequest<Schema$LookupForecastHoursResponse>(parameters);
      }
    }
  }

  export interface Params$Resource$Forecast$Hours$Lookup extends StandardParameters {
    /**
     * Optional. Limits the amount of total hours to fetch starting from the current hour - a value from 1 to 240 (inclusive). The default is the maximum allowed value of 240.
     */
    hours?: number;
    /**
     * Optional. Allows the client to choose the language for the response. If data cannot be provided for that language, the API uses the closest match. Allowed values rely on the IETF BCP-47 standard. The default value is "en".
     */
    languageCode?: string;
    /**
     * The latitude in degrees. It must be in the range [-90.0, +90.0].
     */
    'location.latitude'?: number;
    /**
     * The longitude in degrees. It must be in the range [-180.0, +180.0].
     */
    'location.longitude'?: number;
    /**
     * Optional. The maximum number of hourly forecast records to return per page - a value from 1 to 24 (inclusive). The default is the maximum allowed value of 24.
     */
    pageSize?: number;
    /**
     * Optional. A page token received from a previous request. It is used to retrieve the subsequent page.
     */
    pageToken?: string;
    /**
     * Optional. The units system to use for the returned weather conditions. If not provided, the returned weather conditions will be in the metric system (default = METRIC).
     */
    unitsSystem?: string;
  }

  export class Resource$Forecast$Minutes {
    context: APIRequestContext;
    constructor(context: APIRequestContext) {
      this.context = context;
    }

    /**
     * Returns minute-level precipitation nowcast events for up to 6 hours.
     * @example
     * ```js
     * // Before running the sample:
     * // - Enable the API at:
     * //   https://console.developers.google.com/apis/api/weather.googleapis.com
     * // - Login into gcloud by running:
     * //   ```sh
     * //   $ gcloud auth application-default login
     * //   ```
     * // - Install the npm module by running:
     * //   ```sh
     * //   $ npm install googleapis
     * //   ```
     *
     * const {google} = require('googleapis');
     * const weather = google.weather('v1');
     *
     * async function main() {
     *   const auth = new google.auth.GoogleAuth({
     *     // Scopes can be specified either as an array or as a single, space-delimited string.
     *     scopes: ['https://www.googleapis.com/auth/cloud-platform'],
     *   });
     *
     *   // Acquire an auth client, and bind it to all future calls
     *   const authClient = await auth.getClient();
     *   google.options({auth: authClient});
     *
     *   // Do the magic
     *   const res = await weather.forecast.minutes.lookup({
     *     // The latitude in degrees. It must be in the range [-90.0, +90.0].
     *     'location.latitude': 'placeholder-value',
     *     // The longitude in degrees. It must be in the range [-180.0, +180.0].
     *     'location.longitude': 'placeholder-value',
     *     // Optional. The maximum number of forecast records to return per page.
     *     pageSize: 'placeholder-value',
     *     // Optional. A page token received from a previous request. It is used to retrieve the subsequent page.
     *     pageToken: 'placeholder-value',
     *     // Optional. The units system to use for the returned weather conditions. If not provided, the returned weather conditions will be in the metric system (default = METRIC).
     *     unitsSystem: 'placeholder-value',
     *   });
     *   console.log(res.data);
     *
     *   // Example response
     *   // {
     *   //   "nextPageToken": "my_nextPageToken",
     *   //   "overallPredictionTimeframe": {},
     *   //   "segments": [],
     *   //   "timeZone": {}
     *   // }
     * }
     *
     * main().catch(e => {
     *   console.error(e);
     *   throw e;
     * });
     *
     * ```
     *
     * @param params - Parameters for request
     * @param options - Optionally override request options, such as `url`, `method`, and `encoding`.
     * @param callback - Optional callback that handles the response.
     * @returns A promise if used with async/await, or void if used with a callback.
     */
    lookup(
      params: Params$Resource$Forecast$Minutes$Lookup,
      options: StreamMethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Readable>>;
    lookup(
      params?: Params$Resource$Forecast$Minutes$Lookup,
      options?: MethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Schema$LookupForecastMinutesResponse>>;
    lookup(
      params: Params$Resource$Forecast$Minutes$Lookup,
      options: StreamMethodOptions | BodyResponseCallback<Readable>,
      callback: BodyResponseCallback<Readable>
    ): void;
    lookup(
      params: Params$Resource$Forecast$Minutes$Lookup,
      options:
        | MethodOptions
        | BodyResponseCallback<Schema$LookupForecastMinutesResponse>,
      callback: BodyResponseCallback<Schema$LookupForecastMinutesResponse>
    ): void;
    lookup(
      params: Params$Resource$Forecast$Minutes$Lookup,
      callback: BodyResponseCallback<Schema$LookupForecastMinutesResponse>
    ): void;
    lookup(
      callback: BodyResponseCallback<Schema$LookupForecastMinutesResponse>
    ): void;
    lookup(
      paramsOrCallback?:
        | Params$Resource$Forecast$Minutes$Lookup
        | BodyResponseCallback<Schema$LookupForecastMinutesResponse>
        | BodyResponseCallback<Readable>,
      optionsOrCallback?:
        | MethodOptions
        | StreamMethodOptions
        | BodyResponseCallback<Schema$LookupForecastMinutesResponse>
        | BodyResponseCallback<Readable>,
      callback?:
        | BodyResponseCallback<Schema$LookupForecastMinutesResponse>
        | BodyResponseCallback<Readable>
    ):
      | void
      | Promise<GaxiosResponseWithHTTP2<Schema$LookupForecastMinutesResponse>>
      | Promise<GaxiosResponseWithHTTP2<Readable>> {
      let params = (paramsOrCallback ||
        {}) as Params$Resource$Forecast$Minutes$Lookup;
      let options = (optionsOrCallback || {}) as MethodOptions;

      if (typeof paramsOrCallback === 'function') {
        callback = paramsOrCallback;
        params = {} as Params$Resource$Forecast$Minutes$Lookup;
        options = {};
      }

      if (typeof optionsOrCallback === 'function') {
        callback = optionsOrCallback;
        options = {};
      }

      const rootUrl = options.rootUrl || 'https://weather.googleapis.com/';
      const parameters = {
        options: Object.assign(
          {
            url: (rootUrl + '/v1/forecast/minutes:lookup').replace(
              /([^:]\/)\/+/g,
              '$1'
            ),
            method: 'GET',
            apiVersion: '',
          },
          options
        ),
        params,
        requiredParams: [],
        pathParams: [],
        context: this.context,
      };
      if (callback) {
        createAPIRequest<Schema$LookupForecastMinutesResponse>(
          parameters,
          callback as BodyResponseCallback<unknown>
        );
      } else {
        return createAPIRequest<Schema$LookupForecastMinutesResponse>(
          parameters
        );
      }
    }
  }

  export interface Params$Resource$Forecast$Minutes$Lookup extends StandardParameters {
    /**
     * The latitude in degrees. It must be in the range [-90.0, +90.0].
     */
    'location.latitude'?: number;
    /**
     * The longitude in degrees. It must be in the range [-180.0, +180.0].
     */
    'location.longitude'?: number;
    /**
     * Optional. The maximum number of forecast records to return per page.
     */
    pageSize?: number;
    /**
     * Optional. A page token received from a previous request. It is used to retrieve the subsequent page.
     */
    pageToken?: string;
    /**
     * Optional. The units system to use for the returned weather conditions. If not provided, the returned weather conditions will be in the metric system (default = METRIC).
     */
    unitsSystem?: string;
  }

  export class Resource$History {
    context: APIRequestContext;
    hours: Resource$History$Hours;
    constructor(context: APIRequestContext) {
      this.context = context;
      this.hours = new Resource$History$Hours(this.context);
    }
  }

  export class Resource$History$Hours {
    context: APIRequestContext;
    constructor(context: APIRequestContext) {
      this.context = context;
    }

    /**
     * Returns up to 24 hours of hourly historical weather data at a given location, starting from the last hour.
     * @example
     * ```js
     * // Before running the sample:
     * // - Enable the API at:
     * //   https://console.developers.google.com/apis/api/weather.googleapis.com
     * // - Login into gcloud by running:
     * //   ```sh
     * //   $ gcloud auth application-default login
     * //   ```
     * // - Install the npm module by running:
     * //   ```sh
     * //   $ npm install googleapis
     * //   ```
     *
     * const {google} = require('googleapis');
     * const weather = google.weather('v1');
     *
     * async function main() {
     *   const auth = new google.auth.GoogleAuth({
     *     // Scopes can be specified either as an array or as a single, space-delimited string.
     *     scopes: ['https://www.googleapis.com/auth/cloud-platform'],
     *   });
     *
     *   // Acquire an auth client, and bind it to all future calls
     *   const authClient = await auth.getClient();
     *   google.options({auth: authClient});
     *
     *   // Do the magic
     *   const res = await weather.history.hours.lookup({
     *     // Optional. Limits the amount of total hours to fetch starting from the last hour - a from 1 to 24 (inclusive). The default is the maximum allowed value of 24.
     *     hours: 'placeholder-value',
     *     // Optional. Allows the client to choose the language for the response. If data cannot be provided for that language, the API uses the closest match. Allowed values rely on the IETF BCP-47 standard. The default value is "en".
     *     languageCode: 'placeholder-value',
     *     // The latitude in degrees. It must be in the range [-90.0, +90.0].
     *     'location.latitude': 'placeholder-value',
     *     // The longitude in degrees. It must be in the range [-180.0, +180.0].
     *     'location.longitude': 'placeholder-value',
     *     // Optional. The maximum number of hourly historical records to return per page - a value from 1 to 24 (inclusive). The default is the maximum allowed value of 24.
     *     pageSize: 'placeholder-value',
     *     // Optional. A page token received from a previous request. It is used to retrieve the subsequent page.
     *     pageToken: 'placeholder-value',
     *     // Optional. The units system to use for the returned weather conditions. If not provided, the returned weather conditions will be in the metric system (default = METRIC).
     *     unitsSystem: 'placeholder-value',
     *   });
     *   console.log(res.data);
     *
     *   // Example response
     *   // {
     *   //   "historyHours": [],
     *   //   "nextPageToken": "my_nextPageToken",
     *   //   "timeZone": {}
     *   // }
     * }
     *
     * main().catch(e => {
     *   console.error(e);
     *   throw e;
     * });
     *
     * ```
     *
     * @param params - Parameters for request
     * @param options - Optionally override request options, such as `url`, `method`, and `encoding`.
     * @param callback - Optional callback that handles the response.
     * @returns A promise if used with async/await, or void if used with a callback.
     */
    lookup(
      params: Params$Resource$History$Hours$Lookup,
      options: StreamMethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Readable>>;
    lookup(
      params?: Params$Resource$History$Hours$Lookup,
      options?: MethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Schema$LookupHistoryHoursResponse>>;
    lookup(
      params: Params$Resource$History$Hours$Lookup,
      options: StreamMethodOptions | BodyResponseCallback<Readable>,
      callback: BodyResponseCallback<Readable>
    ): void;
    lookup(
      params: Params$Resource$History$Hours$Lookup,
      options:
        MethodOptions | BodyResponseCallback<Schema$LookupHistoryHoursResponse>,
      callback: BodyResponseCallback<Schema$LookupHistoryHoursResponse>
    ): void;
    lookup(
      params: Params$Resource$History$Hours$Lookup,
      callback: BodyResponseCallback<Schema$LookupHistoryHoursResponse>
    ): void;
    lookup(
      callback: BodyResponseCallback<Schema$LookupHistoryHoursResponse>
    ): void;
    lookup(
      paramsOrCallback?:
        | Params$Resource$History$Hours$Lookup
        | BodyResponseCallback<Schema$LookupHistoryHoursResponse>
        | BodyResponseCallback<Readable>,
      optionsOrCallback?:
        | MethodOptions
        | StreamMethodOptions
        | BodyResponseCallback<Schema$LookupHistoryHoursResponse>
        | BodyResponseCallback<Readable>,
      callback?:
        | BodyResponseCallback<Schema$LookupHistoryHoursResponse>
        | BodyResponseCallback<Readable>
    ):
      | void
      | Promise<GaxiosResponseWithHTTP2<Schema$LookupHistoryHoursResponse>>
      | Promise<GaxiosResponseWithHTTP2<Readable>> {
      let params = (paramsOrCallback ||
        {}) as Params$Resource$History$Hours$Lookup;
      let options = (optionsOrCallback || {}) as MethodOptions;

      if (typeof paramsOrCallback === 'function') {
        callback = paramsOrCallback;
        params = {} as Params$Resource$History$Hours$Lookup;
        options = {};
      }

      if (typeof optionsOrCallback === 'function') {
        callback = optionsOrCallback;
        options = {};
      }

      const rootUrl = options.rootUrl || 'https://weather.googleapis.com/';
      const parameters = {
        options: Object.assign(
          {
            url: (rootUrl + '/v1/history/hours:lookup').replace(
              /([^:]\/)\/+/g,
              '$1'
            ),
            method: 'GET',
            apiVersion: '',
          },
          options
        ),
        params,
        requiredParams: [],
        pathParams: [],
        context: this.context,
      };
      if (callback) {
        createAPIRequest<Schema$LookupHistoryHoursResponse>(
          parameters,
          callback as BodyResponseCallback<unknown>
        );
      } else {
        return createAPIRequest<Schema$LookupHistoryHoursResponse>(parameters);
      }
    }
  }

  export interface Params$Resource$History$Hours$Lookup extends StandardParameters {
    /**
     * Optional. Limits the amount of total hours to fetch starting from the last hour - a from 1 to 24 (inclusive). The default is the maximum allowed value of 24.
     */
    hours?: number;
    /**
     * Optional. Allows the client to choose the language for the response. If data cannot be provided for that language, the API uses the closest match. Allowed values rely on the IETF BCP-47 standard. The default value is "en".
     */
    languageCode?: string;
    /**
     * The latitude in degrees. It must be in the range [-90.0, +90.0].
     */
    'location.latitude'?: number;
    /**
     * The longitude in degrees. It must be in the range [-180.0, +180.0].
     */
    'location.longitude'?: number;
    /**
     * Optional. The maximum number of hourly historical records to return per page - a value from 1 to 24 (inclusive). The default is the maximum allowed value of 24.
     */
    pageSize?: number;
    /**
     * Optional. A page token received from a previous request. It is used to retrieve the subsequent page.
     */
    pageToken?: string;
    /**
     * Optional. The units system to use for the returned weather conditions. If not provided, the returned weather conditions will be in the metric system (default = METRIC).
     */
    unitsSystem?: string;
  }

  export class Resource$Maptypes {
    context: APIRequestContext;
    mapTiles: Resource$Maptypes$Maptiles;
    constructor(context: APIRequestContext) {
      this.context = context;
      this.mapTiles = new Resource$Maptypes$Maptiles(this.context);
    }
  }

  export class Resource$Maptypes$Maptiles {
    context: APIRequestContext;
    constructor(context: APIRequestContext) {
      this.context = context;
    }

    /**
     * Returns weather maps for a given location.
     * @example
     * ```js
     * // Before running the sample:
     * // - Enable the API at:
     * //   https://console.developers.google.com/apis/api/weather.googleapis.com
     * // - Login into gcloud by running:
     * //   ```sh
     * //   $ gcloud auth application-default login
     * //   ```
     * // - Install the npm module by running:
     * //   ```sh
     * //   $ npm install googleapis
     * //   ```
     *
     * const {google} = require('googleapis');
     * const weather = google.weather('v1');
     *
     * async function main() {
     *   const auth = new google.auth.GoogleAuth({
     *     // Scopes can be specified either as an array or as a single, space-delimited string.
     *     scopes: ['https://www.googleapis.com/auth/cloud-platform'],
     *   });
     *
     *   // Acquire an auth client, and bind it to all future calls
     *   const authClient = await auth.getClient();
     *   google.options({auth: authClient});
     *
     *   // Do the magic
     *   const res = await weather.mapTypes.mapTiles.lookupMapTile({
     *     // Optional. The UTC timestamp of the weather map tile to retrieve. If not provided, defaults to the current time. Must be within the [now, now + 6h] forecast window; values outside this range return `INVALID_ARGUMENT`.
     *     forecastTime: 'placeholder-value',
     *     // Required. The type of the weather map. Defines the weather event that the map will graphically represent.
     *     mapType: 'placeholder-value',
     *     // Required. Defines the east-west point in the requested tile. Must be non-negative.
     *     x: 'placeholder-value',
     *     // Required. Defines the north-south point in the requested tile. Must be non-negative.
     *     y: 'placeholder-value',
     *     // Required. The map's zoom level. Defines how large or small the contents of a map appear in a map view. Zoom level 0 is the entire world in a single tile. Zoom level 1 is the entire world in 4 tiles. Zoom level 2 is the entire world in 16 tiles. Zoom level 16 is the entire world in 65,536 tiles. Allowed values: 0-16
     *     zoom: 'placeholder-value',
     *   });
     *   console.log(res.data);
     *
     *   // Example response
     *   // {
     *   //   "contentType": "my_contentType",
     *   //   "data": "my_data",
     *   //   "extensions": []
     *   // }
     * }
     *
     * main().catch(e => {
     *   console.error(e);
     *   throw e;
     * });
     *
     * ```
     *
     * @param params - Parameters for request
     * @param options - Optionally override request options, such as `url`, `method`, and `encoding`.
     * @param callback - Optional callback that handles the response.
     * @returns A promise if used with async/await, or void if used with a callback.
     */
    lookupMapTile(
      params: Params$Resource$Maptypes$Maptiles$Lookupmaptile,
      options: StreamMethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Readable>>;
    lookupMapTile(
      params?: Params$Resource$Maptypes$Maptiles$Lookupmaptile,
      options?: MethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Schema$HttpBody>>;
    lookupMapTile(
      params: Params$Resource$Maptypes$Maptiles$Lookupmaptile,
      options: StreamMethodOptions | BodyResponseCallback<Readable>,
      callback: BodyResponseCallback<Readable>
    ): void;
    lookupMapTile(
      params: Params$Resource$Maptypes$Maptiles$Lookupmaptile,
      options: MethodOptions | BodyResponseCallback<Schema$HttpBody>,
      callback: BodyResponseCallback<Schema$HttpBody>
    ): void;
    lookupMapTile(
      params: Params$Resource$Maptypes$Maptiles$Lookupmaptile,
      callback: BodyResponseCallback<Schema$HttpBody>
    ): void;
    lookupMapTile(callback: BodyResponseCallback<Schema$HttpBody>): void;
    lookupMapTile(
      paramsOrCallback?:
        | Params$Resource$Maptypes$Maptiles$Lookupmaptile
        | BodyResponseCallback<Schema$HttpBody>
        | BodyResponseCallback<Readable>,
      optionsOrCallback?:
        | MethodOptions
        | StreamMethodOptions
        | BodyResponseCallback<Schema$HttpBody>
        | BodyResponseCallback<Readable>,
      callback?:
        BodyResponseCallback<Schema$HttpBody> | BodyResponseCallback<Readable>
    ):
      | void
      | Promise<GaxiosResponseWithHTTP2<Schema$HttpBody>>
      | Promise<GaxiosResponseWithHTTP2<Readable>> {
      let params = (paramsOrCallback ||
        {}) as Params$Resource$Maptypes$Maptiles$Lookupmaptile;
      let options = (optionsOrCallback || {}) as MethodOptions;

      if (typeof paramsOrCallback === 'function') {
        callback = paramsOrCallback;
        params = {} as Params$Resource$Maptypes$Maptiles$Lookupmaptile;
        options = {};
      }

      if (typeof optionsOrCallback === 'function') {
        callback = optionsOrCallback;
        options = {};
      }

      const rootUrl = options.rootUrl || 'https://weather.googleapis.com/';
      const parameters = {
        options: Object.assign(
          {
            url: (
              rootUrl + '/v1/mapTypes/{mapType}/mapTiles/{zoom}/{x}/{y}'
            ).replace(/([^:]\/)\/+/g, '$1'),
            method: 'GET',
            apiVersion: '',
          },
          options
        ),
        params,
        requiredParams: ['mapType', 'zoom', 'x', 'y'],
        pathParams: ['mapType', 'x', 'y', 'zoom'],
        context: this.context,
      };
      if (callback) {
        createAPIRequest<Schema$HttpBody>(
          parameters,
          callback as BodyResponseCallback<unknown>
        );
      } else {
        return createAPIRequest<Schema$HttpBody>(parameters);
      }
    }
  }

  export interface Params$Resource$Maptypes$Maptiles$Lookupmaptile extends StandardParameters {
    /**
     * Optional. The UTC timestamp of the weather map tile to retrieve. If not provided, defaults to the current time. Must be within the [now, now + 6h] forecast window; values outside this range return `INVALID_ARGUMENT`.
     */
    forecastTime?: string;
    /**
     * Required. The type of the weather map. Defines the weather event that the map will graphically represent.
     */
    mapType?: string;
    /**
     * Required. Defines the east-west point in the requested tile. Must be non-negative.
     */
    x?: number;
    /**
     * Required. Defines the north-south point in the requested tile. Must be non-negative.
     */
    y?: number;
    /**
     * Required. The map's zoom level. Defines how large or small the contents of a map appear in a map view. Zoom level 0 is the entire world in a single tile. Zoom level 1 is the entire world in 4 tiles. Zoom level 2 is the entire world in 16 tiles. Zoom level 16 is the entire world in 65,536 tiles. Allowed values: 0-16
     */
    zoom?: number;
  }

  export class Resource$Publicalerts {
    context: APIRequestContext;
    constructor(context: APIRequestContext) {
      this.context = context;
    }

    /**
     * Returns public weather alerts for a given location.
     * @example
     * ```js
     * // Before running the sample:
     * // - Enable the API at:
     * //   https://console.developers.google.com/apis/api/weather.googleapis.com
     * // - Login into gcloud by running:
     * //   ```sh
     * //   $ gcloud auth application-default login
     * //   ```
     * // - Install the npm module by running:
     * //   ```sh
     * //   $ npm install googleapis
     * //   ```
     *
     * const {google} = require('googleapis');
     * const weather = google.weather('v1');
     *
     * async function main() {
     *   const auth = new google.auth.GoogleAuth({
     *     // Scopes can be specified either as an array or as a single, space-delimited string.
     *     scopes: ['https://www.googleapis.com/auth/cloud-platform'],
     *   });
     *
     *   // Acquire an auth client, and bind it to all future calls
     *   const authClient = await auth.getClient();
     *   google.options({auth: authClient});
     *
     *   // Do the magic
     *   const res = await weather.publicAlerts.lookup({
     *     // Optional. Allows the client to choose the language for the response. If data cannot be provided for that language, the API uses the closest match. Allowed values rely on the IETF BCP-47 standard. The default value is "en".
     *     languageCode: 'placeholder-value',
     *     // The latitude in degrees. It must be in the range [-90.0, +90.0].
     *     'location.latitude': 'placeholder-value',
     *     // The longitude in degrees. It must be in the range [-180.0, +180.0].
     *     'location.longitude': 'placeholder-value',
     *     // Optional. The maximum number of public weather alert records to return per page.
     *     pageSize: 'placeholder-value',
     *     // Optional. A page token received from a previous `LookupPublicAlerts` call. Provide this to retrieve the subsequent page. When paginating, all other parameters provided to `LookupPublicAlerts` must match the call that provided the page token.
     *     pageToken: 'placeholder-value',
     *   });
     *   console.log(res.data);
     *
     *   // Example response
     *   // {
     *   //   "nextPageToken": "my_nextPageToken",
     *   //   "regionCode": "my_regionCode",
     *   //   "weatherAlerts": []
     *   // }
     * }
     *
     * main().catch(e => {
     *   console.error(e);
     *   throw e;
     * });
     *
     * ```
     *
     * @param params - Parameters for request
     * @param options - Optionally override request options, such as `url`, `method`, and `encoding`.
     * @param callback - Optional callback that handles the response.
     * @returns A promise if used with async/await, or void if used with a callback.
     */
    lookup(
      params: Params$Resource$Publicalerts$Lookup,
      options: StreamMethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Readable>>;
    lookup(
      params?: Params$Resource$Publicalerts$Lookup,
      options?: MethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Schema$LookupPublicAlertsResponse>>;
    lookup(
      params: Params$Resource$Publicalerts$Lookup,
      options: StreamMethodOptions | BodyResponseCallback<Readable>,
      callback: BodyResponseCallback<Readable>
    ): void;
    lookup(
      params: Params$Resource$Publicalerts$Lookup,
      options:
        MethodOptions | BodyResponseCallback<Schema$LookupPublicAlertsResponse>,
      callback: BodyResponseCallback<Schema$LookupPublicAlertsResponse>
    ): void;
    lookup(
      params: Params$Resource$Publicalerts$Lookup,
      callback: BodyResponseCallback<Schema$LookupPublicAlertsResponse>
    ): void;
    lookup(
      callback: BodyResponseCallback<Schema$LookupPublicAlertsResponse>
    ): void;
    lookup(
      paramsOrCallback?:
        | Params$Resource$Publicalerts$Lookup
        | BodyResponseCallback<Schema$LookupPublicAlertsResponse>
        | BodyResponseCallback<Readable>,
      optionsOrCallback?:
        | MethodOptions
        | StreamMethodOptions
        | BodyResponseCallback<Schema$LookupPublicAlertsResponse>
        | BodyResponseCallback<Readable>,
      callback?:
        | BodyResponseCallback<Schema$LookupPublicAlertsResponse>
        | BodyResponseCallback<Readable>
    ):
      | void
      | Promise<GaxiosResponseWithHTTP2<Schema$LookupPublicAlertsResponse>>
      | Promise<GaxiosResponseWithHTTP2<Readable>> {
      let params = (paramsOrCallback ||
        {}) as Params$Resource$Publicalerts$Lookup;
      let options = (optionsOrCallback || {}) as MethodOptions;

      if (typeof paramsOrCallback === 'function') {
        callback = paramsOrCallback;
        params = {} as Params$Resource$Publicalerts$Lookup;
        options = {};
      }

      if (typeof optionsOrCallback === 'function') {
        callback = optionsOrCallback;
        options = {};
      }

      const rootUrl = options.rootUrl || 'https://weather.googleapis.com/';
      const parameters = {
        options: Object.assign(
          {
            url: (rootUrl + '/v1/publicAlerts:lookup').replace(
              /([^:]\/)\/+/g,
              '$1'
            ),
            method: 'GET',
            apiVersion: '',
          },
          options
        ),
        params,
        requiredParams: [],
        pathParams: [],
        context: this.context,
      };
      if (callback) {
        createAPIRequest<Schema$LookupPublicAlertsResponse>(
          parameters,
          callback as BodyResponseCallback<unknown>
        );
      } else {
        return createAPIRequest<Schema$LookupPublicAlertsResponse>(parameters);
      }
    }
  }

  export interface Params$Resource$Publicalerts$Lookup extends StandardParameters {
    /**
     * Optional. Allows the client to choose the language for the response. If data cannot be provided for that language, the API uses the closest match. Allowed values rely on the IETF BCP-47 standard. The default value is "en".
     */
    languageCode?: string;
    /**
     * The latitude in degrees. It must be in the range [-90.0, +90.0].
     */
    'location.latitude'?: number;
    /**
     * The longitude in degrees. It must be in the range [-180.0, +180.0].
     */
    'location.longitude'?: number;
    /**
     * Optional. The maximum number of public weather alert records to return per page.
     */
    pageSize?: number;
    /**
     * Optional. A page token received from a previous `LookupPublicAlerts` call. Provide this to retrieve the subsequent page. When paginating, all other parameters provided to `LookupPublicAlerts` must match the call that provided the page token.
     */
    pageToken?: string;
  }
}
