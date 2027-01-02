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

/*! THIS FILE IS AUTO-GENERATED */

import {AuthPlus, getAPI, GoogleConfigurable} from 'googleapis-common';
import {weather_v1} from './v1';

export const VERSIONS = {
  v1: weather_v1.Weather,
};

export function weather(version: 'v1'): weather_v1.Weather;
export function weather(options: weather_v1.Options): weather_v1.Weather;
export function weather<T = weather_v1.Weather>(
  this: GoogleConfigurable,
  versionOrOptions: 'v1' | weather_v1.Options
) {
  return getAPI<T>('weather', versionOrOptions, VERSIONS, this);
}

const auth = new AuthPlus();
export {auth};
export {weather_v1};
export {
  AuthPlus,
  GlobalOptions,
  APIRequestContext,
  GoogleConfigurable,
  StreamMethodOptions,
  MethodOptions,
  BodyResponseCallback,
} from 'googleapis-common';
