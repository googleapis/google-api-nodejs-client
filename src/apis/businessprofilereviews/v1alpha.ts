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

export namespace businessprofilereviews_v1alpha {
  export interface Options extends GlobalOptions {
    version: 'v1alpha';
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
   * Business Profile Reviews API
   *
   * The Business Profile Reviews API provides access to the reviews of business locations on Google, their review summaries, and the owners&#39; replies to reviews. Projects that have a quota of 0 after enabling the API need to request Business Profile API access at https://developers.google.com/my-business/content/prereqs#request-access.
   *
   * @example
   * ```js
   * const {google} = require('googleapis');
   * const businessprofilereviews = google.businessprofilereviews('v1alpha');
   * ```
   */
  export class Businessprofilereviews {
    context: APIRequestContext;
    locations: Resource$Locations;

    constructor(options: GlobalOptions, google?: GoogleConfigurable) {
      this.context = {
        _options: options || {},
        google,
      };

      this.locations = new Resource$Locations(this.context);
    }
  }

  /**
   * A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); \}
   */
  export interface Schema$Empty {}
  /**
   * Response message for Reviews.ListReviews.
   */
  export interface Schema$ListReviewsResponse {
    /**
     * If the number of reviews exceeded the requested page size, this field is populated with a token to fetch the next page of reviews on a subsequent call to ListReviews. If there are no more reviews, this field is not present in the response.
     */
    nextPageToken?: string | null;
    /**
     * The reviews.
     */
    reviews?: Schema$Review[];
    /**
     * The total number of reviews for this location.
     */
    totalSize?: number | null;
  }
  /**
   * Represents a review for a listing.
   */
  export interface Schema$Review {
    /**
     * Output only. The body of the review as plain text with markups (in the original language of the review).
     */
    comment?: string | null;
    /**
     * Output only. The timestamp for when the review was written.
     */
    createTime?: string | null;
    /**
     * Identifier. The resource name. `locations/{location\}/reviews/{review\}` The unique name for the review locations/x/reviews/x
     */
    name?: string | null;
    /**
     * Output only. The author of the review.
     */
    reviewer?: Schema$Reviewer;
    /**
     * Output only. The encrypted unique identifier.
     */
    reviewId?: string | null;
    /**
     * Output only. The media items associated with the review.
     */
    reviewMediaItems?: Schema$ReviewMediaItem[];
    /**
     * Output only. The owner/manager of this location's reply to this review.
     */
    reviewReply?: Schema$ReviewReply;
    /**
     * Output only. URL for replying to the review.
     */
    reviewReplyUrl?: string | null;
    /**
     * Output only. The star rating of the review.
     */
    starRating?: number | null;
    /**
     * Output only. The timestamp for when the review was last modified.
     */
    updateTime?: string | null;
  }
  /**
   * Represents the author of the review.
   */
  export interface Schema$Reviewer {
    /**
     * Output only. The name of the reviewer.
     */
    displayName?: string | null;
    /**
     * Output only. The profile photo link of the reviewer.
     */
    profilePhotoUri?: string | null;
  }
  /**
   * Represents a media item (photo or video) associated with a review.
   */
  export interface Schema$ReviewMediaItem {
    /**
     * Output only. Author-provided label for the `thumbnail_url`.
     */
    thumbnailLabel?: string | null;
    /**
     * Output only. FIFE url for the photo, or video thumbnail if `video_url` is present.
     */
    thumbnailUrl?: string | null;
    /**
     * Output only. Playable video url.
     */
    videoUrl?: string | null;
  }
  /**
   * Represents the location owner/manager's reply to a review.
   */
  export interface Schema$ReviewReply {
    /**
     * Required. The body of the reply as plain text with markups in its original language.
     */
    comment?: string | null;
    /**
     * Identifier. The resource name of the review reply. Format: locations/{location\}/reviews/{review\}/reply
     */
    name?: string | null;
    /**
     * Output only. The policy violation that resulted in rejection. Only populated if review_reply_state is REJECTED.
     */
    policyViolation?: string | null;
    /**
     * Output only. The state of the review reply.
     */
    reviewReplyState?: string | null;
    /**
     * Output only. The timestamp for when the reply was last modified.
     */
    updateTime?: string | null;
  }
  /**
   * Represents the review summary for a location.
   */
  export interface Schema$ReviewSummary {
    /**
     * Output only. The average star rating of all reviews for this location on a scale of 1.0 to 5.0, where 5.0 is the highest rating. The value is precise up to one decimal place (e.g. 4.2).
     */
    averageRating?: number | null;
    /**
     * Identifier. The resource name of the review summary. Format: locations/{location\}/reviewSummary
     */
    name?: string | null;
    /**
     * Output only. The total number of reviews for this location.
     */
    reviewCount?: number | null;
  }
  /**
   * Response for the search reviews request.
   */
  export interface Schema$SearchReviewsResponse {
    /**
     * If the number of reviews exceeded the requested page size, this field is populated with a token to fetch the next page of reviews on a subsequent calls. If there are no more reviews, this field will not be present in the response.
     */
    nextPageToken?: string | null;
    /**
     * Reviews with location information.
     */
    reviews?: Schema$Review[];
  }

  export class Resource$Locations {
    context: APIRequestContext;
    reviews: Resource$Locations$Reviews;
    constructor(context: APIRequestContext) {
      this.context = context;
      this.reviews = new Resource$Locations$Reviews(this.context);
    }

    /**
     * Returns the review summary for the specified location. For a location that is not verified, the summary has an average rating and a review count of 0.
     * @example
     * ```js
     * // Before running the sample:
     * // - Enable the API at:
     * //   https://console.developers.google.com/apis/api/businessprofilereviews.googleapis.com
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
     * const businessprofilereviews = google.businessprofilereviews('v1alpha');
     *
     * async function main() {
     *   const auth = new google.auth.GoogleAuth({
     *     // Scopes can be specified either as an array or as a single, space-delimited string.
     *     scopes: [],
     *   });
     *
     *   // Acquire an auth client, and bind it to all future calls
     *   const authClient = await auth.getClient();
     *   google.options({auth: authClient});
     *
     *   // Do the magic
     *   const res = await businessprofilereviews.locations.getReviewSummary({
     *     // Required. The name of the review summary to fetch. Format: locations/{location\}/reviewSummary
     *     name: 'locations/my-location/reviewSummary',
     *   });
     *   console.log(res.data);
     *
     *   // Example response
     *   // {
     *   //   "averageRating": {},
     *   //   "name": "my_name",
     *   //   "reviewCount": 0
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
    getReviewSummary(
      params: Params$Resource$Locations$Getreviewsummary,
      options: StreamMethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Readable>>;
    getReviewSummary(
      params?: Params$Resource$Locations$Getreviewsummary,
      options?: MethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Schema$ReviewSummary>>;
    getReviewSummary(
      params: Params$Resource$Locations$Getreviewsummary,
      options: StreamMethodOptions | BodyResponseCallback<Readable>,
      callback: BodyResponseCallback<Readable>
    ): void;
    getReviewSummary(
      params: Params$Resource$Locations$Getreviewsummary,
      options: MethodOptions | BodyResponseCallback<Schema$ReviewSummary>,
      callback: BodyResponseCallback<Schema$ReviewSummary>
    ): void;
    getReviewSummary(
      params: Params$Resource$Locations$Getreviewsummary,
      callback: BodyResponseCallback<Schema$ReviewSummary>
    ): void;
    getReviewSummary(
      callback: BodyResponseCallback<Schema$ReviewSummary>
    ): void;
    getReviewSummary(
      paramsOrCallback?:
        | Params$Resource$Locations$Getreviewsummary
        | BodyResponseCallback<Schema$ReviewSummary>
        | BodyResponseCallback<Readable>,
      optionsOrCallback?:
        | MethodOptions
        | StreamMethodOptions
        | BodyResponseCallback<Schema$ReviewSummary>
        | BodyResponseCallback<Readable>,
      callback?:
        | BodyResponseCallback<Schema$ReviewSummary>
        | BodyResponseCallback<Readable>
    ):
      | void
      | Promise<GaxiosResponseWithHTTP2<Schema$ReviewSummary>>
      | Promise<GaxiosResponseWithHTTP2<Readable>> {
      let params = (paramsOrCallback ||
        {}) as Params$Resource$Locations$Getreviewsummary;
      let options = (optionsOrCallback || {}) as MethodOptions;

      if (typeof paramsOrCallback === 'function') {
        callback = paramsOrCallback;
        params = {} as Params$Resource$Locations$Getreviewsummary;
        options = {};
      }

      if (typeof optionsOrCallback === 'function') {
        callback = optionsOrCallback;
        options = {};
      }

      const rootUrl =
        options.rootUrl || 'https://businessprofilereviews.googleapis.com/';
      const parameters = {
        options: Object.assign(
          {
            url: (rootUrl + '/v1alpha/{+name}').replace(/([^:]\/)\/+/g, '$1'),
            method: 'GET',
            apiVersion: '',
          },
          options
        ),
        params,
        requiredParams: ['name'],
        pathParams: ['name'],
        context: this.context,
      };
      if (callback) {
        createAPIRequest<Schema$ReviewSummary>(
          parameters,
          callback as BodyResponseCallback<unknown>
        );
      } else {
        return createAPIRequest<Schema$ReviewSummary>(parameters);
      }
    }

    /**
     * Returns paginated list of reviews for multiple locations across an account.
     * @example
     * ```js
     * // Before running the sample:
     * // - Enable the API at:
     * //   https://console.developers.google.com/apis/api/businessprofilereviews.googleapis.com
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
     * const businessprofilereviews = google.businessprofilereviews('v1alpha');
     *
     * async function main() {
     *   const auth = new google.auth.GoogleAuth({
     *     // Scopes can be specified either as an array or as a single, space-delimited string.
     *     scopes: [],
     *   });
     *
     *   // Acquire an auth client, and bind it to all future calls
     *   const authClient = await auth.getClient();
     *   google.options({auth: authClient});
     *
     *   // Do the magic
     *   const res = await businessprofilereviews.locations.searchReviews({
     *     // Required. The name of the account from which to retrieve a list of reviews across multiple locations.
     *     account: 'placeholder-value',
     *     // Required. A collection of locations to fetch reviews for, specified by their names.
     *     locationNames: 'placeholder-value',
     *     // Optional. Specifies the field to sort reviews by. If unspecified, the order of reviews returned will default to `update_time desc`. Valid orders to sort by are `rating`, `rating desc` and `update_time desc`. `rating` will return reviews in ascending order. `update_time` (i.e. ascending order) is not supported.
     *     orderBy: 'placeholder-value',
     *     // Optional. How many reviews to fetch per page. The default value is 50.
     *     pageSize: 'placeholder-value',
     *     // Optional. If specified, it fetches the next page of reviews.
     *     pageToken: 'placeholder-value',
     *   });
     *   console.log(res.data);
     *
     *   // Example response
     *   // {
     *   //   "nextPageToken": "my_nextPageToken",
     *   //   "reviews": []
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
    searchReviews(
      params: Params$Resource$Locations$Searchreviews,
      options: StreamMethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Readable>>;
    searchReviews(
      params?: Params$Resource$Locations$Searchreviews,
      options?: MethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Schema$SearchReviewsResponse>>;
    searchReviews(
      params: Params$Resource$Locations$Searchreviews,
      options: StreamMethodOptions | BodyResponseCallback<Readable>,
      callback: BodyResponseCallback<Readable>
    ): void;
    searchReviews(
      params: Params$Resource$Locations$Searchreviews,
      options:
        MethodOptions | BodyResponseCallback<Schema$SearchReviewsResponse>,
      callback: BodyResponseCallback<Schema$SearchReviewsResponse>
    ): void;
    searchReviews(
      params: Params$Resource$Locations$Searchreviews,
      callback: BodyResponseCallback<Schema$SearchReviewsResponse>
    ): void;
    searchReviews(
      callback: BodyResponseCallback<Schema$SearchReviewsResponse>
    ): void;
    searchReviews(
      paramsOrCallback?:
        | Params$Resource$Locations$Searchreviews
        | BodyResponseCallback<Schema$SearchReviewsResponse>
        | BodyResponseCallback<Readable>,
      optionsOrCallback?:
        | MethodOptions
        | StreamMethodOptions
        | BodyResponseCallback<Schema$SearchReviewsResponse>
        | BodyResponseCallback<Readable>,
      callback?:
        | BodyResponseCallback<Schema$SearchReviewsResponse>
        | BodyResponseCallback<Readable>
    ):
      | void
      | Promise<GaxiosResponseWithHTTP2<Schema$SearchReviewsResponse>>
      | Promise<GaxiosResponseWithHTTP2<Readable>> {
      let params = (paramsOrCallback ||
        {}) as Params$Resource$Locations$Searchreviews;
      let options = (optionsOrCallback || {}) as MethodOptions;

      if (typeof paramsOrCallback === 'function') {
        callback = paramsOrCallback;
        params = {} as Params$Resource$Locations$Searchreviews;
        options = {};
      }

      if (typeof optionsOrCallback === 'function') {
        callback = optionsOrCallback;
        options = {};
      }

      const rootUrl =
        options.rootUrl || 'https://businessprofilereviews.googleapis.com/';
      const parameters = {
        options: Object.assign(
          {
            url: (rootUrl + '/v1alpha/locations:searchReviews').replace(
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
        createAPIRequest<Schema$SearchReviewsResponse>(
          parameters,
          callback as BodyResponseCallback<unknown>
        );
      } else {
        return createAPIRequest<Schema$SearchReviewsResponse>(parameters);
      }
    }
  }

  export interface Params$Resource$Locations$Getreviewsummary extends StandardParameters {
    /**
     * Required. The name of the review summary to fetch. Format: locations/{location\}/reviewSummary
     */
    name?: string;
  }
  export interface Params$Resource$Locations$Searchreviews extends StandardParameters {
    /**
     * Required. The name of the account from which to retrieve a list of reviews across multiple locations.
     */
    account?: string;
    /**
     * Required. A collection of locations to fetch reviews for, specified by their names.
     */
    locationNames?: string[];
    /**
     * Optional. Specifies the field to sort reviews by. If unspecified, the order of reviews returned will default to `update_time desc`. Valid orders to sort by are `rating`, `rating desc` and `update_time desc`. `rating` will return reviews in ascending order. `update_time` (i.e. ascending order) is not supported.
     */
    orderBy?: string;
    /**
     * Optional. How many reviews to fetch per page. The default value is 50.
     */
    pageSize?: number;
    /**
     * Optional. If specified, it fetches the next page of reviews.
     */
    pageToken?: string;
  }

  export class Resource$Locations$Reviews {
    context: APIRequestContext;
    constructor(context: APIRequestContext) {
      this.context = context;
    }

    /**
     * Deletes the response to the specified review. This operation is only valid if the specified location is verified. Returns `FAILED_PRECONDITION` if the location is not verified.
     * @example
     * ```js
     * // Before running the sample:
     * // - Enable the API at:
     * //   https://console.developers.google.com/apis/api/businessprofilereviews.googleapis.com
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
     * const businessprofilereviews = google.businessprofilereviews('v1alpha');
     *
     * async function main() {
     *   const auth = new google.auth.GoogleAuth({
     *     // Scopes can be specified either as an array or as a single, space-delimited string.
     *     scopes: [],
     *   });
     *
     *   // Acquire an auth client, and bind it to all future calls
     *   const authClient = await auth.getClient();
     *   google.options({auth: authClient});
     *
     *   // Do the magic
     *   const res = await businessprofilereviews.locations.reviews.deleteReply({
     *     // Required. The name of the review reply to delete.
     *     name: 'locations/my-location/reviews/my-review/reply',
     *   });
     *   console.log(res.data);
     *
     *   // Example response
     *   // {}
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
    deleteReply(
      params: Params$Resource$Locations$Reviews$Deletereply,
      options: StreamMethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Readable>>;
    deleteReply(
      params?: Params$Resource$Locations$Reviews$Deletereply,
      options?: MethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Schema$Empty>>;
    deleteReply(
      params: Params$Resource$Locations$Reviews$Deletereply,
      options: StreamMethodOptions | BodyResponseCallback<Readable>,
      callback: BodyResponseCallback<Readable>
    ): void;
    deleteReply(
      params: Params$Resource$Locations$Reviews$Deletereply,
      options: MethodOptions | BodyResponseCallback<Schema$Empty>,
      callback: BodyResponseCallback<Schema$Empty>
    ): void;
    deleteReply(
      params: Params$Resource$Locations$Reviews$Deletereply,
      callback: BodyResponseCallback<Schema$Empty>
    ): void;
    deleteReply(callback: BodyResponseCallback<Schema$Empty>): void;
    deleteReply(
      paramsOrCallback?:
        | Params$Resource$Locations$Reviews$Deletereply
        | BodyResponseCallback<Schema$Empty>
        | BodyResponseCallback<Readable>,
      optionsOrCallback?:
        | MethodOptions
        | StreamMethodOptions
        | BodyResponseCallback<Schema$Empty>
        | BodyResponseCallback<Readable>,
      callback?:
        BodyResponseCallback<Schema$Empty> | BodyResponseCallback<Readable>
    ):
      | void
      | Promise<GaxiosResponseWithHTTP2<Schema$Empty>>
      | Promise<GaxiosResponseWithHTTP2<Readable>> {
      let params = (paramsOrCallback ||
        {}) as Params$Resource$Locations$Reviews$Deletereply;
      let options = (optionsOrCallback || {}) as MethodOptions;

      if (typeof paramsOrCallback === 'function') {
        callback = paramsOrCallback;
        params = {} as Params$Resource$Locations$Reviews$Deletereply;
        options = {};
      }

      if (typeof optionsOrCallback === 'function') {
        callback = optionsOrCallback;
        options = {};
      }

      const rootUrl =
        options.rootUrl || 'https://businessprofilereviews.googleapis.com/';
      const parameters = {
        options: Object.assign(
          {
            url: (rootUrl + '/v1alpha/{+name}').replace(/([^:]\/)\/+/g, '$1'),
            method: 'DELETE',
            apiVersion: '',
          },
          options
        ),
        params,
        requiredParams: ['name'],
        pathParams: ['name'],
        context: this.context,
      };
      if (callback) {
        createAPIRequest<Schema$Empty>(
          parameters,
          callback as BodyResponseCallback<unknown>
        );
      } else {
        return createAPIRequest<Schema$Empty>(parameters);
      }
    }

    /**
     * Returns the specified review. Returns `NOT_FOUND` if the review does not exist, has been deleted, or belongs to a location that is not verified.
     * @example
     * ```js
     * // Before running the sample:
     * // - Enable the API at:
     * //   https://console.developers.google.com/apis/api/businessprofilereviews.googleapis.com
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
     * const businessprofilereviews = google.businessprofilereviews('v1alpha');
     *
     * async function main() {
     *   const auth = new google.auth.GoogleAuth({
     *     // Scopes can be specified either as an array or as a single, space-delimited string.
     *     scopes: [],
     *   });
     *
     *   // Acquire an auth client, and bind it to all future calls
     *   const authClient = await auth.getClient();
     *   google.options({auth: authClient});
     *
     *   // Do the magic
     *   const res = await businessprofilereviews.locations.reviews.get({
     *     // Required. The name of the review to fetch.
     *     name: 'locations/my-location/reviews/my-review',
     *   });
     *   console.log(res.data);
     *
     *   // Example response
     *   // {
     *   //   "comment": "my_comment",
     *   //   "createTime": "my_createTime",
     *   //   "name": "my_name",
     *   //   "reviewId": "my_reviewId",
     *   //   "reviewMediaItems": [],
     *   //   "reviewReply": {},
     *   //   "reviewReplyUrl": "my_reviewReplyUrl",
     *   //   "reviewer": {},
     *   //   "starRating": 0,
     *   //   "updateTime": "my_updateTime"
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
    get(
      params: Params$Resource$Locations$Reviews$Get,
      options: StreamMethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Readable>>;
    get(
      params?: Params$Resource$Locations$Reviews$Get,
      options?: MethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Schema$Review>>;
    get(
      params: Params$Resource$Locations$Reviews$Get,
      options: StreamMethodOptions | BodyResponseCallback<Readable>,
      callback: BodyResponseCallback<Readable>
    ): void;
    get(
      params: Params$Resource$Locations$Reviews$Get,
      options: MethodOptions | BodyResponseCallback<Schema$Review>,
      callback: BodyResponseCallback<Schema$Review>
    ): void;
    get(
      params: Params$Resource$Locations$Reviews$Get,
      callback: BodyResponseCallback<Schema$Review>
    ): void;
    get(callback: BodyResponseCallback<Schema$Review>): void;
    get(
      paramsOrCallback?:
        | Params$Resource$Locations$Reviews$Get
        | BodyResponseCallback<Schema$Review>
        | BodyResponseCallback<Readable>,
      optionsOrCallback?:
        | MethodOptions
        | StreamMethodOptions
        | BodyResponseCallback<Schema$Review>
        | BodyResponseCallback<Readable>,
      callback?:
        BodyResponseCallback<Schema$Review> | BodyResponseCallback<Readable>
    ):
      | void
      | Promise<GaxiosResponseWithHTTP2<Schema$Review>>
      | Promise<GaxiosResponseWithHTTP2<Readable>> {
      let params = (paramsOrCallback ||
        {}) as Params$Resource$Locations$Reviews$Get;
      let options = (optionsOrCallback || {}) as MethodOptions;

      if (typeof paramsOrCallback === 'function') {
        callback = paramsOrCallback;
        params = {} as Params$Resource$Locations$Reviews$Get;
        options = {};
      }

      if (typeof optionsOrCallback === 'function') {
        callback = optionsOrCallback;
        options = {};
      }

      const rootUrl =
        options.rootUrl || 'https://businessprofilereviews.googleapis.com/';
      const parameters = {
        options: Object.assign(
          {
            url: (rootUrl + '/v1alpha/{+name}').replace(/([^:]\/)\/+/g, '$1'),
            method: 'GET',
            apiVersion: '',
          },
          options
        ),
        params,
        requiredParams: ['name'],
        pathParams: ['name'],
        context: this.context,
      };
      if (callback) {
        createAPIRequest<Schema$Review>(
          parameters,
          callback as BodyResponseCallback<unknown>
        );
      } else {
        return createAPIRequest<Schema$Review>(parameters);
      }
    }

    /**
     * Returns the paginated list of reviews for the specified location. For a location that is not verified, the list is empty.
     * @example
     * ```js
     * // Before running the sample:
     * // - Enable the API at:
     * //   https://console.developers.google.com/apis/api/businessprofilereviews.googleapis.com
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
     * const businessprofilereviews = google.businessprofilereviews('v1alpha');
     *
     * async function main() {
     *   const auth = new google.auth.GoogleAuth({
     *     // Scopes can be specified either as an array or as a single, space-delimited string.
     *     scopes: [],
     *   });
     *
     *   // Acquire an auth client, and bind it to all future calls
     *   const authClient = await auth.getClient();
     *   google.options({auth: authClient});
     *
     *   // Do the magic
     *   const res = await businessprofilereviews.locations.reviews.list({
     *     // Optional. Specifies the field to sort reviews by. If unspecified, the order of reviews returned will default to `update_time desc`. Valid orders to sort by are `rating`, `rating desc` and `update_time desc`.
     *     orderBy: 'placeholder-value',
     *     // Optional. How many reviews to fetch per page. The maximum `page_size` is 50.
     *     pageSize: 'placeholder-value',
     *     // Optional. If specified, it fetches the next page of reviews.
     *     pageToken: 'placeholder-value',
     *     // Required. The name of the location to fetch reviews for.
     *     parent: 'locations/my-location',
     *   });
     *   console.log(res.data);
     *
     *   // Example response
     *   // {
     *   //   "nextPageToken": "my_nextPageToken",
     *   //   "reviews": [],
     *   //   "totalSize": 0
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
    list(
      params: Params$Resource$Locations$Reviews$List,
      options: StreamMethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Readable>>;
    list(
      params?: Params$Resource$Locations$Reviews$List,
      options?: MethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Schema$ListReviewsResponse>>;
    list(
      params: Params$Resource$Locations$Reviews$List,
      options: StreamMethodOptions | BodyResponseCallback<Readable>,
      callback: BodyResponseCallback<Readable>
    ): void;
    list(
      params: Params$Resource$Locations$Reviews$List,
      options: MethodOptions | BodyResponseCallback<Schema$ListReviewsResponse>,
      callback: BodyResponseCallback<Schema$ListReviewsResponse>
    ): void;
    list(
      params: Params$Resource$Locations$Reviews$List,
      callback: BodyResponseCallback<Schema$ListReviewsResponse>
    ): void;
    list(callback: BodyResponseCallback<Schema$ListReviewsResponse>): void;
    list(
      paramsOrCallback?:
        | Params$Resource$Locations$Reviews$List
        | BodyResponseCallback<Schema$ListReviewsResponse>
        | BodyResponseCallback<Readable>,
      optionsOrCallback?:
        | MethodOptions
        | StreamMethodOptions
        | BodyResponseCallback<Schema$ListReviewsResponse>
        | BodyResponseCallback<Readable>,
      callback?:
        | BodyResponseCallback<Schema$ListReviewsResponse>
        | BodyResponseCallback<Readable>
    ):
      | void
      | Promise<GaxiosResponseWithHTTP2<Schema$ListReviewsResponse>>
      | Promise<GaxiosResponseWithHTTP2<Readable>> {
      let params = (paramsOrCallback ||
        {}) as Params$Resource$Locations$Reviews$List;
      let options = (optionsOrCallback || {}) as MethodOptions;

      if (typeof paramsOrCallback === 'function') {
        callback = paramsOrCallback;
        params = {} as Params$Resource$Locations$Reviews$List;
        options = {};
      }

      if (typeof optionsOrCallback === 'function') {
        callback = optionsOrCallback;
        options = {};
      }

      const rootUrl =
        options.rootUrl || 'https://businessprofilereviews.googleapis.com/';
      const parameters = {
        options: Object.assign(
          {
            url: (rootUrl + '/v1alpha/{+parent}/reviews').replace(
              /([^:]\/)\/+/g,
              '$1'
            ),
            method: 'GET',
            apiVersion: '',
          },
          options
        ),
        params,
        requiredParams: ['parent'],
        pathParams: ['parent'],
        context: this.context,
      };
      if (callback) {
        createAPIRequest<Schema$ListReviewsResponse>(
          parameters,
          callback as BodyResponseCallback<unknown>
        );
      } else {
        return createAPIRequest<Schema$ListReviewsResponse>(parameters);
      }
    }

    /**
     * Updates the reply to the specified review. A reply is created if one does not exist. Returns `NOT_FOUND` if the location is not verified. The returned reply does not include the moderation state (`review_reply_state`) or policy violation; read the review with `GetReview`, `ListReviews`, or `SearchReviews` to get them.
     * @example
     * ```js
     * // Before running the sample:
     * // - Enable the API at:
     * //   https://console.developers.google.com/apis/api/businessprofilereviews.googleapis.com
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
     * const businessprofilereviews = google.businessprofilereviews('v1alpha');
     *
     * async function main() {
     *   const auth = new google.auth.GoogleAuth({
     *     // Scopes can be specified either as an array or as a single, space-delimited string.
     *     scopes: [],
     *   });
     *
     *   // Acquire an auth client, and bind it to all future calls
     *   const authClient = await auth.getClient();
     *   google.options({auth: authClient});
     *
     *   // Do the magic
     *   const res = await businessprofilereviews.locations.reviews.updateReply({
     *     // Identifier. The resource name of the review reply. Format: locations/{location\}/reviews/{review\}/reply
     *     name: 'locations/my-location/reviews/my-review/reply',
     *     // Optional. Update mask.
     *     updateMask: 'placeholder-value',
     *
     *     // Request body metadata
     *     requestBody: {
     *       // request body parameters
     *       // {
     *       //   "comment": "my_comment",
     *       //   "name": "my_name",
     *       //   "policyViolation": "my_policyViolation",
     *       //   "reviewReplyState": "my_reviewReplyState",
     *       //   "updateTime": "my_updateTime"
     *       // }
     *     },
     *   });
     *   console.log(res.data);
     *
     *   // Example response
     *   // {
     *   //   "comment": "my_comment",
     *   //   "name": "my_name",
     *   //   "policyViolation": "my_policyViolation",
     *   //   "reviewReplyState": "my_reviewReplyState",
     *   //   "updateTime": "my_updateTime"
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
    updateReply(
      params: Params$Resource$Locations$Reviews$Updatereply,
      options: StreamMethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Readable>>;
    updateReply(
      params?: Params$Resource$Locations$Reviews$Updatereply,
      options?: MethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Schema$ReviewReply>>;
    updateReply(
      params: Params$Resource$Locations$Reviews$Updatereply,
      options: StreamMethodOptions | BodyResponseCallback<Readable>,
      callback: BodyResponseCallback<Readable>
    ): void;
    updateReply(
      params: Params$Resource$Locations$Reviews$Updatereply,
      options: MethodOptions | BodyResponseCallback<Schema$ReviewReply>,
      callback: BodyResponseCallback<Schema$ReviewReply>
    ): void;
    updateReply(
      params: Params$Resource$Locations$Reviews$Updatereply,
      callback: BodyResponseCallback<Schema$ReviewReply>
    ): void;
    updateReply(callback: BodyResponseCallback<Schema$ReviewReply>): void;
    updateReply(
      paramsOrCallback?:
        | Params$Resource$Locations$Reviews$Updatereply
        | BodyResponseCallback<Schema$ReviewReply>
        | BodyResponseCallback<Readable>,
      optionsOrCallback?:
        | MethodOptions
        | StreamMethodOptions
        | BodyResponseCallback<Schema$ReviewReply>
        | BodyResponseCallback<Readable>,
      callback?:
        | BodyResponseCallback<Schema$ReviewReply>
        | BodyResponseCallback<Readable>
    ):
      | void
      | Promise<GaxiosResponseWithHTTP2<Schema$ReviewReply>>
      | Promise<GaxiosResponseWithHTTP2<Readable>> {
      let params = (paramsOrCallback ||
        {}) as Params$Resource$Locations$Reviews$Updatereply;
      let options = (optionsOrCallback || {}) as MethodOptions;

      if (typeof paramsOrCallback === 'function') {
        callback = paramsOrCallback;
        params = {} as Params$Resource$Locations$Reviews$Updatereply;
        options = {};
      }

      if (typeof optionsOrCallback === 'function') {
        callback = optionsOrCallback;
        options = {};
      }

      const rootUrl =
        options.rootUrl || 'https://businessprofilereviews.googleapis.com/';
      const parameters = {
        options: Object.assign(
          {
            url: (rootUrl + '/v1alpha/{+name}').replace(/([^:]\/)\/+/g, '$1'),
            method: 'PATCH',
            apiVersion: '',
          },
          options
        ),
        params,
        requiredParams: ['name'],
        pathParams: ['name'],
        context: this.context,
      };
      if (callback) {
        createAPIRequest<Schema$ReviewReply>(
          parameters,
          callback as BodyResponseCallback<unknown>
        );
      } else {
        return createAPIRequest<Schema$ReviewReply>(parameters);
      }
    }
  }

  export interface Params$Resource$Locations$Reviews$Deletereply extends StandardParameters {
    /**
     * Required. The name of the review reply to delete.
     */
    name?: string;
  }
  export interface Params$Resource$Locations$Reviews$Get extends StandardParameters {
    /**
     * Required. The name of the review to fetch.
     */
    name?: string;
  }
  export interface Params$Resource$Locations$Reviews$List extends StandardParameters {
    /**
     * Optional. Specifies the field to sort reviews by. If unspecified, the order of reviews returned will default to `update_time desc`. Valid orders to sort by are `rating`, `rating desc` and `update_time desc`.
     */
    orderBy?: string;
    /**
     * Optional. How many reviews to fetch per page. The maximum `page_size` is 50.
     */
    pageSize?: number;
    /**
     * Optional. If specified, it fetches the next page of reviews.
     */
    pageToken?: string;
    /**
     * Required. The name of the location to fetch reviews for.
     */
    parent?: string;
  }
  export interface Params$Resource$Locations$Reviews$Updatereply extends StandardParameters {
    /**
     * Identifier. The resource name of the review reply. Format: locations/{location\}/reviews/{review\}/reply
     */
    name?: string;
    /**
     * Optional. Update mask.
     */
    updateMask?: string;

    /**
     * Request body metadata
     */
    requestBody?: Schema$ReviewReply;
  }
}
