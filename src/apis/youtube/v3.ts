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

export namespace youtube_v3 {
  export interface Options extends GlobalOptions {
    version: 'v3';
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
   * YouTube Data API v3
   *
   * The YouTube Data API v3 is an API that provides access to YouTube data, such as videos, playlists, and channels.
   *
   * @example
   * ```js
   * const {google} = require('googleapis');
   * const youtube = google.youtube('v3');
   * ```
   */
  export class Youtube {
    context: APIRequestContext;
    abuseReports: Resource$Abusereports;
    activities: Resource$Activities;
    captions: Resource$Captions;
    channelBanners: Resource$Channelbanners;
    channels: Resource$Channels;
    channelSections: Resource$Channelsections;
    comments: Resource$Comments;
    commentThreads: Resource$Commentthreads;
    i18nLanguages: Resource$I18nlanguages;
    i18nRegions: Resource$I18nregions;
    liveBroadcasts: Resource$Livebroadcasts;
    liveChatBans: Resource$Livechatbans;
    liveChatMessages: Resource$Livechatmessages;
    liveChatModerators: Resource$Livechatmoderators;
    liveStreams: Resource$Livestreams;
    members: Resource$Members;
    membershipsLevels: Resource$Membershipslevels;
    playlistImages: Resource$Playlistimages;
    playlistItems: Resource$Playlistitems;
    playlists: Resource$Playlists;
    search: Resource$Search;
    subscriptions: Resource$Subscriptions;
    superChatEvents: Resource$Superchatevents;
    tests: Resource$Tests;
    thirdPartyLinks: Resource$Thirdpartylinks;
    thumbnails: Resource$Thumbnails;
    videoAbuseReportReasons: Resource$Videoabusereportreasons;
    videoCategories: Resource$Videocategories;
    videos: Resource$Videos;
    videoTrainability: Resource$Videotrainability;
    watermarks: Resource$Watermarks;
    youtube: Resource$Youtube;

    constructor(options: GlobalOptions, google?: GoogleConfigurable) {
      this.context = {
        _options: options || {},
        google,
      };

      this.abuseReports = new Resource$Abusereports(this.context);
      this.activities = new Resource$Activities(this.context);
      this.captions = new Resource$Captions(this.context);
      this.channelBanners = new Resource$Channelbanners(this.context);
      this.channels = new Resource$Channels(this.context);
      this.channelSections = new Resource$Channelsections(this.context);
      this.comments = new Resource$Comments(this.context);
      this.commentThreads = new Resource$Commentthreads(this.context);
      this.i18nLanguages = new Resource$I18nlanguages(this.context);
      this.i18nRegions = new Resource$I18nregions(this.context);
      this.liveBroadcasts = new Resource$Livebroadcasts(this.context);
      this.liveChatBans = new Resource$Livechatbans(this.context);
      this.liveChatMessages = new Resource$Livechatmessages(this.context);
      this.liveChatModerators = new Resource$Livechatmoderators(this.context);
      this.liveStreams = new Resource$Livestreams(this.context);
      this.members = new Resource$Members(this.context);
      this.membershipsLevels = new Resource$Membershipslevels(this.context);
      this.playlistImages = new Resource$Playlistimages(this.context);
      this.playlistItems = new Resource$Playlistitems(this.context);
      this.playlists = new Resource$Playlists(this.context);
      this.search = new Resource$Search(this.context);
      this.subscriptions = new Resource$Subscriptions(this.context);
      this.superChatEvents = new Resource$Superchatevents(this.context);
      this.tests = new Resource$Tests(this.context);
      this.thirdPartyLinks = new Resource$Thirdpartylinks(this.context);
      this.thumbnails = new Resource$Thumbnails(this.context);
      this.videoAbuseReportReasons = new Resource$Videoabusereportreasons(
        this.context
      );
      this.videoCategories = new Resource$Videocategories(this.context);
      this.videos = new Resource$Videos(this.context);
      this.videoTrainability = new Resource$Videotrainability(this.context);
      this.watermarks = new Resource$Watermarks(this.context);
      this.youtube = new Resource$Youtube(this.context);
    }
  }

  export interface Schema$AbuseReport {
    abuseTypes?: Schema$AbuseType[];
    description?: string | null;
    relatedEntities?: Schema$RelatedEntity[];
    subject?: Schema$Entity;
  }
  export interface Schema$AbuseType {
    id?: string | null;
  }
  /**
   * Rights management policy for YouTube resources.
   */
  export interface Schema$AccessPolicy {
    /**
     * The value of allowed indicates whether the access to the policy is allowed or denied by default.
     */
    allowed?: boolean | null;
    /**
     * A list of region codes that identify countries where the default policy do not apply.
     */
    exception?: string[] | null;
  }
  /**
   * An `activity` resource contains information about an action that a particular channel, or user, has taken on YouTube. The actions reported in activity feeds include uploading a video, subscribing to a channel, and adding a video to a playlist. Each `activity` resource identifies the type of action, the channel associated with the action, and the resource(s) associated with the action, such as the uploaded video or subscribed channel.
   */
  export interface Schema$Activity {
    /**
     * The `contentDetails` object contains information about the content associated with the activity. For example, if the `snippet.type` value is `upload`, then the `contentDetails` object identifies the uploaded video.
     */
    contentDetails?: Schema$ActivityContentDetails;
    /**
     * Etag of this resource
     */
    etag?: string | null;
    /**
     * The ID that YouTube uses to uniquely identify the activity.
     */
    id?: string | null;
    /**
     * Identifies what kind of resource this is. Value: The fixed string `"youtube#activity"`.
     */
    kind?: string | null;
    /**
     * The `snippet` object contains basic details about the activity, including the activity's type, title, description, and thumbnails.
     */
    snippet?: Schema$ActivitySnippet;
  }
  /**
   * Details about the content of an activity: the video that was shared, the channel that was subscribed to, etc.
   */
  export interface Schema$ActivityContentDetails {
    /**
     * The `bulletin` object contains details about a channel bulletin post. This object is only present if the `snippet.type` is `bulletin`.
     */
    bulletin?: Schema$ActivityContentDetailsBulletin;
    /**
     * The `channelItem` object contains details about a resource which was added to a channel. This property is only present if the `snippet.type` is `channelItem`.
     */
    channelItem?: Schema$ActivityContentDetailsChannelItem;
    /**
     * The `comment` object contains information about a resource that received a comment. This property is only present if the `snippet.type` is `comment`.
     */
    comment?: Schema$ActivityContentDetailsComment;
    /**
     * The `playlistItem` object contains information about a new playlist item. This property is only present if the `snippet.type` is `playlistItem`.
     */
    playlistItem?: Schema$ActivityContentDetailsPlaylistItem;
    /**
     * The `promotedItem` object contains details about a resource which is being promoted. This property is only present if the `snippet.type` is `promotedItem`.
     */
    promotedItem?: Schema$ActivityContentDetailsPromotedItem;
    /**
     * The `recommendation` object contains information about a recommended resource. This property is only present if the `snippet.type` is `recommendation`.
     */
    recommendation?: Schema$ActivityContentDetailsRecommendation;
    /**
     * The `social` object contains details about a social network post. This property is only present if the `snippet.type` is `social`.
     */
    social?: Schema$ActivityContentDetailsSocial;
    /**
     * The `subscription` object contains information about a channel that a user subscribed to. This property is only present if the `snippet.type` is `subscription` and the channel's subscriptions are public.
     */
    subscription?: Schema$ActivityContentDetailsSubscription;
    /**
     * The `upload` object contains information about the uploaded video. This property is only present if the `snippet.type` is `upload`.
     */
    upload?: Schema$ActivityContentDetailsUpload;
  }
  /**
   * Details about a channel bulletin post.
   */
  export interface Schema$ActivityContentDetailsBulletin {
    /**
     * The `resourceId` object contains information that identifies the resource associated with a bulletin post.
     */
    resourceId?: Schema$ResourceId;
  }
  /**
   * Details about a resource which was added to a channel.
   */
  export interface Schema$ActivityContentDetailsChannelItem {
    /**
     * The `resourceId` object contains information that identifies the resource that was added to the channel.
     */
    resourceId?: Schema$ResourceId;
  }
  /**
   * Information about a resource that received a comment.
   */
  export interface Schema$ActivityContentDetailsComment {
    /**
     * The `resourceId` object contains information that identifies the resource associated with the comment.
     */
    resourceId?: Schema$ResourceId;
  }
  /**
   * Information about a new playlist item.
   */
  export interface Schema$ActivityContentDetailsPlaylistItem {
    /**
     * The value that YouTube uses to uniquely identify the playlist.
     */
    playlistId?: string | null;
    /**
     * ID of the item within the playlist.
     */
    playlistItemId?: string | null;
    /**
     * The `resourceId` object contains information about the resource that was added to the playlist.
     */
    resourceId?: Schema$ResourceId;
  }
  /**
   * Details about a resource which is being promoted.
   */
  export interface Schema$ActivityContentDetailsPromotedItem {
    /**
     * The URL the client should fetch to request a promoted item.
     */
    adTag?: string | null;
    /**
     * The URL the client should ping to indicate that the user clicked through on this promoted item.
     */
    clickTrackingUrl?: string | null;
    /**
     * The URL the client should ping to indicate that the user was shown this promoted item.
     */
    creativeViewUrl?: string | null;
    /**
     * The type of call-to-action, a message to the user indicating action that can be taken.
     */
    ctaType?: string | null;
    /**
     * The custom call-to-action button text. If specified, it will override the default button text for the cta_type.
     */
    customCtaButtonText?: string | null;
    /**
     * The text description to accompany the promoted item.
     */
    descriptionText?: string | null;
    /**
     * The URL the client should direct the user to, if the user chooses to visit the advertiser's website.
     */
    destinationUrl?: string | null;
    /**
     * The list of forecasting URLs. The client should ping all of these URLs when a promoted item is not available, to indicate that a promoted item could have been shown.
     */
    forecastingUrl?: string[] | null;
    /**
     * The list of impression URLs. The client should ping all of these URLs to indicate that the user was shown this promoted item.
     */
    impressionUrl?: string[] | null;
    /**
     * The ID that YouTube uses to uniquely identify the promoted video.
     */
    videoId?: string | null;
  }
  /**
   * Information that identifies the recommended resource.
   */
  export interface Schema$ActivityContentDetailsRecommendation {
    /**
     * The reason that the resource is recommended to the user.
     */
    reason?: string | null;
    /**
     * The `resourceId` object contains information that identifies the recommended resource.
     */
    resourceId?: Schema$ResourceId;
    /**
     * The `seedResourceId` object contains information about the resource that caused the recommendation.
     */
    seedResourceId?: Schema$ResourceId;
  }
  /**
   * Details about a social network post.
   */
  export interface Schema$ActivityContentDetailsSocial {
    /**
     * The author of the social network post.
     */
    author?: string | null;
    /**
     * An image of the post's author.
     */
    imageUrl?: string | null;
    /**
     * The URL of the social network post.
     */
    referenceUrl?: string | null;
    /**
     * The `resourceId` object encapsulates information that identifies the resource associated with a social network post.
     */
    resourceId?: Schema$ResourceId;
    /**
     * The name of the social network.
     */
    type?: string | null;
  }
  /**
   * Information about a channel that a user subscribed to.
   */
  export interface Schema$ActivityContentDetailsSubscription {
    /**
     * The `resourceId` object contains information that identifies the resource that the user subscribed to.
     */
    resourceId?: Schema$ResourceId;
  }
  /**
   * Information about the uploaded video.
   */
  export interface Schema$ActivityContentDetailsUpload {
    /**
     * The ID that YouTube uses to uniquely identify the uploaded video.
     */
    videoId?: string | null;
  }
  export interface Schema$ActivityListResponse {
    /**
     * Etag of this resource.
     */
    etag?: string | null;
    /**
     * Serialized EventId of the request which produced this response.
     */
    eventId?: string | null;
    /**
     * A list of activities that match the request criteria.
     */
    items?: Schema$Activity[];
    /**
     * Identifies what kind of resource this is. Value: the fixed string "youtube#activityListResponse".
     */
    kind?: string | null;
    /**
     * The token that can be used as the value of the pageToken parameter to retrieve the next page in the result set.
     */
    nextPageToken?: string | null;
    /**
     * General pagination information.
     */
    pageInfo?: Schema$PageInfo;
    /**
     * The token that can be used as the value of the pageToken parameter to retrieve the previous page in the result set.
     */
    prevPageToken?: string | null;
    tokenPagination?: Schema$TokenPagination;
    /**
     * The visitorId identifies the visitor.
     */
    visitorId?: string | null;
  }
  /**
   * Basic details about an activity, including title, description, thumbnails, and activity type.
   */
  export interface Schema$ActivitySnippet {
    /**
     * The ID that YouTube uses to uniquely identify the channel associated with the activity.
     */
    channelId?: string | null;
    /**
     * Channel title for the channel responsible for this activity
     */
    channelTitle?: string | null;
    /**
     * The description of the resource primarily associated with the activity.
     */
    description?: string | null;
    /**
     * The group ID associated with the activity. A group ID identifies user events that are associated with the same user and resource. For example, if a user uploads a video and watches the same video, the entries for those events would have the same group ID in the user's activity feed. In your user interface, you can avoid repetition by grouping events with the same `groupId` value.
     */
    groupId?: string | null;
    /**
     * The date and time that the video was uploaded.
     */
    publishedAt?: string | null;
    /**
     * A map of thumbnail images associated with the resource that is primarily associated with the activity. For each object in the map, the key is the name of the thumbnail image, and the value is an object that contains other information about the thumbnail.
     */
    thumbnails?: Schema$ThumbnailDetails;
    /**
     * The title of the resource primarily associated with the activity.
     */
    title?: string | null;
    /**
     * The type of activity that the resource describes.
     */
    type?: string | null;
  }
  /**
   * Common proto for Live and VOD geo-restrictions
   */
  export interface Schema$AvailabilityConfig {
    /**
     * Video is available in all regions except the ones specified in the config.
     */
    globalConfig?: Schema$AvailabilityConfigGlobalConfig;
    /**
     * Video is available in the specified regions only.
     */
    regionsConfig?: Schema$AvailabilityConfigRegionsConfig;
  }
  /**
   * Video is available in all regions except the ones specified in the excluded_region_codes list.
   */
  export interface Schema$AvailabilityConfigGlobalConfig {
    /**
     * Optional. Regions where the video is blocked, specified as uppercase two-letter ISO 3166-1 alpha-2 country codes.
     */
    excludedRegionCodes?: string[] | null;
    /**
     * Default time window when the video is available for all non-blocked regions. Required for VODs and completed live broadcasts (pass an empty `{\}` object for immediate, indefinite availability); not supported for upcoming or active live broadcasts. If the start time is unspecified, the video is available immediately. If the end time is unspecified, the video is available indefinitely. Start and end times can't be more than five years in the future.
     */
    interval?: Schema$Interval;
  }
  /**
   * Video is available in the specified regions only.
   */
  export interface Schema$AvailabilityConfigRegionsConfig {
    /**
     * Required. A list of regions and time windows where the video is available. If a region is specified multiple times, the union of all intervals is used.
     */
    regionIntervals?: Schema$AvailabilityConfigRegionsConfigRegionInterval[];
  }
  /**
   * Region and time window where video is available for the region.
   */
  export interface Schema$AvailabilityConfigRegionsConfigRegionInterval {
    /**
     * Time window when the video is available for the region. Required for VODs and completed live broadcasts (pass an empty `{\}` object for immediate, indefinite availability); not supported for upcoming or active live broadcasts. If the start time is unspecified, the video is available immediately. If the end time is unspecified, the video is available indefinitely. Start and end times can't be more than five years in the future.
     */
    interval?: Schema$Interval;
    /**
     * Required. Region where the video is available, specified as an uppercase two-letter ISO 3166-1 alpha-2 country code.
     */
    regionCode?: string | null;
  }
  /**
   * Returns video statistics for the requested videos.
   */
  export interface Schema$BatchGetStatsResponse {
    /**
     * Etag of this resource.
     */
    etag?: string | null;
    /**
     * The videos' stats information.
     */
    items?: Schema$VideoStat[];
    /**
     * Identifies what kind of resource this is. Value: the fixed string `"youtube#batchGetStatsResponse"`.
     */
    kind?: string | null;
  }
  /**
   * Details about the brand partner linked to the video for Creator Initiated Brand Partner Access (CI BPA).
   */
  export interface Schema$BrandPartner {
    /**
     * Optional. Input only. Channel handle (must begin with `"@"`). Set either `channelId` or `channelHandle` when linking a brand partner. This field is accepted on write requests only; responses return `channelId`.
     */
    channelHandle?: string | null;
    /**
     * Optional. External channel ID (must begin with `"UC"`). Set either `channelId` or `channelHandle` when linking a brand partner (only `channelId` is returned in responses). Omitting both (or omitting the `brandPartner` object from the request body) when updating the `brandPartner` part removes an existing link.
     */
    channelId?: string | null;
  }
  /**
   * A `caption` resource represents a YouTube caption track. A caption track is associated with exactly one YouTube video.
   */
  export interface Schema$Caption {
    /**
     * Etag of this resource.
     */
    etag?: string | null;
    /**
     * The ID that YouTube uses to uniquely identify the caption track.
     */
    id?: string | null;
    /**
     * Output only. Identifies what kind of resource this is. Value: the fixed string `"youtube#caption"`.
     */
    kind?: string | null;
    /**
     * The `snippet` object contains basic details about the caption.
     */
    snippet?: Schema$CaptionSnippet;
  }
  export interface Schema$CaptionListResponse {
    /**
     * Etag of this resource.
     */
    etag?: string | null;
    /**
     * Serialized EventId of the request which produced this response.
     */
    eventId?: string | null;
    /**
     * A list of captions that match the request criteria.
     */
    items?: Schema$Caption[];
    /**
     * Identifies what kind of resource this is. Value: the fixed string "youtube#captionListResponse".
     */
    kind?: string | null;
    /**
     * The visitorId identifies the visitor.
     */
    visitorId?: string | null;
  }
  /**
   * Basic details about a caption track, such as its language and name.
   */
  export interface Schema$CaptionSnippet {
    /**
     * The type of audio track associated with the caption track. `unknown` is the default value; `primary` corresponds to the video's primary audio track; `commentary` corresponds to an alternate audio track with commentary, such as director's commentary; `descriptive` corresponds to an alternate audio track with additional descriptive audio. This property is read-only; setting it in a `captions.insert` request fails with `400 invalidMetadata`.
     */
    audioTrackType?: string | null;
    /**
     * The reason that YouTube failed to process the caption track. This property is only present if the `snippet.status` property's value is `failed`. `unknownFormat` means the track's format wasn't recognized; `unsupportedFormat` means the format isn't supported; `processingFailed` means YouTube failed to process the uploaded track. This property is read-only; setting it in a `captions.insert` request fails with `400 invalidMetadata`.
     */
    failureReason?: string | null;
    /**
     * Indicates whether YouTube automatically synchronized the caption track to the video's audio track. If the value is `false`, YouTube uses the time codes in the uploaded caption track to determine when to display captions. This property is read-only; setting it in a `captions.insert` request fails with `400 invalidMetadata`.
     */
    isAutoSynced?: boolean | null;
    /**
     * Indicates whether the track contains closed captions for the deaf and hard of hearing. The default value is `false`. This property is read-only; setting it in a `captions.insert` request fails with `400 invalidMetadata`.
     */
    isCC?: boolean | null;
    /**
     * Indicates whether the caption track is a draft. If the value is `true`, then the track is not publicly visible. The default value is `false`.
     */
    isDraft?: boolean | null;
    /**
     * Indicates whether the caption track is formatted for "easy reader," meaning it is at a third-grade level for language learners. The default value is `false`. This property is read-only; setting it in a `captions.insert` request fails with `400 invalidMetadata`.
     */
    isEasyReader?: boolean | null;
    /**
     * Indicates whether the caption track uses large text for the vision-impaired. The default value is `false`. This property is read-only; setting it in a `captions.insert` request fails with `400 invalidMetadata`.
     */
    isLarge?: boolean | null;
    /**
     * The language of the caption track. The property value is a [BCP-47](https://www.rfc-editor.org/info/bcp47/) language tag.
     */
    language?: string | null;
    /**
     * The date and time when the caption track was last updated.
     */
    lastUpdated?: string | null;
    /**
     * The name of the caption track. The name is intended to be visible to the user as an option during playback. The maximum supported length is 150 bytes (UTF-8 encoded).
     */
    name?: string | null;
    /**
     * The caption track's status. `serving` indicates the track has been processed and is available to serve (draft tracks remain hidden from viewers); `syncing` indicates the track is being processed; `failed` indicates YouTube failed to process the track. This property is read-only; setting it in a `captions.insert` request fails with `400 invalidMetadata`.
     */
    status?: string | null;
    /**
     * The caption track's type. `standard` (the default) identifies a regular caption track; `ASR` identifies a track generated using automatic speech recognition; `forced` identifies a track that plays when no other track is selected in the player (for example, subtitles for an alien language). This property is read-only; setting it in a `captions.insert` request fails with `400 invalidMetadata`.
     */
    trackKind?: string | null;
    /**
     * The ID that YouTube uses to uniquely identify the video associated with the caption track.
     */
    videoId?: string | null;
  }
  /**
   * Brief description of the live stream cdn settings.
   */
  export interface Schema$CdnSettings {
    /**
     * Deprecated: No longer supported; any supplied value is ignored. Use `cdn.frameRate` and `cdn.resolution` instead to specify the frame rate and resolution separately.
     */
    format?: string | null;
    /**
     * The frame rate of the inbound video data. Set this property to `variable` to have YouTube automatically detect your streamed video's frame rate; when using `variable`, you must also set `cdn.resolution` to `variable`. The `60fps` value is only valid when `cdn.resolution` is `720p`, `1080p`, `1440p`, or `2160p`. See the YouTube Help Center for [recommended encoder settings](https://support.google.com/youtube/answer/2853702).
     */
    frameRate?: string | null;
    /**
     * Output only. The `ingestionInfo` object contains information that YouTube provides that you need to transmit your stream to YouTube.
     */
    ingestionInfo?: Schema$IngestionInfo;
    /**
     * The method or protocol used to transmit the video stream. The `rtmp` value includes RTMPS.
     */
    ingestionType?: string | null;
    /**
     * The resolution of the inbound video data. Set this property to `variable` to have YouTube automatically detect your streamed video's resolution; when using `variable`, you must also set `cdn.frameRate` to `variable`. Setting `cdn.frameRate` to `60fps` requires a resolution of `720p`, `1080p`, `1440p`, or `2160p`. See the YouTube Help Center for [recommended encoder settings](https://support.google.com/youtube/answer/2853702).
     */
    resolution?: string | null;
  }
  /**
   * A *channel* resource contains information about a YouTube channel.
   */
  export interface Schema$Channel {
    /**
     * Encapsulates channel data that is relevant for YouTube Partners during the audit process. Accessing this object requires authorization from the channel owner with the `youtubepartner-channel-audit` OAuth scope, which is revoked when an audit decision is made or two weeks after authorization. Requests for unowned channels return an empty `auditDetails` object.
     */
    auditDetails?: Schema$ChannelAuditDetails;
    /**
     * The brandingSettings object encapsulates information about the branding of the channel.
     */
    brandingSettings?: Schema$ChannelBrandingSettings;
    /**
     * The contentDetails object encapsulates information about the channel's content.
     */
    contentDetails?: Schema$ChannelContentDetails;
    /**
     * Encapsulates channel data that is relevant for YouTube Partners linked with the channel. This object's fields are populated only when the request sets the `onBehalfOfContentOwner` parameter and is authorized by the linked content owner; other requests return an empty `contentOwnerDetails` object.
     */
    contentOwnerDetails?: Schema$ChannelContentOwnerDetails;
    /**
     * The conversionPings object encapsulates information about conversion pings that need to be respected by the channel.
     */
    conversionPings?: Schema$ChannelConversionPings;
    /**
     * Etag of this resource.
     */
    etag?: string | null;
    /**
     * The ID that YouTube uses to uniquely identify the channel.
     */
    id?: string | null;
    /**
     * Identifies what kind of resource this is. Value: the fixed string "youtube#channel".
     */
    kind?: string | null;
    /**
     * Encapsulates translations of the channel's metadata. The property value is a map of string keys to objects. Each key is a [BCP-47 language tag](https://www.rfc-editor.org/info/bcp47) that identifies a language to which the channel's metadata has been translated.
     */
    localizations?: {[key: string]: Schema$ChannelLocalization} | null;
    /**
     * The snippet object contains basic details about the channel, such as its title, description, and thumbnail images.
     */
    snippet?: Schema$ChannelSnippet;
    /**
     * The statistics object encapsulates statistics for the channel.
     */
    statistics?: Schema$ChannelStatistics;
    /**
     * The status object encapsulates information about the privacy status of the channel.
     */
    status?: Schema$ChannelStatus;
    /**
     * Encapsulates information about topics associated with the channel. Freebase topic IDs (`topicDetails.topicIds`) were deprecated on November 10, 2016, as announced in the [API revision history](https://developers.google.com/youtube/data/revision_history#release_notes_11_10_2016); use `topicDetails.topicCategories` instead.
     */
    topicDetails?: Schema$ChannelTopicDetails;
  }
  /**
   * Encapsulates channel data that is relevant for YouTube Partners during the audit process.
   */
  export interface Schema$ChannelAuditDetails {
    /**
     * Whether the channel respects the community guidelines (`true` indicates good standing).
     */
    communityGuidelinesGoodStanding?: boolean | null;
    /**
     * Whether the channel has any unresolved Content ID claims (`true` indicates no unresolved claims). This property always returns `true`.
     */
    contentIdClaimsGoodStanding?: boolean | null;
    /**
     * Whether the channel has any copyright strikes (`true` indicates no copyright strikes).
     */
    copyrightStrikesGoodStanding?: boolean | null;
  }
  /**
   * A channel banner returned as the response to a `channelBanners.insert` call.
   */
  export interface Schema$ChannelBannerResource {
    /**
     * Etag of this resource.
     */
    etag?: string | null;
    /**
     * Identifies what kind of resource this is. Value: the fixed string "youtube#channelBannerResource".
     */
    kind?: string | null;
    /**
     * The URL of this banner image.
     */
    url?: string | null;
  }
  /**
   * Branding properties of a YouTube channel.
   */
  export interface Schema$ChannelBrandingSettings {
    /**
     * Branding properties for the channel view.
     */
    channel?: Schema$ChannelSettings;
    /**
     * Additional experimental branding properties.
     */
    hints?: Schema$PropertyValue[];
    /**
     * Branding properties for branding images.
     */
    image?: Schema$ImageSettings;
    /**
     * Branding properties for the watch page.
     */
    watch?: Schema$WatchSettings;
  }
  /**
   * Details about the content of a channel.
   */
  export interface Schema$ChannelContentDetails {
    /**
     * Encapsulates information about the playlists associated with the channel, such as its uploaded or liked videos. Retrieve playlist metadata with [`playlists.list`](https://developers.google.com/youtube/data/reference/rest/v3/playlists/list) or the videos in a playlist with [`playlistItems.list`](https://developers.google.com/youtube/data/reference/rest/v3/playlistItems/list).
     */
    relatedPlaylists?: {
      favorites?: string;
      likes?: string;
      uploads?: string;
      watchHistory?: string;
      watchLater?: string;
    } | null;
  }
  /**
   * The contentOwnerDetails object encapsulates channel data that is relevant for YouTube Partners linked with the channel.
   */
  export interface Schema$ChannelContentOwnerDetails {
    /**
     * The ID of the content owner linked to the channel.
     */
    contentOwner?: string | null;
    /**
     * The date and time when the channel was linked to the content owner.
     */
    timeLinked?: string | null;
  }
  /**
   * Pings that the app shall fire (authenticated by biscotti cookie). Each ping has a context, in which the app must fire the ping, and a url identifying the ping.
   */
  export interface Schema$ChannelConversionPing {
    /**
     * Defines the context of the ping.
     */
    context?: string | null;
    /**
     * The url (without the schema) that the player shall send the ping to. It's at caller's descretion to decide which schema to use (http vs https) Example of a returned url: //googleads.g.doubleclick.net/pagead/ viewthroughconversion/962985656/?data=path%3DtHe_path%3Btype%3D cview%3Butuid%3DGISQtTNGYqaYl4sKxoVvKA&labe=default The caller must append biscotti authentication (ms param in case of mobile, for example) to this ping.
     */
    conversionUrl?: string | null;
  }
  /**
   * The conversionPings object encapsulates information about conversion pings that need to be respected by the channel.
   */
  export interface Schema$ChannelConversionPings {
    /**
     * Pings that the app shall fire (authenticated by biscotti cookie). Each ping has a context, in which the app must fire the ping, and a url identifying the ping.
     */
    pings?: Schema$ChannelConversionPing[];
  }
  export interface Schema$ChannelListResponse {
    /**
     * Etag of this resource.
     */
    etag?: string | null;
    /**
     * Serialized EventId of the request which produced this response.
     */
    eventId?: string | null;
    /**
     * A list of channels that match the request criteria.
     */
    items?: Schema$Channel[];
    /**
     * Identifies what kind of resource this is. Value: the fixed string "youtube#channelListResponse".
     */
    kind?: string | null;
    /**
     * The token that can be used as the value of the pageToken parameter to retrieve the next page in the result set.
     */
    nextPageToken?: string | null;
    /**
     * General pagination information.
     */
    pageInfo?: Schema$PageInfo;
    /**
     * The token that can be used as the value of the `pageToken` parameter to retrieve the previous page in the result set. The `channels.list` method doesn't populate this property.
     */
    prevPageToken?: string | null;
    tokenPagination?: Schema$TokenPagination;
    /**
     * Identifies the visitor.
     */
    visitorId?: string | null;
  }
  /**
   * Channel localization setting.
   */
  export interface Schema$ChannelLocalization {
    /**
     * The localized channel description.
     */
    description?: string | null;
    /**
     * The localized channel title.
     */
    title?: string | null;
  }
  export interface Schema$ChannelProfileDetails {
    /**
     * The YouTube channel ID.
     */
    channelId?: string | null;
    /**
     * The channel's URL.
     */
    channelUrl?: string | null;
    /**
     * The channel's display name.
     */
    displayName?: string | null;
    /**
     * The channel's avatar URL.
     */
    profileImageUrl?: string | null;
  }
  /**
   * A `channelSection` resource contains information about a set of videos that a channel has chosen to feature. For example, a section can feature a channel's latest uploads, most popular uploads, or videos from one or more playlists. A channel can create a maximum of 10 channel sections.
   */
  export interface Schema$ChannelSection {
    /**
     * The `contentDetails` object contains details about the channel section's content, such as a list of playlists or channels featured in the section.
     */
    contentDetails?: Schema$ChannelSectionContentDetails;
    /**
     * Etag of this resource.
     */
    etag?: string | null;
    /**
     * The ID that YouTube uses to uniquely identify the channel section.
     */
    id?: string | null;
    /**
     * Identifies what kind of resource this is. Value: the fixed string `"youtube#channelSection"`.
     */
    kind?: string | null;
    /**
     * Localizations for different languages
     */
    localizations?: {[key: string]: Schema$ChannelSectionLocalization} | null;
    /**
     * The `snippet` object contains basic details about the channel section, such as its type, title, and position.
     */
    snippet?: Schema$ChannelSectionSnippet;
    /**
     * The targeting object contains basic targeting settings about the channel section.
     */
    targeting?: Schema$ChannelSectionTargeting;
  }
  /**
   * Details about a channel section, including featured playlists and channels.
   */
  export interface Schema$ChannelSectionContentDetails {
    /**
     * A list of 1 to 100 unique public channel IDs featured in a channel section. Specify this property only when `snippet.type` is `multipleChannels`. The API returns `channelsNotExpected` for `singlePlaylist` and `multiplePlaylists` sections and ignores the property for other section types.
     */
    channels?: string[] | null;
    /**
     * A list of one or more unique public playlist IDs featured in a channel section. Specify this property only when `snippet.type` is `singlePlaylist` or `multiplePlaylists`. The API returns `playlistsNotExpected` for `multipleChannels` sections and ignores the property for other section types. For `singlePlaylist`, specify exactly one playlist ID. For `multiplePlaylists`, specify between 1 and 100 playlist IDs.
     */
    playlists?: string[] | null;
  }
  export interface Schema$ChannelSectionListResponse {
    /**
     * Etag of this resource.
     */
    etag?: string | null;
    /**
     * Serialized EventId of the request which produced this response.
     */
    eventId?: string | null;
    /**
     * A list of channel sections that match the request criteria.
     */
    items?: Schema$ChannelSection[];
    /**
     * Identifies what kind of resource this is. Value: the fixed string `"youtube#channelSectionListResponse"`.
     */
    kind?: string | null;
    /**
     * The visitorId identifies the visitor.
     */
    visitorId?: string | null;
  }
  /**
   * ChannelSection localization setting
   */
  export interface Schema$ChannelSectionLocalization {
    /**
     * The localized strings for channel section's title.
     */
    title?: string | null;
  }
  /**
   * Basic details about a channel section, including title and position.
   */
  export interface Schema$ChannelSectionSnippet {
    /**
     * Output only. The ID that YouTube uses to uniquely identify the channel that published the channel section.
     */
    channelId?: string | null;
    /**
     * The language of the channel section's default title and description.
     */
    defaultLanguage?: string | null;
    /**
     * Localized title, read-only.
     */
    localized?: Schema$ChannelSectionLocalization;
    /**
     * The section's position on the channel page. This property uses a 0-based index, where `0` identifies the first section, `1` identifies the second section, and so forth. When omitted in a `channelSections.insert` request, the new section is appended to the end of the channel's sections; however, if the channel already has sections, the insert response returns the first existing section (`position` `0`) instead of the newly created section. When omitted in a `channelSections.update` request, the section keeps its existing position.
     */
    position?: number | null;
    /**
     * The style of the channel section.
     */
    style?: string | null;
    /**
     * The section's title. This property should be set when `snippet.type` is `multiplePlaylists` or `multipleChannels` and has a maximum length of 100 bytes.
     */
    title?: string | null;
    /**
     * The channel section's type. `channelsectionTypeUndefined` is returned in read responses for channel section types that the API doesn't represent and can't be set in `channelSections.insert` or `channelSections.update` requests.
     */
    type?: string | null;
  }
  /**
   * ChannelSection targeting setting.
   */
  export interface Schema$ChannelSectionTargeting {
    /**
     * The country the channel section is targeting.
     */
    countries?: string[] | null;
    /**
     * The language the channel section is targeting.
     */
    languages?: string[] | null;
    /**
     * The region the channel section is targeting.
     */
    regions?: string[] | null;
  }
  /**
   * Branding properties for the channel view.
   */
  export interface Schema$ChannelSettings {
    /**
     * The country with which the channel is associated.
     */
    country?: string | null;
    /**
     * The default language of the channel's title and description. When updating `brandingSettings`, omitting this property sets the default language to `"en"`.
     */
    defaultLanguage?: string | null;
    /**
     * Which content tab users should see when viewing the channel.
     */
    defaultTab?: string | null;
    /**
     * Specifies the channel description. The property value has a maximum length of 1,000 characters.
     */
    description?: string | null;
    /**
     * Title for the featured channels tab.
     */
    featuredChannelsTitle?: string | null;
    /**
     * The list of featured channels.
     */
    featuredChannelsUrls?: string[] | null;
    /**
     * Lists keywords associated with the channel, separated by spaces. Use quotation marks around multi-word keywords. The property value has a maximum length of 500 characters.
     */
    keywords?: string | null;
    /**
     * Whether user-submitted comments left on the channel page need to be approved by the channel owner to be publicly visible.
     */
    moderateComments?: boolean | null;
    /**
     * A prominent color that can be rendered on this channel page.
     */
    profileColor?: string | null;
    /**
     * Whether the tab to browse the videos should be displayed.
     */
    showBrowseView?: boolean | null;
    /**
     * Whether related channels should be proposed.
     */
    showRelatedChannels?: boolean | null;
    /**
     * The channel's title. When updating `brandingSettings`, the API ignores this field; update the title in YouTube Studio instead.
     */
    title?: string | null;
    /**
     * The ID for a [Google Analytics](https://marketingplatform.google.com/about/analytics/) account to track and measure traffic to the channel.
     */
    trackingAnalyticsAccountId?: string | null;
    /**
     * The video ID of the trailer that plays on the channel page for users who aren't subscribed to the channel.
     */
    unsubscribedTrailer?: string | null;
  }
  /**
   * Basic details about a channel, including title, description and thumbnails.
   */
  export interface Schema$ChannelSnippet {
    /**
     * The country with which the channel is associated. Set this value using `brandingSettings.channel.country`.
     */
    country?: string | null;
    /**
     * The channel's custom URL (`@handle` or legacy custom URL). The [YouTube Help Center](https://support.google.com/youtube/answer/2657968) explains custom URLs and handles.
     */
    customUrl?: string | null;
    /**
     * The language of the channel's default title and description.
     */
    defaultLanguage?: string | null;
    /**
     * The description of the channel. The property value has a maximum length of 1,000 characters.
     */
    description?: string | null;
    /**
     * Localized title and description, read-only. This object contains the localized metadata for the language requested in the `hl` parameter, or falls back to the channel's `defaultLanguage` if no matching localization exists in `localizations`.
     */
    localized?: Schema$ChannelLocalization;
    /**
     * The date and time that the channel was created.
     */
    publishedAt?: string | null;
    /**
     * A map of thumbnail images associated with the channel. For each object in the map, the key is the name of the thumbnail image, and the value is an object that contains other information about the thumbnail. Valid key values are `default` (88px wide and 88px tall), `medium` (240px wide and 240px tall), and `high` (800px wide and 800px tall). When displaying thumbnails in your application, use the image URLs exactly as returned in API responses. Channel thumbnail URLs use the `https` domain; loading them over `http` might fail. Thumbnail images might be empty for newly created channels and can take up to one day to populate.
     */
    thumbnails?: Schema$ThumbnailDetails;
    /**
     * The channel's title.
     */
    title?: string | null;
  }
  /**
   * Statistics about a channel: number of subscribers, number of videos in the channel, etc.
   */
  export interface Schema$ChannelStatistics {
    /**
     * Deprecated: This property isn't populated.
     */
    commentCount?: string | null;
    /**
     * Indicates whether the channel's subscriber count is hidden from public view (`true` means the subscriber count is hidden).
     */
    hiddenSubscriberCount?: boolean | null;
    /**
     * The number of subscribers that the channel has. This value is rounded down to three significant figures, as explained in the [API revision history](https://developers.google.com/youtube/data/revision_history#release_notes_09_10_2019) and the [YouTube Help Center](https://support.google.com/youtube/answer/6051134). If `hiddenSubscriberCount` is `true`, this value is returned only to the channel owner.
     */
    subscriberCount?: string | null;
    /**
     * The number of public videos uploaded to the channel. Private and unlisted videos aren't included, even when requested by the channel owner.
     */
    videoCount?: string | null;
    /**
     * The sum of the number of times all the videos in all formats have been viewed for a channel. For all video formats (long-form, Live, and Shorts) on a channel, `viewCount` counts views the moment a video begins to play (includes autoplay, hold the pointer over, and click/tap to play). For all video formats (long-form, Live, and Shorts) on a channel, `viewCount` includes co-views when multiple people watch together on a television screen.
     */
    viewCount?: string | null;
  }
  /**
   * JSON template for the status part of a channel.
   */
  export interface Schema$ChannelStatus {
    isChannelMonetizationEnabled?: boolean | null;
    /**
     * Indicates whether the user is linked to a YouTube channel identity. For existing channels, this property is always `true`.
     */
    isLinked?: boolean | null;
    /**
     * The long uploads status of this channel, indicating whether it can upload videos longer than 15 minutes. An `allowed` channel can upload longer videos. An `eligible` channel can upload longer videos after the owner verifies their account at [youtube.com/verify](https://www.youtube.com/verify). A `disallowed` channel isn't eligible to upload longer videos and can't unlock the feature through account verification (for example, due to account eligibility restrictions or a copyright or [Community Guidelines](https://www.youtube.com/t/community_guidelines) strike). Requests not authorized by the channel owner always return `longUploadsUnspecified`. See the [YouTube Help Center](https://support.google.com/youtube/answer/71673) for details.
     */
    longUploadsStatus?: string | null;
    /**
     * Indicates whether the channel is designated as child-directed, and contains the channel's "made for kids" status as determined by the creator's setting (`selfDeclaredMadeForKids`) or YouTube's determination. See the [YouTube Help Center](https://support.google.com/youtube/answer/9527654) for details. This property is read-only.
     */
    madeForKids?: boolean | null;
    /**
     * Privacy status of the channel. Although the shared enum includes `unlisted`, channels only use `public` and `private`. Private channels are returned only to the channel owner or authorized delegates.
     */
    privacyStatus?: string | null;
    /**
     * In a `channels.list` response, this property indicates whether the channel owner designated the channel as child-directed. In a [`channels.update`](https://developers.google.com/youtube/data/reference/rest/v3/channels/update) request, set this property to designate the channel as "made for kids" (`true`) or not (`false`). This property is writable and is returned only to an authorized owner of the channel.
     */
    selfDeclaredMadeForKids?: boolean | null;
  }
  /**
   * Information specific to a creator in an affiliate program linked to a YouTube channel.
   */
  export interface Schema$ChannelToAffiliateProgramLinkDetails {
    /**
     * Required. Google Merchant Center ID of the partner.
     */
    merchantId?: string | null;
    /**
     * Required. Affiliate program status.
     */
    programStatus?: string | null;
    /**
     * Optional. Reason for the last update of the affiliate program status.
     */
    statusUpdateReason?: string | null;
    /**
     * Optional. Timestamp when the affiliate program status was last updated.
     */
    statusUpdateTime?: string | null;
  }
  /**
   * Wikipedia topic information related to the channel.
   */
  export interface Schema$ChannelTopicDetails {
    /**
     * A list of Wikipedia URLs that describe the channel's content.
     */
    topicCategories?: string[] | null;
    /**
     * Deprecated: A list of Freebase topic IDs associated with the channel. Freebase topic IDs were deprecated on November 10, 2016, as announced in the [API revision history](https://developers.google.com/youtube/data/revision_history#release_notes_11_10_2016); use `topicCategories` instead.
     */
    topicIds?: string[] | null;
  }
  /**
   * Information specific to a store on a merchandising platform linked to a YouTube channel.
   */
  export interface Schema$ChannelToStoreLinkDetails {
    /**
     * Information specific to billing (read-only).
     */
    billingDetails?: Schema$ChannelToStoreLinkDetailsBillingDetails;
    /**
     * Information specific to merchant affiliate program (read-only).
     */
    merchantAffiliateProgramDetails?: Schema$ChannelToStoreLinkDetailsMerchantAffiliateProgramDetails;
    /**
     * Google Merchant Center id of the store.
     */
    merchantId?: string | null;
    /**
     * Name of the store.
     */
    storeName?: string | null;
    /**
     * Landing page of the store.
     */
    storeUrl?: string | null;
  }
  /**
   * Information specific to billing.
   */
  export interface Schema$ChannelToStoreLinkDetailsBillingDetails {
    /**
     * The current billing profile status.
     */
    billingStatus?: string | null;
  }
  /**
   * Information specific to merchant affiliate program.
   */
  export interface Schema$ChannelToStoreLinkDetailsMerchantAffiliateProgramDetails {
    /**
     * The current merchant affiliate program status.
     */
    status?: string | null;
  }
  /**
   * A `comment` resource contains information about a single YouTube comment on a video or a post. The comment can be a top-level comment or a reply to a top-level comment. Comments on posts are in a pilot phase with access limited to select launch partners (approved Google Cloud projects). Broader public API access is planned for General Availability in 2027.
   */
  export interface Schema$Comment {
    /**
     * Etag of this resource.
     */
    etag?: string | null;
    /**
     * The ID that YouTube uses to uniquely identify the comment.
     */
    id?: string | null;
    /**
     * Identifies what kind of resource this is. Value: the fixed string `"youtube#comment"`.
     */
    kind?: string | null;
    /**
     * The `snippet` object contains basic details about the comment.
     */
    snippet?: Schema$CommentSnippet;
  }
  export interface Schema$CommentListResponse {
    /**
     * Etag of this resource.
     */
    etag?: string | null;
    eventId?: string | null;
    /**
     * A list of comments that match the request criteria.
     */
    items?: Schema$Comment[];
    /**
     * Identifies what kind of resource this is. Value: the fixed string `"youtube#commentListResponse"`.
     */
    kind?: string | null;
    /**
     * The token that can be used as the value of the `pageToken` parameter to retrieve the next page in the result set.
     */
    nextPageToken?: string | null;
    /**
     * General pagination information.
     */
    pageInfo?: Schema$PageInfo;
    tokenPagination?: Schema$TokenPagination;
    visitorId?: string | null;
  }
  /**
   * Basic details about a comment, such as its author and text.
   */
  export interface Schema$CommentSnippet {
    /**
     * Encapsulates information about the comment author's YouTube channel, if available.
     */
    authorChannelId?: Schema$CommentSnippetAuthorChannelId;
    /**
     * The URL of the comment author's YouTube channel, if available.
     */
    authorChannelUrl?: string | null;
    /**
     * The display name of the user who posted the comment.
     */
    authorDisplayName?: string | null;
    /**
     * The URL for the avatar of the user who posted the comment.
     */
    authorProfileImageUrl?: string | null;
    /**
     * Indicates whether the viewer can rate the comment.
     */
    canRate?: boolean | null;
    /**
     * The ID of the YouTube channel associated with the comment (the channel that owns the video or post the comment refers to).
     */
    channelId?: string | null;
    /**
     * Output only. The URL of the image or animated GIF attached to the comment, if any. This property is only present when a comment contains an image or GIF. The URL is served as a signed link with a six-hour time to live (TTL) and expires six hours after retrieval.
     */
    imageUrl?: string | null;
    /**
     * The total number of likes (positive ratings) the comment has received.
     */
    likeCount?: number | null;
    /**
     * The comment's moderation status. This property is populated whenever a returned comment is held for review (`heldForReview`) or flagged as spam (`likelySpam`), and is omitted for published comments.
     */
    moderationStatus?: string | null;
    /**
     * The unique ID of the parent top-level comment. This property is only set if the comment was submitted as a reply to another comment.
     */
    parentId?: string | null;
    /**
     * The date and time when the comment was originally published.
     */
    publishedAt?: string | null;
    /**
     * The comment's text, formatted as either HTML or plain text depending on the `textFormat` parameter in `comments.list` and `commentThreads.list` requests (or plain text in `comments.insert` and `comments.update` responses).
     */
    textDisplay?: string | null;
    /**
     * The original, raw text of the comment as initially posted or last updated.
     */
    textOriginal?: string | null;
    /**
     * The date and time when the comment was last updated.
     */
    updatedAt?: string | null;
    /**
     * The ID of the video the comment refers to, if any. The API returns this field only for comments in a `commentThread` resource, in `snippet.topLevelComment` and `replies.comments[]`.
     */
    videoId?: string | null;
    /**
     * The rating the viewer has given to this comment.
     */
    viewerRating?: string | null;
  }
  /**
   * Encapsulates information about the comment author's YouTube channel.
   */
  export interface Schema$CommentSnippetAuthorChannelId {
    /**
     * The ID of the comment author's YouTube channel, if available.
     */
    value?: string | null;
  }
  /**
   * A `commentThread` resource contains information about a YouTube comment thread, which comprises a top-level comment and replies, if any exist, to that comment. A `commentThread` resource represents comments on a video or a post. Both the top-level comment and the replies are [`comment`](https://developers.google.com/youtube/data/reference/rest/v3/comments) resources nested inside the `commentThread` resource. A `commentThread` resource doesn't necessarily contain all replies to a comment; call the [`comments.list`](https://developers.google.com/youtube/data/reference/rest/v3/comments/list) method to retrieve all replies for a particular comment. Some comments don't have replies. Comments on posts are in a pilot phase with access limited to select launch partners (approved Google Cloud projects). Broader public API access is planned for General Availability in 2027.
   */
  export interface Schema$CommentThread {
    /**
     * Etag of this resource.
     */
    etag?: string | null;
    /**
     * The ID that YouTube uses to uniquely identify the comment thread.
     */
    id?: string | null;
    /**
     * Identifies what kind of resource this is. Value: the fixed string `"youtube#commentThread"`.
     */
    kind?: string | null;
    /**
     * The `replies` object contains a limited number of replies, if any exist, to the top-level comment in the `snippet` object.
     */
    replies?: Schema$CommentThreadReplies;
    /**
     * The `snippet` object contains basic details about the comment thread. It also contains the thread's top-level comment, which is a [`comment`](https://developers.google.com/youtube/data/reference/rest/v3/comments) resource.
     */
    snippet?: Schema$CommentThreadSnippet;
  }
  export interface Schema$CommentThreadListResponse {
    /**
     * Etag of this resource.
     */
    etag?: string | null;
    /**
     * Serialized EventId of the request which produced this response.
     */
    eventId?: string | null;
    /**
     * A list of comment threads that match the request criteria.
     */
    items?: Schema$CommentThread[];
    /**
     * Identifies what kind of resource this is. Value: the fixed string `"youtube#commentThreadListResponse"`.
     */
    kind?: string | null;
    /**
     * The token that can be used as the value of the `pageToken` parameter to retrieve the next page in the result set.
     */
    nextPageToken?: string | null;
    /**
     * Encapsulates paging information for the result set. In `commentThreads.list` responses, `pageInfo.totalResults` is the number of items in the current response, not the total number of matching comment threads, and `pageInfo.resultsPerPage` is the `maxResults` value clamped to the range 1 to 100.
     */
    pageInfo?: Schema$PageInfo;
    tokenPagination?: Schema$TokenPagination;
    /**
     * The visitorId identifies the visitor.
     */
    visitorId?: string | null;
  }
  /**
   * Comments written in direct or indirect reply to the top-level comment.
   */
  export interface Schema$CommentThreadReplies {
    /**
     * A list of one or more replies to the top-level comment. The list contains a limited number of replies (at most 5). Unless the number of returned items equals `snippet.totalReplyCount`, the list is only a subset of the total replies. To retrieve all replies for the top-level comment, call [`comments.list`](https://developers.google.com/youtube/data/reference/rest/v3/comments/list) and set the `parentId` parameter to the top-level comment's ID.
     */
    comments?: Schema$Comment[];
  }
  /**
   * Basic details about a comment thread.
   */
  export interface Schema$CommentThreadSnippet {
    /**
     * Indicates whether the viewer can reply to the thread. This value is viewer-specific; other viewers might see a different value.
     */
    canReply?: boolean | null;
    /**
     * The YouTube channel associated with the comments in the thread. The `snippet.videoId` or `snippet.postId` property identifies the video or post.
     */
    channelId?: string | null;
    /**
     * Indicates whether the thread, including all of its comments and replies, is visible to all YouTube users. Always `true`.
     */
    isPublic?: boolean | null;
    /**
     * The thread's top-level comment.
     */
    topLevelComment?: Schema$Comment;
    /**
     * The total number of replies submitted in response to the top-level comment (excluding the top-level comment itself).
     */
    totalReplyCount?: number | null;
    /**
     * The ID of the video the comments refer to, if any.
     */
    videoId?: string | null;
  }
  /**
   * Ratings schemes. The country-specific ratings are mostly for movies and shows. LINT.IfChange
   */
  export interface Schema$ContentRating {
    /**
     * The video's Australian Classification Board (ACB) or Australian Communications and Media Authority (ACMA) rating. ACMA ratings are used to classify children's television programming.
     */
    acbRating?: string | null;
    /**
     * The video's rating from Italy's Autorità per le Garanzie nelle Comunicazioni (AGCOM).
     */
    agcomRating?: string | null;
    /**
     * The video's Anatel (Asociación Nacional de Televisión) rating for Chilean television.
     */
    anatelRating?: string | null;
    /**
     * The video's British Board of Film Classification (BBFC) rating.
     */
    bbfcRating?: string | null;
    /**
     * The video's rating from Thailand's Board of Film and Video Censors.
     */
    bfvcRating?: string | null;
    /**
     * The video's rating from the Austrian Board of Media Classification (Bundesministerium für Unterricht, Kunst und Kultur).
     */
    bmukkRating?: string | null;
    /**
     * The video's rating from the Canadian Radio-Television and Telecommunications Commission (CRTC) for Canadian French-language broadcasts. For more information, see the [Canadian Broadcast Standards Council](https://www.cbsc.ca/fr/les-outils/classifications) website.
     */
    catvfrRating?: string | null;
    /**
     * The video's rating from the Canadian Radio-Television and Telecommunications Commission (CRTC) for Canadian English-language broadcasts. For more information, see the [Canadian Broadcast Standards Council](https://www.cbsc.ca/tools/ratings-classifications) website.
     */
    catvRating?: string | null;
    /**
     * The video's Central Board of Film Certification (CBFC - India) rating.
     */
    cbfcRating?: string | null;
    /**
     * The video's Consejo de Calificación Cinematográfica (Chile) rating.
     */
    cccRating?: string | null;
    /**
     * The video's rating from Portugal's Comissão de Classificação de Espectáculos.
     */
    cceRating?: string | null;
    /**
     * The video's rating in Switzerland.
     */
    chfilmRating?: string | null;
    /**
     * The video's Canadian Home Video Rating System (CHVRS) rating.
     */
    chvrsRating?: string | null;
    /**
     * The video's rating from the Commission de Contrôle des Films (Belgium).
     */
    cicfRating?: string | null;
    /**
     * The video's rating from Romania's CONSILIUL NATIONAL AL AUDIOVIZUALULUI (CNA).
     */
    cnaRating?: string | null;
    /**
     * Rating system in France - Commission de classification cinématographique.
     */
    cncRating?: string | null;
    /**
     * The video's rating from France's Conseil supérieur de l'audiovisuel, which rates broadcast content.
     */
    csaRating?: string | null;
    /**
     * The video's rating from Luxembourg's Commission de surveillance de la classification des films (CSCF).
     */
    cscfRating?: string | null;
    /**
     * The video's rating in the Czech Republic.
     */
    czfilmRating?: string | null;
    /**
     * The video's Departamento de Justiça, Classificação, Qualificação e Títulos (DJCTQ - Brazil) rating.
     */
    djctqRating?: string | null;
    /**
     * Reasons that explain why the video received its DJCTQ (Brazil) rating.
     */
    djctqRatingReasons?: string[] | null;
    /**
     * Rating system in Turkey - Evaluation and Classification Board of the Ministry of Culture and Tourism.
     */
    ecbmctRating?: string | null;
    /**
     * The video's rating in Estonia.
     */
    eefilmRating?: string | null;
    /**
     * The video's rating in Egypt.
     */
    egfilmRating?: string | null;
    /**
     * The video's Eirin (映倫) rating. Eirin is the Japanese rating system.
     */
    eirinRating?: string | null;
    /**
     * The video's rating from Malaysia's Film Censorship Board.
     */
    fcbmRating?: string | null;
    /**
     * The video's rating from Hong Kong's Office for Film, Newspaper and Article Administration.
     */
    fcoRating?: string | null;
    /**
     * Deprecated: As of November 4, 2015, use `contentDetails.contentRating.cncRating` instead. The video's Centre national du cinéma et de l'image animée (French Ministry of Culture) rating.
     */
    fmocRating?: string | null;
    /**
     * The video's rating from South Africa's Film and Publication Board.
     */
    fpbRating?: string | null;
    /**
     * Reasons that explain why the video received its FPB (South Africa) rating.
     */
    fpbRatingReasons?: string[] | null;
    /**
     * The video's Freiwillige Selbstkontrolle der Filmwirtschaft (FSK - Germany) rating.
     */
    fskRating?: string | null;
    /**
     * The video's rating in Greece.
     */
    grfilmRating?: string | null;
    /**
     * The video's Instituto de la Cinematografía y de las Artes Audiovisuales (ICAA - Spain) rating.
     */
    icaaRating?: string | null;
    /**
     * The video's Irish Film Classification Office (IFCO - Ireland) rating. See the [IFCO](https://www.ifco.ie/) website for more information.
     */
    ifcoRating?: string | null;
    /**
     * The video's rating in Israel.
     */
    ilfilmRating?: string | null;
    /**
     * The video's INCAA (Instituto Nacional de Cine y Artes Audiovisuales - Argentina) rating.
     */
    incaaRating?: string | null;
    /**
     * The video's rating from the Kenya Film Classification Board.
     */
    kfcbRating?: string | null;
    /**
     * The video's NICAM/Kijkwijzer rating from the Nederlands Instituut voor de Classificatie van Audiovisuele Media (Netherlands).
     */
    kijkwijzerRating?: string | null;
    /**
     * The video's Korea Media Rating Board (영상물등급위원회) rating. The KMRB rates videos in South Korea.
     */
    kmrbRating?: string | null;
    /**
     * The video's rating from Indonesia's Lembaga Sensor Film.
     */
    lsfRating?: string | null;
    /**
     * The video's rating from Malta's Film Age-Classification Board.
     */
    mccaaRating?: string | null;
    /**
     * The video's rating from the Danish Film Institute's (Det Danske Filminstitut) Media Council for Children and Young People.
     */
    mccypRating?: string | null;
    /**
     * The video's rating system for Vietnam - MCST.
     */
    mcstRating?: string | null;
    /**
     * The video's rating from Singapore's Media Development Authority (MDA) and, specifically, its Board of Film Censors (BFC).
     */
    mdaRating?: string | null;
    /**
     * The video's rating from Medietilsynet, the Norwegian Media Authority.
     */
    medietilsynetRating?: string | null;
    /**
     * The video's rating from Finland's Kansallinen Audiovisuaalinen Instituutti (National Audiovisual Institute).
     */
    mekuRating?: string | null;
    /**
     * The rating system for MENA countries, a clone of MPAA.
     */
    menaMpaaRating?: string | null;
    /**
     * The video's rating from the Ministero dei Beni e delle Attività Culturali e del Turismo (Italy).
     */
    mibacRating?: string | null;
    /**
     * The video's Ministerio de Cultura (Colombia) rating.
     */
    mocRating?: string | null;
    /**
     * The video's rating from Taiwan's Ministry of Culture (文化部).
     */
    moctwRating?: string | null;
    /**
     * The video's Motion Picture Association of America (MPAA) rating.
     */
    mpaaRating?: string | null;
    /**
     * The rating system for trailer, DVD, and Ad in the US. See [US MPAAT Ratings](https://movielabs.com/md/ratings/v2.3/html/US_MPAAT_Ratings.html).
     */
    mpaatRating?: string | null;
    /**
     * The video's rating from the Movie and Television Review and Classification Board (Philippines).
     */
    mtrcbRating?: string | null;
    /**
     * The video's rating in Poland.
     */
    nbcplRating?: string | null;
    /**
     * The video's rating from the Maldives National Bureau of Classification.
     */
    nbcRating?: string | null;
    /**
     * The video's rating from the [Bulgarian National Film Center](https://www.nfc.bg/).
     */
    nfrcRating?: string | null;
    /**
     * The video's rating from Nigeria's National Film and Video Censors Board.
     */
    nfvcbRating?: string | null;
    /**
     * The video's rating from the Nacionālais Kino centrs (National Film Centre of Latvia).
     */
    nkclvRating?: string | null;
    /**
     * The National Media Council ratings system for United Arab Emirates.
     */
    nmcRating?: string | null;
    /**
     * The video's Office of Film and Literature Classification (OFLC - New Zealand) rating.
     */
    oflcRating?: string | null;
    /**
     * The video's rating in Peru.
     */
    pefilmRating?: string | null;
    /**
     * The video's rating from the Hungarian Nemzeti Filmiroda, the Rating Committee of the National Office of Film.
     */
    rcnofRating?: string | null;
    /**
     * The video's rating in Venezuela.
     */
    resorteviolenciaRating?: string | null;
    /**
     * The video's General Directorate of Radio, Television and Cinematography (Mexico) rating.
     */
    rtcRating?: string | null;
    /**
     * The video's rating from Ireland's Raidió Teilifís Éireann.
     */
    rteRating?: string | null;
    /**
     * The video's National Film Registry of the Russian Federation (MKRF - Russia) rating.
     */
    russiaRating?: string | null;
    /**
     * The video's rating in Slovakia.
     */
    skfilmRating?: string | null;
    /**
     * The video's rating in Iceland.
     */
    smaisRating?: string | null;
    /**
     * The video's rating from Statens medieråd (Sweden's National Media Council).
     */
    smsaRating?: string | null;
    /**
     * The video's TV Parental Guidelines (TVPG) rating.
     */
    tvpgRating?: string | null;
    /**
     * A rating that YouTube uses to identify age-restricted content.
     */
    ytRating?: string | null;
  }
  /**
   * Represents an ad cuepoint inserted into a live broadcast. Because of HLS segment boundaries, the actual insertion point can shift by up to 5 seconds from the requested time.
   */
  export interface Schema$Cuepoint {
    /**
     * Required. The cuepoint type. Valid value is `cueTypeAd` (inserts an ad break).
     */
    cueType?: string | null;
    /**
     * Duration of the cuepoint in seconds. Defaults to `30` for broadcasts with fixed-duration ad breaks and `60` otherwise.
     */
    durationSecs?: number | null;
    /**
     * Etag of this resource.
     */
    etag?: string | null;
    /**
     * Output only. Unique identifier assigned by YouTube for the inserted cuepoint resource.
     */
    id?: string | null;
    /**
     * Non-negative offset in milliseconds from the beginning of the broadcast's monitor stream (including the `testing` phase, if applicable) at which to insert the cuepoint; see [Setting time offsets](https://developers.google.com/youtube/data/live/getting-started#Setting_Time_Offsets). Setting this field (including `0`) requires `enableMonitorStream` to be `true`. Omit both `insertionOffsetTimeMs` and `walltimeMs` to insert the cuepoint immediately without requiring a monitor stream. Mutually exclusive with `walltimeMs`.
     */
    insertionOffsetTimeMs?: string | null;
    /**
     * Unix epoch time in milliseconds (`\> 0`) at which to insert the cuepoint. Mutually exclusive with `insertionOffsetTimeMs`.
     */
    walltimeMs?: string | null;
  }
  /**
   * Schedule for inserting automated midroll ad cuepoints into a broadcast.
   */
  export interface Schema$CuepointSchedule {
    /**
     * Whether automated midroll ad insertion is enabled (`false` by default). Required when updating `monetizationDetails` with `adsMonetizationStatus` set to `on`, except for pause-only updates that specify only `cuepointSchedule.pauseAdsUntil`. If `false`, other `cuepointSchedule` fields must be omitted.
     */
    enabled?: boolean | null;
    /**
     * Pauses automatic cuepoint insertion until this timestamp, in [ISO 8601](https://www.w3.org/TR/NOTE-datetime) format. The timestamp can be at most 10 minutes in the future and is valid only while the broadcast is `live` and ads automation is enabled. Setting an empty string or a past timestamp resumes automatic cuepoint insertion.
     */
    pauseAdsUntil?: string | null;
    /**
     * Interval frequency in seconds that api uses to insert cuepoints automatically.
     */
    repeatIntervalSecs?: number | null;
    /**
     * The strategy to use when scheduling cuepoints.
     */
    scheduleStrategy?: string | null;
  }
  export interface Schema$Entity {
    id?: string | null;
    typeId?: string | null;
    url?: string | null;
  }
  /**
   * Geographical coordinates of a point, in WGS84.
   */
  export interface Schema$GeoPoint {
    /**
     * Altitude above the reference ellipsoid, in meters.
     */
    altitude?: number | null;
    /**
     * Latitude in degrees.
     */
    latitude?: number | null;
    /**
     * Longitude in degrees.
     */
    longitude?: number | null;
  }
  /**
   * An `i18nLanguage` resource identifies an application language that the YouTube website supports. The application language can also be referred to as a UI language. For the YouTube website, an application language can be automatically selected based on Google Account settings, browser language, or IP location, or manually selected from the YouTube site footer. Each `i18nLanguage` resource identifies a language code and a localized name. The language code can be used as the value of the `hl` parameter when calling API methods such as `videoCategories.list`, `i18nRegions.list`, `videos.list`, and `channels.list`.
   */
  export interface Schema$I18nLanguage {
    /**
     * Etag of this resource.
     */
    etag?: string | null;
    /**
     * The ID that YouTube uses to uniquely identify the i18n language.
     */
    id?: string | null;
    /**
     * Identifies what kind of resource this is. Value: the fixed string "youtube#i18nLanguage".
     */
    kind?: string | null;
    /**
     * The snippet object contains basic details about the i18n language, such as language code and human-readable name.
     */
    snippet?: Schema$I18nLanguageSnippet;
  }
  export interface Schema$I18nLanguageListResponse {
    /**
     * Etag of this resource.
     */
    etag?: string | null;
    /**
     * Serialized EventId of the request which produced this response.
     */
    eventId?: string | null;
    /**
     * A list of supported i18n languages.
     */
    items?: Schema$I18nLanguage[];
    /**
     * Identifies what kind of resource this is. Value: the fixed string "youtube#i18nLanguageListResponse".
     */
    kind?: string | null;
    /**
     * Identifies the visitor.
     */
    visitorId?: string | null;
  }
  /**
   * Basic details about an i18n language, such as language code and human-readable name.
   */
  export interface Schema$I18nLanguageSnippet {
    /**
     * A BCP-47 code that uniquely identifies a language.
     */
    hl?: string | null;
    /**
     * The human-readable name of the language as written in the language specified by the `i18nLanguages.list` method's [`hl`](https://developers.google.com/youtube/data/reference/rest/v3/i18nLanguages/list#body.QUERY_PARAMETERS.hl) parameter.
     */
    name?: string | null;
  }
  /**
   * An `i18nRegion` resource identifies a geographic area that a YouTube user can select as the preferred content region, also called a content locale. On the YouTube website, a content region can be selected automatically from heuristics such as the YouTube domain or the user's IP location, or manually from the YouTube site footer. Each `i18nRegion` resource identifies a region code and a name. Use the region code as the value of the `regionCode` parameter when calling API methods such as `search.list`, `videos.list`, and `videoCategories.list`.
   */
  export interface Schema$I18nRegion {
    /**
     * Etag of this resource.
     */
    etag?: string | null;
    /**
     * The ID that YouTube uses to uniquely identify the i18n region.
     */
    id?: string | null;
    /**
     * Identifies what kind of resource this is. Value: the fixed string `"youtube#i18nRegion"`.
     */
    kind?: string | null;
    /**
     * The `snippet` object contains basic details about the i18n region, such as region code and human-readable name.
     */
    snippet?: Schema$I18nRegionSnippet;
  }
  export interface Schema$I18nRegionListResponse {
    /**
     * Etag of this resource.
     */
    etag?: string | null;
    eventId?: string | null;
    /**
     * A list of regions where YouTube is available.
     */
    items?: Schema$I18nRegion[];
    /**
     * Identifies what kind of resource this is. Value: the fixed string `"youtube#i18nRegionListResponse"`.
     */
    kind?: string | null;
    /**
     * Identifies the visitor.
     */
    visitorId?: string | null;
  }
  /**
   * Basic details about an i18n region, such as region code and human-readable name.
   */
  export interface Schema$I18nRegionSnippet {
    /**
     * The region code as a 2-letter ISO country code.
     */
    gl?: string | null;
    /**
     * The human-readable name of the region.
     */
    name?: string | null;
  }
  /**
   * Branding properties for images associated with the channel.
   */
  export interface Schema$ImageSettings {
    /**
     * The URL for the background image shown on the video watch page. The image should be 1200px by 615px, with a maximum file size of 128k.
     */
    backgroundImageUrl?: Schema$LocalizedProperty;
    /**
     * This value is generated when a [`channelBanners.insert`](https://developers.google.com/youtube/data/reference/rest/v3/channelBanners/insert) request succeeds for the channel.
     */
    bannerExternalUrl?: string | null;
    /**
     * Banner image. Desktop size (1060x175).
     */
    bannerImageUrl?: string | null;
    /**
     * Banner image. Mobile size high resolution (1440x395).
     */
    bannerMobileExtraHdImageUrl?: string | null;
    /**
     * Banner image. Mobile size high resolution (1280x360).
     */
    bannerMobileHdImageUrl?: string | null;
    /**
     * Banner image. Mobile size (640x175).
     */
    bannerMobileImageUrl?: string | null;
    /**
     * Banner image. Mobile size low resolution (320x88).
     */
    bannerMobileLowImageUrl?: string | null;
    /**
     * Banner image. Mobile size medium/high resolution (960x263).
     */
    bannerMobileMediumHdImageUrl?: string | null;
    /**
     * Banner image. Tablet size extra high resolution (2560x424).
     */
    bannerTabletExtraHdImageUrl?: string | null;
    /**
     * Banner image. Tablet size high resolution (2276x377).
     */
    bannerTabletHdImageUrl?: string | null;
    /**
     * Banner image. Tablet size (1707x283).
     */
    bannerTabletImageUrl?: string | null;
    /**
     * Banner image. Tablet size low resolution (1138x188).
     */
    bannerTabletLowImageUrl?: string | null;
    /**
     * Banner image. TV size high resolution (1920x1080).
     */
    bannerTvHighImageUrl?: string | null;
    /**
     * Banner image. TV size extra high resolution (2120x1192).
     */
    bannerTvImageUrl?: string | null;
    /**
     * Banner image. TV size low resolution (854x480).
     */
    bannerTvLowImageUrl?: string | null;
    /**
     * Banner image. TV size medium resolution (1280x720).
     */
    bannerTvMediumImageUrl?: string | null;
    /**
     * The image map script for the large banner image.
     */
    largeBrandedBannerImageImapScript?: Schema$LocalizedProperty;
    /**
     * The URL for the 854px by 70px image that appears below the video player in the expanded video view of the video watch page.
     */
    largeBrandedBannerImageUrl?: Schema$LocalizedProperty;
    /**
     * The image map script for the small banner image.
     */
    smallBrandedBannerImageImapScript?: Schema$LocalizedProperty;
    /**
     * The URL for the 640px by 70px banner image that appears below the video player in the default view of the video watch page. The URL for the image that appears above the top-left corner of the video player. This is a 25-pixel-high image with a flexible width that cannot exceed 170 pixels.
     */
    smallBrandedBannerImageUrl?: Schema$LocalizedProperty;
    /**
     * The URL for a 1px by 1px tracking pixel that can be used to collect statistics for views of the channel or video pages.
     */
    trackingImageUrl?: string | null;
    watchIconImageUrl?: string | null;
  }
  /**
   * Describes information necessary for ingesting an RTMP, DASH, or HLS stream.
   */
  export interface Schema$IngestionInfo {
    /**
     * Output only. The backup ingestion URL that you should use to stream video to YouTube if you use RTMP, DASH, or HLS. You have the option of simultaneously streaming the content that you are sending to `ingestionAddress` to this URL.
     */
    backupIngestionAddress?: string | null;
    /**
     * Output only. The primary ingestion URL that you should use to stream video to YouTube if you use RTMP, DASH, or HLS. You must stream video to this URL. Depending on which application or tool you use to encode your video stream, you may need to enter the stream URL and stream name separately or concatenate them in the format `STREAM_URL/STREAM_NAME`.
     */
    ingestionAddress?: string | null;
    /**
     * Output only. The backup ingestion URL that you should use to stream video to YouTube instead of `backupIngestionAddress` when streaming using RTMPS. Not applicable to non-RTMP streams.
     */
    rtmpsBackupIngestionAddress?: string | null;
    /**
     * Output only. The primary ingestion URL that you should use to stream video to YouTube instead of `ingestionAddress` when streaming using RTMPS. Not applicable to non-RTMP streams. Depending on which application or tool you use to encode your video stream, you may need to enter the stream URL and stream name separately or concatenate them in the format `STREAM_URL/STREAM_NAME`.
     */
    rtmpsIngestionAddress?: string | null;
    /**
     * Output only. The stream name that YouTube assigns to the video stream.
     */
    streamName?: string | null;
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
   * A `watermark` resource (`InvideoBranding`) identifies an image that displays during playbacks of a channel's videos, along with the timing details that control when and how long it appears and an optional target channel that it links to.
   */
  export interface Schema$InvideoBranding {
    /**
     * Ignored in API requests. To set a watermark image, upload the image as media content with `watermarks.set`.
     */
    imageBytes?: string | null;
    /**
     * The URL of the uploaded watermark image. Ignored in `watermarks.set` requests; upload the image as media content instead.
     */
    imageUrl?: string | null;
    /**
     * The spatial position within the video where the branding watermark will be displayed.
     */
    position?: Schema$InvideoPosition;
    /**
     * The YouTube channel ID of the channel that the watermark image links to. If omitted, the watermark links to the channel specified by the `channelId` query parameter. If set to a different channel ID, the authenticated user must also have write permission on that target channel.
     */
    targetChannelId?: string | null;
    /**
     * Required. The temporal position within a video where the watermark image displays.
     */
    timing?: Schema$InvideoTiming;
  }
  /**
   * Describes the spatial position of a visual widget inside a video. It is a union of various position types, out of which only will be set one.
   */
  export interface Schema$InvideoPosition {
    /**
     * Describes in which corner of the video the visual widget will appear.
     */
    cornerPosition?: string | null;
    /**
     * Defines the position type.
     */
    type?: string | null;
  }
  /**
   * Describes the temporal position of a watermark image during video playback.
   */
  export interface Schema$InvideoTiming {
    /**
     * The length of time, in milliseconds, that the watermark image displays. If specified, the value must be at least `1000` milliseconds, and when `type` is `offsetFromEnd`, `durationMs` must not exceed `offsetMs`. If omitted, the watermark remains visible until the end of the video. If the video has end screens, the watermark is hidden before they appear, even when `durationMs` is set.
     */
    durationMs?: string | null;
    /**
     * Required. The time offset, in milliseconds, that determines when the watermark image appears during video playback. Depending on `type`, this value represents an offset from the start (`offsetFromStart`) or end (`offsetFromEnd`) of the video. When `type` is `offsetFromEnd`, `offsetMs` must be at least `1000` milliseconds.
     */
    offsetMs?: string | null;
    /**
     * Required. The timing method that determines when the watermark image appears during video playback. If the value is `offsetFromStart`, `offsetMs` represents an offset from the start of the video. If the value is `offsetFromEnd`, `offsetMs` represents an offset from the end of the video.
     */
    type?: string | null;
  }
  export interface Schema$LanguageTag {
    value?: string | null;
  }
  export interface Schema$LevelDetails {
    /**
     * The level's display name.
     */
    displayName?: string | null;
  }
  /**
   * A `liveBroadcast` resource represents an event that is streamed as live video on YouTube.
   */
  export interface Schema$LiveBroadcast {
    /**
     * The `contentDetails` object contains information about the event's video content, such as whether the content can play in an embedded player or is recorded so viewers can watch it after the event ends.
     */
    contentDetails?: Schema$LiveBroadcastContentDetails;
    /**
     * Etag of this resource.
     */
    etag?: string | null;
    /**
     * The ID that YouTube assigns to uniquely identify the broadcast.
     */
    id?: string | null;
    /**
     * Output only. Identifies what kind of resource this is. Value: the fixed string `"youtube#liveBroadcast"`.
     */
    kind?: string | null;
    /**
     * The `monetizationDetails` object contains monetization details for the broadcast. This object is available only to channels eligible for monetization through the YouTube Partner Program (YPP).
     */
    monetizationDetails?: Schema$LiveBroadcastMonetizationDetails;
    /**
     * The `snippet` object contains basic details about the event, including its title, description, start time, and end time.
     */
    snippet?: Schema$LiveBroadcastSnippet;
    /**
     * Output only. The `statistics` object contains snapshot statistics for the broadcast, such as the number of concurrent viewers. Statistics can increase or decrease over the lifetime of an event.
     */
    statistics?: Schema$LiveBroadcastStatistics;
    /**
     * The `status` object contains information about the event's status.
     */
    status?: Schema$LiveBroadcastStatus;
  }
  /**
   * Detailed settings of a broadcast.
   */
  export interface Schema$LiveBroadcastContentDetails {
    /**
     * Optional. The broadcast's region availability or restriction configuration. If unset, no region restriction is enforced. Setting this property requires creator geo-restriction eligibility (`403 forbidden` otherwise).
     */
    availabilityConfig?: Schema$AvailabilityConfig;
    /**
     * Output only. The unique ID of the [live stream](https://developers.google.com/youtube/data/reference/rest/v3/liveStreams) bound to the broadcast.
     */
    boundStreamId?: string | null;
    /**
     * The date and time that the live stream referenced by boundStreamId was last updated.
     */
    boundStreamLastUpdateTimeMs?: string | null;
    /**
     * Configures closed captioning for the broadcast. Valid values are `closedCaptionsDisabled` (the default; disables closed captions), `closedCaptionsHttpPost` (send captions using HTTP POST to the ingestion URL returned on the bound [`liveStream`](https://developers.google.com/youtube/data/reference/rest/v3/liveStreams#LiveStream.FIELDS.content_details) resource), and `closedCaptionsEmbedded` (captions encoded in the video using EIA-608 or CEA-708). This property is unsupported with `ultraLow` latency and can't be modified once `testing` or `live` starts. Omitting both `closedCaptionsType` and `enableClosedCaptions` in `liveBroadcasts.update` when `part` includes `contentDetails` disables captions before testing; once `testing` or `live` starts, omitting them fails if captions are enabled on the broadcast and succeeds if captions are already disabled.
     */
    closedCaptionsType?: string | null;
    /**
     * Whether the broadcast starts automatically when you begin streaming video to the bound live stream, transitioning directly to `live` without calling `liveBroadcasts.transition`. The default value is `false`. This property can be modified only before `testing` or `live` starts and while the bound ingestion is inactive. This setting can be used only for events.
     */
    enableAutoStart?: boolean | null;
    /**
     * Whether the broadcast stops automatically about one minute after you stop streaming video to the bound live stream. The default value is `false`. This setting can be used only for events.
     */
    enableAutoStop?: boolean | null;
    /**
     * Deprecated: Use `closedCaptionsType` instead. Whether HTTP POST closed captioning is enabled for this broadcast (`false` corresponds to `closedCaptionsDisabled`, and `true` corresponds to `closedCaptionsHttpPost`). When enabled, the captions ingestion URL is returned on the bound [`liveStream`](https://developers.google.com/youtube/data/reference/rest/v3/liveStreams#LiveStream.FIELDS.content_details) resource. Setting this to `true` is mutually exclusive with setting `closedCaptionsType` to `closedCaptionsEmbedded`. Omitting both closed-caption properties in `liveBroadcasts.update` when `part` includes `contentDetails` disables captions before testing; once `testing` or `live` starts, omitting them fails if captions are enabled on the broadcast and succeeds if captions are already disabled.
     */
    enableClosedCaptions?: boolean | null;
    /**
     * Whether YouTube enables content encryption for the broadcast. Accepted in `liveBroadcasts.insert` and returned in responses; ignored in `liveBroadcasts.update`.
     */
    enableContentEncryption?: boolean | null;
    /**
     * Whether viewers can access DVR controls (pausing, rewinding, or fast forwarding) while watching the video. The default value is `true`. Set both `enableDvr` and `recordFromStart` to `true` to make playback available immediately after the broadcast ends. Omitting this property in `liveBroadcasts.update` preserves its existing value, and it can be updated while the broadcast is live.
     */
    enableDvr?: boolean | null;
    /**
     * Whether the broadcast video can play in an embedded player. If you also record the video (using `recordFromStart`), this setting applies to the recorded video. The default value is `true`. Omitting this property in `liveBroadcasts.update` preserves its existing value. Enabling embedding requires live embedding eligibility for the video.
     */
    enableEmbed?: boolean | null;
    /**
     * Deprecated: Use `latencyPreference` instead. Whether low latency is enabled for this broadcast. Incompatible with a nonzero `broadcastStreamDelayMs`. If both `enableLowLatency` and `latencyPreference` are set, they must match (`false` matches `normal`, `true` matches `low`, and `ultraLow` requires omitting `enableLowLatency`). Can't be modified once `testing` or `live` starts.
     */
    enableLowLatency?: boolean | null;
    /**
     * The broadcast latency mode. Valid values are `normal` (best for highest-quality viewer playback and higher resolutions), `low` (near real-time interaction with minimal buffering; doesn't support a nonzero `broadcastStreamDelayMs`), and `ultraLow` (real-time interaction; doesn't support closed captions, a nonzero `broadcastStreamDelayMs`, or resolutions above 1080p such as 1440p and 4K). If both `latencyPreference` and the deprecated `enableLowLatency` property are set, they must match (`normal` matches `false`, `low` matches `true`, and `ultraLow` requires omitting `enableLowLatency`). Can't be modified once `testing` or `live` starts.
     */
    latencyPreference?: string | null;
    /**
     * The projection mesh when `projection` is `mesh`. Required if and only if `projection` is `mesh` when creating a broadcast, and can't be modified once `testing` or `live` starts. The value must be a UTF-8 string containing the base64-encoded 3D mesh data following the [Spherical Video V2 RFC specification](https://github.com/google/spatial-media/blob/master/docs/spherical-video-v2-rfc.md) for an `mshp` box, excluding the box size and type but including the following four reserved zero bytes for the version and flags.
     */
    mesh?: string | null;
    /**
     * The `monitorStream` object contains information about the monitor stream, which the broadcaster can use to review the event content before the broadcast stream is shown publicly.
     */
    monitorStream?: Schema$MonitorStreamInfo;
    /**
     * The projection format of this broadcast. Valid values are `rectangular` (the default), `360`, and `mesh`. Can't be modified once `testing` or `live` starts. When updating `contentDetails` on a `360` broadcast after testing starts, continue to include `projection: "360"`.
     */
    projection?: string | null;
    /**
     * Whether YouTube automatically starts recording when the event goes live. The default value is `true`. Setting this property to `false` requires permission to modify recording settings (`403 forbidden` otherwise), and it can't be modified once the broadcast is `live`. Set both `recordFromStart` and `enableDvr` to `true` to make recorded playback available immediately after the broadcast ends; if `recordFromStart` is `true` and `enableDvr` is `false`, recorded playback can take up to one day to become available.
     */
    recordFromStart?: boolean | null;
    /**
     * This setting indicates whether the broadcast should automatically begin with an [in-stream slate](https://developers.google.com/youtube/data/live/getting-started#Displaying_Slates) when you update the broadcast's status to live. After updating the status, you then need to send a [`liveCuepoints.insert`](https://developers.google.com/youtube/data/live/reference/rest/v3/liveCuepoints/insert) request that sets the cuepoint's eventState to end to remove the in-stream slate and make your broadcast stream visible to viewers.
     */
    startWithSlate?: boolean | null;
    /**
     * The 3D stereo layout of this broadcast. This defaults to mono.
     */
    stereoLayout?: string | null;
  }
  export interface Schema$LiveBroadcastListResponse {
    /**
     * Etag of this resource.
     */
    etag?: string | null;
    /**
     * Serialized EventId of the request which produced this response.
     */
    eventId?: string | null;
    /**
     * A list of broadcasts that match the request criteria.
     */
    items?: Schema$LiveBroadcast[];
    /**
     * Identifies what kind of resource this is. Value: the fixed string `"youtube#liveBroadcastListResponse"`.
     */
    kind?: string | null;
    /**
     * The token that can be used as the value of the `pageToken` parameter to retrieve the next page in the result set.
     */
    nextPageToken?: string | null;
    /**
     * General pagination information.
     */
    pageInfo?: Schema$PageInfo;
    /**
     * The token that can be used as the value of the `pageToken` parameter to retrieve the previous page in the result set.
     */
    prevPageToken?: string | null;
    tokenPagination?: Schema$TokenPagination;
    /**
     * The visitorId identifies the visitor.
     */
    visitorId?: string | null;
  }
  /**
   * Monetization settings of a broadcast.
   */
  export interface Schema$LiveBroadcastMonetizationDetails {
    /**
     * Automated midroll ad cuepoint schedule for the broadcast. Required when `adsMonetizationStatus` is `on`, and must be omitted when `adsMonetizationStatus` is `off`. Pause-only updates can set only `cuepointSchedule.pauseAdsUntil` without specifying `adsMonetizationStatus` or `cuepointSchedule.enabled`.
     */
    cuepointSchedule?: Schema$CuepointSchedule;
  }
  /**
   * Basic broadcast information.
   */
  export interface Schema$LiveBroadcastSnippet {
    /**
     * The date and time that the broadcast actually ended. This information is only available once the broadcast's state is complete.
     */
    actualEndTime?: string | null;
    /**
     * The date and time that the broadcast actually started. This information is only available once the broadcast's state is live.
     */
    actualStartTime?: string | null;
    /**
     * The YouTube [video category](https://developers.google.com/youtube/data/reference/rest/v3/videoCategories/list) associated with the broadcast. If omitted when creating a broadcast, YouTube assigns the Entertainment category.
     */
    categoryId?: string | null;
    /**
     * Output only. The ID that YouTube uses to uniquely identify the channel that is publishing the broadcast.
     */
    channelId?: string | null;
    /**
     * The broadcast's description, up to 5000 characters long. You can set this field by modifying the broadcast resource or by setting the [`description`](https://developers.google.com/youtube/data/reference/rest/v3/videos#Video.FIELDS.snippet) field of the corresponding video resource.
     */
    description?: string | null;
    /**
     * Whether this broadcast is the channel's default broadcast for the deprecated Stream Now workflow. See the [YouTube Live Streaming API revision history](https://developers.google.com/youtube/data/live/revision_history#release_notes_04_16_2020) for details. This field is read-only; setting it to `true` in `liveBroadcasts.insert` or changing it in `liveBroadcasts.update` returns an error.
     */
    isDefaultBroadcast?: boolean | null;
    /**
     * Output only. The ID of the live chat bound to this broadcast. You can use this value with `liveChatMessages`, `liveChatModerators`, and `liveChatBans` methods to manage live chat messages (see the [`liveChatMessage`](https://developers.google.com/youtube/data/reference/rest/v3/liveChatMessages#LiveChatMessage) resource).
     */
    liveChatId?: string | null;
    /**
     * The date and time that the broadcast was added to YouTube's live broadcast schedule.
     */
    publishedAt?: string | null;
    /**
     * The date and time that the broadcast is scheduled to end.
     */
    scheduledEndTime?: string | null;
    /**
     * The date and time that the broadcast is scheduled to start.
     */
    scheduledStartTime?: string | null;
    /**
     * Output only. A map of thumbnail images associated with the broadcast. For each nested object in this object, the key is the name of the thumbnail image, and the value is an object that contains other information about the thumbnail.
     */
    thumbnails?: Schema$ThumbnailDetails;
    /**
     * The broadcast's title, up to 100 characters long. Required when creating a broadcast. Each broadcast represents one YouTube video, so you can set this field by modifying the broadcast resource or by setting the [`title`](https://developers.google.com/youtube/data/reference/rest/v3/videos#Video.FIELDS.snippet) field of the corresponding video resource.
     */
    title?: string | null;
  }
  /**
   * Statistics about a live broadcast, representing a snapshot at the time of the request.
   */
  export interface Schema$LiveBroadcastStatistics {
    /**
     * Output only. Number of viewers watching the broadcast. Defaults to `0` when the broadcast isn't live or when view counts are hidden or unavailable. YouTube stops tracking concurrent viewers when the broadcast ends, so this property doesn't reflect viewers watching an archived replay.
     */
    concurrentViewers?: string | null;
  }
  /**
   * Live broadcast state.
   */
  export interface Schema$LiveBroadcastStatus {
    /**
     * Output only. The broadcast's status, updated using the [`liveBroadcasts.transition`](https://developers.google.com/youtube/data/reference/rest/v3/liveBroadcasts/transition) method. Valid values are `complete` (the broadcast is finished), `created` (incomplete settings, but otherwise valid), `live` (the broadcast is visible to its audience), `liveStarting` (moving into the `live` state), `ready` (complete settings, ready to start), `revoked` (removed by admin action), `testStarting` (moving into the `testing` state), and `testing` (visible only to the partner).
     */
    lifeCycleStatus?: string | null;
    /**
     * Priority of the live broadcast event (internal state).
     */
    liveBroadcastPriority?: string | null;
    /**
     * Whether YouTube designates the broadcast as made for kids. This field is read-only; setting it in `liveBroadcasts.insert` or changing it in `liveBroadcasts.update` returns an error.
     */
    madeForKids?: boolean | null;
    /**
     * The broadcast's privacy status. Each broadcast represents one YouTube video, so privacy settings match those supported for videos. You can set this field by modifying the broadcast resource or by setting the [`privacyStatus`](https://developers.google.com/youtube/data/reference/rest/v3/videos#Video.FIELDS.status) field of the corresponding video resource. Valid values are `private`, `public`, and `unlisted`.
     */
    privacyStatus?: string | null;
    /**
     * Output only. The broadcast's recording status. Valid values are `notRecording` (the recording has not started), `recorded` (the recording is complete and can't restart), and `recording` (the recording is active).
     */
    recordingStatus?: string | null;
    /**
     * Whether the creator declares the broadcast to be made for kids. You can set this value only when creating a broadcast with `liveBroadcasts.insert`; it can't be modified in `liveBroadcasts.update`. In `liveBroadcasts.list` responses, this property is returned only when the request is authorized by the channel owner.
     */
    selfDeclaredMadeForKids?: boolean | null;
  }
  /**
   * A `liveChatBan` resource identifies a YouTube user and a YouTube live chat that the user is banned from participating in.
   */
  export interface Schema$LiveChatBan {
    /**
     * Output only. Etag of this resource.
     */
    etag?: string | null;
    /**
     * Output only. The ID that YouTube assigns to uniquely identify the ban.
     */
    id?: string | null;
    /**
     * Output only. Identifies what kind of resource this is. Value: the fixed string `"youtube#liveChatBan"`.
     */
    kind?: string | null;
    /**
     * Required. The `snippet` object identifies the banned user and contains details about the ban.
     */
    snippet?: Schema$LiveChatBanSnippet;
  }
  export interface Schema$LiveChatBanSnippet {
    /**
     * Optional. Input only. The duration of the ban, in seconds. Set a value for this property only if the ban's type is `temporary`; the property is ignored for `permanent` bans. Acceptable values are up to `86400` (24 hours). The default value is `300` (5 minutes).
     */
    banDurationSeconds?: string | null;
    /**
     * Required. Identifies the banned user. In `liveChatBans.insert` requests, set only `channelId`; the API populates `channelUrl`, `displayName`, and `profileImageUrl` in the response.
     */
    bannedUserDetails?: Schema$ChannelProfileDetails;
    /**
     * Required. Input only. The live chat to which the ban applies. The live chat ID associated with a broadcast is returned in the [`liveBroadcast`](https://developers.google.com/youtube/data/reference/rest/v3/liveBroadcasts) resource's `snippet.liveChatId` property.
     */
    liveChatId?: string | null;
    /**
     * Required. The type of ban.
     */
    type?: string | null;
  }
  export interface Schema$LiveChatFanFundingEventDetails {
    /**
     * A rendered string that displays the contribution amount and currency to the user.
     */
    amountDisplayString?: string | null;
    /**
     * The amount of the fan funding contribution, in micros of the contribution currency.
     */
    amountMicros?: string | null;
    /**
     * The currency in which the fan funding contribution was made.
     */
    currency?: string | null;
    /**
     * The comment added by the user to this fan funding event.
     */
    userComment?: string | null;
  }
  /**
   * Details about the gift event. Only set if `snippet.type` is `giftEvent`.
   */
  export interface Schema$LiveChatGiftDetails {
    /**
     * The alternative text to use for accessibility.
     */
    altText?: string | null;
    /**
     * The number of times the gift has been sent in a row. Omitted when the gift is not part of a combo.
     */
    comboCount?: number | null;
    /**
     * The duration to display the gift.
     */
    giftDuration?: string | null;
    /**
     * The name of the gift.
     */
    giftName?: string | null;
    /**
     * The URL of the gift asset.
     */
    giftUrl?: string | null;
    /**
     * Whether the gift involves a visual effect.
     */
    hasVisualEffect?: boolean | null;
    /**
     * The number of Jewels redeemed for the gift.
     */
    jewelsAmount?: number | null;
    /**
     * The BCP-47 language code of `altText` and `giftName`.
     */
    language?: string | null;
  }
  export interface Schema$LiveChatGiftMembershipReceivedDetails {
    /**
     * The ID of the membership gifting message that is related to this gift membership. This ID refers to a message whose `snippet.type` is `membershipGiftingEvent`.
     */
    associatedMembershipGiftingMessageId?: string | null;
    /**
     * The ID of the user that made the membership gifting purchase. This matches the `snippet.authorChannelId` of the associated membership gifting message.
     */
    gifterChannelId?: string | null;
    /**
     * The name of the level at which the viewer is a member. This matches the `snippet.membershipGiftingDetails.giftMembershipsLevelName` of the associated membership gifting message. Level names are defined by the YouTube channel offering the membership. In some situations this field isn't filled.
     */
    memberLevelName?: string | null;
  }
  export interface Schema$LiveChatMemberMilestoneChatDetails {
    /**
     * The name of the level at which the viewer is a member. Level names are defined by the YouTube channel offering the membership. In some situations this field isn't filled.
     */
    memberLevelName?: string | null;
    /**
     * The total number of months (rounded up) the viewer has been a member that granted them this Member Milestone Chat. This is the same number of months displayed to YouTube users.
     */
    memberMonth?: number | null;
    /**
     * The comment added by the member to this Member Milestone Chat. Empty for messages without a comment from the member.
     */
    userComment?: string | null;
  }
  export interface Schema$LiveChatMembershipGiftingDetails {
    /**
     * The number of gift memberships purchased by the user.
     */
    giftMembershipsCount?: number | null;
    /**
     * The name of the level of the gift memberships purchased by the user. Level names are defined by the YouTube channel offering the membership. In some situations this field isn't filled.
     */
    giftMembershipsLevelName?: string | null;
  }
  /**
   * A `liveChatMessage` resource represents a chat message in a YouTube live chat. The resource can contain details about several types of messages, such as text messages, Super Chats, Super Stickers, membership events, live polls, and virtual gifts. Live chat is enabled by default for live broadcasts and is available while the live broadcast is active. After the broadcast ends, live chat is no longer available for that event.
   */
  export interface Schema$LiveChatMessage {
    /**
     * Output only. The `authorDetails` object contains basic details about the user that posted this message.
     */
    authorDetails?: Schema$LiveChatMessageAuthorDetails;
    /**
     * Output only. Etag of this resource.
     */
    etag?: string | null;
    /**
     * Output only. The ID that YouTube assigns to uniquely identify the message. For `giftEvent` messages, the same ID can be reused across combo updates to increment `snippet.giftDetails.comboCount`.
     */
    id?: string | null;
    /**
     * Output only. Identifies what kind of resource this is. Value: the fixed string `"youtube#liveChatMessage"`.
     */
    kind?: string | null;
    /**
     * The `snippet` object contains basic details about the message.
     */
    snippet?: Schema$LiveChatMessageSnippet;
  }
  export interface Schema$LiveChatMessageAuthorDetails {
    /**
     * The author's YouTube channel ID.
     */
    channelId?: string | null;
    /**
     * The URL of the author's YouTube channel.
     */
    channelUrl?: string | null;
    /**
     * The display name of the author's YouTube channel.
     */
    displayName?: string | null;
    /**
     * Whether the author is a moderator of the live chat.
     */
    isChatModerator?: boolean | null;
    /**
     * Whether the author is the owner of the live chat.
     */
    isChatOwner?: boolean | null;
    /**
     * Whether the author is a sponsor of the live chat.
     */
    isChatSponsor?: boolean | null;
    /**
     * Whether the author's identity has been verified by YouTube.
     */
    isVerified?: boolean | null;
    /**
     * The avatar URL of the author's YouTube channel.
     */
    profileImageUrl?: string | null;
  }
  export interface Schema$LiveChatMessageDeletedDetails {
    deletedMessageId?: string | null;
  }
  export interface Schema$LiveChatMessageListResponse {
    /**
     * The active poll, returned as a `liveChatMessage` resource whose `snippet.type` is `pollEvent`. Set when there is an active poll; at most one active poll can exist per chat.
     */
    activePollItem?: Schema$LiveChatMessage;
    /**
     * Output only. Etag of this resource.
     */
    etag?: string | null;
    /**
     * Serialized EventId of the request which produced this response.
     */
    eventId?: string | null;
    /**
     * A list of messages. Each item is a `liveChatMessage` resource.
     */
    items?: Schema$LiveChatMessage[];
    /**
     * Output only. Identifies what kind of resource this is. Value: the fixed string `"youtube#liveChatMessageListResponse"`.
     */
    kind?: string | null;
    /**
     * The token to pass as the `pageToken` parameter to retrieve the next page of messages, or to reopen `liveChatMessages.streamList` after the server closes the stream or your client disconnects.
     */
    nextPageToken?: string | null;
    /**
     * The date and time when the underlying stream went offline.
     */
    offlineAt?: string | null;
    /**
     * General pagination information.
     */
    pageInfo?: Schema$PageInfo;
    /**
     * The amount of time, in milliseconds, that the client should wait before polling again. Returned by `liveChatMessages.list` only; omitted by `liveChatMessages.streamList`.
     */
    pollingIntervalMillis?: number | null;
    tokenPagination?: Schema$TokenPagination;
    /**
     * Identifies the visitor.
     */
    visitorId?: string | null;
  }
  export interface Schema$LiveChatMessageRetractedDetails {
    retractedMessageId?: string | null;
  }
  export interface Schema$LiveChatMessageSnippet {
    /**
     * Output only. The ID of the user associated with authoring this message. This field is populated based on `snippet.type`: * `textMessageEvent`: The user who wrote the message. * `tombstone`: The original author of the deleted message. * `sponsorOnlyModeStartedEvent` and `sponsorOnlyModeEndedEvent`: The channel owner. * `superChatEvent`: The user who purchased the Super Chat. * `superStickerEvent`: The user who purchased the Super Sticker. * `newSponsorEvent`: The user who joined or upgraded a membership. * `memberMilestoneChatEvent`: The member who sent the milestone message. * `membershipGiftingEvent`: The user who purchased the gift memberships. * `giftMembershipReceivedEvent`: The user who received the gift membership. * `userBannedEvent`: The moderator who took the ban or timeout action. * `pollEvent`: The user who created the poll. * `giftEvent`: The user who sent the gift. * `fanFundingEvent` (deprecated): The user who funded the broadcast.
     */
    authorChannelId?: string | null;
    /**
     * Output only. Contains a string that can be displayed to users. Omitted for silent events that have no display message, such as `tombstone`, `userBannedEvent`, and `pollEvent`.
     */
    displayMessage?: string | null;
    /**
     * Output only. Deprecated: As of February 28, 2017, `liveChatMessage` resources no longer return details for Fan Funding events. Only set if `snippet.type` is `fanFundingEvent`.
     */
    fanFundingEventDetails?: Schema$LiveChatFanFundingEventDetails;
    /**
     * Output only. Details about the gift event. Only set if `snippet.type` is `giftEvent`.
     */
    giftDetails?: Schema$LiveChatGiftDetails;
    /**
     * Output only. Details about the Gift Membership Received event. Only set if `snippet.type` is `giftMembershipReceivedEvent`.
     */
    giftMembershipReceivedDetails?: Schema$LiveChatGiftMembershipReceivedDetails;
    /**
     * Output only. Whether the message has display content that should be displayed to users.
     */
    hasDisplayContent?: boolean | null;
    /**
     * The ID that uniquely identifies the live chat associated with this message. The live chat ID for a broadcast appears in the [liveBroadcast](https://developers.google.com/youtube/data/reference/rest/v3/liveBroadcasts#LiveBroadcast) resource's `snippet.liveChatId` property or the [video](https://developers.google.com/youtube/data/reference/rest/v3/videos#Video.FIELDS.live_streaming_details) resource's `liveStreamingDetails.activeLiveChatId` property.
     */
    liveChatId?: string | null;
    /**
     * Output only. Details about the [Member Milestone Chat](https://support.google.com/youtube/answer/9072033#zippy=%2Cother-updates%2Cmonetization) event. Only set if `snippet.type` is `memberMilestoneChatEvent`.
     */
    memberMilestoneChatDetails?: Schema$LiveChatMemberMilestoneChatDetails;
    /**
     * Output only. Details about the Membership Gifting event. Only set if `snippet.type` is `membershipGiftingEvent`.
     */
    membershipGiftingDetails?: Schema$LiveChatMembershipGiftingDetails;
    messageDeletedDetails?: Schema$LiveChatMessageDeletedDetails;
    messageRetractedDetails?: Schema$LiveChatMessageRetractedDetails;
    /**
     * Output only. Details about the New Member Announcement event. Only set if `snippet.type` is `newSponsorEvent`. The term "member" replaces "sponsor".
     */
    newSponsorDetails?: Schema$LiveChatNewSponsorDetails;
    /**
     * Details about the poll event. Only set if `snippet.type` is `pollEvent`.
     */
    pollDetails?: Schema$LiveChatPollDetails;
    /**
     * The date and time when the message was orignally published.
     */
    publishedAt?: string | null;
    /**
     * Output only. Details about the Super Chat event. Only set if `snippet.type` is `superChatEvent`.
     */
    superChatDetails?: Schema$LiveChatSuperChatDetails;
    /**
     * Output only. Details about the Super Sticker event. Only set if `snippet.type` is `superStickerEvent`.
     */
    superStickerDetails?: Schema$LiveChatSuperStickerDetails;
    /**
     * Details about the text message. Only set if `snippet.type` is `textMessageEvent`.
     */
    textMessageDetails?: Schema$LiveChatTextMessageDetails;
    /**
     * The type of message. This property is always present and determines the contents of the message and which fields appear in the resource. * `textMessageEvent`: A user sent a text message. * `tombstone`: Signifies that a message used to exist with this ID and publish time, but has since been deleted. Only `snippet.liveChatId`, `snippet.type`, `snippet.authorChannelId`, and `snippet.publishedAt` are populated. Removed `superChatEvent`, `superStickerEvent`, `newSponsorEvent`, `membershipGiftingEvent`, `giftMembershipReceivedEvent`, and `giftEvent` messages are omitted instead of returning tombstones; removed `memberMilestoneChatEvent` messages return tombstones. * `fanFundingEvent`: Deprecated. As of February 28, 2017, `liveChatMessage` resources no longer return Fan Funding events. * `chatEndedEvent`: Legacy event type no longer emitted by the API. Once a live chat ends, requests return HTTP 403 `liveChatEnded`. * `sponsorOnlyModeStartedEvent`: The chat entered members-only mode, restricting new messages to channel members. Includes localized text in `snippet.displayMessage`. * `sponsorOnlyModeEndedEvent`: The chat exited members-only mode, allowing non-members to send messages. Includes localized text in `snippet.displayMessage`. * `newSponsorEvent`: A viewer joined or upgraded a channel membership. `snippet.authorChannelId` and `authorDetails` identify the member. * `memberMilestoneChatEvent`: A channel member sent a [Member Milestone Chat](https://support.google.com/youtube/answer/9072033#zippy=%2Cother-updates%2Cmonetization). * `membershipGiftingEvent`: A user purchased gift memberships for other viewers. * `giftMembershipReceivedEvent`: A viewer received a gift membership. * `userBannedEvent`: A moderator banned or timed out a user. `snippet.authorChannelId` and `authorDetails` identify the moderator. * `superChatEvent`: A user purchased a Super Chat. * `superStickerEvent`: A user purchased a Super Sticker. * `pollEvent`: A live poll was created or closed. * `giftEvent`: A user redeemed Jewels for a virtual gift.
     */
    type?: string | null;
    /**
     * Output only. Details about a user banned or timed out from the live chat and details about the ban. Only set if `snippet.type` is `userBannedEvent`.
     */
    userBannedDetails?: Schema$LiveChatUserBannedMessageDetails;
  }
  /**
   * A *liveChatModerator* resource represents a moderator for a YouTube live chat. A chat moderator has the ability to ban or unban users from a chat, remove messages, and perform other administrative actions for the live chat.
   */
  export interface Schema$LiveChatModerator {
    /**
     * Output only. Etag of this resource.
     */
    etag?: string | null;
    /**
     * Output only. The ID that YouTube assigns to uniquely identify the moderator for a specific live chat. Pass this value to `liveChatModerators.delete`.
     */
    id?: string | null;
    /**
     * Output only. Identifies what kind of resource this is. Value: the fixed string "youtube#liveChatModerator".
     */
    kind?: string | null;
    /**
     * Required. The snippet object contains basic details about the moderator.
     */
    snippet?: Schema$LiveChatModeratorSnippet;
  }
  export interface Schema$LiveChatModeratorListResponse {
    /**
     * Etag of this resource.
     */
    etag?: string | null;
    /**
     * Serialized EventId of the request which produced this response.
     */
    eventId?: string | null;
    /**
     * A list of moderators that match the request criteria.
     */
    items?: Schema$LiveChatModerator[];
    /**
     * Identifies what kind of resource this is. Value: the fixed string "youtube#liveChatModeratorListResponse".
     */
    kind?: string | null;
    /**
     * The token that can be used as the value of the pageToken parameter to retrieve the next page in the result set.
     */
    nextPageToken?: string | null;
    /**
     * General pagination information.
     */
    pageInfo?: Schema$PageInfo;
    /**
     * The token that can be used as the value of the pageToken parameter to retrieve the previous page in the result set.
     */
    prevPageToken?: string | null;
    tokenPagination?: Schema$TokenPagination;
    /**
     * The visitorId identifies the visitor.
     */
    visitorId?: string | null;
  }
  export interface Schema$LiveChatModeratorSnippet {
    /**
     * Required. Input only. The ID of a live chat on the channel that the moderator has privileges to administer. The moderator role applies to all live chats on that channel. The live chat ID associated with a broadcast is returned in the [liveBroadcast](https://developers.google.com/youtube/data/reference/rest/v3/liveBroadcasts#LiveBroadcast) resource's `snippet.liveChatId` property. Specify this property in `liveChatModerators.insert` requests. API responses don't populate this property.
     */
    liveChatId?: string | null;
    /**
     * Required. Details about the moderator. In `liveChatModerators.insert` requests, set only `channelId`; the API populates `channelUrl`, `displayName`, and `profileImageUrl` in the response.
     */
    moderatorDetails?: Schema$ChannelProfileDetails;
  }
  export interface Schema$LiveChatNewSponsorDetails {
    /**
     * Whether the viewer upgraded from a lower membership level. Set to `true` on upgrades; omitted or `false` when the viewer wasn't a member at the time of purchase.
     */
    isUpgrade?: boolean | null;
    /**
     * The name of the level that the viewer joined. Level names are defined by the YouTube channel offering the membership. In some situations this field isn't filled.
     */
    memberLevelName?: string | null;
  }
  export interface Schema$LiveChatPollDetails {
    /**
     * Metadata for the live poll, including the question and options.
     */
    metadata?: Schema$LiveChatPollDetailsPollMetadata;
    /**
     * Output only. The poll's lifecycle status: `active` while open for voting, or `closed` once ended. Do not set this field when creating a poll.
     */
    status?: string | null;
  }
  export interface Schema$LiveChatPollDetailsPollMetadata {
    /**
     * The list of poll choices, returned in display order. When creating a poll, provide between 2 and 4 options.
     */
    options?: Schema$LiveChatPollDetailsPollMetadataPollOption[];
    /**
     * The question text for the live poll. Maximum length is 100 characters.
     */
    questionText?: string | null;
  }
  export interface Schema$LiveChatPollDetailsPollMetadataPollOption {
    /**
     * The text displayed for this poll choice. Maximum length is 35 characters.
     */
    optionText?: string | null;
    /**
     * Output only. The vote count for this poll option. For an active poll, present only when the request is authorized by the channel owner or a user who has voted; for a closed poll, present with the final vote count. Do not set this field when creating a poll.
     */
    tally?: string | null;
  }
  export interface Schema$LiveChatSuperChatDetails {
    /**
     * A rendered string that displays the purchase amount and currency (for example, `$1.00`) to the user.
     */
    amountDisplayString?: string | null;
    /**
     * The amount purchased by the user, in micros of the purchase currency (1,750,000 micros = 1.75).
     */
    amountMicros?: string | null;
    /**
     * The currency in which the purchase was made, specified as an [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) currency code.
     */
    currency?: string | null;
    /**
     * The tier for the paid message, matching the `snippet.messageType` property in a [superChatEvent](https://developers.google.com/youtube/data/reference/rest/v3/superChatEvents#SuperChatEvent) resource. The tier is based on the purchase amount and determines the highlight color in the live chat UI, maximum message length, and ticker pin duration. Super Chat tiers are documented in the [YouTube Help Center](https://support.google.com/youtube/answer/7277005); the lowest purchase amount is tier `1`.
     */
    tier?: number | null;
    /**
     * The comment added by the user to this Super Chat event.
     */
    userComment?: string | null;
  }
  export interface Schema$LiveChatSuperStickerDetails {
    /**
     * A rendered string that displays the purchase amount and currency (for example, `$1.00`) to the user.
     */
    amountDisplayString?: string | null;
    /**
     * The amount purchased by the user, in micros of the purchase currency (1,750,000 micros = 1.75).
     */
    amountMicros?: string | null;
    /**
     * The currency in which the purchase was made, specified as an [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) currency code.
     */
    currency?: string | null;
    /**
     * Information about the Super Sticker.
     */
    superStickerMetadata?: Schema$SuperStickerMetadata;
    /**
     * The tier for the paid message, matching the `snippet.messageType` property in a [superChatEvent](https://developers.google.com/youtube/data/reference/rest/v3/superChatEvents#SuperChatEvent) resource. The tier is based on the purchase amount and determines the highlight color in the live chat UI, maximum message length, and ticker pin duration. Super Chat tiers, which also cover Super Stickers, are documented in the [YouTube Help Center](https://support.google.com/youtube/answer/7277005); the lowest purchase amount is tier `1`.
     */
    tier?: number | null;
  }
  export interface Schema$LiveChatTextMessageDetails {
    /**
     * The user's message.
     */
    messageText?: string | null;
  }
  export interface Schema$LiveChatUserBannedMessageDetails {
    /**
     * The duration of the ban, in seconds. This property is only present if `banType` is `temporary`.
     */
    banDurationSeconds?: string | null;
    /**
     * The details of the user that was banned.
     */
    bannedUserDetails?: Schema$ChannelProfileDetails;
    /**
     * The type of ban. Valid values are `permanent` and `temporary`.
     */
    banType?: string | null;
  }
  /**
   * A `liveStream` resource contains information about the video stream that you are transmitting to YouTube. The stream provides the content that is broadcast to YouTube users. Once created, a `liveStream` resource can be bound to one or more [`liveBroadcast`](https://developers.google.com/youtube/data/reference/rest/v3/liveBroadcasts) resources.
   */
  export interface Schema$LiveStream {
    /**
     * The `cdn` object defines the live stream's content delivery network (CDN) settings. These settings provide details about the manner in which you stream your content to YouTube.
     */
    cdn?: Schema$CdnSettings;
    /**
     * The `contentDetails` object contains information about the stream, including the closed captions ingestion URL.
     */
    contentDetails?: Schema$LiveStreamContentDetails;
    /**
     * Output only. Etag of this resource.
     */
    etag?: string | null;
    /**
     * The ID that YouTube assigns to uniquely identify the stream.
     */
    id?: string | null;
    /**
     * Output only. Identifies what kind of resource this is. Value: the fixed string `"youtube#liveStream"`.
     */
    kind?: string | null;
    /**
     * The `snippet` object contains basic details about the stream, including its channel, title, and description.
     */
    snippet?: Schema$LiveStreamSnippet;
    /**
     * The `status` object contains information about the live stream's status.
     */
    status?: Schema$LiveStreamStatus;
  }
  export interface Schema$LiveStreamConfigurationIssue {
    /**
     * Output only. A detailed description of the issue and, when possible, how to resolve it. See [Configuration Issues for LiveStream Resources](https://developers.google.com/youtube/data/reference/rest/v3/liveStreams/health_status_messages) for details.
     */
    description?: string | null;
    /**
     * Output only. A short description of the issue. See [Configuration Issues for LiveStream Resources](https://developers.google.com/youtube/data/reference/rest/v3/liveStreams/health_status_messages) for the reason associated with each issue type.
     */
    reason?: string | null;
    /**
     * Output only. Indicates how severe the issue is to the stream. `info` means the video is broadcast to viewers with no adverse effect on performance; `warning` means the video is broadcast to viewers, but performance isn't optimal; `error` means the video can't be broadcast to viewers.
     */
    severity?: string | null;
    /**
     * Output only. Identifies the type of configuration issue affecting the stream. See [Configuration Issues for LiveStream Resources](https://developers.google.com/youtube/data/reference/rest/v3/liveStreams/health_status_messages) for issue details. The `videoResolutionSuboptimal` enum value isn't emitted.
     */
    type?: string | null;
  }
  /**
   * Detailed settings of a stream.
   */
  export interface Schema$LiveStreamContentDetails {
    /**
     * Output only. The ingestion URL where the closed captions of this stream are sent.
     */
    closedCaptionsIngestionUrl?: string | null;
    /**
     * Indicates whether the stream is reusable, which means that it can be bound to multiple broadcasts. It is common for broadcasters to reuse the same stream for many different broadcasts if those broadcasts occur at different times. The default value is `true`, and this property can't be changed after the stream is created. If you set this value to `false`, the stream isn't reusable, which means that it can only be bound to one broadcast. Non-reusable streams differ from reusable streams in the following ways: * A non-reusable stream can only be bound to one broadcast. * A non-reusable stream might be deleted by an automated process after the broadcast ends. * The [`liveStreams.list`](https://developers.google.com/youtube/data/reference/rest/v3/liveStreams/list) method doesn't list non-reusable streams if you call the method and set the `mine` parameter to `true`. The only way to retrieve the resource for a non-reusable stream using that method is to specify the stream's `id` parameter.
     */
    isReusable?: boolean | null;
  }
  export interface Schema$LiveStreamHealthStatus {
    /**
     * Output only. A list of configuration issues affecting the stream.
     */
    configurationIssues?: Schema$LiveStreamConfigurationIssue[];
    /**
     * Output only. The last time that the stream's health status was updated, as a UNIX timestamp in seconds. The API doesn't populate this field.
     */
    lastUpdateTimeSeconds?: string | null;
    /**
     * Output only. The health status code of the stream. Live health data is populated only when `status.streamStatus` is `active`; otherwise the value is `noData`. Valid values: `good` (no configuration issues with severity `warning` or worse), `ok` (one or more configuration issues with severity `warning`, and none with severity `error`), `bad` (one or more configuration issues with severity `error`), and `noData` (YouTube's live streaming servers have no health information for the stream). The `revoked` enum value isn't returned.
     */
    status?: string | null;
  }
  export interface Schema$LiveStreamListResponse {
    /**
     * Etag of this resource.
     */
    etag?: string | null;
    /**
     * Serialized EventId of the request which produced this response.
     */
    eventId?: string | null;
    /**
     * A list of live streams that match the request criteria.
     */
    items?: Schema$LiveStream[];
    /**
     * Identifies what kind of resource this is. Value: the fixed string "youtube#liveStreamListResponse".
     */
    kind?: string | null;
    /**
     * The token that can be used as the value of the pageToken parameter to retrieve the next page in the result set.
     */
    nextPageToken?: string | null;
    /**
     * Encapsulates paging information for the result set.
     */
    pageInfo?: Schema$PageInfo;
    /**
     * The token that can be used as the value of the pageToken parameter to retrieve the previous page in the result set.
     */
    prevPageToken?: string | null;
    tokenPagination?: Schema$TokenPagination;
    /**
     * The visitorId identifies the visitor.
     */
    visitorId?: string | null;
  }
  export interface Schema$LiveStreamSnippet {
    /**
     * Output only. The ID that YouTube uses to uniquely identify the channel that is transmitting the stream.
     */
    channelId?: string | null;
    /**
     * The stream's description. The value can't exceed 10,000 bytes (UTF-8 encoded) and can't contain `<` or `\>` characters. Leading and trailing whitespace is trimmed.
     */
    description?: string | null;
    /**
     * Output only. Deprecated: Indicates whether this stream is the channel's default stream. YouTube stopped creating default streams in October 2020, so this value is `false` for streams created after that time.
     */
    isDefaultStream?: boolean | null;
    /**
     * The date and time that the stream was created.
     */
    publishedAt?: string | null;
    /**
     * The stream's title. The value must be between 1 and 128 characters long and can't contain `<` or `\>` characters. Leading and trailing whitespace is trimmed.
     */
    title?: string | null;
  }
  /**
   * Brief description of the live stream status.
   */
  export interface Schema$LiveStreamStatus {
    /**
     * Output only. Contains information about the live stream's health status, which helps identify, diagnose, and resolve streaming problems.
     */
    healthStatus?: Schema$LiveStreamHealthStatus;
    /**
     * Output only. The stream's status. The API returns `ready` (the stream has valid CDN settings), `active` (YouTube is receiving data on the stream), or `inactive` (YouTube isn't receiving data on the stream). Legacy enum values `created` (stream created without valid CDN settings) and `error` (an error condition exists on the stream) aren't returned.
     */
    streamStatus?: string | null;
  }
  export interface Schema$LocalizedProperty {
    default?: string | null;
    /**
     * The language of the default property.
     */
    defaultLanguage?: Schema$LanguageTag;
    localized?: Schema$LocalizedString[];
  }
  export interface Schema$LocalizedString {
    language?: string | null;
    value?: string | null;
  }
  /**
   * A `member` resource represents a channel member for a YouTube channel. A member provides recurring monetary support to a creator and receives special benefits. For example, members can chat when the creator turns on members-only mode for a chat. The following access restrictions apply: * Access to the `members` endpoint is limited to YouTube creators who have a dedicated YouTube Partner Manager. * Access requires allowlisting through your YouTube Partner Manager. Because of this allowlisting process, the `youtube.channel-memberships.creator` OAuth scope doesn't go through the standard Google Cloud OAuth verification process.
   */
  export interface Schema$Member {
    /**
     * Etag of this resource.
     */
    etag?: string | null;
    /**
     * Identifies what kind of resource this is. Value: the fixed string `"youtube#member"`.
     */
    kind?: string | null;
    /**
     * The `snippet` object contains basic details about the member.
     */
    snippet?: Schema$MemberSnippet;
  }
  export interface Schema$MemberListResponse {
    /**
     * Etag of this resource.
     */
    etag?: string | null;
    /**
     * Serialized EventId of the request which produced this response.
     */
    eventId?: string | null;
    /**
     * A list of members that match the request criteria.
     */
    items?: Schema$Member[];
    /**
     * Identifies what kind of resource this is. Value: the fixed string `"youtube#memberListResponse"`.
     */
    kind?: string | null;
    /**
     * The token that can be used as the value of the `pageToken` parameter to retrieve the next page in the result set. Tokens expire after a limited time and return HTTP 400 `invalidPageToken` if reused after expiration. If a token expires, discard it and call the API without `pageToken` to start a new request.
     */
    nextPageToken?: string | null;
    /**
     * The `pageInfo` object encapsulates paging information for the result set.
     */
    pageInfo?: Schema$PageInfo;
    tokenPagination?: Schema$TokenPagination;
    /**
     * The visitorId identifies the visitor.
     */
    visitorId?: string | null;
  }
  export interface Schema$MembershipsDetails {
    /**
     * IDs of all membership levels that the member can access, including the active level and all lower levels included through that membership.
     */
    accessibleLevels?: string[] | null;
    /**
     * The ID of the highest membership level that the member channel can access. Corresponds to the [`id`](https://developers.google.com/youtube/data/reference/rest/v3/membershipsLevels#MembershipsLevel.FIELDS.id) property of a `membershipsLevel` resource.
     */
    highestAccessibleLevel?: string | null;
    /**
     * The display name of the highest membership level that the member channel can access. Corresponds to the `snippet.levelDetails.displayName` property of a [`membershipsLevel`](https://developers.google.com/youtube/data/reference/rest/v3/membershipsLevels) resource. Omitted if the level isn't publicly available (for example, if it was rejected or removed).
     */
    highestAccessibleLevelDisplayName?: string | null;
    /**
     * Information about the overall duration of the member's membership without regard to pricing levels. The `membershipsDurationAtLevels` array contains duration details for each individual level the member can access. For example, suppose a member joins at level 1 in January through March, has no membership in April and May, restarts at level 1 in June, and upgrades to level 2 in August. An API call in October returns: ```json "membershipsDetails": { "membershipsDuration": { "memberSince": "2020-06-01T12:00:00.000000Z", "memberTotalDurationMonths": 7 \}, "membershipsDurationAtLevels": [ { "level": "level_1_ID", "memberSince": "2020-06-01T12:00:00.000000Z", "memberTotalDurationMonths": 7 \}, { "level": "level_2_ID", "memberSince": "2020-08-01T12:00:00.000000Z", "memberTotalDurationMonths": 2 \} ] \} ```
     */
    membershipsDuration?: Schema$MembershipsDuration;
    /**
     * Duration details for each membership level that the member can access. Each item covers a level included in `accessibleLevels` for which a duration summary is available.
     */
    membershipsDurationAtLevels?: Schema$MembershipsDurationAtLevel[];
  }
  export interface Schema$MembershipsDuration {
    /**
     * The date and time when the member's continuous active membership started across all levels, formatted in UTC ISO 8601 (`YYYY-MM-DDThh:mm:ss.ssssssZ`). Different periods of that continuous membership might have been spent at different levels.
     */
    memberSince?: string | null;
    /**
     * The cumulative number of complete months (rounded down to the nearest integer) that the user has been a member across all levels. This total doesn't imply that the membership was continuous for that entire duration.
     */
    memberTotalDurationMonths?: number | null;
  }
  export interface Schema$MembershipsDurationAtLevel {
    /**
     * The membership level ID. Corresponds to the [`id`](https://developers.google.com/youtube/data/reference/rest/v3/membershipsLevels#MembershipsLevel.FIELDS.id) property of a `membershipsLevel` resource.
     */
    level?: string | null;
    /**
     * The date and time from which the member has continuously had access to the specified level, formatted in UTC ISO 8601 (`YYYY-MM-DDThh:mm:ss.ssssssZ`). Different periods of access might have been spent at higher levels.
     */
    memberSince?: string | null;
    /**
     * The cumulative number of complete months (rounded down to the nearest integer) that the user has had access to the specified level, including time spent at higher levels. This total doesn't imply continuous access for that entire duration.
     */
    memberTotalDurationMonths?: number | null;
  }
  /**
   * A `membershipsLevel` resource identifies a pricing level managed by a YouTube creator for channel memberships. Users can become channel members by joining an available level to provide recurring monetary support and receive perks. This resource is available only for the channel-memberships-enabled YouTube channel that authorized the API request.
   */
  export interface Schema$MembershipsLevel {
    /**
     * Etag of this resource.
     */
    etag?: string | null;
    /**
     * The ID that YouTube assigns to uniquely identify the membership level. This value doesn't change even if the level's display name changes.
     */
    id?: string | null;
    /**
     * Identifies what kind of resource this is. Value: the fixed string `"youtube#membershipsLevel"`.
     */
    kind?: string | null;
    /**
     * The `snippet` object contains basic details about the membership level.
     */
    snippet?: Schema$MembershipsLevelSnippet;
  }
  export interface Schema$MembershipsLevelListResponse {
    /**
     * Etag of this resource.
     */
    etag?: string | null;
    /**
     * Serialized EventId of the request which produced this response.
     */
    eventId?: string | null;
    /**
     * A list of `membershipsLevel` resources owned by the channel that authorized the API request.
     */
    items?: Schema$MembershipsLevel[];
    /**
     * Identifies what kind of resource this is. Value: the fixed string `"youtube#membershipsLevelListResponse"`.
     */
    kind?: string | null;
    /**
     * Identifies the visitor.
     */
    visitorId?: string | null;
  }
  export interface Schema$MembershipsLevelSnippet {
    /**
     * The YouTube channel ID of the creator that owns the pricing level.
     */
    creatorChannelId?: string | null;
    /**
     * Details about the pricing level.
     */
    levelDetails?: Schema$LevelDetails;
  }
  export interface Schema$MemberSnippet {
    /**
     * The YouTube channel ID of the creator that offers memberships.
     */
    creatorChannelId?: string | null;
    /**
     * Profile data about the YouTube channel paying for the membership. A channel can have members whose profile data is unavailable (for example, members who deleted their channels while still paying for memberships). API responses include `member` resources for those members to keep counts accurate, omitting `memberDetails` (so `channelId` isn't available as a unique identifier) while still populating `membershipsDetails`. When populated, `memberDetails.displayName` returns the member channel's `@handle`, and `memberDetails.channelId` uniquely identifies the member.
     */
    memberDetails?: Schema$ChannelProfileDetails;
    /**
     * Membership details for the member channel.
     */
    membershipsDetails?: Schema$MembershipsDetails;
  }
  /**
   * Settings and details of the monitor stream.
   */
  export interface Schema$MonitorStreamInfo {
    /**
     * Length of the live broadcast delay in milliseconds when `enableMonitorStream` is `true`. The default value is `0`. Nonzero delays aren't supported with `low` or `ultraLow` latency. This property is required in `liveBroadcasts.update` when `part` includes `contentDetails` and `enableMonitorStream` is `true`.
     */
    broadcastStreamDelayMs?: number | null;
    /**
     * Output only. HTML code that embeds a player for the monitor stream, populated when `enableMonitorStream` is `true`.
     */
    embedHtml?: string | null;
    /**
     * Whether the monitor stream is enabled for the broadcast. When `true` (the default), YouTube streams event content to a special stream visible only to the broadcaster so you can review the video before going live, and you must change the broadcast status to `testing` before moving to `live`. Set this to `true` to use `broadcastStreamDelayMs`. When `false`, you can move directly to `live`. This property is required in `liveBroadcasts.update` when `part` includes `contentDetails`, and can't be modified once `testing` or `live` starts.
     */
    enableMonitorStream?: boolean | null;
  }
  /**
   * Paging details for lists of resources, including total number of items available and number of resources returned in a single page.
   */
  export interface Schema$PageInfo {
    /**
     * The number of results included in the API response.
     */
    resultsPerPage?: number | null;
    /**
     * The total number of results in the result set.
     */
    totalResults?: number | null;
  }
  /**
   * A `playlist` resource represents a YouTube playlist. A playlist is a collection of videos that can be viewed sequentially and shared with other users. Playlists can be `public`, `private`, or `unlisted`; playlists created with the API default to `private`. YouTube also uses playlists to identify special collections of videos for a channel, such as uploaded videos and positively rated (liked) videos. These lists are associated with a channel, and you can retrieve their playlist IDs from the [channel resource](https://developers.google.com/youtube/data/reference/rest/v3/channels). You can call [`playlistItems.list`](https://developers.google.com/youtube/data/reference/rest/v3/playlistItems/list) to retrieve any of those lists, and [`playlistItems.insert`](https://developers.google.com/youtube/data/reference/rest/v3/playlistItems/insert) or [`playlistItems.delete`](https://developers.google.com/youtube/data/reference/rest/v3/playlistItems/delete) to add or remove items from supported lists.
   */
  export interface Schema$Playlist {
    /**
     * Output only. The `contentDetails` object contains information about the playlist content, including the number of videos in the playlist.
     */
    contentDetails?: Schema$PlaylistContentDetails;
    /**
     * Etag of this resource.
     */
    etag?: string | null;
    /**
     * The ID that YouTube uses to uniquely identify the playlist.
     */
    id?: string | null;
    /**
     * Output only. Identifies what kind of resource this is. Value: the fixed string `"youtube#playlist"`.
     */
    kind?: string | null;
    /**
     * The `localizations` object encapsulates translations of the playlist's metadata. Each map key is a [BCP-47](https://www.rfc-editor.org/info/bcp47/) language code identifying the language of the localized title and description. Read responses include this object only when the playlist has a `defaultLanguage` or translations set.
     */
    localizations?: {[key: string]: Schema$PlaylistLocalization} | null;
    /**
     * Output only. The `player` object contains information that you use to play the playlist in an embedded player.
     */
    player?: Schema$PlaylistPlayer;
    /**
     * The `snippet` object contains basic details about the playlist, such as its title and description.
     */
    snippet?: Schema$PlaylistSnippet;
    /**
     * The `status` object contains status information for the playlist.
     */
    status?: Schema$PlaylistStatus;
  }
  export interface Schema$PlaylistContentDetails {
    /**
     * Output only. The number of videos in the playlist.
     */
    itemCount?: number | null;
  }
  /**
   * A `playlistImage` resource identifies a thumbnail image associated with a playlist.
   */
  export interface Schema$PlaylistImage {
    /**
     * The ID that YouTube uses to uniquely identify the playlist image (combines the playlist ID and image type).
     */
    id?: string | null;
    /**
     * Output only. Identifies what kind of resource this is. Value: the fixed string `"youtube#playlistImage"`.
     */
    kind?: string | null;
    /**
     * The `snippet` object contains basic details about the playlist image, such as its associated playlist, type, and dimensions.
     */
    snippet?: Schema$PlaylistImageSnippet;
  }
  export interface Schema$PlaylistImageListResponse {
    /**
     * A list of playlist images that match the request criteria.
     */
    items?: Schema$PlaylistImage[];
    /**
     * Identifies what kind of resource this is. Value: the fixed string `"youtube#playlistImageListResponse"`.
     */
    kind?: string | null;
    /**
     * The token that can be used as the value of the `pageToken` parameter to retrieve the next page in the result set.
     */
    nextPageToken?: string | null;
    /**
     * General pagination information.
     */
    pageInfo?: Schema$PageInfo;
    /**
     * The token that can be used as the value of the `pageToken` parameter to retrieve the previous page in the result set.
     */
    prevPageToken?: string | null;
  }
  /**
   * Basic details about a playlist image, including its associated playlist, type, and dimensions.
   */
  export interface Schema$PlaylistImageSnippet {
    /**
     * Read-only. The image height, in pixels. The server computes this value from the uploaded image and rejects requests that specify it on insert or update.
     */
    height?: number | null;
    /**
     * The ID of the playlist that this image is associated with.
     */
    playlistId?: string | null;
    /**
     * The image type. `hero` identifies the main custom thumbnail image for the playlist.
     */
    type?: string | null;
    /**
     * Read-only. The image width, in pixels. The server computes this value from the uploaded image and rejects requests that specify it on insert or update.
     */
    width?: number | null;
  }
  /**
   * A `playlistItem` resource identifies another resource, such as a video, that is included in a playlist. In addition, the `playlistItem` resource contains details about the included resource that pertain specifically to how that resource is used in that playlist. YouTube also uses a playlist to identify a channel's list of uploaded videos, with each `playlistItem` in that list representing one uploaded video. You can retrieve the playlist ID for that list from the [`channel`](https://developers.google.com/youtube/data/reference/rest/v3/channels) resource for a given channel, and then call the [`playlistItems.list`](https://developers.google.com/youtube/data/reference/rest/v3/playlistItems/list) method to retrieve the list.
   */
  export interface Schema$PlaylistItem {
    /**
     * The `contentDetails` object is included in the resource if the included item is a YouTube video. The object contains additional information about the video.
     */
    contentDetails?: Schema$PlaylistItemContentDetails;
    /**
     * Etag of this resource.
     */
    etag?: string | null;
    /**
     * The ID that YouTube uses to uniquely identify the playlist item.
     */
    id?: string | null;
    /**
     * Output only. Identifies what kind of resource this is. Value: the fixed string `"youtube#playlistItem"`.
     */
    kind?: string | null;
    /**
     * The `snippet` object contains basic details about the playlist item, such as its title and position in the playlist.
     */
    snippet?: Schema$PlaylistItemSnippet;
    /**
     * The `status` object contains information about the playlist item's privacy status.
     */
    status?: Schema$PlaylistItemStatus;
  }
  export interface Schema$PlaylistItemContentDetails {
    /**
     * Deprecated: This property is ignored if set.
     */
    endAt?: string | null;
    /**
     * A user-generated note for this item. The property value has a maximum length of 280 characters. Set this property using `playlistItems.update`.
     */
    note?: string | null;
    /**
     * Deprecated: This property is ignored if set.
     */
    startAt?: string | null;
    /**
     * Output only. The ID that YouTube uses to uniquely identify a video. To retrieve the [`video`](https://developers.google.com/youtube/data/reference/rest/v3/videos/list) resource, set the `id` query parameter to this value in your API request.
     */
    videoId?: string | null;
    /**
     * The date and time that the video was published to YouTube.
     */
    videoPublishedAt?: string | null;
  }
  export interface Schema$PlaylistItemListResponse {
    /**
     * Etag of this resource.
     */
    etag?: string | null;
    /**
     * Serialized EventId of the request which produced this response.
     */
    eventId?: string | null;
    /**
     * A list of playlist items that match the request criteria.
     */
    items?: Schema$PlaylistItem[];
    /**
     * Identifies what kind of resource this is. Value: the fixed string `"youtube#playlistItemListResponse"`.
     */
    kind?: string | null;
    /**
     * The token that can be used as the value of the `pageToken` parameter to retrieve the next page in the result set.
     */
    nextPageToken?: string | null;
    /**
     * General pagination information.
     */
    pageInfo?: Schema$PageInfo;
    /**
     * The token that can be used as the value of the `pageToken` parameter to retrieve the previous page in the result set.
     */
    prevPageToken?: string | null;
    tokenPagination?: Schema$TokenPagination;
    /**
     * The visitorId identifies the visitor.
     */
    visitorId?: string | null;
  }
  /**
   * Basic details about a playlist item, including its title, description, thumbnails, and position in the playlist.
   */
  export interface Schema$PlaylistItemSnippet {
    /**
     * Output only. The ID that YouTube uses to uniquely identify the channel that owns the playlist item.
     */
    channelId?: string | null;
    /**
     * Output only. The channel title of the channel that the playlist item belongs to.
     */
    channelTitle?: string | null;
    /**
     * Output only. The item's description. For private videos that aren't accessible to the caller, this value is `"This video is private."`; for deleted videos, it is `"This video is unavailable."`.
     */
    description?: string | null;
    /**
     * The ID that YouTube uses to uniquely identify the playlist that the playlist item is in.
     */
    playlistId?: string | null;
    /**
     * The order in which the item appears in the playlist. The value uses a zero-based index, so the first item has a position of `0`, the second item has a position of `1`, and so forth.
     */
    position?: number | null;
    /**
     * The date and time that the item was added to the playlist.
     */
    publishedAt?: string | null;
    /**
     * The `resourceId` object contains information that can be used to uniquely identify the resource that is included in the playlist as the playlist item. For playlist items, `kind` must be `youtube#video` and `videoId` identifies the video.
     */
    resourceId?: Schema$ResourceId;
    /**
     * Output only. A map of thumbnail images associated with the playlist item. For each object in the map, the key is the name of the thumbnail image, and the value is an object that contains other information about the thumbnail.
     */
    thumbnails?: Schema$ThumbnailDetails;
    /**
     * Output only. The item's title. For private videos that aren't accessible to the caller, this value is `"Private video"`; for deleted videos, it is `"Deleted video"`.
     */
    title?: string | null;
    /**
     * Output only. The channel ID of the channel that uploaded this video. Omitted for private or deleted videos that aren't accessible to the caller.
     */
    videoOwnerChannelId?: string | null;
    /**
     * Output only. The channel title of the channel that uploaded this video. Omitted for private or deleted videos that aren't accessible to the caller.
     */
    videoOwnerChannelTitle?: string | null;
  }
  /**
   * Information about the playlist item's privacy status.
   */
  export interface Schema$PlaylistItemStatus {
    /**
     * Output only. The playlist item's privacy status. The channel that uploaded the video that the playlist item represents can set this value using either the [`videos.insert`](https://developers.google.com/youtube/data/reference/rest/v3/videos/insert) or [`videos.update`](https://developers.google.com/youtube/data/reference/rest/v3/videos/update) method.
     */
    privacyStatus?: string | null;
  }
  export interface Schema$PlaylistListResponse {
    /**
     * Etag of this resource.
     */
    etag?: string | null;
    /**
     * Serialized EventId of the request which produced this response.
     */
    eventId?: string | null;
    /**
     * A list of playlists that match the request criteria.
     */
    items?: Schema$Playlist[];
    /**
     * Identifies what kind of resource this is. Value: the fixed string `"youtube#playlistListResponse"`.
     */
    kind?: string | null;
    /**
     * The token that can be used as the value of the `pageToken` parameter to retrieve the next page in the result set.
     */
    nextPageToken?: string | null;
    /**
     * Encapsulates paging information for the result set.
     */
    pageInfo?: Schema$PageInfo;
    /**
     * The token that can be used as the value of the `pageToken` parameter to retrieve the previous page in the result set.
     */
    prevPageToken?: string | null;
    tokenPagination?: Schema$TokenPagination;
    /**
     * Identifies the visitor.
     */
    visitorId?: string | null;
  }
  /**
   * Playlist localization setting
   */
  export interface Schema$PlaylistLocalization {
    /**
     * The localized playlist description.
     */
    description?: string | null;
    /**
     * The localized playlist title.
     */
    title?: string | null;
  }
  export interface Schema$PlaylistPlayer {
    /**
     * Output only. An `` tag that embeds a player that plays the playlist.
     */
    embedHtml?: string | null;
  }
  /**
   * Basic details about a playlist, including title, description and thumbnails.
   */
  export interface Schema$PlaylistSnippet {
    /**
     * Output only. The ID that YouTube uses to uniquely identify the channel that published the playlist.
     */
    channelId?: string | null;
    /**
     * Output only. The channel title of the channel that the playlist belongs to.
     */
    channelTitle?: string | null;
    /**
     * The language of the text in the `playlist` resource's `snippet.title` and `snippet.description` properties, specified as a [BCP-47](https://www.rfc-editor.org/info/bcp47/) language code. Required whenever `localizations` is included in the `part` parameter on `playlists.insert` and `playlists.update` requests.
     */
    defaultLanguage?: string | null;
    /**
     * The playlist's description. The description can be up to 5,000 characters long and can't contain HTML tags.
     */
    description?: string | null;
    /**
     * Output only. Contains either a localized title and description for the playlist or the title and description in the playlist's default language. Localized text is returned when a [`playlists.list`](https://developers.google.com/youtube/data/reference/rest/v3/playlists/list) request specifies the `hl` parameter and localized text is available in that language. Otherwise, metadata for the default language is returned. Use the `localizations` object to add, update, or delete localized metadata.
     */
    localized?: Schema$PlaylistLocalization;
    /**
     * The date and time that the playlist was created.
     */
    publishedAt?: string | null;
    /**
     * Deprecated: Keyword tags associated with the playlist. YouTube no longer supports playlist keyword tags.
     */
    tags?: string[] | null;
    /**
     * Output only. A map of thumbnail images associated with the playlist. For each object in the map, the key is the name of the thumbnail image, and the value is an object that contains other information about the thumbnail.
     */
    thumbnails?: Schema$ThumbnailDetails;
    /**
     * Note: if the playlist has a custom thumbnail, this field will not be populated. The video id selected by the user that will be used as the thumbnail of this playlist. This field defaults to the first publicly viewable video in the playlist, if: 1. The user has never selected a video to be the thumbnail of the playlist. 2. The user selects a video to be the thumbnail, and then removes that video from the playlist. 3. The user selects a non-owned video to be the thumbnail, but that video becomes private, or gets deleted.
     */
    thumbnailVideoId?: string | null;
    /**
     * The playlist's title. The title must be 1 to 150 characters long and can't contain HTML tags.
     */
    title?: string | null;
  }
  export interface Schema$PlaylistStatus {
    /**
     * The playlist's podcast status. When set to `enabled`, the playlist is marked as a podcast show. This property is writable only in [`playlists.update`](https://developers.google.com/youtube/data/reference/rest/v3/playlists/update) requests. Before setting `podcastStatus` to `enabled`, the playlist must have a square [playlist image](https://developers.google.com/youtube/data/reference/rest/v3/playlistImages/insert) (aspect ratio within 5% of 1:1), or the API returns `400 failedPrecondition`.
     */
    podcastStatus?: string | null;
    /**
     * The playlist's privacy status. Defaults to `private` when omitted in a `playlists.insert` request.
     */
    privacyStatus?: string | null;
  }
  /**
   * A pair Property / Value.
   */
  export interface Schema$PropertyValue {
    /**
     * A property.
     */
    property?: string | null;
    /**
     * The property's value.
     */
    value?: string | null;
  }
  export interface Schema$RelatedEntity {
    entity?: Schema$Entity;
  }
  /**
   * A resource id is a generic reference that points to another YouTube resource.
   */
  export interface Schema$ResourceId {
    /**
     * The ID that YouTube uses to uniquely identify the referred resource, if that resource is a channel. This property is only present if the resourceId.kind value is youtube#channel.
     */
    channelId?: string | null;
    /**
     * The type of the API resource.
     */
    kind?: string | null;
    /**
     * The ID that YouTube uses to uniquely identify the referred resource, if that resource is a playlist. This property is only present if the resourceId.kind value is youtube#playlist.
     */
    playlistId?: string | null;
    /**
     * The ID that YouTube uses to uniquely identify the referred resource, if that resource is a video. This property is only present if the resourceId.kind value is youtube#video.
     */
    videoId?: string | null;
  }
  export interface Schema$SearchListResponse {
    /**
     * Etag of this resource.
     */
    etag?: string | null;
    /**
     * Serialized EventId of the request which produced this response.
     */
    eventId?: string | null;
    /**
     * A list of search results that match the search criteria.
     */
    items?: Schema$SearchResult[];
    /**
     * Identifies what kind of resource this is. Value: the fixed string "youtube#searchListResponse".
     */
    kind?: string | null;
    /**
     * The token that can be used as the value of the pageToken parameter to retrieve the next page in the result set.
     */
    nextPageToken?: string | null;
    /**
     * General pagination information.
     */
    pageInfo?: Schema$PageInfo;
    /**
     * The token that can be used as the value of the pageToken parameter to retrieve the previous page in the result set.
     */
    prevPageToken?: string | null;
    regionCode?: string | null;
    tokenPagination?: Schema$TokenPagination;
    /**
     * The visitor ID identifies the visitor.
     */
    visitorId?: string | null;
  }
  /**
   * A search result contains information about a YouTube video, channel, or playlist that matches the search parameters specified in an API request. While a search result points to a uniquely identifiable resource, like a video, it does not have its own persistent data.
   */
  export interface Schema$SearchResult {
    /**
     * Etag of this resource.
     */
    etag?: string | null;
    /**
     * The id object contains information that can be used to uniquely identify the resource that matches the search request.
     */
    id?: Schema$ResourceId;
    /**
     * Identifies what kind of resource this is. Value: the fixed string "youtube#searchResult".
     */
    kind?: string | null;
    /**
     * The snippet object contains basic details about a search result, such as its title or description. For example, if the search result is a video, then the title will be the video's title and the description will be the video's description.
     */
    snippet?: Schema$SearchResultSnippet;
  }
  /**
   * Basic details about a search result, including title, description and thumbnails of the item referenced by the search result.
   */
  export interface Schema$SearchResultSnippet {
    /**
     * The value that YouTube uses to uniquely identify the channel that published the resource that the search result identifies.
     */
    channelId?: string | null;
    /**
     * The title of the channel that published the resource that the search result identifies.
     */
    channelTitle?: string | null;
    /**
     * A description of the search result.
     */
    description?: string | null;
    /**
     * It indicates if the resource (video or channel) has upcoming/active live broadcast content. Or it's "none" if there is not any upcoming/active live broadcasts.
     */
    liveBroadcastContent?: string | null;
    /**
     * The creation date and time of the resource that the search result identifies.
     */
    publishedAt?: string | null;
    /**
     * A map of thumbnail images associated with the search result. For each object in the map, the key is the name of the thumbnail image, and the value is an object that contains other information about the thumbnail.
     */
    thumbnails?: Schema$ThumbnailDetails;
    /**
     * The title of the search result.
     */
    title?: string | null;
  }
  /**
   * A `subscription` resource contains information about a YouTube user subscription. A subscription notifies a user when new videos are added to a channel or when another user takes one of several actions on YouTube, such as uploading a video, rating a video, or commenting on a video.
   */
  export interface Schema$Subscription {
    /**
     * The `contentDetails` object contains basic statistics about the subscription.
     */
    contentDetails?: Schema$SubscriptionContentDetails;
    /**
     * Output only. Etag of this resource.
     */
    etag?: string | null;
    /**
     * Output only. The ID that YouTube uses to uniquely identify the subscription.
     */
    id?: string | null;
    /**
     * Output only. Identifies what kind of resource this is. Value: the fixed string `"youtube#subscription"`.
     */
    kind?: string | null;
    /**
     * The `snippet` object contains basic details about the subscription, including its title and the channel that the user subscribed to.
     */
    snippet?: Schema$SubscriptionSnippet;
    /**
     * Output only. The `subscriberSnippet` object contains basic details about the subscriber. This object is empty (`{\}`) if the subscriber doesn't have a YouTube channel.
     */
    subscriberSnippet?: Schema$SubscriptionSubscriberSnippet;
  }
  /**
   * Details about the content to which a subscription refers.
   */
  export interface Schema$SubscriptionContentDetails {
    /**
     * The type of activity this subscription is for: `all` for all public activity or `uploads` for uploads only. `subscriptions.insert` always creates subscriptions with all public activity enabled; passing `uploads` only changes the immediate response.
     */
    activityType?: string | null;
    /**
     * Output only. The number of new items in the subscription since its content was last read. `subscriptions.list` returns `0` or `1` to indicate whether new content is available when listing the authenticated user's own subscriptions (`mine=true`, or `channelId` matching the caller), and `0` for `subscriptions.insert` and other `subscriptions.list` filters.
     */
    newItemCount?: number | null;
    /**
     * Output only. The approximate number of items that the subscription points to.
     */
    totalItemCount?: number | null;
  }
  export interface Schema$SubscriptionListResponse {
    /**
     * Etag of this resource.
     */
    etag?: string | null;
    /**
     * Serialized EventId of the request which produced this response.
     */
    eventId?: string | null;
    /**
     * A list of subscriptions that match the request criteria.
     */
    items?: Schema$Subscription[];
    /**
     * Identifies what kind of resource this is. Value: the fixed string `"youtube#SubscriptionListResponse"`.
     */
    kind?: string | null;
    /**
     * The token that can be used as the value of the `pageToken` parameter to retrieve the next page in the result set.
     */
    nextPageToken?: string | null;
    /**
     * General pagination information for the result set.
     */
    pageInfo?: Schema$PageInfo;
    /**
     * The token that can be used as the value of the `pageToken` parameter to retrieve the previous page in the result set.
     */
    prevPageToken?: string | null;
    tokenPagination?: Schema$TokenPagination;
    /**
     * The visitorId identifies the visitor.
     */
    visitorId?: string | null;
  }
  /**
   * Basic details about a subscription, including title, description, and thumbnails of the subscribed channel.
   */
  export interface Schema$SubscriptionSnippet {
    /**
     * The ID that YouTube uses to uniquely identify the subscriber's channel. The `snippet.resourceId` object identifies the channel that the user subscribed to. In `subscriptions.insert` requests, if this property is specified, it must match the authenticated user's channel ID.
     */
    channelId?: string | null;
    /**
     * Output only. The subscription's details.
     */
    description?: string | null;
    /**
     * The date and time that the subscription was created.
     */
    publishedAt?: string | null;
    /**
     * The `resourceId` object contains information about the channel that the user subscribed to. For subscriptions, `resourceId.kind` is always `"youtube#channel"` and `resourceId.channelId` identifies the subscribed channel (`videoId` and `playlistId` aren't used). In `subscriptions.insert` requests, `snippet.resourceId.channelId` is required.
     */
    resourceId?: Schema$ResourceId;
    /**
     * Output only. A map of thumbnail images associated with the subscribed channel. For each object in the map, the key is the name of the thumbnail image, and the value is an object that contains the image URL. Subscriptions populate only the `default` (88x88 px), `medium` (240x240 px), and `high` (800x800 px) `url` fields without `width` or `height` values.
     */
    thumbnails?: Schema$ThumbnailDetails;
    /**
     * Output only. The subscription's title.
     */
    title?: string | null;
  }
  /**
   * Basic details about a subscription's subscriber, including title, description, channel ID, and thumbnails.
   */
  export interface Schema$SubscriptionSubscriberSnippet {
    /**
     * Output only. The ID that YouTube assigns to uniquely identify the subscriber's channel.
     */
    channelId?: string | null;
    /**
     * Output only. The description of the subscriber's channel.
     */
    description?: string | null;
    /**
     * Output only. Thumbnail images for the subscriber's channel. Subscriptions populate only the `default` (88x88 px), `medium` (240x240 px), and `high` (800x800 px) `url` fields without `width` or `height` values.
     */
    thumbnails?: Schema$ThumbnailDetails;
    /**
     * Output only. The title of the subscriber's channel.
     */
    title?: string | null;
  }
  /**
   * A `superChatEvent` resource represents a Super Chat or Super Sticker purchase during a YouTube live stream. In live chat, Super Chats stand out from other messages in two ways: * Super Chats are highlighted with a color. * Super Chats stay pinned in the ticker for a set period of time. The highlight color, pin duration, and maximum message length depend on the purchase amount. See the [YouTube Help Center](https://support.google.com/youtube/answer/9178268) to learn more about Super Chats and Super Stickers.
   */
  export interface Schema$SuperChatEvent {
    /**
     * Etag of this resource.
     */
    etag?: string | null;
    /**
     * The ID that YouTube assigns to uniquely identify the Super Chat event.
     */
    id?: string | null;
    /**
     * Identifies what kind of resource this is. Value: the fixed string `"youtube#superChatEvent"`.
     */
    kind?: string | null;
    /**
     * The `snippet` object contains basic details about the Super Chat event.
     */
    snippet?: Schema$SuperChatEventSnippet;
  }
  export interface Schema$SuperChatEventListResponse {
    /**
     * Etag of this resource.
     */
    etag?: string | null;
    eventId?: string | null;
    /**
     * A list of Super Chat and Super Sticker purchases that match the request criteria.
     */
    items?: Schema$SuperChatEvent[];
    /**
     * Identifies what kind of resource this is. Value: the fixed string `"youtube#superChatEventListResponse"`.
     */
    kind?: string | null;
    /**
     * The token that can be used as the value of the `pageToken` parameter to retrieve the next page in the result set.
     */
    nextPageToken?: string | null;
    /**
     * The `pageInfo` object encapsulates paging information for the result set. `totalResults` counts at most the 50 most recent matching events, and both `totalResults` and `resultsPerPage` include removed events and events from blocked users that are omitted from `items`.
     */
    pageInfo?: Schema$PageInfo;
    tokenPagination?: Schema$TokenPagination;
    visitorId?: string | null;
  }
  export interface Schema$SuperChatEventSnippet {
    /**
     * The purchase amount, in micros of the purchase currency. For example, if the purchase amount is one dollar, the `snippet.amountMicros` property value is `1000000`.
     */
    amountMicros?: string | null;
    /**
     * The YouTube channel ID that identifies the channel that broadcast the live stream associated with the Super Chat event.
     */
    channelId?: string | null;
    /**
     * The text content of the supporter's comment. This property is omitted for Super Sticker events.
     */
    commentText?: string | null;
    /**
     * The date and time when the event occurred.
     */
    createdAt?: string | null;
    /**
     * The currency in which the purchase was made. The value is an [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) currency code.
     */
    currency?: string | null;
    /**
     * A string, such as `$1.00`, that displays the purchase amount and currency. The string is rendered using the conventions for the language specified by the [`hl`](https://developers.google.com/youtube/data/reference/rest/v3/superChatEvents/list#body.QUERY_PARAMETERS.hl) request parameter. By default, display strings use English (`en-US`) formatting (for example, `$1.00` rather than `1,00 $`).
     */
    displayString?: string | null;
    /**
     * Indicates whether the resource represents a Super Sticker, which is a Super Chat purchase with an associated sticker image. This property is set to `true` for Super Sticker events and omitted for Super Chat events; treat a missing value as `false`. When `true`, `snippet.superStickerMetadata` contains metadata describing the Super Sticker.
     */
    isSuperStickerEvent?: boolean | null;
    /**
     * The tier for the paid message, based on the purchase amount. In a [`liveChatMessage`](https://developers.google.com/youtube/data/reference/rest/v3/liveChatMessages) resource, this value appears in `snippet.superChatDetails.tier` (for Super Chats) or `snippet.superStickerDetails.tier` (for Super Stickers). The tier determines the highlight color in live chat, the maximum message length, and how long the message stays pinned in the ticker. For tier details, see the [YouTube Help Center](https://support.google.com/youtube/answer/9178268).
     */
    messageType?: number | null;
    /**
     * Metadata about the Super Sticker. This object is only returned when `snippet.isSuperStickerEvent` is `true`.
     */
    superStickerMetadata?: Schema$SuperStickerMetadata;
    /**
     * Details about the supporter's channel. In `superChatEvent` resources, `channelUrl` is returned as a relative path (for example, `/channel/`).
     */
    supporterDetails?: Schema$ChannelProfileDetails;
  }
  export interface Schema$SuperStickerMetadata {
    /**
     * Internationalized alt text that describes the sticker image and any animation associated with it. The `altTextLanguage` field identifies the language of this text. Set the `hl` request parameter to retrieve the text in a specific language.
     */
    altText?: string | null;
    /**
     * Specifies the localization language in which `altText` is returned. The value is derived from the `hl` request parameter.
     */
    altTextLanguage?: string | null;
    /**
     * Unique identifier of the Super Sticker. This is a shorter form of `altText` that includes the pack name and a recognizable characteristic of the sticker. The sticker image is displayed in YouTube live chat, and the image URL isn't available through the API. For reference, see the [Super Sticker ID to URL mapping CSV](https://youtube.googleapis.com/super_stickers/sticker_ids_to_urls.csv).
     */
    stickerId?: string | null;
  }
  export interface Schema$TestItem {
    /**
     * Etag for the resource. See https://en.wikipedia.org/wiki/HTTP_ETag.
     */
    etag?: string | null;
    featuredPart?: boolean | null;
    gaia?: string | null;
    id?: string | null;
    snippet?: Schema$TestItemTestItemSnippet;
  }
  export interface Schema$TestItemTestItemSnippet {}
  /**
   * A *third party account link* resource represents a link between a YouTube account or a channel and an account on a third-party service.
   */
  export interface Schema$ThirdPartyLink {
    /**
     * Etag of this resource
     */
    etag?: string | null;
    /**
     * Identifies what kind of resource this is. Value: the fixed string "youtube#thirdPartyLink".
     */
    kind?: string | null;
    /**
     * The linking_token identifies a YouTube account and channel with which the third party account is linked.
     */
    linkingToken?: string | null;
    /**
     * The snippet object contains basic details about the third- party account link.
     */
    snippet?: Schema$ThirdPartyLinkSnippet;
    /**
     * The status object contains information about the status of the link.
     */
    status?: Schema$ThirdPartyLinkStatus;
  }
  export interface Schema$ThirdPartyLinkListResponse {
    /**
     * Etag of this resource.
     */
    etag?: string | null;
    items?: Schema$ThirdPartyLink[];
    /**
     * Identifies what kind of resource this is. Value: the fixed string "youtube#thirdPartyLinkListResponse".
     */
    kind?: string | null;
  }
  /**
   * Basic information about a third party account link, including its type and type-specific information.
   */
  export interface Schema$ThirdPartyLinkSnippet {
    /**
     * Information specific to a link between a channel and an affiliate program of a partner.
     */
    channelToAffiliateProgramLink?: Schema$ChannelToAffiliateProgramLinkDetails;
    /**
     * Information specific to a link between a channel and a store on a merchandising platform.
     */
    channelToStoreLink?: Schema$ChannelToStoreLinkDetails;
    /**
     * Type of the link named after the entities that are being linked.
     */
    type?: string | null;
  }
  /**
   * The third-party link status object contains information about the status of the link.
   */
  export interface Schema$ThirdPartyLinkStatus {
    linkStatus?: string | null;
  }
  /**
   * A thumbnail image representing a YouTube resource.
   */
  export interface Schema$Thumbnail {
    /**
     * The thumbnail image's height in pixels.
     */
    height?: number | null;
    /**
     * The thumbnail image's URL.
     */
    url?: string | null;
    /**
     * The thumbnail image's width in pixels.
     */
    width?: number | null;
  }
  /**
   * Identifies different thumbnail image sizes associated with a YouTube resource. * A resource's `snippet.thumbnails` property contains the thumbnail images available for that resource, keyed by image size (`default`, `medium`, `high`, and so on). * Different resource types support different thumbnail sizes and define different dimensions for the same size name. For example, the `default` thumbnail is 120px wide and 90px tall for a video resource, and 88px wide and 88px tall for a channel resource. * Resources of the same type can expose different thumbnail sizes depending on the resolution of the original image or video. For example, higher resolution videos or custom thumbnails can support `standard`, `maxres`, `fhd`, `qhd`, or `uhd` images. * Each thumbnail object has `width` and `height` properties, though these dimensions might not be returned for every resource (for example, channel search results return only `url`). * If an uploaded thumbnail image doesn't match the required dimensions, YouTube resizes it without changing its aspect ratio. For standard videos, the image isn't cropped and might include black bars to fill the frame. For YouTube Shorts, custom thumbnail images are center-cropped to a 9:16 portrait aspect ratio (up to 2160px wide and 3840px tall).
   */
  export interface Schema$ThumbnailDetails {
    /**
     * The default thumbnail image. For a video (or a resource that refers to a video, such as a playlist item or search result), this image is 120px wide and 90px tall. For a channel, this image is 88px wide and 88px tall.
     */
    default?: Schema$Thumbnail;
    /**
     * The full high definition (1080p) version of the thumbnail image. This image size is available for some non-Shorts videos; YouTube generates at most one of `fhd`, `qhd`, or `uhd` based on the highest resolution the source image supports. This image is 1920px wide and 1080px tall.
     */
    fhd?: Schema$Thumbnail;
    /**
     * A high resolution version of the thumbnail image. For a video (or a resource that refers to a video), this image is 480px wide and 360px tall. For a channel, this image is 800px wide and 800px tall.
     */
    high?: Schema$Thumbnail;
    /**
     * A high resolution (720p) version of the thumbnail image. This image size is available for some videos and other resources that refer to videos, such as playlist items or search results. This image is 1280px wide and 720px tall.
     */
    maxres?: Schema$Thumbnail;
    /**
     * A higher resolution version of the thumbnail image. For a video (or a resource that refers to a video), this image is 320px wide and 180px tall. For a channel, this image is 240px wide and 240px tall.
     */
    medium?: Schema$Thumbnail;
    /**
     * The quad high definition (1440p / 2K) version of the thumbnail image. This image size is available for some non-Shorts videos; YouTube generates at most one of `fhd`, `qhd`, or `uhd` based on the highest resolution the source image supports. This image is 2560px wide and 1440px tall.
     */
    qhd?: Schema$Thumbnail;
    /**
     * The Shorts aspect ratio (9:16) version of the thumbnail image. This image size is available for YouTube Shorts that have a custom thumbnail set. Its dimensions depend on the uploaded image, up to 2160px wide and 3840px tall.
     */
    shortsAspectRatio?: Schema$Thumbnail;
    /**
     * A higher resolution version of the thumbnail image than the `high` resolution image. This image size is available for some videos and other resources that refer to videos, such as playlist items or search results. This image is 640px wide and 480px tall.
     */
    standard?: Schema$Thumbnail;
    /**
     * The ultra-high resolution (4K) version of the thumbnail image. This image size is available for some non-Shorts videos; YouTube generates at most one of `fhd`, `qhd`, or `uhd` based on the highest resolution the source image supports. This image is 3840px wide and 2160px tall.
     */
    uhd?: Schema$Thumbnail;
  }
  export interface Schema$ThumbnailSetResponse {
    /**
     * Etag of this resource.
     */
    etag?: string | null;
    /**
     * Serialized EventId of the request which produced this response.
     */
    eventId?: string | null;
    /**
     * A list of thumbnails.
     */
    items?: Schema$ThumbnailDetails[];
    /**
     * Identifies what kind of resource this is. Value: the fixed string `"youtube#thumbnailSetResponse"`.
     */
    kind?: string | null;
    /**
     * The visitorId identifies the visitor.
     */
    visitorId?: string | null;
  }
  /**
   * Stub token pagination template to suppress results.
   */
  export interface Schema$TokenPagination {}
  /**
   * A `video` resource represents a YouTube video.
   */
  export interface Schema$Video {
    /**
     * Age restriction details related to a video. This data can only be retrieved by the video owner.
     */
    ageGating?: Schema$VideoAgeGating;
    /**
     * The `brandPartner` object contains details about the brand partner linked to the video for Creator Initiated Brand Partner Access (CI BPA). Linking a brand partner automatically sets `paidProductPlacementDetails.hasPaidProductPlacement` to `true`.
     */
    brandPartner?: Schema$BrandPartner;
    /**
     * The `contentDetails` object contains information about the video content, including the length of the video and an indication of whether captions are available for the video.
     */
    contentDetails?: Schema$VideoContentDetails;
    /**
     * Etag of this resource.
     */
    etag?: string | null;
    /**
     * The `fileDetails` object encapsulates information about the video file that was uploaded to YouTube, including the file's resolution, duration, audio and video codecs, stream bitrates, and more. This data can only be retrieved by the video owner. Full file details are returned only when `processingDetails.fileDetailsAvailability` is `available` (basic fields such as `fileName` and `fileSize` can still appear from upload metadata).
     */
    fileDetails?: Schema$VideoFileDetails;
    /**
     * The ID that YouTube uses to uniquely identify the video.
     */
    id?: string | null;
    /**
     * Identifies what kind of resource this is. Value: the fixed string `"youtube#video"`.
     */
    kind?: string | null;
    /**
     * The `liveStreamingDetails` object contains metadata about a live video broadcast. The object is only present in a `video` resource if the video is an upcoming, live, or completed live broadcast.
     */
    liveStreamingDetails?: Schema$VideoLiveStreamingDetails;
    /**
     * The `localizations` object contains localized versions of the basic details about the video, such as its title and description. Each key is a [BCP-47](https://tools.ietf.org/html/bcp47) language code, and its value contains localized `title` and `description` properties. Setting non-empty `localizations` requires `snippet.defaultLanguage` (or an existing default language on update). On update, a non-empty `localizations` map replaces existing non-default localizations.
     */
    localizations?: {[key: string]: Schema$VideoLocalization} | null;
    /**
     * The `monetizationDetails` object encapsulates information about the monetization status of the video.
     */
    monetizationDetails?: Schema$VideoMonetizationDetails;
    /**
     * The `paidProductPlacementDetails` object contains information about paid product placement in the video.
     */
    paidProductPlacementDetails?: Schema$VideoPaidProductPlacementDetails;
    /**
     * The `player` object contains information that you would use to play the video in an embedded player.
     */
    player?: Schema$VideoPlayer;
    /**
     * The `processingDetails` object encapsulates information about YouTube's progress in processing the uploaded video file. The properties in the object identify the processing status and an estimate of the time remaining until YouTube finishes processing the video. This part also indicates whether different types of data or content, such as file details or thumbnail images, are available for the video. The `processingProgress` object is designed to be polled so that the video uploader can track the progress that YouTube has made in processing the uploaded video file. This data can only be retrieved by the video owner.
     */
    processingDetails?: Schema$VideoProcessingDetails;
    /**
     * Deprecated: This part is never populated. The `projectDetails` object contains information about the project specific video metadata.
     */
    projectDetails?: Schema$VideoProjectDetails;
    /**
     * The `recordingDetails` object encapsulates information about the location, date, and address where the video was recorded.
     */
    recordingDetails?: Schema$VideoRecordingDetails;
    /**
     * The `snippet` object contains basic details about the video, such as its title, description, and category.
     */
    snippet?: Schema$VideoSnippet;
    /**
     * The `statistics` object contains statistics about the video.
     */
    statistics?: Schema$VideoStatistics;
    /**
     * The `status` object contains information about the video's uploading, processing, and privacy statuses.
     */
    status?: Schema$VideoStatus;
    /**
     * The `suggestions` object encapsulates suggestions that identify opportunities to improve the video quality or the metadata for the uploaded video. This data can only be retrieved by the video owner. The `suggestions` object is returned when processing issues, tag suggestions, or editor suggestions are available (`processingDetails.processingIssuesAvailability`, `processingDetails.tagSuggestionsAvailability`, or `processingDetails.editorSuggestionsAvailability` is `available`).
     */
    suggestions?: Schema$VideoSuggestions;
    /**
     * The `topicDetails` object encapsulates information about topics associated with the video.
     */
    topicDetails?: Schema$VideoTopicDetails;
  }
  export interface Schema$VideoAbuseReport {
    /**
     * Additional comments regarding the abuse report.
     */
    comments?: string | null;
    /**
     * Identifies a language spoken by the reporter (for example, `en-US`) or the language in which the content was viewed.
     */
    language?: string | null;
    /**
     * Required. The high-level, or primary, reason that the content is abusive. The value is an abuse report reason ID from the `id` property of a resource returned by [`videoAbuseReportReasons.list`](https://developers.google.com/youtube/data/reference/rest/v3/videoAbuseReportReasons/list).
     */
    reasonId?: string | null;
    /**
     * The specific, or secondary, reason that this content is abusive (if available). The value is a `snippet.secondaryReasons[].id` value returned by [`videoAbuseReportReasons.list`](https://developers.google.com/youtube/data/reference/rest/v3/videoAbuseReportReasons/list) that is a valid secondary reason for the primary reason.
     */
    secondaryReasonId?: string | null;
    /**
     * Required. The ID that YouTube uses to uniquely identify the video being reported for containing abusive content.
     */
    videoId?: string | null;
  }
  /**
   * A `videoAbuseReportReason` resource contains information about a reason that a video can be reported for containing abusive content. When your application calls the [`videos.reportAbuse`](https://developers.google.com/youtube/data/reference/rest/v3/videos/reportAbuse) method to report an abusive video, the request uses the information from a `videoAbuseReportReason` resource to identify the reason that the video is being reported.
   */
  export interface Schema$VideoAbuseReportReason {
    /**
     * Etag of this resource.
     */
    etag?: string | null;
    /**
     * The ID that YouTube uses to identify the reason. When calling the [`videos.reportAbuse`](https://developers.google.com/youtube/data/reference/rest/v3/videos/reportAbuse) method, use this value to set the `reasonId` property.
     */
    id?: string | null;
    /**
     * Identifies what kind of resource this is. Value: the fixed string `"youtube#videoAbuseReportReason"`.
     */
    kind?: string | null;
    /**
     * The `snippet` object contains basic details about the abuse report reason.
     */
    snippet?: Schema$VideoAbuseReportReasonSnippet;
  }
  export interface Schema$VideoAbuseReportReasonListResponse {
    /**
     * Etag of this resource.
     */
    etag?: string | null;
    /**
     * Serialized EventId of the request which produced this response.
     */
    eventId?: string | null;
    /**
     * A list of `videoAbuseReportReason` resources that identify valid reasons for reporting abusive videos with the [`videos.reportAbuse`](https://developers.google.com/youtube/data/reference/rest/v3/videos/reportAbuse) method.
     */
    items?: Schema$VideoAbuseReportReason[];
    /**
     * Identifies what kind of resource this is. Value: the fixed string `"youtube#videoAbuseReportReasonListResponse"`.
     */
    kind?: string | null;
    /**
     * The `visitorId` identifies the visitor.
     */
    visitorId?: string | null;
  }
  /**
   * Basic details about an abuse report reason.
   */
  export interface Schema$VideoAbuseReportReasonSnippet {
    /**
     * The localized label belonging to this abuse report reason.
     */
    label?: string | null;
    /**
     * The secondary reasons associated with this reason, if any are available. (There might be 0 or more.)
     */
    secondaryReasons?: Schema$VideoAbuseReportSecondaryReason[];
  }
  export interface Schema$VideoAbuseReportSecondaryReason {
    /**
     * The ID that YouTube uses to identify the secondary reason. When calling the [`videos.reportAbuse`](https://developers.google.com/youtube/data/reference/rest/v3/videos/reportAbuse) method, use this value to set the `secondaryReasonId` property.
     */
    id?: string | null;
    /**
     * The localized label for this abuse report secondary reason.
     */
    label?: string | null;
  }
  export interface Schema$VideoAgeGating {
    /**
     * Indicates whether or not the video has alcoholic beverage content. Only users of legal purchasing age in a particular country, as identified by ICAP, can view the content.
     */
    alcoholContent?: boolean | null;
    /**
     * Age-restricted trailers. For redband trailers and adult-rated video-games. Only users aged 18+ can view the content. The the field is true the content is restricted to viewers aged 18+. Otherwise The field won't be present.
     */
    restricted?: boolean | null;
    /**
     * Video game rating, if any.
     */
    videoGameRating?: string | null;
  }
  /**
   * A `videoCategory` resource identifies a category that has been or could be associated with uploaded videos.
   */
  export interface Schema$VideoCategory {
    /**
     * Etag of this resource.
     */
    etag?: string | null;
    /**
     * The ID that YouTube uses to uniquely identify the video category.
     */
    id?: string | null;
    /**
     * Identifies what kind of resource this is. Value: the fixed string `"youtube#videoCategory"`.
     */
    kind?: string | null;
    /**
     * The `snippet` object contains basic details about the video category, including its title.
     */
    snippet?: Schema$VideoCategorySnippet;
  }
  export interface Schema$VideoCategoryListResponse {
    /**
     * Etag of this resource.
     */
    etag?: string | null;
    /**
     * Serialized EventId of the request which produced this response.
     */
    eventId?: string | null;
    /**
     * A list of video categories that can be associated with YouTube videos.
     */
    items?: Schema$VideoCategory[];
    /**
     * Identifies what kind of resource this is. Value: the fixed string `"youtube#videoCategoryListResponse"`.
     */
    kind?: string | null;
    /**
     * The token that can be used as the value of the pageToken parameter to retrieve the next page in the result set.
     */
    nextPageToken?: string | null;
    /**
     * General pagination information.
     */
    pageInfo?: Schema$PageInfo;
    /**
     * The token that can be used as the value of the pageToken parameter to retrieve the previous page in the result set.
     */
    prevPageToken?: string | null;
    tokenPagination?: Schema$TokenPagination;
    /**
     * The visitorId identifies the visitor.
     */
    visitorId?: string | null;
  }
  /**
   * Basic details about a video category, such as its localized title.
   */
  export interface Schema$VideoCategorySnippet {
    /**
     * Indicates whether videos can be associated with the category.
     */
    assignable?: boolean | null;
    /**
     * The YouTube channel that created the video category. Value: the fixed string `"UCBR8-60-B28hp2BmDPdntcQ"`.
     */
    channelId?: string | null;
    /**
     * The video category's title.
     */
    title?: string | null;
  }
  /**
   * Details about the content of a YouTube Video.
   */
  export interface Schema$VideoContentDetails {
    /**
     * Indicates whether captions are available for the video.
     */
    caption?: string | null;
    /**
     * Specifies the ratings that the video received under various rating schemes.
     */
    contentRating?: Schema$ContentRating;
    /**
     * The `countryRestriction` object contains information about the countries where a video is (or is not) viewable.
     */
    countryRestriction?: Schema$AccessPolicy;
    /**
     * Indicates whether the video is available in high definition (`hd`) or only in standard definition (`sd`).
     */
    definition?: string | null;
    /**
     * Indicates whether the video is available in 3D or in 2D. Valid values are `2d` and `3d`.
     */
    dimension?: string | null;
    /**
     * The length of the video. The value is an [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601#Durations) duration. For a video at least one minute long and less than one hour long, the duration is formatted as `PT#M#S` (`PT` indicates a period of time, and `M` and `S` specify minutes and seconds; for example, `PT15M51S`). For videos at least one hour long, the format is `PT#H#M#S`. For videos at least one day long, the format is `P#DT#H#M#S` (or `P#D` for exact whole days). Live broadcasts with zero duration return `P0D`, and upcoming or active live premieres omit this property. The returned duration might differ slightly (for example, by 1 second) from the actual playback duration due to transcoding and encoding differences.
     */
    duration?: string | null;
    /**
     * Indicates whether the video uploader has provided a custom thumbnail image for the video. This property is only visible to the video uploader.
     */
    hasCustomThumbnail?: boolean | null;
    /**
     * Indicates whether the video represents licensed content, meaning that the content was uploaded to a channel linked to a YouTube content partner and then claimed by that partner.
     */
    licensedContent?: boolean | null;
    /**
     * Specifies the projection format of the video.
     */
    projection?: string | null;
    /**
     * The `regionRestriction` object contains information about the countries where a video is (or is not) viewable. The object contains either `contentDetails.regionRestriction.allowed` or `contentDetails.regionRestriction.blocked`.
     */
    regionRestriction?: Schema$VideoContentDetailsRegionRestriction;
  }
  /**
   * Region restriction of the video.
   */
  export interface Schema$VideoContentDetailsRegionRestriction {
    /**
     * A list of region codes that identify countries where the video is viewable. If this property is present and a country is not listed in its value, then the video is blocked from appearing in that country. If this property is present and contains an empty list, the video is blocked in all countries.
     */
    allowed?: string[] | null;
    /**
     * A list of region codes that identify countries where the video is blocked. If this property is present and a country is not listed in its value, then the video is viewable in that country. If this property is present and contains an empty list, the video is viewable in all countries.
     */
    blocked?: string[] | null;
  }
  /**
   * Describes original video file properties, including technical details about audio and video streams, but also metadata information like content length, digitization time, or geotagging information.
   */
  export interface Schema$VideoFileDetails {
    /**
     * A list of audio streams contained in the uploaded video file. Each item in the list contains detailed metadata about an audio stream.
     */
    audioStreams?: Schema$VideoFileDetailsAudioStream[];
    /**
     * The uploaded video file's combined (video and audio) bitrate in bits per second.
     */
    bitrateBps?: string | null;
    /**
     * The uploaded video file's container format.
     */
    container?: string | null;
    /**
     * The date and time when the uploaded video file was created. The value is specified in [ISO 8601](https://www.w3.org/TR/NOTE-datetime) format. The following ISO 8601 formats are supported: * Date only: `YYYY-MM-DD` * Naive time: `YYYY-MM-DDTHH:MM:SS` * Time with timezone: `YYYY-MM-DDTHH:MM:SS+HH:MM`
     */
    creationTime?: string | null;
    /**
     * The length of the uploaded video in milliseconds.
     */
    durationMs?: string | null;
    /**
     * The uploaded file's name. This field is present whether a video file or another type of file was uploaded.
     */
    fileName?: string | null;
    /**
     * The uploaded file's size in bytes. This field is present whether a video file or another type of file was uploaded.
     */
    fileSize?: string | null;
    /**
     * The uploaded file's type as detected by YouTube's video processing engine. YouTube only processes video files, though this field is present whether a video file or another type of file was uploaded.
     */
    fileType?: string | null;
    /**
     * A list of video streams contained in the uploaded video file. Each item in the list contains detailed metadata about a video stream.
     */
    videoStreams?: Schema$VideoFileDetailsVideoStream[];
  }
  /**
   * Information about an audio stream.
   */
  export interface Schema$VideoFileDetailsAudioStream {
    /**
     * The audio stream's bitrate, in bits per second.
     */
    bitrateBps?: string | null;
    /**
     * The number of audio channels that the stream contains.
     */
    channelCount?: number | null;
    /**
     * The audio codec that the stream uses.
     */
    codec?: string | null;
    /**
     * A value that uniquely identifies an audio vendor. Typically, the value is a four-letter vendor code.
     */
    vendor?: string | null;
  }
  /**
   * Information about a video stream.
   */
  export interface Schema$VideoFileDetailsVideoStream {
    /**
     * The video content's display aspect ratio, which specifies the aspect ratio in which the video should be displayed.
     */
    aspectRatio?: number | null;
    /**
     * The video stream's bitrate, in bits per second.
     */
    bitrateBps?: string | null;
    /**
     * The video codec that the stream uses.
     */
    codec?: string | null;
    /**
     * The video stream's frame rate, in frames per second.
     */
    frameRateFps?: number | null;
    /**
     * The encoded video content's height in pixels.
     */
    heightPixels?: number | null;
    /**
     * The amount that YouTube needs to rotate the original source content to properly display the video.
     */
    rotation?: string | null;
    /**
     * A value that uniquely identifies a video vendor. Typically, the value is a four-letter vendor code.
     */
    vendor?: string | null;
    /**
     * The encoded video content's width in pixels. You can calculate the video's encoding aspect ratio as `widthPixels` / `heightPixels`.
     */
    widthPixels?: number | null;
  }
  export interface Schema$VideoGetRatingResponse {
    /**
     * Etag of this resource.
     */
    etag?: string | null;
    /**
     * Serialized EventId of the request which produced this response.
     */
    eventId?: string | null;
    /**
     * A list of ratings that match the request criteria.
     */
    items?: Schema$VideoRating[];
    /**
     * Identifies what kind of resource this is. Value: the fixed string `"youtube#videoGetRatingResponse"`.
     */
    kind?: string | null;
    /**
     * The visitorId identifies the visitor.
     */
    visitorId?: string | null;
  }
  export interface Schema$VideoListResponse {
    /**
     * Etag of this resource.
     */
    etag?: string | null;
    /**
     * Serialized EventId of the request which produced this response.
     */
    eventId?: string | null;
    /**
     * A list of videos that match the request criteria.
     */
    items?: Schema$Video[];
    /**
     * Identifies what kind of resource this is. Value: the fixed string `"youtube#videoListResponse"`.
     */
    kind?: string | null;
    /**
     * The token that can be used as the value of `pageToken` to retrieve the next page in the result set.
     */
    nextPageToken?: string | null;
    /**
     * General pagination information.
     */
    pageInfo?: Schema$PageInfo;
    /**
     * The token that can be used as the value of `pageToken` to retrieve the previous page in the result set.
     */
    prevPageToken?: string | null;
    tokenPagination?: Schema$TokenPagination;
    /**
     * The visitorId identifies the visitor.
     */
    visitorId?: string | null;
  }
  /**
   * Details about the live streaming metadata.
   */
  export interface Schema$VideoLiveStreamingDetails {
    /**
     * The ID of the active live chat attached to this video. This field is populated only if the video is an active live broadcast with live chat enabled. Once the broadcast transitions to complete, this field is removed and the live chat closes. For persistent broadcasts, the live chat ID is no longer tied to this video, and instead moves to the new video displayed on the persistent page.
     */
    activeLiveChatId?: string | null;
    /**
     * The time that the broadcast actually ended. This value will not be available until the broadcast is over.
     */
    actualEndTime?: string | null;
    /**
     * The time that the broadcast actually started. This value will not be available until the broadcast begins.
     */
    actualStartTime?: string | null;
    /**
     * The number of viewers watching the broadcast at the time of the request. This count includes co-viewers when multiple people watch together on a television screen. The property and its value are present if the broadcast has active viewers and the broadcast owner hasn't hidden the viewcount for the video. YouTube stops tracking concurrent viewers when a broadcast ends, so this property isn't present for archived videos of completed broadcasts. The concurrent viewer counts that the YouTube Data API returns might differ from the processed, despammed concurrent viewer counts available through YouTube Analytics. Learn more about live streaming metrics in the [YouTube Help Center](https://support.google.com/youtube/answer/2853833).
     */
    concurrentViewers?: string | null;
    /**
     * The time that the broadcast is scheduled to end. If the value is empty or the property is not present, then the broadcast is scheduled to continue indefinitely.
     */
    scheduledEndTime?: string | null;
    /**
     * The time that the broadcast is scheduled to begin.
     */
    scheduledStartTime?: string | null;
  }
  /**
   * Localized versions of certain video properties (such as title).
   */
  export interface Schema$VideoLocalization {
    /**
     * Localized version of the video's description.
     */
    description?: string | null;
    /**
     * Localized version of the video's title.
     */
    title?: string | null;
  }
  /**
   * Details about monetization of a YouTube Video.
   */
  export interface Schema$VideoMonetizationDetails {
    /**
     * The value of access indicates whether the video can be monetized or not.
     */
    access?: Schema$AccessPolicy;
  }
  /**
   * Details about paid content, such as paid product placement, sponsorships, or endorsement, contained in a YouTube video and a method to inform viewers of paid promotion.
   */
  export interface Schema$VideoPaidProductPlacementDetails {
    /**
     * Set to `true` if the content uses paid product placement. Set to `false` if the content doesn't use paid product placement. Omitting the `paidProductPlacementDetails` object leaves the declaration unset on `videos.insert` and unchanged on `videos.update`; sending `paidProductPlacementDetails` without this property sets the declaration to `false`. Linking a `brandPartner` on insert or update automatically sets this property to `true`.
     */
    hasPaidProductPlacement?: boolean | null;
  }
  /**
   * Player to be used for a video playback.
   */
  export interface Schema$VideoPlayer {
    /**
     * The height of the embedded player returned in `player.embedHtml`. Returned only if the request specifies [`maxHeight`](https://developers.google.com/youtube/data/reference/rest/v3/videos/list#body.QUERY_PARAMETERS.max_height) or [`maxWidth`](https://developers.google.com/youtube/data/reference/rest/v3/videos/list#body.QUERY_PARAMETERS.max_width) in [`videos.list`](https://developers.google.com/youtube/data/reference/rest/v3/videos/list) and the video's aspect ratio is known.
     */
    embedHeight?: string | null;
    /**
     * An `` tag that embeds a player that plays the video. * If the request specifies [`maxHeight`](https://developers.google.com/youtube/data/reference/rest/v3/videos/list#body.QUERY_PARAMETERS.max_height) or [`maxWidth`](https://developers.google.com/youtube/data/reference/rest/v3/videos/list#body.QUERY_PARAMETERS.max_width) in [`videos.list`](https://developers.google.com/youtube/data/reference/rest/v3/videos/list), the embedded player scales proportionally to fit within those dimensions. * If the video's aspect ratio is unknown, the embedded player defaults to a 4:3 format.
     */
    embedHtml?: string | null;
    /**
     * The width of the embedded player returned in `player.embedHtml`. Returned only if the request specifies [`maxHeight`](https://developers.google.com/youtube/data/reference/rest/v3/videos/list#body.QUERY_PARAMETERS.max_height) or [`maxWidth`](https://developers.google.com/youtube/data/reference/rest/v3/videos/list#body.QUERY_PARAMETERS.max_width) in [`videos.list`](https://developers.google.com/youtube/data/reference/rest/v3/videos/list) and the video's aspect ratio is known.
     */
    embedWidth?: string | null;
  }
  /**
   * Describes processing status and progress and availability of some other Video resource parts.
   */
  export interface Schema$VideoProcessingDetails {
    /**
     * Indicates whether video editing suggestions, which might improve video quality or the playback experience, are available for the video. Valid values are `available` and `inProgress` (omitted if `processingStatus` is `terminated`). You can retrieve these suggestions by requesting the `suggestions` part in your `videos.list` request.
     */
    editorSuggestionsAvailability?: string | null;
    /**
     * Indicates whether file details are available for the uploaded video. Valid values are `available` and `inProgress` (omitted if `processingStatus` is `terminated`). You can retrieve a video's file details by requesting the `fileDetails` part in your `videos.list` request.
     */
    fileDetailsAvailability?: string | null;
    /**
     * The reason that YouTube failed to process the video. This property has a value only if the `processingStatus` property's value is `failed`.
     */
    processingFailureReason?: string | null;
    /**
     * Indicates whether the video processing engine has generated suggestions that might improve YouTube's ability to process the video, warnings that explain video processing problems, or errors that cause video processing problems. Valid values are `available` and `inProgress` (omitted if `processingStatus` is `terminated`). You can retrieve these suggestions by requesting the `suggestions` part in your `videos.list` request.
     */
    processingIssuesAvailability?: string | null;
    /**
     * The `processingProgress` object contains information about the progress YouTube has made in processing the video. The values are relevant only if the video's processing status is `processing`.
     */
    processingProgress?: Schema$VideoProcessingDetailsProcessingProgress;
    /**
     * The video's processing status. This value indicates whether YouTube was able to process the video or if the video is still being processed.
     */
    processingStatus?: string | null;
    /**
     * Indicates whether keyword (tag) suggestions are available for the video. Valid values are `available` and `inProgress` (omitted if `processingStatus` is `terminated`). Tags can be added to a video's metadata to make it easier for other users to find the video. You can retrieve these suggestions by requesting the `suggestions` part in your `videos.list` request.
     */
    tagSuggestionsAvailability?: string | null;
    /**
     * Indicates whether thumbnail images have been generated for the video. Valid values are `available`, `inProgress`, and `notAvailable`.
     */
    thumbnailsAvailability?: string | null;
  }
  /**
   * Video processing progress and completion time estimate.
   */
  export interface Schema$VideoProcessingDetailsProcessingProgress {
    /**
     * The number of parts of the video that YouTube has already processed. You can estimate the percentage of the video that YouTube has already processed by calculating `100 * partsProcessed / partsTotal`. Since the estimated number of parts could increase without a corresponding increase in the number of parts that have already been processed, the calculated progress could periodically decrease while YouTube processes a video.
     */
    partsProcessed?: string | null;
    /**
     * An estimate of the total number of parts that need to be processed for the video. The number may be updated with more precise estimates while YouTube processes the video.
     */
    partsTotal?: string | null;
    /**
     * An estimate of the amount of time, in milliseconds, that YouTube needs to finish processing the video.
     */
    timeLeftMs?: string | null;
  }
  /**
   * DEPRECATED. b/157517979: This part was never populated after it was added. However, it sees non-zero traffic because there is generated client code in the wild that refers to it [1]. We keep this field and do NOT remove it because otherwise V3 would return an error when this part gets requested [2]. [1] https://developers.google.com/resources/api-libraries/documentation/youtube/v3/csharp/latest/classGoogle_1_1Apis_1_1YouTube_1_1v3_1_1Data_1_1VideoProjectDetails.html [2] http://google3/video/youtube/src/python/servers/data_api/common.py?l=1565-1569&rcl=344141677
   */
  export interface Schema$VideoProjectDetails {}
  /**
   * Basic details about rating of a video.
   */
  export interface Schema$VideoRating {
    /**
     * The rating that the authorized user gave to the video. A value of `none` indicates the user hasn't rated the video or removed a previous rating.
     */
    rating?: string | null;
    /**
     * The ID that YouTube uses to uniquely identify the video.
     */
    videoId?: string | null;
  }
  /**
   * Recording information associated with the video.
   */
  export interface Schema$VideoRecordingDetails {
    /**
     * Deprecated: Effective June 1, 2017 (`latitude` and `longitude`) and July 9, 2018 (`altitude`). See the [June 1, 2017](https://developers.google.com/youtube/data/revision_history#release_notes_06_01_2017) and [July 9, 2018](https://developers.google.com/youtube/data/revision_history#release_notes_07_09_2018) deprecation announcements for details. This field is cleared on `videos.insert` and `videos.update` requests, though legacy coordinates (with `altitude` set to `0`) can still appear in `videos.list` responses. The geolocation information associated with the video.
     */
    location?: Schema$GeoPoint;
    /**
     * Deprecated: Effective June 1, 2017. See the [deprecation announcement](https://developers.google.com/youtube/data/revision_history#release_notes_06_01_2017) for details. This field is cleared on `videos.insert` and `videos.update` requests, though legacy values can still appear in `videos.list` responses. The text description of the location where the video was recorded.
     */
    locationDescription?: string | null;
    /**
     * The date and time when the video was recorded.
     */
    recordingDate?: string | null;
  }
  /**
   * Basic details about a video, including title, description, uploader, thumbnails and category.
   */
  export interface Schema$VideoSnippet {
    /**
     * The YouTube [video category](https://developers.google.com/youtube/data/reference/rest/v3/videoCategories/list) associated with the video. You must set a value for this property if you call [`videos.update`](https://developers.google.com/youtube/data/reference/rest/v3/videos/update) and are updating the `snippet` part of a `video` resource.
     */
    categoryId?: string | null;
    /**
     * Output only. The ID that YouTube uses to uniquely identify the channel that the video was uploaded to. This value can change over time, such as when a video is reassigned to a different channel (for example, a topic channel or artist channel).
     */
    channelId?: string | null;
    /**
     * Output only. Channel title for the channel that the video belongs to.
     */
    channelTitle?: string | null;
    /**
     * The language spoken in the video's default audio track.
     */
    defaultAudioLanguage?: string | null;
    /**
     * The language of the text in the `video` resource's `snippet.title` and `snippet.description` properties. This property is required when setting `localizations` on insert, or on update if the video doesn't already have a default language.
     */
    defaultLanguage?: string | null;
    /**
     * The video's description. The value has a maximum length of 5,000 characters and can contain any valid UTF-8 characters except `<` and `\>`. For URLs in the description to render as clickable links in YouTube UIs, the channel must meet platform-level requirements, such as channel verification or having Advanced Features enabled. You can create video chapters by including formatted timestamps (starting at `00:00`) in the description text.
     */
    description?: string | null;
    /**
     * Output only. Indicates if the video is an upcoming or active live broadcast, or `none` if the video is not an upcoming or active live broadcast. For `video` resources, valid returned values are `live`, `none`, and `upcoming` (`completed` is not returned).
     */
    liveBroadcastContent?: string | null;
    /**
     * Output only. Localized snippet selected with the `hl` parameter, containing either a localized title and description or the default-language metadata. Localized text is returned if the `videos.list` request specifies a supported `hl` value and localization is available in that language. Otherwise, default-language metadata is returned. Use the `localizations` object to add, update, or delete localized metadata.
     */
    localized?: Schema$VideoLocalization;
    /**
     * The date and time when the video was uploaded.
     */
    publishedAt?: string | null;
    /**
     * A list of keyword tags associated with the video. Tags can contain spaces. The value has a maximum total length of 500 characters, checked before filtering (each single-space separator between tags counts toward the limit, and tags containing spaces count as wrapped in quotation marks, adding 2 characters). Within the 500-character total limit, tags longer than 100 characters, single-character ASCII or Latin-1 tags, and duplicates are silently dropped without returning an error.
     */
    tags?: string[] | null;
    /**
     * Output only. A map of thumbnail images associated with the video. For each object in the map, the key is the name of the thumbnail image, and the value is an object that contains other information about the thumbnail.
     */
    thumbnails?: Schema$ThumbnailDetails;
    /**
     * The video's title. The value has a maximum length of 100 characters and can contain any valid UTF-8 characters except `<` and `\>`. You must set a value for this property if you call [`videos.update`](https://developers.google.com/youtube/data/reference/rest/v3/videos/update) and are updating the `snippet` part of a `video` resource.
     */
    title?: string | null;
  }
  /**
   * A `VideoStat` resource represents a YouTube video's stats.
   */
  export interface Schema$VideoStat {
    /**
     * Output only. The `VideoStatsContentDetails` object contains information about the video content, including the length of the video.
     */
    contentDetails?: Schema$VideoStatsContentDetails;
    /**
     * Output only. Etag of this resource.
     */
    etag?: string | null;
    /**
     * Output only. The ID that YouTube uses to uniquely identify the video.
     */
    id?: string | null;
    /**
     * Output only. Identifies what kind of resource this is. Value: the fixed string `"youtube#videoStats"`.
     */
    kind?: string | null;
    /**
     * Output only. The `VideoStatsSnippet` object contains basic details about the video, such as publish time.
     */
    snippet?: Schema$VideoStatsSnippet;
    /**
     * Output only. The `VideoStatsStatistics` object contains statistics about the video.
     */
    statistics?: Schema$VideoStatsStatistics;
  }
  /**
   * Statistics about the video, such as the number of times the video was viewed or liked.
   */
  export interface Schema$VideoStatistics {
    /**
     * The number of comments for the video.
     */
    commentCount?: string | null;
    /**
     * The number of users who have indicated that they disliked the video by giving it a negative rating. The `statistics.dislikeCount` property was made private as of December 13, 2021. This property is included in an API response only if the API request is authenticated by the video owner. See the [revision history](https://developers.google.com/youtube/data/revision_history#release_notes_12_15_2021) for details.
     */
    dislikeCount?: string | null;
    /**
     * Deprecated: Effective August 28, 2015, the property value is always `0`.
     */
    favoriteCount?: string | null;
    /**
     * The number of users who have indicated that they liked the video by giving it a positive rating.
     */
    likeCount?: string | null;
    /**
     * The number of times the video has been viewed. For all video formats (long-form, Live, and Shorts), `viewCount` counts views the moment a video begins to play (includes autoplay, hold the pointer over, and click/tap to play). For all video formats (long-form, Live, and Shorts), `viewCount` includes co-views when multiple people watch together on a television screen.
     */
    viewCount?: string | null;
  }
  /**
   * Details about the content of a YouTube video. This is a subset of the information in VideoContentDetails.
   */
  export interface Schema$VideoStatsContentDetails {
    /**
     * Output only. The length of the video.
     */
    duration?: string | null;
  }
  /**
   * Basic details about a video. This is a subset of the information in VideoSnippet.
   */
  export interface Schema$VideoStatsSnippet {
    /**
     * Output only. The date and time that the video was published (or uploaded, if never published).
     */
    publishTime?: string | null;
  }
  /**
   * Statistics about the video, such as the number of times the video was viewed or liked.
   */
  export interface Schema$VideoStatsStatistics {
    /**
     * Output only. The number of comments for the video.
     */
    commentCount?: string | null;
    /**
     * Output only. The number of users who have indicated that they liked the video by giving it a positive rating.
     */
    likeCount?: string | null;
    /**
     * Output only. The number of times the video has been viewed. For all video formats (long-form, Live, and Shorts), `viewCount` includes co-views when multiple people watch together on a television screen.
     */
    viewCount?: string | null;
  }
  /**
   * Basic details about a video's upload, processing, and privacy statuses.
   */
  export interface Schema$VideoStatus {
    /**
     * In a [`videos.insert`](https://developers.google.com/youtube/data/reference/rest/v3/videos/insert) or [`videos.update`](https://developers.google.com/youtube/data/reference/rest/v3/videos/update) request, allows the channel owner to disclose that a video contains realistic **Altered or Synthetic** (A/S) content (echoed in write responses, not returned by [`videos.list`](https://developers.google.com/youtube/data/reference/rest/v3/videos/list)). Learn more about [YouTube policies related to A/S content](https://blog.youtube/inside-youtube/our-approach-to-responsible-ai-innovation/). Examples of A/S content include videos that: * Make a real person appear to say or do something they didn't actually say or do * Alter footage of a real event or place * Generate a realistic-looking scene that did not actually occur
     */
    containsSyntheticMedia?: boolean | null;
    /**
     * Indicates if the video can be embedded on another website. Defaults to `true` on upload; if omitted in a `videos.update` request with `part` including `status`, resets to `false`. Even if uploader settings allow embedding, videos can still be blocked from playback in embedded players due to platform policies or third-party claims (such as Content ID).
     */
    embeddable?: boolean | null;
    /**
     * Output only. This value explains why a video failed to upload. This property is only present if the `uploadStatus` property indicates that the upload failed.
     */
    failureReason?: string | null;
    /**
     * The video's license.
     */
    license?: string | null;
    /**
     * Output only. Indicates whether the video is designated as child-directed ("made for kids"). For example, this status can reflect `selfDeclaredMadeForKids`. See the [YouTube Help Center](https://support.google.com/youtube/answer/9527654) for details on setting audience designations.
     */
    madeForKids?: boolean | null;
    /**
     * The video's privacy status. In a [`videos.insert`](https://developers.google.com/youtube/data/reference/rest/v3/videos/insert) request, if you don't specify a value for this property, the uploaded video's privacy status defaults to `public`. Videos uploaded from unverified API projects are not restricted to private viewing mode.
     */
    privacyStatus?: string | null;
    /**
     * Indicates if the extended video statistics on the watch page can be viewed by everyone. Defaults to `true` on upload; if omitted in a `videos.update` request with `part` including `status`, resets to `false`. Statistics such as view counts and ratings remain publicly visible even if this property is set to `false`.
     */
    publicStatsViewable?: boolean | null;
    /**
     * The date and time when the video is scheduled to publish. It can be set only if the privacy status of the video is private..
     */
    publishAt?: string | null;
    /**
     * Output only. This value explains why YouTube rejected an uploaded video. This property is only present if the `uploadStatus` property indicates that the upload was rejected.
     */
    rejectionReason?: string | null;
    /**
     * In a [`videos.insert`](https://developers.google.com/youtube/data/reference/rest/v3/videos/insert) or [`videos.update`](https://developers.google.com/youtube/data/reference/rest/v3/videos/update) request, allows the channel owner to designate the video as child-directed. In a [`videos.list`](https://developers.google.com/youtube/data/reference/rest/v3/videos/list) request, this property is returned only if the channel owner authorized the request.
     */
    selfDeclaredMadeForKids?: boolean | null;
    /**
     * Output only. The status of the uploaded video.
     */
    uploadStatus?: string | null;
  }
  /**
   * Specifies suggestions on how to improve video content, including encoding hints, tag suggestions, and editor suggestions.
   */
  export interface Schema$VideoSuggestions {
    /**
     * A list of video editing operations that might improve the video quality or playback experience of the uploaded video.
     */
    editorSuggestions?: string[] | null;
    /**
     * A list of errors that will prevent YouTube from successfully processing the uploaded video. These errors indicate that, regardless of the video's `processingDetails.processingStatus` value, that status will almost certainly become `failed`.
     */
    processingErrors?: string[] | null;
    /**
     * A list of suggestions that may improve YouTube's ability to process the video.
     */
    processingHints?: string[] | null;
    /**
     * A list of reasons why YouTube might have difficulty transcoding the uploaded video or that might result in an erroneous transcoding. These warnings are generated before YouTube processes the uploaded video file, and identify issues that don't necessarily indicate that video processing will fail, though they might cause problems such as sync issues, video artifacts, or a missing audio track.
     */
    processingWarnings?: string[] | null;
    /**
     * A list of keyword tags that could be added to the video's metadata to increase the likelihood that users will locate your video when searching or browsing on YouTube.
     */
    tagSuggestions?: Schema$VideoSuggestionsTagSuggestion[];
  }
  /**
   * A single tag suggestion with its relevance information.
   */
  export interface Schema$VideoSuggestionsTagSuggestion {
    /**
     * A set of category name strings (such as `MUSIC` or `GAMING`) for which the tag is relevant. You can use this information to display appropriate tag suggestions based on the video category that the video uploader associates with the video. By default, tag suggestions are relevant for all categories if there are no restricts defined for the keyword.
     */
    categoryRestricts?: string[] | null;
    /**
     * The keyword tag suggested for the video.
     */
    tag?: string | null;
  }
  /**
   * Topic information related to the video.
   */
  export interface Schema$VideoTopicDetails {
    /**
     * Deprecated: Announced November 10, 2016, and supported until November 10, 2017. The API no longer returns values for this property; use `topicDetails.topicCategories` instead.
     */
    relevantTopicIds?: string[] | null;
    /**
     * A list of Wikipedia URLs that provide a high-level description of the video's content.
     */
    topicCategories?: string[] | null;
    /**
     * Deprecated: Announced November 10, 2016; the API stopped returning values for this property after February 10, 2017. Use `topicDetails.topicCategories` instead.
     */
    topicIds?: string[] | null;
  }
  /**
   * Specifies who is allowed to train AI models on a YouTube video.
   */
  export interface Schema$VideoTrainability {
    /**
     * Etag of this resource.
     */
    etag?: string | null;
    /**
     * Identifies what kind of resource this is. Value: the fixed string `"youtube#videoTrainability"`.
     */
    kind?: string | null;
    /**
     * Specifies who is allowed to train AI models on the video. Valid values are: * A single string `"All"`, indicating that any third party can use the video for training. * A single string `"None"`, indicating that the video isn't permitted for training. The API also returns `["None"]` when a video has no third-party training setting enabled (the default), isn't found, or isn't accessible. * A list of allowed third-party company names (for example, `"Amazon"`, `"Meta"`, or `"OpenAI"`).
     */
    permitted?: string[] | null;
    /**
     * The ID of the video.
     */
    videoId?: string | null;
  }
  /**
   * Branding properties for the watch. All deprecated.
   */
  export interface Schema$WatchSettings {
    /**
     * The text color for the video watch page's branded area.
     */
    backgroundColor?: string | null;
    /**
     * An ID that uniquely identifies a playlist that displays next to the video player.
     */
    featuredPlaylistId?: string | null;
    /**
     * The background color for the video watch page's branded area.
     */
    textColor?: string | null;
  }

  export class Resource$Abusereports {
    context: APIRequestContext;
    constructor(context: APIRequestContext) {
      this.context = context;
    }

    /**
     * Inserts a new resource into this collection.
     * @example
     * ```js
     * // Before running the sample:
     * // - Enable the API at:
     * //   https://console.developers.google.com/apis/api/youtube.googleapis.com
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
     * const youtube = google.youtube('v3');
     *
     * async function main() {
     *   const auth = new google.auth.GoogleAuth({
     *     // Scopes can be specified either as an array or as a single, space-delimited string.
     *     scopes: [
     *       'https://www.googleapis.com/auth/youtube',
     *       'https://www.googleapis.com/auth/youtube.force-ssl',
     *     ],
     *   });
     *
     *   // Acquire an auth client, and bind it to all future calls
     *   const authClient = await auth.getClient();
     *   google.options({auth: authClient});
     *
     *   // Do the magic
     *   const res = await youtube.abuseReports.insert({
     *     // The *part* parameter serves two purposes in this operation. It identifies the properties that the write operation will set as well as the properties that the API response will include.
     *     part: 'placeholder-value',
     *
     *     // Request body metadata
     *     requestBody: {
     *       // request body parameters
     *       // {
     *       //   "abuseTypes": [],
     *       //   "description": "my_description",
     *       //   "relatedEntities": [],
     *       //   "subject": {}
     *       // }
     *     },
     *   });
     *   console.log(res.data);
     *
     *   // Example response
     *   // {
     *   //   "abuseTypes": [],
     *   //   "description": "my_description",
     *   //   "relatedEntities": [],
     *   //   "subject": {}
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
    insert(
      params: Params$Resource$Abusereports$Insert,
      options: StreamMethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Readable>>;
    insert(
      params?: Params$Resource$Abusereports$Insert,
      options?: MethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Schema$AbuseReport>>;
    insert(
      params: Params$Resource$Abusereports$Insert,
      options: StreamMethodOptions | BodyResponseCallback<Readable>,
      callback: BodyResponseCallback<Readable>
    ): void;
    insert(
      params: Params$Resource$Abusereports$Insert,
      options: MethodOptions | BodyResponseCallback<Schema$AbuseReport>,
      callback: BodyResponseCallback<Schema$AbuseReport>
    ): void;
    insert(
      params: Params$Resource$Abusereports$Insert,
      callback: BodyResponseCallback<Schema$AbuseReport>
    ): void;
    insert(callback: BodyResponseCallback<Schema$AbuseReport>): void;
    insert(
      paramsOrCallback?:
        | Params$Resource$Abusereports$Insert
        | BodyResponseCallback<Schema$AbuseReport>
        | BodyResponseCallback<Readable>,
      optionsOrCallback?:
        | MethodOptions
        | StreamMethodOptions
        | BodyResponseCallback<Schema$AbuseReport>
        | BodyResponseCallback<Readable>,
      callback?:
        | BodyResponseCallback<Schema$AbuseReport>
        | BodyResponseCallback<Readable>
    ):
      | void
      | Promise<GaxiosResponseWithHTTP2<Schema$AbuseReport>>
      | Promise<GaxiosResponseWithHTTP2<Readable>> {
      let params = (paramsOrCallback ||
        {}) as Params$Resource$Abusereports$Insert;
      let options = (optionsOrCallback || {}) as MethodOptions;

      if (typeof paramsOrCallback === 'function') {
        callback = paramsOrCallback;
        params = {} as Params$Resource$Abusereports$Insert;
        options = {};
      }

      if (typeof optionsOrCallback === 'function') {
        callback = optionsOrCallback;
        options = {};
      }

      const rootUrl = options.rootUrl || 'https://youtube.googleapis.com/';
      const parameters = {
        options: Object.assign(
          {
            url: (rootUrl + '/youtube/v3/abuseReports').replace(
              /([^:]\/)\/+/g,
              '$1'
            ),
            method: 'POST',
            apiVersion: '',
          },
          options
        ),
        params,
        requiredParams: ['part'],
        pathParams: [],
        context: this.context,
      };
      if (callback) {
        createAPIRequest<Schema$AbuseReport>(
          parameters,
          callback as BodyResponseCallback<unknown>
        );
      } else {
        return createAPIRequest<Schema$AbuseReport>(parameters);
      }
    }
  }

  export interface Params$Resource$Abusereports$Insert extends StandardParameters {
    /**
     * The *part* parameter serves two purposes in this operation. It identifies the properties that the write operation will set as well as the properties that the API response will include.
     */
    part?: string[];

    /**
     * Request body metadata
     */
    requestBody?: Schema$AbuseReport;
  }

  export class Resource$Activities {
    context: APIRequestContext;
    constructor(context: APIRequestContext) {
      this.context = context;
    }

    /**
     * Returns a list of channel activity events that match the request criteria. For example, you can retrieve events associated with a particular channel or with the authenticated user's channel. Requests that use the `channelId` filter don't require OAuth 2.0 authorization. Requests that use `mine=true` or `home=true` require authorization. For method-specific error responses, see [activities.list errors](https://developers.google.com/youtube/data/reference/rest/v3/errors#activities_youtube.activities.list). For code examples, see [activities.list code snippets](https://developers.google.com/youtube/data/code_samples/code_snippets?method=activities.list).
     * @example
     * ```js
     * // Before running the sample:
     * // - Enable the API at:
     * //   https://console.developers.google.com/apis/api/youtube.googleapis.com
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
     * const youtube = google.youtube('v3');
     *
     * async function main() {
     *   const auth = new google.auth.GoogleAuth({
     *     // Scopes can be specified either as an array or as a single, space-delimited string.
     *     scopes: [
     *       'https://www.googleapis.com/auth/youtube',
     *       'https://www.googleapis.com/auth/youtube.force-ssl',
     *       'https://www.googleapis.com/auth/youtube.readonly',
     *     ],
     *   });
     *
     *   // Acquire an auth client, and bind it to all future calls
     *   const authClient = await auth.getClient();
     *   google.options({auth: authClient});
     *
     *   // Do the magic
     *   const res = await youtube.activities.list({
     *     // Specifies a unique YouTube channel ID to retrieve that channel's activities. Specify exactly one filter parameter (`channelId` or `mine`). Requests that specify `channelId` don't require OAuth 2.0 authorization.
     *     channelId: 'placeholder-value',
     *     // Deprecated: Home activity feeds are no longer supported; use `channelId` or `mine` to retrieve a channel's activities instead. Requires OAuth 2.0 authorization and returns an empty response when set to `true`.
     *     home: 'placeholder-value',
     *     // Specifies the maximum number of items returned in the result set. Acceptable values are `0` to `50`, inclusive. The default value is `5`.
     *     maxResults: 'placeholder-value',
     *     // Set this parameter's value to `true` to retrieve a feed of the authenticated user's activities. Requires OAuth 2.0 authorization. Specify exactly one filter parameter (`channelId` or `mine`).
     *     mine: 'placeholder-value',
     *     // The `pageToken` parameter identifies a specific page in the result set that should be returned. In an API response, the `nextPageToken` and `prevPageToken` properties identify other pages that could be retrieved.
     *     pageToken: 'placeholder-value',
     *     // Required. Specifies a comma-separated list of one or more `activity` resource properties that the API response includes. If the parameter identifies a property that contains child properties, the child properties are included in the response. For example, in an `activity` resource, the `snippet` property contains properties that identify the activity type, display title, and description. Setting `part=snippet` returns all of those nested properties. Valid values are `contentDetails`, `id`, and `snippet`.
     *     part: 'placeholder-value',
     *     // Specifies the earliest date and time that an activity must occur to be included in the response.
     *     publishedAfter: 'placeholder-value',
     *     // Specifies the latest date and time before which an activity must occur to be included in the response.
     *     publishedBefore: 'placeholder-value',
     *
     *     regionCode: 'placeholder-value',
     *   });
     *   console.log(res.data);
     *
     *   // Example response
     *   // {
     *   //   "etag": "my_etag",
     *   //   "eventId": "my_eventId",
     *   //   "items": [],
     *   //   "kind": "my_kind",
     *   //   "nextPageToken": "my_nextPageToken",
     *   //   "pageInfo": {},
     *   //   "prevPageToken": "my_prevPageToken",
     *   //   "tokenPagination": {},
     *   //   "visitorId": "my_visitorId"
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
      params: Params$Resource$Activities$List,
      options: StreamMethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Readable>>;
    list(
      params?: Params$Resource$Activities$List,
      options?: MethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Schema$ActivityListResponse>>;
    list(
      params: Params$Resource$Activities$List,
      options: StreamMethodOptions | BodyResponseCallback<Readable>,
      callback: BodyResponseCallback<Readable>
    ): void;
    list(
      params: Params$Resource$Activities$List,
      options:
        MethodOptions | BodyResponseCallback<Schema$ActivityListResponse>,
      callback: BodyResponseCallback<Schema$ActivityListResponse>
    ): void;
    list(
      params: Params$Resource$Activities$List,
      callback: BodyResponseCallback<Schema$ActivityListResponse>
    ): void;
    list(callback: BodyResponseCallback<Schema$ActivityListResponse>): void;
    list(
      paramsOrCallback?:
        | Params$Resource$Activities$List
        | BodyResponseCallback<Schema$ActivityListResponse>
        | BodyResponseCallback<Readable>,
      optionsOrCallback?:
        | MethodOptions
        | StreamMethodOptions
        | BodyResponseCallback<Schema$ActivityListResponse>
        | BodyResponseCallback<Readable>,
      callback?:
        | BodyResponseCallback<Schema$ActivityListResponse>
        | BodyResponseCallback<Readable>
    ):
      | void
      | Promise<GaxiosResponseWithHTTP2<Schema$ActivityListResponse>>
      | Promise<GaxiosResponseWithHTTP2<Readable>> {
      let params = (paramsOrCallback || {}) as Params$Resource$Activities$List;
      let options = (optionsOrCallback || {}) as MethodOptions;

      if (typeof paramsOrCallback === 'function') {
        callback = paramsOrCallback;
        params = {} as Params$Resource$Activities$List;
        options = {};
      }

      if (typeof optionsOrCallback === 'function') {
        callback = optionsOrCallback;
        options = {};
      }

      const rootUrl = options.rootUrl || 'https://youtube.googleapis.com/';
      const parameters = {
        options: Object.assign(
          {
            url: (rootUrl + '/youtube/v3/activities').replace(
              /([^:]\/)\/+/g,
              '$1'
            ),
            method: 'GET',
            apiVersion: '',
          },
          options
        ),
        params,
        requiredParams: ['part'],
        pathParams: [],
        context: this.context,
      };
      if (callback) {
        createAPIRequest<Schema$ActivityListResponse>(
          parameters,
          callback as BodyResponseCallback<unknown>
        );
      } else {
        return createAPIRequest<Schema$ActivityListResponse>(parameters);
      }
    }
  }

  export interface Params$Resource$Activities$List extends StandardParameters {
    /**
     * Specifies a unique YouTube channel ID to retrieve that channel's activities. Specify exactly one filter parameter (`channelId` or `mine`). Requests that specify `channelId` don't require OAuth 2.0 authorization.
     */
    channelId?: string;
    /**
     * Deprecated: Home activity feeds are no longer supported; use `channelId` or `mine` to retrieve a channel's activities instead. Requires OAuth 2.0 authorization and returns an empty response when set to `true`.
     */
    home?: boolean;
    /**
     * Specifies the maximum number of items returned in the result set. Acceptable values are `0` to `50`, inclusive. The default value is `5`.
     */
    maxResults?: number;
    /**
     * Set this parameter's value to `true` to retrieve a feed of the authenticated user's activities. Requires OAuth 2.0 authorization. Specify exactly one filter parameter (`channelId` or `mine`).
     */
    mine?: boolean;
    /**
     * The `pageToken` parameter identifies a specific page in the result set that should be returned. In an API response, the `nextPageToken` and `prevPageToken` properties identify other pages that could be retrieved.
     */
    pageToken?: string;
    /**
     * Required. Specifies a comma-separated list of one or more `activity` resource properties that the API response includes. If the parameter identifies a property that contains child properties, the child properties are included in the response. For example, in an `activity` resource, the `snippet` property contains properties that identify the activity type, display title, and description. Setting `part=snippet` returns all of those nested properties. Valid values are `contentDetails`, `id`, and `snippet`.
     */
    part?: string[];
    /**
     * Specifies the earliest date and time that an activity must occur to be included in the response.
     */
    publishedAfter?: string;
    /**
     * Specifies the latest date and time before which an activity must occur to be included in the response.
     */
    publishedBefore?: string;
    /**
     *
     */
    regionCode?: string;
  }

  export class Resource$Captions {
    context: APIRequestContext;
    constructor(context: APIRequestContext) {
      this.context = context;
    }

    /**
     * Deletes a specified caption track. If successful, this method returns an HTTP `204 No Content` response with an empty body. For method-specific error responses, see [captions.delete errors](https://developers.google.com/youtube/data/reference/rest/v3/errors#captions_youtube.captions.delete). For code examples, see [captions.delete code snippets](https://developers.google.com/youtube/data/code_samples/code_snippets?method=captions.delete).
     * @example
     * ```js
     * // Before running the sample:
     * // - Enable the API at:
     * //   https://console.developers.google.com/apis/api/youtube.googleapis.com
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
     * const youtube = google.youtube('v3');
     *
     * async function main() {
     *   const auth = new google.auth.GoogleAuth({
     *     // Scopes can be specified either as an array or as a single, space-delimited string.
     *     scopes: [
     *       'https://www.googleapis.com/auth/youtube.force-ssl',
     *       'https://www.googleapis.com/auth/youtubepartner',
     *     ],
     *   });
     *
     *   // Acquire an auth client, and bind it to all future calls
     *   const authClient = await auth.getClient();
     *   google.options({auth: authClient});
     *
     *   // Do the magic
     *   const res = await youtube.captions.delete({
     *     // Required. Identifies the caption track to delete, using the `id` property from a `caption` resource.
     *     id: 'placeholder-value',
     *     // ID of the Google+ Page for the channel that the request is be on behalf of
     *     onBehalfOf: 'placeholder-value',
     *     // Intended exclusively for YouTube content partners and valid only in an authorized request. Indicates that the request's authorization credentials identify a YouTube CMS user acting on behalf of the specified content owner, allowing partners that manage multiple channels to authenticate once and access data for linked channels.
     *     onBehalfOfContentOwner: 'placeholder-value',
     *   });
     *   console.log(res.data);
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
    delete(
      params: Params$Resource$Captions$Delete,
      options: StreamMethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Readable>>;
    delete(
      params?: Params$Resource$Captions$Delete,
      options?: MethodOptions
    ): Promise<GaxiosResponseWithHTTP2<void>>;
    delete(
      params: Params$Resource$Captions$Delete,
      options: StreamMethodOptions | BodyResponseCallback<Readable>,
      callback: BodyResponseCallback<Readable>
    ): void;
    delete(
      params: Params$Resource$Captions$Delete,
      options: MethodOptions | BodyResponseCallback<void>,
      callback: BodyResponseCallback<void>
    ): void;
    delete(
      params: Params$Resource$Captions$Delete,
      callback: BodyResponseCallback<void>
    ): void;
    delete(callback: BodyResponseCallback<void>): void;
    delete(
      paramsOrCallback?:
        | Params$Resource$Captions$Delete
        | BodyResponseCallback<void>
        | BodyResponseCallback<Readable>,
      optionsOrCallback?:
        | MethodOptions
        | StreamMethodOptions
        | BodyResponseCallback<void>
        | BodyResponseCallback<Readable>,
      callback?: BodyResponseCallback<void> | BodyResponseCallback<Readable>
    ):
      | void
      | Promise<GaxiosResponseWithHTTP2<void>>
      | Promise<GaxiosResponseWithHTTP2<Readable>> {
      let params = (paramsOrCallback || {}) as Params$Resource$Captions$Delete;
      let options = (optionsOrCallback || {}) as MethodOptions;

      if (typeof paramsOrCallback === 'function') {
        callback = paramsOrCallback;
        params = {} as Params$Resource$Captions$Delete;
        options = {};
      }

      if (typeof optionsOrCallback === 'function') {
        callback = optionsOrCallback;
        options = {};
      }

      const rootUrl = options.rootUrl || 'https://youtube.googleapis.com/';
      const parameters = {
        options: Object.assign(
          {
            url: (rootUrl + '/youtube/v3/captions').replace(
              /([^:]\/)\/+/g,
              '$1'
            ),
            method: 'DELETE',
            apiVersion: '',
          },
          options
        ),
        params,
        requiredParams: ['id'],
        pathParams: [],
        context: this.context,
      };
      if (callback) {
        createAPIRequest<void>(
          parameters,
          callback as BodyResponseCallback<unknown>
        );
      } else {
        return createAPIRequest<void>(parameters);
      }
    }

    /**
     * Downloads a caption track. On success, the HTTP response body contains the raw binary caption file (`Content-Type: application/octet-stream`) rather than a JSON object. By default, the track is returned in its original format (`sbv` for `ASR` tracks) unless `tfmt` is specified, and in its original language unless `tlang` is specified. Calling this method requires permission to edit the video's captions. For method-specific error responses, see [captions.download errors](https://developers.google.com/youtube/data/reference/rest/v3/errors#captions_youtube.captions.download). For code examples, see [captions.download code snippets](https://developers.google.com/youtube/data/code_samples/code_snippets?method=captions.download).
     * @example
     * ```js
     * // Before running the sample:
     * // - Enable the API at:
     * //   https://console.developers.google.com/apis/api/youtube.googleapis.com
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
     * const youtube = google.youtube('v3');
     *
     * async function main() {
     *   const auth = new google.auth.GoogleAuth({
     *     // Scopes can be specified either as an array or as a single, space-delimited string.
     *     scopes: [
     *       'https://www.googleapis.com/auth/youtube.force-ssl',
     *       'https://www.googleapis.com/auth/youtubepartner',
     *     ],
     *   });
     *
     *   // Acquire an auth client, and bind it to all future calls
     *   const authClient = await auth.getClient();
     *   google.options({auth: authClient});
     *
     *   // Do the magic
     *   const res = await youtube.captions.download({
     *     // Required. Identifies the caption track to download, using the `id` property from a `caption` resource.
     *     id: 'placeholder-value',
     *     // ID of the Google+ Page for the channel that the request is be on behalf of
     *     onBehalfOf: 'placeholder-value',
     *     // Intended exclusively for YouTube content partners and valid only in an authorized request. Indicates that the request's authorization credentials identify a YouTube CMS user acting on behalf of the specified content owner, allowing partners that manage multiple channels to authenticate once and access data for linked channels.
     *     onBehalfOfContentOwner: 'placeholder-value',
     *     // Converts the caption track into a specific format. If omitted, the track is returned in its original format (`sbv` for `ASR` tracks). Supported values (case-insensitive) are `sbv` (SubViewer), `scc` (Scenarist Closed Caption), `srt` (SubRip), `ttml` (Timed Text Markup Language), and `vtt` (WebVTT).
     *     tfmt: 'placeholder-value',
     *     // Specifies a supported [BCP-47](https://www.rfc-editor.org/info/bcp47/) language tag to machine-translate the caption track into that language.
     *     tlang: 'placeholder-value',
     *   });
     *   console.log(res.data);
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
    download(
      params: Params$Resource$Captions$Download,
      options: StreamMethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Readable>>;
    download(
      params?: Params$Resource$Captions$Download,
      options?: MethodOptions
    ): Promise<GaxiosResponseWithHTTP2<unknown>>;
    download(
      params: Params$Resource$Captions$Download,
      options: StreamMethodOptions | BodyResponseCallback<Readable>,
      callback: BodyResponseCallback<Readable>
    ): void;
    download(
      params: Params$Resource$Captions$Download,
      options: MethodOptions | BodyResponseCallback<unknown>,
      callback: BodyResponseCallback<unknown>
    ): void;
    download(
      params: Params$Resource$Captions$Download,
      callback: BodyResponseCallback<unknown>
    ): void;
    download(callback: BodyResponseCallback<unknown>): void;
    download(
      paramsOrCallback?:
        | Params$Resource$Captions$Download
        | BodyResponseCallback<unknown>
        | BodyResponseCallback<Readable>,
      optionsOrCallback?:
        | MethodOptions
        | StreamMethodOptions
        | BodyResponseCallback<unknown>
        | BodyResponseCallback<Readable>,
      callback?: BodyResponseCallback<unknown> | BodyResponseCallback<Readable>
    ):
      | void
      | Promise<GaxiosResponseWithHTTP2<unknown>>
      | Promise<GaxiosResponseWithHTTP2<Readable>> {
      let params = (paramsOrCallback ||
        {}) as Params$Resource$Captions$Download;
      let options = (optionsOrCallback || {}) as MethodOptions;

      if (typeof paramsOrCallback === 'function') {
        callback = paramsOrCallback;
        params = {} as Params$Resource$Captions$Download;
        options = {};
      }

      if (typeof optionsOrCallback === 'function') {
        callback = optionsOrCallback;
        options = {};
      }

      const rootUrl = options.rootUrl || 'https://youtube.googleapis.com/';
      const parameters = {
        options: Object.assign(
          {
            url: (rootUrl + '/youtube/v3/captions/{id}').replace(
              /([^:]\/)\/+/g,
              '$1'
            ),
            method: 'GET',
            apiVersion: '',
          },
          options
        ),
        params,
        requiredParams: ['id'],
        pathParams: ['id'],
        context: this.context,
      };
      if (callback) {
        createAPIRequest<unknown>(
          parameters,
          callback as BodyResponseCallback<unknown>
        );
      } else {
        return createAPIRequest<unknown>(parameters);
      }
    }

    /**
     * Uploads a caption track. This method requires a media upload. Send the request to the upload URI; metadata-only requests to the metadata URI fail with `400 contentRequired`. Uploaded files must include timing information and conform to these constraints: * **Maximum file size:** 20 MiB (files over 20 MiB up to the 100 MiB upload endpoint limit fail with `503 backendError`; files over 100 MiB fail with `413 uploadTooLarge`) * **Accepted media MIME types:** `text/xml`, `application/octet-stream`, `x/x` In the `Caption` request body, specify values for `snippet.videoId`, `snippet.language`, and `snippet.name` (up to 150 UTF-8 bytes). You can optionally set `snippet.isDraft`. Setting any other `snippet` property fails with `400 invalidMetadata`. For method-specific error responses, see [captions.insert errors](https://developers.google.com/youtube/data/reference/rest/v3/errors#captions_youtube.captions.insert). For code examples, see [captions.insert code snippets](https://developers.google.com/youtube/data/code_samples/code_snippets?method=captions.insert).
     * @example
     * ```js
     * // Before running the sample:
     * // - Enable the API at:
     * //   https://console.developers.google.com/apis/api/youtube.googleapis.com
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
     * const youtube = google.youtube('v3');
     *
     * async function main() {
     *   const auth = new google.auth.GoogleAuth({
     *     // Scopes can be specified either as an array or as a single, space-delimited string.
     *     scopes: [
     *       'https://www.googleapis.com/auth/youtube.force-ssl',
     *       'https://www.googleapis.com/auth/youtubepartner',
     *     ],
     *   });
     *
     *   // Acquire an auth client, and bind it to all future calls
     *   const authClient = await auth.getClient();
     *   google.options({auth: authClient});
     *
     *   // Do the magic
     *   const res = await youtube.captions.insert({
     *     // ID of the Google+ Page for the channel that the request is be on behalf of
     *     onBehalfOf: 'placeholder-value',
     *     // Intended exclusively for YouTube content partners and valid only in an authorized request. Indicates that the request's authorization credentials identify a YouTube CMS user acting on behalf of the specified content owner, allowing partners that manage multiple channels to authenticate once and access data for linked channels.
     *     onBehalfOfContentOwner: 'placeholder-value',
     *     // Required. Specifies the `caption` resource parts that the API response includes. Set the value to `snippet` (or `id,snippet`); `snippet` is required because the request body includes the `snippet` object.
     *     part: 'placeholder-value',
     *     // Deprecated: Auto-syncing through the API is no longer supported; uploaded caption files must include timing information.
     *     sync: 'placeholder-value',
     *
     *     // Request body metadata
     *     requestBody: {
     *       // request body parameters
     *       // {
     *       //   "etag": "my_etag",
     *       //   "id": "my_id",
     *       //   "kind": "my_kind",
     *       //   "snippet": {}
     *       // }
     *     },
     *     media: {
     *       mimeType: 'placeholder-value',
     *       body: 'placeholder-value',
     *     },
     *   });
     *   console.log(res.data);
     *
     *   // Example response
     *   // {
     *   //   "etag": "my_etag",
     *   //   "id": "my_id",
     *   //   "kind": "my_kind",
     *   //   "snippet": {}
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
    insert(
      params: Params$Resource$Captions$Insert,
      options: StreamMethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Readable>>;
    insert(
      params?: Params$Resource$Captions$Insert,
      options?: MethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Schema$Caption>>;
    insert(
      params: Params$Resource$Captions$Insert,
      options: StreamMethodOptions | BodyResponseCallback<Readable>,
      callback: BodyResponseCallback<Readable>
    ): void;
    insert(
      params: Params$Resource$Captions$Insert,
      options: MethodOptions | BodyResponseCallback<Schema$Caption>,
      callback: BodyResponseCallback<Schema$Caption>
    ): void;
    insert(
      params: Params$Resource$Captions$Insert,
      callback: BodyResponseCallback<Schema$Caption>
    ): void;
    insert(callback: BodyResponseCallback<Schema$Caption>): void;
    insert(
      paramsOrCallback?:
        | Params$Resource$Captions$Insert
        | BodyResponseCallback<Schema$Caption>
        | BodyResponseCallback<Readable>,
      optionsOrCallback?:
        | MethodOptions
        | StreamMethodOptions
        | BodyResponseCallback<Schema$Caption>
        | BodyResponseCallback<Readable>,
      callback?:
        BodyResponseCallback<Schema$Caption> | BodyResponseCallback<Readable>
    ):
      | void
      | Promise<GaxiosResponseWithHTTP2<Schema$Caption>>
      | Promise<GaxiosResponseWithHTTP2<Readable>> {
      let params = (paramsOrCallback || {}) as Params$Resource$Captions$Insert;
      let options = (optionsOrCallback || {}) as MethodOptions;

      if (typeof paramsOrCallback === 'function') {
        callback = paramsOrCallback;
        params = {} as Params$Resource$Captions$Insert;
        options = {};
      }

      if (typeof optionsOrCallback === 'function') {
        callback = optionsOrCallback;
        options = {};
      }

      const rootUrl = options.rootUrl || 'https://youtube.googleapis.com/';
      const parameters = {
        options: Object.assign(
          {
            url: (rootUrl + '/youtube/v3/captions').replace(
              /([^:]\/)\/+/g,
              '$1'
            ),
            method: 'POST',
            apiVersion: '',
          },
          options
        ),
        params,
        mediaUrl: (rootUrl + '/upload/youtube/v3/captions').replace(
          /([^:]\/)\/+/g,
          '$1'
        ),
        requiredParams: ['part'],
        pathParams: [],
        context: this.context,
      };
      if (callback) {
        createAPIRequest<Schema$Caption>(
          parameters,
          callback as BodyResponseCallback<unknown>
        );
      } else {
        return createAPIRequest<Schema$Caption>(parameters);
      }
    }

    /**
     * Returns a list of caption tracks that are associated with a specified video. The API response doesn't contain the actual captions; call `captions.download` to retrieve a caption track. Unauthenticated requests (using an API key) can list servable, non-draft tracks on public videos. Retrieving tracks for private or unlisted videos, or viewing draft or non-servable tracks, requires OAuth 2.0 authorization by a user with access to the video's captions (such as the video owner). Callers without that access receive `404 videoNotFound` for private or unlisted videos, and draft or non-servable tracks are omitted for public videos. For method-specific error responses, see [captions.list errors](https://developers.google.com/youtube/data/reference/rest/v3/errors#captions_youtube.captions.list). For code examples, see [captions.list code snippets](https://developers.google.com/youtube/data/code_samples/code_snippets?method=captions.list).
     * @example
     * ```js
     * // Before running the sample:
     * // - Enable the API at:
     * //   https://console.developers.google.com/apis/api/youtube.googleapis.com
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
     * const youtube = google.youtube('v3');
     *
     * async function main() {
     *   const auth = new google.auth.GoogleAuth({
     *     // Scopes can be specified either as an array or as a single, space-delimited string.
     *     scopes: [
     *       'https://www.googleapis.com/auth/youtube.force-ssl',
     *       'https://www.googleapis.com/auth/youtubepartner',
     *     ],
     *   });
     *
     *   // Acquire an auth client, and bind it to all future calls
     *   const authClient = await auth.getClient();
     *   google.options({auth: authClient});
     *
     *   // Do the magic
     *   const res = await youtube.captions.list({
     *     // Specifies one or more IDs identifying the `caption` resources to retrieve. Each ID must identify a caption track associated with the specified `videoId`.
     *     id: 'placeholder-value',
     *     // ID of the Google+ Page for the channel that the request is on behalf of.
     *     onBehalfOf: 'placeholder-value',
     *     // Intended exclusively for YouTube content partners and valid only in an authorized request. Indicates that the request's authorization credentials identify a YouTube CMS user acting on behalf of the specified content owner, allowing partners that manage multiple channels to authenticate once and access data for linked channels.
     *     onBehalfOfContentOwner: 'placeholder-value',
     *     // Required. Specifies a comma-separated list of one or more `caption` resource parts that the API response includes. Valid values are `id` and `snippet`.
     *     part: 'placeholder-value',
     *     // Required. Specifies the YouTube video ID of the video for which the API returns caption tracks.
     *     videoId: 'placeholder-value',
     *   });
     *   console.log(res.data);
     *
     *   // Example response
     *   // {
     *   //   "etag": "my_etag",
     *   //   "eventId": "my_eventId",
     *   //   "items": [],
     *   //   "kind": "my_kind",
     *   //   "visitorId": "my_visitorId"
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
      params: Params$Resource$Captions$List,
      options: StreamMethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Readable>>;
    list(
      params?: Params$Resource$Captions$List,
      options?: MethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Schema$CaptionListResponse>>;
    list(
      params: Params$Resource$Captions$List,
      options: StreamMethodOptions | BodyResponseCallback<Readable>,
      callback: BodyResponseCallback<Readable>
    ): void;
    list(
      params: Params$Resource$Captions$List,
      options: MethodOptions | BodyResponseCallback<Schema$CaptionListResponse>,
      callback: BodyResponseCallback<Schema$CaptionListResponse>
    ): void;
    list(
      params: Params$Resource$Captions$List,
      callback: BodyResponseCallback<Schema$CaptionListResponse>
    ): void;
    list(callback: BodyResponseCallback<Schema$CaptionListResponse>): void;
    list(
      paramsOrCallback?:
        | Params$Resource$Captions$List
        | BodyResponseCallback<Schema$CaptionListResponse>
        | BodyResponseCallback<Readable>,
      optionsOrCallback?:
        | MethodOptions
        | StreamMethodOptions
        | BodyResponseCallback<Schema$CaptionListResponse>
        | BodyResponseCallback<Readable>,
      callback?:
        | BodyResponseCallback<Schema$CaptionListResponse>
        | BodyResponseCallback<Readable>
    ):
      | void
      | Promise<GaxiosResponseWithHTTP2<Schema$CaptionListResponse>>
      | Promise<GaxiosResponseWithHTTP2<Readable>> {
      let params = (paramsOrCallback || {}) as Params$Resource$Captions$List;
      let options = (optionsOrCallback || {}) as MethodOptions;

      if (typeof paramsOrCallback === 'function') {
        callback = paramsOrCallback;
        params = {} as Params$Resource$Captions$List;
        options = {};
      }

      if (typeof optionsOrCallback === 'function') {
        callback = optionsOrCallback;
        options = {};
      }

      const rootUrl = options.rootUrl || 'https://youtube.googleapis.com/';
      const parameters = {
        options: Object.assign(
          {
            url: (rootUrl + '/youtube/v3/captions').replace(
              /([^:]\/)\/+/g,
              '$1'
            ),
            method: 'GET',
            apiVersion: '',
          },
          options
        ),
        params,
        requiredParams: ['part', 'videoId'],
        pathParams: [],
        context: this.context,
      };
      if (callback) {
        createAPIRequest<Schema$CaptionListResponse>(
          parameters,
          callback as BodyResponseCallback<unknown>
        );
      } else {
        return createAPIRequest<Schema$CaptionListResponse>(parameters);
      }
    }

    /**
     * Updates a caption track. You can change the track's draft status, upload a new caption file for the track, or both. When uploading a replacement caption file, the file must include timing information and conform to these constraints: * **Maximum file size:** 20 MiB (files over 20 MiB up to the 100 MiB upload endpoint limit fail with `503 backendError`; files over 100 MiB fail with `413 uploadTooLarge`) * **Accepted media MIME types:** `text/xml`, `application/octet-stream`, `x/x` In the `Caption` request body, specify `id` to identify the track. Only `snippet.isDraft` is writable; other `snippet` properties are ignored, and omitting `snippet.isDraft` preserves its existing value. Uploading a replacement file for an automatic speech recognition (`ASR`) track fails with `403 forbidden`. For method-specific error responses, see [captions.update errors](https://developers.google.com/youtube/data/reference/rest/v3/errors#captions_youtube.captions.update). For code examples, see [captions.update code snippets](https://developers.google.com/youtube/data/code_samples/code_snippets?method=captions.update).
     * @example
     * ```js
     * // Before running the sample:
     * // - Enable the API at:
     * //   https://console.developers.google.com/apis/api/youtube.googleapis.com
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
     * const youtube = google.youtube('v3');
     *
     * async function main() {
     *   const auth = new google.auth.GoogleAuth({
     *     // Scopes can be specified either as an array or as a single, space-delimited string.
     *     scopes: [
     *       'https://www.googleapis.com/auth/youtube.force-ssl',
     *       'https://www.googleapis.com/auth/youtubepartner',
     *     ],
     *   });
     *
     *   // Acquire an auth client, and bind it to all future calls
     *   const authClient = await auth.getClient();
     *   google.options({auth: authClient});
     *
     *   // Do the magic
     *   const res = await youtube.captions.update({
     *     // ID of the Google+ Page for the channel that the request is on behalf of.
     *     onBehalfOf: 'placeholder-value',
     *     // Intended exclusively for YouTube content partners and valid only in an authorized request. Indicates that the request's authorization credentials identify a YouTube CMS user acting on behalf of the specified content owner, allowing partners that manage multiple channels to authenticate once and access data for linked channels.
     *     onBehalfOfContentOwner: 'placeholder-value',
     *     // Required. Identifies both the properties that the write operation sets and the properties that the API response includes. Set the value to `snippet` (or `id,snippet`) whenever the request body includes the `snippet` object, such as when updating `snippet.isDraft`; otherwise, the request fails with `400 unexpectedPart`. If the body omits `snippet`, set the value to `id`. Valid values are `id` and `snippet`.
     *     part: 'placeholder-value',
     *     // Deprecated: Auto-syncing through the API is no longer supported; uploaded caption files must include timing information.
     *     sync: 'placeholder-value',
     *
     *     // Request body metadata
     *     requestBody: {
     *       // request body parameters
     *       // {
     *       //   "etag": "my_etag",
     *       //   "id": "my_id",
     *       //   "kind": "my_kind",
     *       //   "snippet": {}
     *       // }
     *     },
     *     media: {
     *       mimeType: 'placeholder-value',
     *       body: 'placeholder-value',
     *     },
     *   });
     *   console.log(res.data);
     *
     *   // Example response
     *   // {
     *   //   "etag": "my_etag",
     *   //   "id": "my_id",
     *   //   "kind": "my_kind",
     *   //   "snippet": {}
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
    update(
      params: Params$Resource$Captions$Update,
      options: StreamMethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Readable>>;
    update(
      params?: Params$Resource$Captions$Update,
      options?: MethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Schema$Caption>>;
    update(
      params: Params$Resource$Captions$Update,
      options: StreamMethodOptions | BodyResponseCallback<Readable>,
      callback: BodyResponseCallback<Readable>
    ): void;
    update(
      params: Params$Resource$Captions$Update,
      options: MethodOptions | BodyResponseCallback<Schema$Caption>,
      callback: BodyResponseCallback<Schema$Caption>
    ): void;
    update(
      params: Params$Resource$Captions$Update,
      callback: BodyResponseCallback<Schema$Caption>
    ): void;
    update(callback: BodyResponseCallback<Schema$Caption>): void;
    update(
      paramsOrCallback?:
        | Params$Resource$Captions$Update
        | BodyResponseCallback<Schema$Caption>
        | BodyResponseCallback<Readable>,
      optionsOrCallback?:
        | MethodOptions
        | StreamMethodOptions
        | BodyResponseCallback<Schema$Caption>
        | BodyResponseCallback<Readable>,
      callback?:
        BodyResponseCallback<Schema$Caption> | BodyResponseCallback<Readable>
    ):
      | void
      | Promise<GaxiosResponseWithHTTP2<Schema$Caption>>
      | Promise<GaxiosResponseWithHTTP2<Readable>> {
      let params = (paramsOrCallback || {}) as Params$Resource$Captions$Update;
      let options = (optionsOrCallback || {}) as MethodOptions;

      if (typeof paramsOrCallback === 'function') {
        callback = paramsOrCallback;
        params = {} as Params$Resource$Captions$Update;
        options = {};
      }

      if (typeof optionsOrCallback === 'function') {
        callback = optionsOrCallback;
        options = {};
      }

      const rootUrl = options.rootUrl || 'https://youtube.googleapis.com/';
      const parameters = {
        options: Object.assign(
          {
            url: (rootUrl + '/youtube/v3/captions').replace(
              /([^:]\/)\/+/g,
              '$1'
            ),
            method: 'PUT',
            apiVersion: '',
          },
          options
        ),
        params,
        mediaUrl: (rootUrl + '/upload/youtube/v3/captions').replace(
          /([^:]\/)\/+/g,
          '$1'
        ),
        requiredParams: ['part'],
        pathParams: [],
        context: this.context,
      };
      if (callback) {
        createAPIRequest<Schema$Caption>(
          parameters,
          callback as BodyResponseCallback<unknown>
        );
      } else {
        return createAPIRequest<Schema$Caption>(parameters);
      }
    }
  }

  export interface Params$Resource$Captions$Delete extends StandardParameters {
    /**
     * Required. Identifies the caption track to delete, using the `id` property from a `caption` resource.
     */
    id?: string;
    /**
     * ID of the Google+ Page for the channel that the request is be on behalf of
     */
    onBehalfOf?: string;
    /**
     * Intended exclusively for YouTube content partners and valid only in an authorized request. Indicates that the request's authorization credentials identify a YouTube CMS user acting on behalf of the specified content owner, allowing partners that manage multiple channels to authenticate once and access data for linked channels.
     */
    onBehalfOfContentOwner?: string;
  }
  export interface Params$Resource$Captions$Download extends StandardParameters {
    /**
     * Required. Identifies the caption track to download, using the `id` property from a `caption` resource.
     */
    id?: string;
    /**
     * ID of the Google+ Page for the channel that the request is be on behalf of
     */
    onBehalfOf?: string;
    /**
     * Intended exclusively for YouTube content partners and valid only in an authorized request. Indicates that the request's authorization credentials identify a YouTube CMS user acting on behalf of the specified content owner, allowing partners that manage multiple channels to authenticate once and access data for linked channels.
     */
    onBehalfOfContentOwner?: string;
    /**
     * Converts the caption track into a specific format. If omitted, the track is returned in its original format (`sbv` for `ASR` tracks). Supported values (case-insensitive) are `sbv` (SubViewer), `scc` (Scenarist Closed Caption), `srt` (SubRip), `ttml` (Timed Text Markup Language), and `vtt` (WebVTT).
     */
    tfmt?: string;
    /**
     * Specifies a supported [BCP-47](https://www.rfc-editor.org/info/bcp47/) language tag to machine-translate the caption track into that language.
     */
    tlang?: string;
  }
  export interface Params$Resource$Captions$Insert extends StandardParameters {
    /**
     * ID of the Google+ Page for the channel that the request is be on behalf of
     */
    onBehalfOf?: string;
    /**
     * Intended exclusively for YouTube content partners and valid only in an authorized request. Indicates that the request's authorization credentials identify a YouTube CMS user acting on behalf of the specified content owner, allowing partners that manage multiple channels to authenticate once and access data for linked channels.
     */
    onBehalfOfContentOwner?: string;
    /**
     * Required. Specifies the `caption` resource parts that the API response includes. Set the value to `snippet` (or `id,snippet`); `snippet` is required because the request body includes the `snippet` object.
     */
    part?: string[];
    /**
     * Deprecated: Auto-syncing through the API is no longer supported; uploaded caption files must include timing information.
     */
    sync?: boolean;

    /**
     * Request body metadata
     */
    requestBody?: Schema$Caption;

    /**
     * Media metadata
     */
    media?: {
      /**
       * Media mime-type
       */
      mimeType?: string;

      /**
       * Media body contents
       */
      body?: any;
    };
  }
  export interface Params$Resource$Captions$List extends StandardParameters {
    /**
     * Specifies one or more IDs identifying the `caption` resources to retrieve. Each ID must identify a caption track associated with the specified `videoId`.
     */
    id?: string[];
    /**
     * ID of the Google+ Page for the channel that the request is on behalf of.
     */
    onBehalfOf?: string;
    /**
     * Intended exclusively for YouTube content partners and valid only in an authorized request. Indicates that the request's authorization credentials identify a YouTube CMS user acting on behalf of the specified content owner, allowing partners that manage multiple channels to authenticate once and access data for linked channels.
     */
    onBehalfOfContentOwner?: string;
    /**
     * Required. Specifies a comma-separated list of one or more `caption` resource parts that the API response includes. Valid values are `id` and `snippet`.
     */
    part?: string[];
    /**
     * Required. Specifies the YouTube video ID of the video for which the API returns caption tracks.
     */
    videoId?: string;
  }
  export interface Params$Resource$Captions$Update extends StandardParameters {
    /**
     * ID of the Google+ Page for the channel that the request is on behalf of.
     */
    onBehalfOf?: string;
    /**
     * Intended exclusively for YouTube content partners and valid only in an authorized request. Indicates that the request's authorization credentials identify a YouTube CMS user acting on behalf of the specified content owner, allowing partners that manage multiple channels to authenticate once and access data for linked channels.
     */
    onBehalfOfContentOwner?: string;
    /**
     * Required. Identifies both the properties that the write operation sets and the properties that the API response includes. Set the value to `snippet` (or `id,snippet`) whenever the request body includes the `snippet` object, such as when updating `snippet.isDraft`; otherwise, the request fails with `400 unexpectedPart`. If the body omits `snippet`, set the value to `id`. Valid values are `id` and `snippet`.
     */
    part?: string[];
    /**
     * Deprecated: Auto-syncing through the API is no longer supported; uploaded caption files must include timing information.
     */
    sync?: boolean;

    /**
     * Request body metadata
     */
    requestBody?: Schema$Caption;

    /**
     * Media metadata
     */
    media?: {
      /**
       * Media mime-type
       */
      mimeType?: string;

      /**
       * Media body contents
       */
      body?: any;
    };
  }

  export class Resource$Channelbanners {
    context: APIRequestContext;
    constructor(context: APIRequestContext) {
      this.context = context;
    }

    /**
     * Uploads a channel banner image to YouTube and sets it as the channel's banner. This method requires a media upload: send the image bytes as the media payload to the `/upload` URI rather than in a JSON request body (any JSON metadata payload is ignored). Uploaded images must meet the following requirements: * **Aspect ratio:** 16:9 * **Dimensions:** At least 2048x1152 pixels (recommended: 2560x1440 pixels) * **Maximum file size:** 6 MiB * **Accepted media MIME types:** `image/jpeg`, `image/png`, `application/octet-stream` (decoded image must be JPEG or PNG) For method-specific error responses, see [channelBanners.insert errors](https://developers.google.com/youtube/data/reference/rest/v3/errors#channelBanners_youtube.channelBanners.insert).
     * @example
     * ```js
     * // Before running the sample:
     * // - Enable the API at:
     * //   https://console.developers.google.com/apis/api/youtube.googleapis.com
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
     * const youtube = google.youtube('v3');
     *
     * async function main() {
     *   const auth = new google.auth.GoogleAuth({
     *     // Scopes can be specified either as an array or as a single, space-delimited string.
     *     scopes: [
     *       'https://www.googleapis.com/auth/youtube',
     *       'https://www.googleapis.com/auth/youtube.force-ssl',
     *       'https://www.googleapis.com/auth/youtube.upload',
     *     ],
     *   });
     *
     *   // Acquire an auth client, and bind it to all future calls
     *   const authClient = await auth.getClient();
     *   google.options({auth: authClient});
     *
     *   // Do the magic
     *   const res = await youtube.channelBanners.insert({
     *     // Identifies the YouTube channel that receives the uploaded banner image. Use this parameter when the authenticated user acts as an authorized delegate for another channel. The caller must have write permission on the specified channel, or the API returns an HTTP 403 `accountDelegationForbidden` error. When omitted, the API targets the channel specified by `onBehalfOfContentOwnerChannel` (if set) or the authenticated user's channel.
     *     channelId: 'placeholder-value',
     *     // This parameter is intended exclusively for YouTube content partners. The `onBehalfOfContentOwner` parameter indicates that the request's authorization credentials identify a YouTube CMS user who is acting on behalf of the content owner specified in the parameter value. This parameter is intended for YouTube content partners that own and manage many different YouTube channels. It allows content owners to authenticate once and get access to all their video and channel data, without having to provide authentication credentials for each individual channel. The CMS account that the user authenticates with must be linked to the specified YouTube content owner. To upload a banner for a channel managed by the content owner, also specify the `onBehalfOfContentOwnerChannel` parameter.
     *     onBehalfOfContentOwner: 'placeholder-value',
     *     // This parameter can only be used in a properly [authorized request](https://developers.google.com/youtube/data/guides/authentication), and is intended exclusively for YouTube content partners. The `onBehalfOfContentOwnerChannel` parameter specifies the YouTube channel ID of the channel for which the banner image is being uploaded. Specify this parameter together with `onBehalfOfContentOwner` to target a channel managed by the content owner. If `channelId` is also set, the request targets that channel instead; if neither is set, the request targets the authenticated user's own channel. This parameter can only be used with `onBehalfOfContentOwner`, the authenticating CMS account must be linked to that content owner, and the specified channel must be linked to that content owner. This parameter allows content owners to authenticate once and perform actions on behalf of the specified channel without providing authentication credentials for each separate channel.
     *     onBehalfOfContentOwnerChannel: 'placeholder-value',
     *
     *     // Request body metadata
     *     requestBody: {
     *       // request body parameters
     *       // {
     *       //   "etag": "my_etag",
     *       //   "kind": "my_kind",
     *       //   "url": "my_url"
     *       // }
     *     },
     *     media: {
     *       mimeType: 'placeholder-value',
     *       body: 'placeholder-value',
     *     },
     *   });
     *   console.log(res.data);
     *
     *   // Example response
     *   // {
     *   //   "etag": "my_etag",
     *   //   "kind": "my_kind",
     *   //   "url": "my_url"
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
    insert(
      params: Params$Resource$Channelbanners$Insert,
      options: StreamMethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Readable>>;
    insert(
      params?: Params$Resource$Channelbanners$Insert,
      options?: MethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Schema$ChannelBannerResource>>;
    insert(
      params: Params$Resource$Channelbanners$Insert,
      options: StreamMethodOptions | BodyResponseCallback<Readable>,
      callback: BodyResponseCallback<Readable>
    ): void;
    insert(
      params: Params$Resource$Channelbanners$Insert,
      options:
        MethodOptions | BodyResponseCallback<Schema$ChannelBannerResource>,
      callback: BodyResponseCallback<Schema$ChannelBannerResource>
    ): void;
    insert(
      params: Params$Resource$Channelbanners$Insert,
      callback: BodyResponseCallback<Schema$ChannelBannerResource>
    ): void;
    insert(callback: BodyResponseCallback<Schema$ChannelBannerResource>): void;
    insert(
      paramsOrCallback?:
        | Params$Resource$Channelbanners$Insert
        | BodyResponseCallback<Schema$ChannelBannerResource>
        | BodyResponseCallback<Readable>,
      optionsOrCallback?:
        | MethodOptions
        | StreamMethodOptions
        | BodyResponseCallback<Schema$ChannelBannerResource>
        | BodyResponseCallback<Readable>,
      callback?:
        | BodyResponseCallback<Schema$ChannelBannerResource>
        | BodyResponseCallback<Readable>
    ):
      | void
      | Promise<GaxiosResponseWithHTTP2<Schema$ChannelBannerResource>>
      | Promise<GaxiosResponseWithHTTP2<Readable>> {
      let params = (paramsOrCallback ||
        {}) as Params$Resource$Channelbanners$Insert;
      let options = (optionsOrCallback || {}) as MethodOptions;

      if (typeof paramsOrCallback === 'function') {
        callback = paramsOrCallback;
        params = {} as Params$Resource$Channelbanners$Insert;
        options = {};
      }

      if (typeof optionsOrCallback === 'function') {
        callback = optionsOrCallback;
        options = {};
      }

      const rootUrl = options.rootUrl || 'https://youtube.googleapis.com/';
      const parameters = {
        options: Object.assign(
          {
            url: (rootUrl + '/youtube/v3/channelBanners/insert').replace(
              /([^:]\/)\/+/g,
              '$1'
            ),
            method: 'POST',
            apiVersion: '',
          },
          options
        ),
        params,
        mediaUrl: (
          rootUrl + '/upload/youtube/v3/channelBanners/insert'
        ).replace(/([^:]\/)\/+/g, '$1'),
        requiredParams: [],
        pathParams: [],
        context: this.context,
      };
      if (callback) {
        createAPIRequest<Schema$ChannelBannerResource>(
          parameters,
          callback as BodyResponseCallback<unknown>
        );
      } else {
        return createAPIRequest<Schema$ChannelBannerResource>(parameters);
      }
    }
  }

  export interface Params$Resource$Channelbanners$Insert extends StandardParameters {
    /**
     * Identifies the YouTube channel that receives the uploaded banner image. Use this parameter when the authenticated user acts as an authorized delegate for another channel. The caller must have write permission on the specified channel, or the API returns an HTTP 403 `accountDelegationForbidden` error. When omitted, the API targets the channel specified by `onBehalfOfContentOwnerChannel` (if set) or the authenticated user's channel.
     */
    channelId?: string;
    /**
     * This parameter is intended exclusively for YouTube content partners. The `onBehalfOfContentOwner` parameter indicates that the request's authorization credentials identify a YouTube CMS user who is acting on behalf of the content owner specified in the parameter value. This parameter is intended for YouTube content partners that own and manage many different YouTube channels. It allows content owners to authenticate once and get access to all their video and channel data, without having to provide authentication credentials for each individual channel. The CMS account that the user authenticates with must be linked to the specified YouTube content owner. To upload a banner for a channel managed by the content owner, also specify the `onBehalfOfContentOwnerChannel` parameter.
     */
    onBehalfOfContentOwner?: string;
    /**
     * This parameter can only be used in a properly [authorized request](https://developers.google.com/youtube/data/guides/authentication), and is intended exclusively for YouTube content partners. The `onBehalfOfContentOwnerChannel` parameter specifies the YouTube channel ID of the channel for which the banner image is being uploaded. Specify this parameter together with `onBehalfOfContentOwner` to target a channel managed by the content owner. If `channelId` is also set, the request targets that channel instead; if neither is set, the request targets the authenticated user's own channel. This parameter can only be used with `onBehalfOfContentOwner`, the authenticating CMS account must be linked to that content owner, and the specified channel must be linked to that content owner. This parameter allows content owners to authenticate once and perform actions on behalf of the specified channel without providing authentication credentials for each separate channel.
     */
    onBehalfOfContentOwnerChannel?: string;

    /**
     * Request body metadata
     */
    requestBody?: Schema$ChannelBannerResource;

    /**
     * Media metadata
     */
    media?: {
      /**
       * Media mime-type
       */
      mimeType?: string;

      /**
       * Media body contents
       */
      body?: any;
    };
  }

  export class Resource$Channels {
    context: APIRequestContext;
    constructor(context: APIRequestContext) {
      this.context = context;
    }

    /**
     * Returns a collection of zero or more `channel` resources that match the request criteria. **Filters:** Every request must specify exactly one of the following filter parameters: `forHandle`, `forUsername`, `id`, `managedByMe`, or `mine`. Omitting a filter or combining multiple filters returns an HTTP 400 error. **Authorization:** Public channel data retrieved with the `id`, `forHandle`, or `forUsername` filter doesn't require authorization unless you request `part=auditDetails`. Requests that use `mine`, `managedByMe`, or `onBehalfOfContentOwner` require OAuth 2.0 authorization. Requesting `part=auditDetails` requires an OAuth 2.0 token with the `https://www.googleapis.com/auth/youtubepartner-channel-audit` scope. If the request specifies parts other than `id` and `auditDetails`, the token must also include either the `https://www.googleapis.com/auth/youtube.readonly` or `https://www.googleapis.com/auth/youtubepartner` scope. The channel owner grants access during the audit process, and that access is revoked either when an audit decision is made or two weeks after authorization. See the [channels.list errors](https://developers.google.com/youtube/data/reference/rest/v3/errors#channels_youtube.channels.list) reference for error messages this method returns. For code examples, see [channels.list code snippets](https://developers.google.com/youtube/data/code_samples/code_snippets?method=channels.list).
     * @example
     * ```js
     * // Before running the sample:
     * // - Enable the API at:
     * //   https://console.developers.google.com/apis/api/youtube.googleapis.com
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
     * const youtube = google.youtube('v3');
     *
     * async function main() {
     *   const auth = new google.auth.GoogleAuth({
     *     // Scopes can be specified either as an array or as a single, space-delimited string.
     *     scopes: [
     *       'https://www.googleapis.com/auth/youtube',
     *       'https://www.googleapis.com/auth/youtube.force-ssl',
     *       'https://www.googleapis.com/auth/youtube.readonly',
     *       'https://www.googleapis.com/auth/youtubepartner',
     *       'https://www.googleapis.com/auth/youtubepartner-channel-audit',
     *     ],
     *   });
     *
     *   // Acquire an auth client, and bind it to all future calls
     *   const authClient = await auth.getClient();
     *   google.options({auth: authClient});
     *
     *   // Do the magic
     *   const res = await youtube.channels.list({
     *     // Deprecated: This parameter isn't supported.
     *     categoryId: 'placeholder-value',
     *     // Specifies a YouTube handle, thereby requesting the channel associated with that handle. The string can optionally begin with the `@` symbol. For example, specify `GoogleDevelopers` or `@GoogleDevelopers` for the Google for Developers channel.
     *     forHandle: 'placeholder-value',
     *     // Specifies a YouTube username, thereby requesting the channel associated with that username.
     *     forUsername: 'placeholder-value',
     *     // Instructs the API to return localized resource metadata for a specific application language that the YouTube website supports. The API returns the localized metadata in `snippet.localized`. If no localization exists for the specified language, the API falls back to `snippet.defaultLanguage`. The parameter value must be a language code included in the list returned by the [`i18nLanguages.list`](https://developers.google.com/youtube/data/reference/rest/v3/i18nLanguages/list) method of the [`i18nLanguages`](https://developers.google.com/youtube/data/reference/rest/v3/i18nLanguages) resource (for example, `en_US` or `es_MX`).
     *     hl: 'placeholder-value',
     *     // Specifies a comma-separated list of the YouTube channel ID(s) for the resource(s) that are being retrieved. A single request can specify up to 50 channel IDs.
     *     id: 'placeholder-value',
     *     // Indicates whether to return only channels managed by the authenticated YouTube content owner. This parameter is intended only for YouTube content partners, and you must also set the `onBehalfOfContentOwner` parameter.
     *     managedByMe: 'placeholder-value',
     *     // Specifies the maximum number of items that should be returned in the result set. Acceptable values are `0` to `50`, inclusive. The default value is `5`.
     *     maxResults: 'placeholder-value',
     *     // Indicates whether to return only channels owned by the authenticated user. Set this parameter to `true` to instruct the API to only return channels owned by the authenticated user.
     *     mine: 'placeholder-value',
     *     // Return the channels subscribed to the authenticated user
     *     mySubscribers: 'placeholder-value',
     *     // Indicates that the request's authorization credentials identify a YouTube CMS user who is acting on behalf of the content owner specified in the parameter value. This parameter is intended exclusively for YouTube content partners that own and manage many different YouTube channels. It allows content owners to authenticate once and access all their video and channel data, without having to provide authentication credentials for each individual channel. You must use OAuth 2.0 authorization when setting this parameter, and the CMS account that the user authenticates with must be linked to the specified YouTube content owner. This parameter can't be combined with the `mine` filter, and is intended for use with the `id` and `managedByMe` filters.
     *     onBehalfOfContentOwner: 'placeholder-value',
     *     // Identifies a specific page in the result set that should be returned. In an API response, the `nextPageToken` property identifies the next page that can be retrieved.
     *     pageToken: 'placeholder-value',
     *     // Required. Specifies a comma-separated list of one or more `channel` resource properties that the API response includes. If the parameter identifies a property that contains child properties, the child properties are included in the response. For example, in a `channel` resource, the `contentDetails` property contains other properties, such as `uploads`. As such, if you set `part=contentDetails`, the API response also contains all of those nested properties. Valid part values are `auditDetails`, `brandingSettings`, `contentDetails`, `contentOwnerDetails`, `id`, `localizations`, `snippet`, `statistics`, `status`, and `topicDetails`.
     *     part: 'placeholder-value',
     *   });
     *   console.log(res.data);
     *
     *   // Example response
     *   // {
     *   //   "etag": "my_etag",
     *   //   "eventId": "my_eventId",
     *   //   "items": [],
     *   //   "kind": "my_kind",
     *   //   "nextPageToken": "my_nextPageToken",
     *   //   "pageInfo": {},
     *   //   "prevPageToken": "my_prevPageToken",
     *   //   "tokenPagination": {},
     *   //   "visitorId": "my_visitorId"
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
      params: Params$Resource$Channels$List,
      options: StreamMethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Readable>>;
    list(
      params?: Params$Resource$Channels$List,
      options?: MethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Schema$ChannelListResponse>>;
    list(
      params: Params$Resource$Channels$List,
      options: StreamMethodOptions | BodyResponseCallback<Readable>,
      callback: BodyResponseCallback<Readable>
    ): void;
    list(
      params: Params$Resource$Channels$List,
      options: MethodOptions | BodyResponseCallback<Schema$ChannelListResponse>,
      callback: BodyResponseCallback<Schema$ChannelListResponse>
    ): void;
    list(
      params: Params$Resource$Channels$List,
      callback: BodyResponseCallback<Schema$ChannelListResponse>
    ): void;
    list(callback: BodyResponseCallback<Schema$ChannelListResponse>): void;
    list(
      paramsOrCallback?:
        | Params$Resource$Channels$List
        | BodyResponseCallback<Schema$ChannelListResponse>
        | BodyResponseCallback<Readable>,
      optionsOrCallback?:
        | MethodOptions
        | StreamMethodOptions
        | BodyResponseCallback<Schema$ChannelListResponse>
        | BodyResponseCallback<Readable>,
      callback?:
        | BodyResponseCallback<Schema$ChannelListResponse>
        | BodyResponseCallback<Readable>
    ):
      | void
      | Promise<GaxiosResponseWithHTTP2<Schema$ChannelListResponse>>
      | Promise<GaxiosResponseWithHTTP2<Readable>> {
      let params = (paramsOrCallback || {}) as Params$Resource$Channels$List;
      let options = (optionsOrCallback || {}) as MethodOptions;

      if (typeof paramsOrCallback === 'function') {
        callback = paramsOrCallback;
        params = {} as Params$Resource$Channels$List;
        options = {};
      }

      if (typeof optionsOrCallback === 'function') {
        callback = optionsOrCallback;
        options = {};
      }

      const rootUrl = options.rootUrl || 'https://youtube.googleapis.com/';
      const parameters = {
        options: Object.assign(
          {
            url: (rootUrl + '/youtube/v3/channels').replace(
              /([^:]\/)\/+/g,
              '$1'
            ),
            method: 'GET',
            apiVersion: '',
          },
          options
        ),
        params,
        requiredParams: ['part'],
        pathParams: [],
        context: this.context,
      };
      if (callback) {
        createAPIRequest<Schema$ChannelListResponse>(
          parameters,
          callback as BodyResponseCallback<unknown>
        );
      } else {
        return createAPIRequest<Schema$ChannelListResponse>(parameters);
      }
    }

    /**
     * Modifies a channel's metadata, including `brandingSettings`, `localizations`, and `status`. Requires OAuth 2.0 authorization. **Request body properties:** Include `id` in the request body to identify the channel being updated, along with any writable properties for the parts listed in the `part` parameter: * `id` (required) * `brandingSettings.channel.country` * `brandingSettings.channel.defaultLanguage` * `brandingSettings.channel.description` * `brandingSettings.channel.keywords` * `brandingSettings.channel.trackingAnalyticsAccountId` * `brandingSettings.channel.unsubscribedTrailer` * `localizations.(key).title` * `localizations.(key).description` * `status.selfDeclaredMadeForKids` When `part` includes `brandingSettings`, the API overwrites all existing values for writable `brandingSettings.channel` properties. Omitting a writable property clears its existing value, except omitting `brandingSettings.channel.defaultLanguage` sets the default language to `"en"`. The API ignores values supplied for `brandingSettings.channel.title`. It ignores `brandingSettings.image` only when accompanied by `brandingSettings.channel` properties; a `part=brandingSettings` request with only `brandingSettings.image` returns an HTTP 400 error. Use [`channelBanners.insert`](https://developers.google.com/youtube/data/reference/rest/v3/channelBanners/insert) to update the channel banner directly. See the [channels.update errors](https://developers.google.com/youtube/data/reference/rest/v3/errors#channels_youtube.channels.update) reference for error messages this method returns. For code examples, see [channels.update code snippets](https://developers.google.com/youtube/data/code_samples/code_snippets?method=channels.update).
     * @example
     * ```js
     * // Before running the sample:
     * // - Enable the API at:
     * //   https://console.developers.google.com/apis/api/youtube.googleapis.com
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
     * const youtube = google.youtube('v3');
     *
     * async function main() {
     *   const auth = new google.auth.GoogleAuth({
     *     // Scopes can be specified either as an array or as a single, space-delimited string.
     *     scopes: [
     *       'https://www.googleapis.com/auth/youtube',
     *       'https://www.googleapis.com/auth/youtube.force-ssl',
     *       'https://www.googleapis.com/auth/youtubepartner',
     *     ],
     *   });
     *
     *   // Acquire an auth client, and bind it to all future calls
     *   const authClient = await auth.getClient();
     *   google.options({auth: authClient});
     *
     *   // Do the magic
     *   const res = await youtube.channels.update({
     *     // Indicates that the authenticated user is acting on behalf of the content owner specified in the parameter value. This parameter is intended exclusively for YouTube content partners that own and manage many different YouTube channels. It allows content owners to authenticate once and access all their video and channel data, without having to provide authentication credentials for each individual channel. You must use OAuth 2.0 authorization when setting this parameter, and the actual CMS account that the user authenticates with must be linked to the specified YouTube content owner. If this parameter is omitted, a request authenticated with credentials for a CMS content owner user acting on a managed channel executes under the authenticated user's direct context and returns an HTTP 403 Forbidden error.
     *     onBehalfOfContentOwner: 'placeholder-value',
     *     // Required. Serves two purposes in this operation: it identifies the properties that the write operation sets as well as the properties that the API response includes. The API allows the parameter value to include `brandingSettings`, `localizations`, `status`, and `id`. You must update `brandingSettings` in a separate request; it can't be combined with other updatable parts in a single request. You can combine `localizations` and `status` in the same request. Each updatable part listed in this parameter must also be included in the request body, and every updatable part present in the request body must be listed in this parameter. This method overrides existing values for all mutable properties contained in the specified parts.
     *     part: 'placeholder-value',
     *
     *     // Request body metadata
     *     requestBody: {
     *       // request body parameters
     *       // {
     *       //   "auditDetails": {},
     *       //   "brandingSettings": {},
     *       //   "contentDetails": {},
     *       //   "contentOwnerDetails": {},
     *       //   "conversionPings": {},
     *       //   "etag": "my_etag",
     *       //   "id": "my_id",
     *       //   "kind": "my_kind",
     *       //   "localizations": {},
     *       //   "snippet": {},
     *       //   "statistics": {},
     *       //   "status": {},
     *       //   "topicDetails": {}
     *       // }
     *     },
     *   });
     *   console.log(res.data);
     *
     *   // Example response
     *   // {
     *   //   "auditDetails": {},
     *   //   "brandingSettings": {},
     *   //   "contentDetails": {},
     *   //   "contentOwnerDetails": {},
     *   //   "conversionPings": {},
     *   //   "etag": "my_etag",
     *   //   "id": "my_id",
     *   //   "kind": "my_kind",
     *   //   "localizations": {},
     *   //   "snippet": {},
     *   //   "statistics": {},
     *   //   "status": {},
     *   //   "topicDetails": {}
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
    update(
      params: Params$Resource$Channels$Update,
      options: StreamMethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Readable>>;
    update(
      params?: Params$Resource$Channels$Update,
      options?: MethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Schema$Channel>>;
    update(
      params: Params$Resource$Channels$Update,
      options: StreamMethodOptions | BodyResponseCallback<Readable>,
      callback: BodyResponseCallback<Readable>
    ): void;
    update(
      params: Params$Resource$Channels$Update,
      options: MethodOptions | BodyResponseCallback<Schema$Channel>,
      callback: BodyResponseCallback<Schema$Channel>
    ): void;
    update(
      params: Params$Resource$Channels$Update,
      callback: BodyResponseCallback<Schema$Channel>
    ): void;
    update(callback: BodyResponseCallback<Schema$Channel>): void;
    update(
      paramsOrCallback?:
        | Params$Resource$Channels$Update
        | BodyResponseCallback<Schema$Channel>
        | BodyResponseCallback<Readable>,
      optionsOrCallback?:
        | MethodOptions
        | StreamMethodOptions
        | BodyResponseCallback<Schema$Channel>
        | BodyResponseCallback<Readable>,
      callback?:
        BodyResponseCallback<Schema$Channel> | BodyResponseCallback<Readable>
    ):
      | void
      | Promise<GaxiosResponseWithHTTP2<Schema$Channel>>
      | Promise<GaxiosResponseWithHTTP2<Readable>> {
      let params = (paramsOrCallback || {}) as Params$Resource$Channels$Update;
      let options = (optionsOrCallback || {}) as MethodOptions;

      if (typeof paramsOrCallback === 'function') {
        callback = paramsOrCallback;
        params = {} as Params$Resource$Channels$Update;
        options = {};
      }

      if (typeof optionsOrCallback === 'function') {
        callback = optionsOrCallback;
        options = {};
      }

      const rootUrl = options.rootUrl || 'https://youtube.googleapis.com/';
      const parameters = {
        options: Object.assign(
          {
            url: (rootUrl + '/youtube/v3/channels').replace(
              /([^:]\/)\/+/g,
              '$1'
            ),
            method: 'PUT',
            apiVersion: '',
          },
          options
        ),
        params,
        requiredParams: ['part'],
        pathParams: [],
        context: this.context,
      };
      if (callback) {
        createAPIRequest<Schema$Channel>(
          parameters,
          callback as BodyResponseCallback<unknown>
        );
      } else {
        return createAPIRequest<Schema$Channel>(parameters);
      }
    }
  }

  export interface Params$Resource$Channels$List extends StandardParameters {
    /**
     * Deprecated: This parameter isn't supported.
     */
    categoryId?: string;
    /**
     * Specifies a YouTube handle, thereby requesting the channel associated with that handle. The string can optionally begin with the `@` symbol. For example, specify `GoogleDevelopers` or `@GoogleDevelopers` for the Google for Developers channel.
     */
    forHandle?: string;
    /**
     * Specifies a YouTube username, thereby requesting the channel associated with that username.
     */
    forUsername?: string;
    /**
     * Instructs the API to return localized resource metadata for a specific application language that the YouTube website supports. The API returns the localized metadata in `snippet.localized`. If no localization exists for the specified language, the API falls back to `snippet.defaultLanguage`. The parameter value must be a language code included in the list returned by the [`i18nLanguages.list`](https://developers.google.com/youtube/data/reference/rest/v3/i18nLanguages/list) method of the [`i18nLanguages`](https://developers.google.com/youtube/data/reference/rest/v3/i18nLanguages) resource (for example, `en_US` or `es_MX`).
     */
    hl?: string;
    /**
     * Specifies a comma-separated list of the YouTube channel ID(s) for the resource(s) that are being retrieved. A single request can specify up to 50 channel IDs.
     */
    id?: string[];
    /**
     * Indicates whether to return only channels managed by the authenticated YouTube content owner. This parameter is intended only for YouTube content partners, and you must also set the `onBehalfOfContentOwner` parameter.
     */
    managedByMe?: boolean;
    /**
     * Specifies the maximum number of items that should be returned in the result set. Acceptable values are `0` to `50`, inclusive. The default value is `5`.
     */
    maxResults?: number;
    /**
     * Indicates whether to return only channels owned by the authenticated user. Set this parameter to `true` to instruct the API to only return channels owned by the authenticated user.
     */
    mine?: boolean;
    /**
     * Return the channels subscribed to the authenticated user
     */
    mySubscribers?: boolean;
    /**
     * Indicates that the request's authorization credentials identify a YouTube CMS user who is acting on behalf of the content owner specified in the parameter value. This parameter is intended exclusively for YouTube content partners that own and manage many different YouTube channels. It allows content owners to authenticate once and access all their video and channel data, without having to provide authentication credentials for each individual channel. You must use OAuth 2.0 authorization when setting this parameter, and the CMS account that the user authenticates with must be linked to the specified YouTube content owner. This parameter can't be combined with the `mine` filter, and is intended for use with the `id` and `managedByMe` filters.
     */
    onBehalfOfContentOwner?: string;
    /**
     * Identifies a specific page in the result set that should be returned. In an API response, the `nextPageToken` property identifies the next page that can be retrieved.
     */
    pageToken?: string;
    /**
     * Required. Specifies a comma-separated list of one or more `channel` resource properties that the API response includes. If the parameter identifies a property that contains child properties, the child properties are included in the response. For example, in a `channel` resource, the `contentDetails` property contains other properties, such as `uploads`. As such, if you set `part=contentDetails`, the API response also contains all of those nested properties. Valid part values are `auditDetails`, `brandingSettings`, `contentDetails`, `contentOwnerDetails`, `id`, `localizations`, `snippet`, `statistics`, `status`, and `topicDetails`.
     */
    part?: string[];
  }
  export interface Params$Resource$Channels$Update extends StandardParameters {
    /**
     * Indicates that the authenticated user is acting on behalf of the content owner specified in the parameter value. This parameter is intended exclusively for YouTube content partners that own and manage many different YouTube channels. It allows content owners to authenticate once and access all their video and channel data, without having to provide authentication credentials for each individual channel. You must use OAuth 2.0 authorization when setting this parameter, and the actual CMS account that the user authenticates with must be linked to the specified YouTube content owner. If this parameter is omitted, a request authenticated with credentials for a CMS content owner user acting on a managed channel executes under the authenticated user's direct context and returns an HTTP 403 Forbidden error.
     */
    onBehalfOfContentOwner?: string;
    /**
     * Required. Serves two purposes in this operation: it identifies the properties that the write operation sets as well as the properties that the API response includes. The API allows the parameter value to include `brandingSettings`, `localizations`, `status`, and `id`. You must update `brandingSettings` in a separate request; it can't be combined with other updatable parts in a single request. You can combine `localizations` and `status` in the same request. Each updatable part listed in this parameter must also be included in the request body, and every updatable part present in the request body must be listed in this parameter. This method overrides existing values for all mutable properties contained in the specified parts.
     */
    part?: string[];

    /**
     * Request body metadata
     */
    requestBody?: Schema$Channel;
  }

  export class Resource$Channelsections {
    context: APIRequestContext;
    constructor(context: APIRequestContext) {
      this.context = context;
    }

    /**
     * Deletes a channel section. For method-specific error responses, see [channelSections.delete errors](https://developers.google.com/youtube/data/reference/rest/v3/errors#channelSections_youtube.channelSections.delete). For code examples, see [channelSections.delete code snippets](https://developers.google.com/youtube/data/code_samples/code_snippets?method=channelSections.delete).
     * @example
     * ```js
     * // Before running the sample:
     * // - Enable the API at:
     * //   https://console.developers.google.com/apis/api/youtube.googleapis.com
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
     * const youtube = google.youtube('v3');
     *
     * async function main() {
     *   const auth = new google.auth.GoogleAuth({
     *     // Scopes can be specified either as an array or as a single, space-delimited string.
     *     scopes: [
     *       'https://www.googleapis.com/auth/youtube',
     *       'https://www.googleapis.com/auth/youtube.force-ssl',
     *       'https://www.googleapis.com/auth/youtubepartner',
     *     ],
     *   });
     *
     *   // Acquire an auth client, and bind it to all future calls
     *   const authClient = await auth.getClient();
     *   google.options({auth: authClient});
     *
     *   // Do the magic
     *   const res = await youtube.channelSections.delete({
     *     // Required. Specifies the ID that uniquely identifies the channel section to delete. In a `channelSection` resource, the `id` property specifies the section's ID.
     *     id: 'placeholder-value',
     *     // This parameter can only be used in a properly [authorized request](https://developers.google.com/youtube/data/guides/authentication), and is intended exclusively for YouTube content partners. The `onBehalfOfContentOwner` parameter indicates that the request's authorization credentials identify a YouTube CMS user who is acting on behalf of the content owner specified in the parameter value. This parameter is intended for YouTube content partners that own and manage many different YouTube channels. It allows content owners to authenticate once and get access to all their video and channel data, without having to provide authentication credentials for each individual channel. The CMS account that the user authenticates with must be linked to the specified YouTube content owner.
     *     onBehalfOfContentOwner: 'placeholder-value',
     *   });
     *   console.log(res.data);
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
    delete(
      params: Params$Resource$Channelsections$Delete,
      options: StreamMethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Readable>>;
    delete(
      params?: Params$Resource$Channelsections$Delete,
      options?: MethodOptions
    ): Promise<GaxiosResponseWithHTTP2<void>>;
    delete(
      params: Params$Resource$Channelsections$Delete,
      options: StreamMethodOptions | BodyResponseCallback<Readable>,
      callback: BodyResponseCallback<Readable>
    ): void;
    delete(
      params: Params$Resource$Channelsections$Delete,
      options: MethodOptions | BodyResponseCallback<void>,
      callback: BodyResponseCallback<void>
    ): void;
    delete(
      params: Params$Resource$Channelsections$Delete,
      callback: BodyResponseCallback<void>
    ): void;
    delete(callback: BodyResponseCallback<void>): void;
    delete(
      paramsOrCallback?:
        | Params$Resource$Channelsections$Delete
        | BodyResponseCallback<void>
        | BodyResponseCallback<Readable>,
      optionsOrCallback?:
        | MethodOptions
        | StreamMethodOptions
        | BodyResponseCallback<void>
        | BodyResponseCallback<Readable>,
      callback?: BodyResponseCallback<void> | BodyResponseCallback<Readable>
    ):
      | void
      | Promise<GaxiosResponseWithHTTP2<void>>
      | Promise<GaxiosResponseWithHTTP2<Readable>> {
      let params = (paramsOrCallback ||
        {}) as Params$Resource$Channelsections$Delete;
      let options = (optionsOrCallback || {}) as MethodOptions;

      if (typeof paramsOrCallback === 'function') {
        callback = paramsOrCallback;
        params = {} as Params$Resource$Channelsections$Delete;
        options = {};
      }

      if (typeof optionsOrCallback === 'function') {
        callback = optionsOrCallback;
        options = {};
      }

      const rootUrl = options.rootUrl || 'https://youtube.googleapis.com/';
      const parameters = {
        options: Object.assign(
          {
            url: (rootUrl + '/youtube/v3/channelSections').replace(
              /([^:]\/)\/+/g,
              '$1'
            ),
            method: 'DELETE',
            apiVersion: '',
          },
          options
        ),
        params,
        requiredParams: ['id'],
        pathParams: [],
        context: this.context,
      };
      if (callback) {
        createAPIRequest<void>(
          parameters,
          callback as BodyResponseCallback<unknown>
        );
      } else {
        return createAPIRequest<void>(parameters);
      }
    }

    /**
     * Adds a channel section to the authenticated user's channel. A channel can create a maximum of 10 channel sections. In the request body, provide a `channelSection` resource. You must specify `snippet.type`. Depending on `snippet.type`, you must also specify `contentDetails.playlists` (for `singlePlaylist` or `multiplePlaylists`) or `contentDetails.channels` (for `multipleChannels`), and you should specify `snippet.title` (for `multiplePlaylists` or `multipleChannels`). You can set values for `snippet.type`, `snippet.title`, `snippet.position`, `contentDetails.playlists`, and `contentDetails.channels`. For method-specific error responses, see [channelSections.insert errors](https://developers.google.com/youtube/data/reference/rest/v3/errors#channelSections_youtube.channelSections.insert). For code examples, see [channelSections.insert code snippets](https://developers.google.com/youtube/data/code_samples/code_snippets?method=channelSections.insert).
     * @example
     * ```js
     * // Before running the sample:
     * // - Enable the API at:
     * //   https://console.developers.google.com/apis/api/youtube.googleapis.com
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
     * const youtube = google.youtube('v3');
     *
     * async function main() {
     *   const auth = new google.auth.GoogleAuth({
     *     // Scopes can be specified either as an array or as a single, space-delimited string.
     *     scopes: [
     *       'https://www.googleapis.com/auth/youtube',
     *       'https://www.googleapis.com/auth/youtube.force-ssl',
     *       'https://www.googleapis.com/auth/youtubepartner',
     *     ],
     *   });
     *
     *   // Acquire an auth client, and bind it to all future calls
     *   const authClient = await auth.getClient();
     *   google.options({auth: authClient});
     *
     *   // Do the magic
     *   const res = await youtube.channelSections.insert({
     *     // This parameter can only be used in a properly [authorized request](https://developers.google.com/youtube/data/guides/authentication), and is intended exclusively for YouTube content partners. The `onBehalfOfContentOwner` parameter indicates that the request's authorization credentials identify a YouTube CMS user who is acting on behalf of the content owner specified in the parameter value. This parameter is intended for YouTube content partners that own and manage many different YouTube channels. It allows content owners to authenticate once and get access to all their video and channel data, without having to provide authentication credentials for each individual channel. The CMS account that the user authenticates with must be linked to the specified YouTube content owner. To add a channel section to a channel managed by the content owner, also specify the `onBehalfOfContentOwnerChannel` parameter.
     *     onBehalfOfContentOwner: 'placeholder-value',
     *     // This parameter can only be used in a properly [authorized request](https://developers.google.com/youtube/data/guides/authentication), and is intended exclusively for YouTube content partners. The `onBehalfOfContentOwnerChannel` parameter specifies the YouTube channel ID of the channel to which the channel section is being added. Specify this parameter together with `onBehalfOfContentOwner` to target a channel managed by the content owner; without it, the request targets the authenticated user's own channel. This parameter can only be used with `onBehalfOfContentOwner`, the authenticating CMS account must be linked to that content owner, and the specified channel must be linked to that content owner. This parameter allows content owners to authenticate once and perform actions on behalf of the specified channel without providing authentication credentials for each separate channel.
     *     onBehalfOfContentOwnerChannel: 'placeholder-value',
     *     // Required. Serves two purposes in this operation: identifies the properties that the write operation sets and the properties that the API response includes. Valid values are `contentDetails`, `id`, and `snippet`. You must include `snippet`, and you must also include `contentDetails` when `snippet.type` is `singlePlaylist`, `multiplePlaylists`, or `multipleChannels`.
     *     part: 'placeholder-value',
     *
     *     // Request body metadata
     *     requestBody: {
     *       // request body parameters
     *       // {
     *       //   "contentDetails": {},
     *       //   "etag": "my_etag",
     *       //   "id": "my_id",
     *       //   "kind": "my_kind",
     *       //   "localizations": {},
     *       //   "snippet": {},
     *       //   "targeting": {}
     *       // }
     *     },
     *   });
     *   console.log(res.data);
     *
     *   // Example response
     *   // {
     *   //   "contentDetails": {},
     *   //   "etag": "my_etag",
     *   //   "id": "my_id",
     *   //   "kind": "my_kind",
     *   //   "localizations": {},
     *   //   "snippet": {},
     *   //   "targeting": {}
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
    insert(
      params: Params$Resource$Channelsections$Insert,
      options: StreamMethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Readable>>;
    insert(
      params?: Params$Resource$Channelsections$Insert,
      options?: MethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Schema$ChannelSection>>;
    insert(
      params: Params$Resource$Channelsections$Insert,
      options: StreamMethodOptions | BodyResponseCallback<Readable>,
      callback: BodyResponseCallback<Readable>
    ): void;
    insert(
      params: Params$Resource$Channelsections$Insert,
      options: MethodOptions | BodyResponseCallback<Schema$ChannelSection>,
      callback: BodyResponseCallback<Schema$ChannelSection>
    ): void;
    insert(
      params: Params$Resource$Channelsections$Insert,
      callback: BodyResponseCallback<Schema$ChannelSection>
    ): void;
    insert(callback: BodyResponseCallback<Schema$ChannelSection>): void;
    insert(
      paramsOrCallback?:
        | Params$Resource$Channelsections$Insert
        | BodyResponseCallback<Schema$ChannelSection>
        | BodyResponseCallback<Readable>,
      optionsOrCallback?:
        | MethodOptions
        | StreamMethodOptions
        | BodyResponseCallback<Schema$ChannelSection>
        | BodyResponseCallback<Readable>,
      callback?:
        | BodyResponseCallback<Schema$ChannelSection>
        | BodyResponseCallback<Readable>
    ):
      | void
      | Promise<GaxiosResponseWithHTTP2<Schema$ChannelSection>>
      | Promise<GaxiosResponseWithHTTP2<Readable>> {
      let params = (paramsOrCallback ||
        {}) as Params$Resource$Channelsections$Insert;
      let options = (optionsOrCallback || {}) as MethodOptions;

      if (typeof paramsOrCallback === 'function') {
        callback = paramsOrCallback;
        params = {} as Params$Resource$Channelsections$Insert;
        options = {};
      }

      if (typeof optionsOrCallback === 'function') {
        callback = optionsOrCallback;
        options = {};
      }

      const rootUrl = options.rootUrl || 'https://youtube.googleapis.com/';
      const parameters = {
        options: Object.assign(
          {
            url: (rootUrl + '/youtube/v3/channelSections').replace(
              /([^:]\/)\/+/g,
              '$1'
            ),
            method: 'POST',
            apiVersion: '',
          },
          options
        ),
        params,
        requiredParams: ['part'],
        pathParams: [],
        context: this.context,
      };
      if (callback) {
        createAPIRequest<Schema$ChannelSection>(
          parameters,
          callback as BodyResponseCallback<unknown>
        );
      } else {
        return createAPIRequest<Schema$ChannelSection>(parameters);
      }
    }

    /**
     * Returns a list of `channelSection` resources that match the API request criteria. Requests that use the `channelId` or `id` filter don't require OAuth 2.0 authorization for public channels. Requests that use `mine=true` or `onBehalfOfContentOwner` require authorization. For method-specific error responses, see [channelSections.list errors](https://developers.google.com/youtube/data/reference/rest/v3/errors#channelSections_youtube.channelSections.list). For code examples, see [channelSections.list code snippets](https://developers.google.com/youtube/data/code_samples/code_snippets?method=channelSections.list).
     * @example
     * ```js
     * // Before running the sample:
     * // - Enable the API at:
     * //   https://console.developers.google.com/apis/api/youtube.googleapis.com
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
     * const youtube = google.youtube('v3');
     *
     * async function main() {
     *   const auth = new google.auth.GoogleAuth({
     *     // Scopes can be specified either as an array or as a single, space-delimited string.
     *     scopes: [
     *       'https://www.googleapis.com/auth/youtube',
     *       'https://www.googleapis.com/auth/youtube.force-ssl',
     *       'https://www.googleapis.com/auth/youtube.readonly',
     *       'https://www.googleapis.com/auth/youtubepartner',
     *     ],
     *   });
     *
     *   // Acquire an auth client, and bind it to all future calls
     *   const authClient = await auth.getClient();
     *   google.options({auth: authClient});
     *
     *   // Do the magic
     *   const res = await youtube.channelSections.list({
     *     // Specifies a YouTube channel ID to retrieve only that channel's sections. Specify exactly one filter parameter (`channelId`, `id`, or `mine`). Requests that specify `channelId` don't require OAuth 2.0 authorization for public channels.
     *     channelId: 'placeholder-value',
     *     // Deprecated: Previously supported retrieving localized metadata for a channel section, which is no longer supported in YouTube Studio or the YouTube app. When set, the API still validates the value as a supported language code but ignores it when building the response.
     *     hl: 'placeholder-value',
     *     // Specifies a comma-separated list of IDs that uniquely identify the `channelSection` resources to retrieve (up to 50 IDs by default). Specify exactly one filter parameter (`channelId`, `id`, or `mine`). Requests that specify `id` don't require OAuth 2.0 authorization for public channels.
     *     id: 'placeholder-value',
     *     // Set this parameter's value to `true` to retrieve a feed of the channel sections associated with the authenticated user's YouTube channel. Requires OAuth 2.0 authorization and can't be combined with `onBehalfOfContentOwner`. Specify exactly one filter parameter (`channelId`, `id`, or `mine`).
     *     mine: 'placeholder-value',
     *     // This parameter can only be used in a properly [authorized request](https://developers.google.com/youtube/data/guides/authentication), and is intended exclusively for YouTube content partners. The `onBehalfOfContentOwner` parameter indicates that the request's authorization credentials identify a YouTube CMS user who is acting on behalf of the content owner specified in the parameter value. This parameter is intended for YouTube content partners that own and manage many different YouTube channels. It allows content owners to authenticate once and get access to all their video and channel data, without having to provide authentication credentials for each individual channel. The CMS account that the user authenticates with must be linked to the specified YouTube content owner. This parameter can't be combined with `mine=true`.
     *     onBehalfOfContentOwner: 'placeholder-value',
     *     // Required. Specifies a comma-separated list of one or more `channelSection` resource properties that the API response includes. If the parameter identifies a property that contains child properties, the child properties are included in the response. For example, in a `channelSection` resource, the `snippet` property contains properties such as a display title for the section. Setting `part=snippet` returns all of those nested properties. Valid values are `contentDetails`, `id`, and `snippet`.
     *     part: 'placeholder-value',
     *   });
     *   console.log(res.data);
     *
     *   // Example response
     *   // {
     *   //   "etag": "my_etag",
     *   //   "eventId": "my_eventId",
     *   //   "items": [],
     *   //   "kind": "my_kind",
     *   //   "visitorId": "my_visitorId"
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
      params: Params$Resource$Channelsections$List,
      options: StreamMethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Readable>>;
    list(
      params?: Params$Resource$Channelsections$List,
      options?: MethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Schema$ChannelSectionListResponse>>;
    list(
      params: Params$Resource$Channelsections$List,
      options: StreamMethodOptions | BodyResponseCallback<Readable>,
      callback: BodyResponseCallback<Readable>
    ): void;
    list(
      params: Params$Resource$Channelsections$List,
      options:
        MethodOptions | BodyResponseCallback<Schema$ChannelSectionListResponse>,
      callback: BodyResponseCallback<Schema$ChannelSectionListResponse>
    ): void;
    list(
      params: Params$Resource$Channelsections$List,
      callback: BodyResponseCallback<Schema$ChannelSectionListResponse>
    ): void;
    list(
      callback: BodyResponseCallback<Schema$ChannelSectionListResponse>
    ): void;
    list(
      paramsOrCallback?:
        | Params$Resource$Channelsections$List
        | BodyResponseCallback<Schema$ChannelSectionListResponse>
        | BodyResponseCallback<Readable>,
      optionsOrCallback?:
        | MethodOptions
        | StreamMethodOptions
        | BodyResponseCallback<Schema$ChannelSectionListResponse>
        | BodyResponseCallback<Readable>,
      callback?:
        | BodyResponseCallback<Schema$ChannelSectionListResponse>
        | BodyResponseCallback<Readable>
    ):
      | void
      | Promise<GaxiosResponseWithHTTP2<Schema$ChannelSectionListResponse>>
      | Promise<GaxiosResponseWithHTTP2<Readable>> {
      let params = (paramsOrCallback ||
        {}) as Params$Resource$Channelsections$List;
      let options = (optionsOrCallback || {}) as MethodOptions;

      if (typeof paramsOrCallback === 'function') {
        callback = paramsOrCallback;
        params = {} as Params$Resource$Channelsections$List;
        options = {};
      }

      if (typeof optionsOrCallback === 'function') {
        callback = optionsOrCallback;
        options = {};
      }

      const rootUrl = options.rootUrl || 'https://youtube.googleapis.com/';
      const parameters = {
        options: Object.assign(
          {
            url: (rootUrl + '/youtube/v3/channelSections').replace(
              /([^:]\/)\/+/g,
              '$1'
            ),
            method: 'GET',
            apiVersion: '',
          },
          options
        ),
        params,
        requiredParams: ['part'],
        pathParams: [],
        context: this.context,
      };
      if (callback) {
        createAPIRequest<Schema$ChannelSectionListResponse>(
          parameters,
          callback as BodyResponseCallback<unknown>
        );
      } else {
        return createAPIRequest<Schema$ChannelSectionListResponse>(parameters);
      }
    }

    /**
     * Updates a channel section. In the request body, provide a `channelSection` resource. You must specify `id` and `snippet.type`. Depending on `snippet.type`, you must also specify `contentDetails.playlists` (for `singlePlaylist` or `multiplePlaylists`) or `contentDetails.channels` (for `multipleChannels`), and you should specify `snippet.title` (for `multiplePlaylists` or `multipleChannels`). You can set values for `snippet.type`, `snippet.title`, `snippet.position`, `contentDetails.playlists`, and `contentDetails.channels`. Omitting `snippet.title` clears the section's existing title. Omitting `contentDetails.playlists` or `contentDetails.channels` doesn't preserve existing values, so you must still provide them when required by `snippet.type`. Omitting `snippet.position` preserves the section's existing position. For method-specific error responses, see [channelSections.update errors](https://developers.google.com/youtube/data/reference/rest/v3/errors#channelSections_youtube.channelSections.update). For code examples, see [channelSections.update code snippets](https://developers.google.com/youtube/data/code_samples/code_snippets?method=channelSections.update).
     * @example
     * ```js
     * // Before running the sample:
     * // - Enable the API at:
     * //   https://console.developers.google.com/apis/api/youtube.googleapis.com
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
     * const youtube = google.youtube('v3');
     *
     * async function main() {
     *   const auth = new google.auth.GoogleAuth({
     *     // Scopes can be specified either as an array or as a single, space-delimited string.
     *     scopes: [
     *       'https://www.googleapis.com/auth/youtube',
     *       'https://www.googleapis.com/auth/youtube.force-ssl',
     *       'https://www.googleapis.com/auth/youtubepartner',
     *     ],
     *   });
     *
     *   // Acquire an auth client, and bind it to all future calls
     *   const authClient = await auth.getClient();
     *   google.options({auth: authClient});
     *
     *   // Do the magic
     *   const res = await youtube.channelSections.update({
     *     // This parameter can only be used in a properly [authorized request](https://developers.google.com/youtube/data/guides/authentication), and is intended exclusively for YouTube content partners. The `onBehalfOfContentOwner` parameter indicates that the request's authorization credentials identify a YouTube CMS user who is acting on behalf of the content owner specified in the parameter value. This parameter is intended for YouTube content partners that own and manage many different YouTube channels. It allows content owners to authenticate once and get access to all their video and channel data, without having to provide authentication credentials for each individual channel. The CMS account that the user authenticates with must be linked to the specified YouTube content owner.
     *     onBehalfOfContentOwner: 'placeholder-value',
     *     // Required. Serves two purposes in this operation: identifies the properties that the write operation sets and the properties that the API response includes. Valid values are `contentDetails`, `id`, and `snippet`. You must include `snippet`, and you must also include `contentDetails` when `snippet.type` is `singlePlaylist`, `multiplePlaylists`, or `multipleChannels`.
     *     part: 'placeholder-value',
     *
     *     // Request body metadata
     *     requestBody: {
     *       // request body parameters
     *       // {
     *       //   "contentDetails": {},
     *       //   "etag": "my_etag",
     *       //   "id": "my_id",
     *       //   "kind": "my_kind",
     *       //   "localizations": {},
     *       //   "snippet": {},
     *       //   "targeting": {}
     *       // }
     *     },
     *   });
     *   console.log(res.data);
     *
     *   // Example response
     *   // {
     *   //   "contentDetails": {},
     *   //   "etag": "my_etag",
     *   //   "id": "my_id",
     *   //   "kind": "my_kind",
     *   //   "localizations": {},
     *   //   "snippet": {},
     *   //   "targeting": {}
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
    update(
      params: Params$Resource$Channelsections$Update,
      options: StreamMethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Readable>>;
    update(
      params?: Params$Resource$Channelsections$Update,
      options?: MethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Schema$ChannelSection>>;
    update(
      params: Params$Resource$Channelsections$Update,
      options: StreamMethodOptions | BodyResponseCallback<Readable>,
      callback: BodyResponseCallback<Readable>
    ): void;
    update(
      params: Params$Resource$Channelsections$Update,
      options: MethodOptions | BodyResponseCallback<Schema$ChannelSection>,
      callback: BodyResponseCallback<Schema$ChannelSection>
    ): void;
    update(
      params: Params$Resource$Channelsections$Update,
      callback: BodyResponseCallback<Schema$ChannelSection>
    ): void;
    update(callback: BodyResponseCallback<Schema$ChannelSection>): void;
    update(
      paramsOrCallback?:
        | Params$Resource$Channelsections$Update
        | BodyResponseCallback<Schema$ChannelSection>
        | BodyResponseCallback<Readable>,
      optionsOrCallback?:
        | MethodOptions
        | StreamMethodOptions
        | BodyResponseCallback<Schema$ChannelSection>
        | BodyResponseCallback<Readable>,
      callback?:
        | BodyResponseCallback<Schema$ChannelSection>
        | BodyResponseCallback<Readable>
    ):
      | void
      | Promise<GaxiosResponseWithHTTP2<Schema$ChannelSection>>
      | Promise<GaxiosResponseWithHTTP2<Readable>> {
      let params = (paramsOrCallback ||
        {}) as Params$Resource$Channelsections$Update;
      let options = (optionsOrCallback || {}) as MethodOptions;

      if (typeof paramsOrCallback === 'function') {
        callback = paramsOrCallback;
        params = {} as Params$Resource$Channelsections$Update;
        options = {};
      }

      if (typeof optionsOrCallback === 'function') {
        callback = optionsOrCallback;
        options = {};
      }

      const rootUrl = options.rootUrl || 'https://youtube.googleapis.com/';
      const parameters = {
        options: Object.assign(
          {
            url: (rootUrl + '/youtube/v3/channelSections').replace(
              /([^:]\/)\/+/g,
              '$1'
            ),
            method: 'PUT',
            apiVersion: '',
          },
          options
        ),
        params,
        requiredParams: ['part'],
        pathParams: [],
        context: this.context,
      };
      if (callback) {
        createAPIRequest<Schema$ChannelSection>(
          parameters,
          callback as BodyResponseCallback<unknown>
        );
      } else {
        return createAPIRequest<Schema$ChannelSection>(parameters);
      }
    }
  }

  export interface Params$Resource$Channelsections$Delete extends StandardParameters {
    /**
     * Required. Specifies the ID that uniquely identifies the channel section to delete. In a `channelSection` resource, the `id` property specifies the section's ID.
     */
    id?: string;
    /**
     * This parameter can only be used in a properly [authorized request](https://developers.google.com/youtube/data/guides/authentication), and is intended exclusively for YouTube content partners. The `onBehalfOfContentOwner` parameter indicates that the request's authorization credentials identify a YouTube CMS user who is acting on behalf of the content owner specified in the parameter value. This parameter is intended for YouTube content partners that own and manage many different YouTube channels. It allows content owners to authenticate once and get access to all their video and channel data, without having to provide authentication credentials for each individual channel. The CMS account that the user authenticates with must be linked to the specified YouTube content owner.
     */
    onBehalfOfContentOwner?: string;
  }
  export interface Params$Resource$Channelsections$Insert extends StandardParameters {
    /**
     * This parameter can only be used in a properly [authorized request](https://developers.google.com/youtube/data/guides/authentication), and is intended exclusively for YouTube content partners. The `onBehalfOfContentOwner` parameter indicates that the request's authorization credentials identify a YouTube CMS user who is acting on behalf of the content owner specified in the parameter value. This parameter is intended for YouTube content partners that own and manage many different YouTube channels. It allows content owners to authenticate once and get access to all their video and channel data, without having to provide authentication credentials for each individual channel. The CMS account that the user authenticates with must be linked to the specified YouTube content owner. To add a channel section to a channel managed by the content owner, also specify the `onBehalfOfContentOwnerChannel` parameter.
     */
    onBehalfOfContentOwner?: string;
    /**
     * This parameter can only be used in a properly [authorized request](https://developers.google.com/youtube/data/guides/authentication), and is intended exclusively for YouTube content partners. The `onBehalfOfContentOwnerChannel` parameter specifies the YouTube channel ID of the channel to which the channel section is being added. Specify this parameter together with `onBehalfOfContentOwner` to target a channel managed by the content owner; without it, the request targets the authenticated user's own channel. This parameter can only be used with `onBehalfOfContentOwner`, the authenticating CMS account must be linked to that content owner, and the specified channel must be linked to that content owner. This parameter allows content owners to authenticate once and perform actions on behalf of the specified channel without providing authentication credentials for each separate channel.
     */
    onBehalfOfContentOwnerChannel?: string;
    /**
     * Required. Serves two purposes in this operation: identifies the properties that the write operation sets and the properties that the API response includes. Valid values are `contentDetails`, `id`, and `snippet`. You must include `snippet`, and you must also include `contentDetails` when `snippet.type` is `singlePlaylist`, `multiplePlaylists`, or `multipleChannels`.
     */
    part?: string[];

    /**
     * Request body metadata
     */
    requestBody?: Schema$ChannelSection;
  }
  export interface Params$Resource$Channelsections$List extends StandardParameters {
    /**
     * Specifies a YouTube channel ID to retrieve only that channel's sections. Specify exactly one filter parameter (`channelId`, `id`, or `mine`). Requests that specify `channelId` don't require OAuth 2.0 authorization for public channels.
     */
    channelId?: string;
    /**
     * Deprecated: Previously supported retrieving localized metadata for a channel section, which is no longer supported in YouTube Studio or the YouTube app. When set, the API still validates the value as a supported language code but ignores it when building the response.
     */
    hl?: string;
    /**
     * Specifies a comma-separated list of IDs that uniquely identify the `channelSection` resources to retrieve (up to 50 IDs by default). Specify exactly one filter parameter (`channelId`, `id`, or `mine`). Requests that specify `id` don't require OAuth 2.0 authorization for public channels.
     */
    id?: string[];
    /**
     * Set this parameter's value to `true` to retrieve a feed of the channel sections associated with the authenticated user's YouTube channel. Requires OAuth 2.0 authorization and can't be combined with `onBehalfOfContentOwner`. Specify exactly one filter parameter (`channelId`, `id`, or `mine`).
     */
    mine?: boolean;
    /**
     * This parameter can only be used in a properly [authorized request](https://developers.google.com/youtube/data/guides/authentication), and is intended exclusively for YouTube content partners. The `onBehalfOfContentOwner` parameter indicates that the request's authorization credentials identify a YouTube CMS user who is acting on behalf of the content owner specified in the parameter value. This parameter is intended for YouTube content partners that own and manage many different YouTube channels. It allows content owners to authenticate once and get access to all their video and channel data, without having to provide authentication credentials for each individual channel. The CMS account that the user authenticates with must be linked to the specified YouTube content owner. This parameter can't be combined with `mine=true`.
     */
    onBehalfOfContentOwner?: string;
    /**
     * Required. Specifies a comma-separated list of one or more `channelSection` resource properties that the API response includes. If the parameter identifies a property that contains child properties, the child properties are included in the response. For example, in a `channelSection` resource, the `snippet` property contains properties such as a display title for the section. Setting `part=snippet` returns all of those nested properties. Valid values are `contentDetails`, `id`, and `snippet`.
     */
    part?: string[];
  }
  export interface Params$Resource$Channelsections$Update extends StandardParameters {
    /**
     * This parameter can only be used in a properly [authorized request](https://developers.google.com/youtube/data/guides/authentication), and is intended exclusively for YouTube content partners. The `onBehalfOfContentOwner` parameter indicates that the request's authorization credentials identify a YouTube CMS user who is acting on behalf of the content owner specified in the parameter value. This parameter is intended for YouTube content partners that own and manage many different YouTube channels. It allows content owners to authenticate once and get access to all their video and channel data, without having to provide authentication credentials for each individual channel. The CMS account that the user authenticates with must be linked to the specified YouTube content owner.
     */
    onBehalfOfContentOwner?: string;
    /**
     * Required. Serves two purposes in this operation: identifies the properties that the write operation sets and the properties that the API response includes. Valid values are `contentDetails`, `id`, and `snippet`. You must include `snippet`, and you must also include `contentDetails` when `snippet.type` is `singlePlaylist`, `multiplePlaylists`, or `multipleChannels`.
     */
    part?: string[];

    /**
     * Request body metadata
     */
    requestBody?: Schema$ChannelSection;
  }

  export class Resource$Comments {
    context: APIRequestContext;
    constructor(context: APIRequestContext) {
      this.context = context;
    }

    /**
     * Deletes a comment. Only the comment's author can call this method to delete a comment. Channel owners and moderators can hide unwanted comments by calling `comments.setModerationStatus` with `moderationStatus` set to `rejected`. For error details, see [comments.delete errors](https://developers.google.com/youtube/data/reference/rest/v3/errors#comments_youtube.comments.delete). For code examples, see [comments.delete code snippets](https://developers.google.com/youtube/data/code_samples/code_snippets?method=comments.delete).
     * @example
     * ```js
     * // Before running the sample:
     * // - Enable the API at:
     * //   https://console.developers.google.com/apis/api/youtube.googleapis.com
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
     * const youtube = google.youtube('v3');
     *
     * async function main() {
     *   const auth = new google.auth.GoogleAuth({
     *     // Scopes can be specified either as an array or as a single, space-delimited string.
     *     scopes: ['https://www.googleapis.com/auth/youtube.force-ssl'],
     *   });
     *
     *   // Acquire an auth client, and bind it to all future calls
     *   const authClient = await auth.getClient();
     *   google.options({auth: authClient});
     *
     *   // Do the magic
     *   const res = await youtube.comments.delete({
     *     // Required. The `id` parameter specifies the comment ID for the resource being deleted.
     *     id: 'placeholder-value',
     *   });
     *   console.log(res.data);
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
    delete(
      params: Params$Resource$Comments$Delete,
      options: StreamMethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Readable>>;
    delete(
      params?: Params$Resource$Comments$Delete,
      options?: MethodOptions
    ): Promise<GaxiosResponseWithHTTP2<void>>;
    delete(
      params: Params$Resource$Comments$Delete,
      options: StreamMethodOptions | BodyResponseCallback<Readable>,
      callback: BodyResponseCallback<Readable>
    ): void;
    delete(
      params: Params$Resource$Comments$Delete,
      options: MethodOptions | BodyResponseCallback<void>,
      callback: BodyResponseCallback<void>
    ): void;
    delete(
      params: Params$Resource$Comments$Delete,
      callback: BodyResponseCallback<void>
    ): void;
    delete(callback: BodyResponseCallback<void>): void;
    delete(
      paramsOrCallback?:
        | Params$Resource$Comments$Delete
        | BodyResponseCallback<void>
        | BodyResponseCallback<Readable>,
      optionsOrCallback?:
        | MethodOptions
        | StreamMethodOptions
        | BodyResponseCallback<void>
        | BodyResponseCallback<Readable>,
      callback?: BodyResponseCallback<void> | BodyResponseCallback<Readable>
    ):
      | void
      | Promise<GaxiosResponseWithHTTP2<void>>
      | Promise<GaxiosResponseWithHTTP2<Readable>> {
      let params = (paramsOrCallback || {}) as Params$Resource$Comments$Delete;
      let options = (optionsOrCallback || {}) as MethodOptions;

      if (typeof paramsOrCallback === 'function') {
        callback = paramsOrCallback;
        params = {} as Params$Resource$Comments$Delete;
        options = {};
      }

      if (typeof optionsOrCallback === 'function') {
        callback = optionsOrCallback;
        options = {};
      }

      const rootUrl = options.rootUrl || 'https://youtube.googleapis.com/';
      const parameters = {
        options: Object.assign(
          {
            url: (rootUrl + '/youtube/v3/comments').replace(
              /([^:]\/)\/+/g,
              '$1'
            ),
            method: 'DELETE',
            apiVersion: '',
          },
          options
        ),
        params,
        requiredParams: ['id'],
        pathParams: [],
        context: this.context,
      };
      if (callback) {
        createAPIRequest<void>(
          parameters,
          callback as BodyResponseCallback<unknown>
        );
      } else {
        return createAPIRequest<void>(parameters);
      }
    }

    /**
     * Creates a reply to an existing comment. To add a top-level comment to a video or a post, use `commentThreads.insert`. Comments on posts are in a pilot phase with access limited to select launch partners (approved Google Cloud projects). Broader public API access is planned for General Availability in 2027. Provide a `comment` resource in the request body that sets `snippet.parentId` (required) to the ID of the parent comment and `snippet.textOriginal` (required) to the reply text. For error details, see [comments.insert errors](https://developers.google.com/youtube/data/reference/rest/v3/errors#comments_youtube.comments.insert). For code examples, see [comments.insert code snippets](https://developers.google.com/youtube/data/code_samples/code_snippets?method=comments.insert).
     * @example
     * ```js
     * // Before running the sample:
     * // - Enable the API at:
     * //   https://console.developers.google.com/apis/api/youtube.googleapis.com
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
     * const youtube = google.youtube('v3');
     *
     * async function main() {
     *   const auth = new google.auth.GoogleAuth({
     *     // Scopes can be specified either as an array or as a single, space-delimited string.
     *     scopes: ['https://www.googleapis.com/auth/youtube.force-ssl'],
     *   });
     *
     *   // Acquire an auth client, and bind it to all future calls
     *   const authClient = await auth.getClient();
     *   google.options({auth: authClient});
     *
     *   // Do the magic
     *   const res = await youtube.comments.insert({
     *     // Required. The `part` parameter identifies the properties that the API response includes. Set the parameter value to `snippet`.
     *     part: 'placeholder-value',
     *
     *     // Request body metadata
     *     requestBody: {
     *       // request body parameters
     *       // {
     *       //   "etag": "my_etag",
     *       //   "id": "my_id",
     *       //   "kind": "my_kind",
     *       //   "snippet": {}
     *       // }
     *     },
     *   });
     *   console.log(res.data);
     *
     *   // Example response
     *   // {
     *   //   "etag": "my_etag",
     *   //   "id": "my_id",
     *   //   "kind": "my_kind",
     *   //   "snippet": {}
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
    insert(
      params: Params$Resource$Comments$Insert,
      options: StreamMethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Readable>>;
    insert(
      params?: Params$Resource$Comments$Insert,
      options?: MethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Schema$Comment>>;
    insert(
      params: Params$Resource$Comments$Insert,
      options: StreamMethodOptions | BodyResponseCallback<Readable>,
      callback: BodyResponseCallback<Readable>
    ): void;
    insert(
      params: Params$Resource$Comments$Insert,
      options: MethodOptions | BodyResponseCallback<Schema$Comment>,
      callback: BodyResponseCallback<Schema$Comment>
    ): void;
    insert(
      params: Params$Resource$Comments$Insert,
      callback: BodyResponseCallback<Schema$Comment>
    ): void;
    insert(callback: BodyResponseCallback<Schema$Comment>): void;
    insert(
      paramsOrCallback?:
        | Params$Resource$Comments$Insert
        | BodyResponseCallback<Schema$Comment>
        | BodyResponseCallback<Readable>,
      optionsOrCallback?:
        | MethodOptions
        | StreamMethodOptions
        | BodyResponseCallback<Schema$Comment>
        | BodyResponseCallback<Readable>,
      callback?:
        BodyResponseCallback<Schema$Comment> | BodyResponseCallback<Readable>
    ):
      | void
      | Promise<GaxiosResponseWithHTTP2<Schema$Comment>>
      | Promise<GaxiosResponseWithHTTP2<Readable>> {
      let params = (paramsOrCallback || {}) as Params$Resource$Comments$Insert;
      let options = (optionsOrCallback || {}) as MethodOptions;

      if (typeof paramsOrCallback === 'function') {
        callback = paramsOrCallback;
        params = {} as Params$Resource$Comments$Insert;
        options = {};
      }

      if (typeof optionsOrCallback === 'function') {
        callback = optionsOrCallback;
        options = {};
      }

      const rootUrl = options.rootUrl || 'https://youtube.googleapis.com/';
      const parameters = {
        options: Object.assign(
          {
            url: (rootUrl + '/youtube/v3/comments').replace(
              /([^:]\/)\/+/g,
              '$1'
            ),
            method: 'POST',
            apiVersion: '',
          },
          options
        ),
        params,
        requiredParams: ['part'],
        pathParams: [],
        context: this.context,
      };
      if (callback) {
        createAPIRequest<Schema$Comment>(
          parameters,
          callback as BodyResponseCallback<unknown>
        );
      } else {
        return createAPIRequest<Schema$Comment>(parameters);
      }
    }

    /**
     * Returns a list of comments that match the API request parameters. This method returns public comments without user authorization, plus the authenticated author's own held comments when authorized. It doesn't return `heldForReview` or `likelySpam` comments to channel owners or moderators; use [`commentThreads.list`](https://developers.google.com/youtube/data/reference/rest/v3/commentThreads/list) with `moderationStatus=heldForReview` instead. For error details, see [comments.list errors](https://developers.google.com/youtube/data/reference/rest/v3/errors#comments_youtube.comments.list). For code examples, see [comments.list code snippets](https://developers.google.com/youtube/data/code_samples/code_snippets?method=comments.list).
     * @example
     * ```js
     * // Before running the sample:
     * // - Enable the API at:
     * //   https://console.developers.google.com/apis/api/youtube.googleapis.com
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
     * const youtube = google.youtube('v3');
     *
     * async function main() {
     *   const auth = new google.auth.GoogleAuth({
     *     // Scopes can be specified either as an array or as a single, space-delimited string.
     *     scopes: ['https://www.googleapis.com/auth/youtube.force-ssl'],
     *   });
     *
     *   // Acquire an auth client, and bind it to all future calls
     *   const authClient = await auth.getClient();
     *   google.options({auth: authClient});
     *
     *   // Do the magic
     *   const res = await youtube.comments.list({
     *     // Returns the comments with the given IDs. Specify a single comment ID or a comma-separated list of comment IDs. A request must specify a value for either `id` or `parentId`, but not both. When using the `id` parameter, specify at most 50 comment IDs.
     *     id: 'placeholder-value',
     *     // The `maxResults` parameter specifies the maximum number of items returned in the result set. Acceptable values are `1` to `100`, inclusive. The default value is `20`. This parameter isn't supported when filtering by `id`.
     *     maxResults: 'placeholder-value',
     *     // The `pageToken` parameter identifies a specific page in the result set to return. In an API response, the `nextPageToken` property identifies another page that can be retrieved. This parameter isn't supported when filtering by `id`.
     *     pageToken: 'placeholder-value',
     *     // Returns replies to the specified comment. YouTube supports one level of replies (replies to top-level comments), though replies to replies may be supported in the future. A request must specify a value for either `parentId` or `id`, but not both.
     *     parentId: 'placeholder-value',
     *     // Required. The `part` parameter specifies a comma-separated list of `comment` resource properties that the API response includes. Valid values are `id` and `snippet`.
     *     part: 'placeholder-value',
     *     // The requested text format for the returned comments. Defaults to `html`.
     *     textFormat: 'placeholder-value',
     *   });
     *   console.log(res.data);
     *
     *   // Example response
     *   // {
     *   //   "etag": "my_etag",
     *   //   "eventId": "my_eventId",
     *   //   "items": [],
     *   //   "kind": "my_kind",
     *   //   "nextPageToken": "my_nextPageToken",
     *   //   "pageInfo": {},
     *   //   "tokenPagination": {},
     *   //   "visitorId": "my_visitorId"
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
      params: Params$Resource$Comments$List,
      options: StreamMethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Readable>>;
    list(
      params?: Params$Resource$Comments$List,
      options?: MethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Schema$CommentListResponse>>;
    list(
      params: Params$Resource$Comments$List,
      options: StreamMethodOptions | BodyResponseCallback<Readable>,
      callback: BodyResponseCallback<Readable>
    ): void;
    list(
      params: Params$Resource$Comments$List,
      options: MethodOptions | BodyResponseCallback<Schema$CommentListResponse>,
      callback: BodyResponseCallback<Schema$CommentListResponse>
    ): void;
    list(
      params: Params$Resource$Comments$List,
      callback: BodyResponseCallback<Schema$CommentListResponse>
    ): void;
    list(callback: BodyResponseCallback<Schema$CommentListResponse>): void;
    list(
      paramsOrCallback?:
        | Params$Resource$Comments$List
        | BodyResponseCallback<Schema$CommentListResponse>
        | BodyResponseCallback<Readable>,
      optionsOrCallback?:
        | MethodOptions
        | StreamMethodOptions
        | BodyResponseCallback<Schema$CommentListResponse>
        | BodyResponseCallback<Readable>,
      callback?:
        | BodyResponseCallback<Schema$CommentListResponse>
        | BodyResponseCallback<Readable>
    ):
      | void
      | Promise<GaxiosResponseWithHTTP2<Schema$CommentListResponse>>
      | Promise<GaxiosResponseWithHTTP2<Readable>> {
      let params = (paramsOrCallback || {}) as Params$Resource$Comments$List;
      let options = (optionsOrCallback || {}) as MethodOptions;

      if (typeof paramsOrCallback === 'function') {
        callback = paramsOrCallback;
        params = {} as Params$Resource$Comments$List;
        options = {};
      }

      if (typeof optionsOrCallback === 'function') {
        callback = optionsOrCallback;
        options = {};
      }

      const rootUrl = options.rootUrl || 'https://youtube.googleapis.com/';
      const parameters = {
        options: Object.assign(
          {
            url: (rootUrl + '/youtube/v3/comments').replace(
              /([^:]\/)\/+/g,
              '$1'
            ),
            method: 'GET',
            apiVersion: '',
          },
          options
        ),
        params,
        requiredParams: ['part'],
        pathParams: [],
        context: this.context,
      };
      if (callback) {
        createAPIRequest<Schema$CommentListResponse>(
          parameters,
          callback as BodyResponseCallback<unknown>
        );
      } else {
        return createAPIRequest<Schema$CommentListResponse>(parameters);
      }
    }

    /**
     * Expresses the caller's opinion that one or more comments should be flagged as spam.
     * @example
     * ```js
     * // Before running the sample:
     * // - Enable the API at:
     * //   https://console.developers.google.com/apis/api/youtube.googleapis.com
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
     * const youtube = google.youtube('v3');
     *
     * async function main() {
     *   const auth = new google.auth.GoogleAuth({
     *     // Scopes can be specified either as an array or as a single, space-delimited string.
     *     scopes: ['https://www.googleapis.com/auth/youtube.force-ssl'],
     *   });
     *
     *   // Acquire an auth client, and bind it to all future calls
     *   const authClient = await auth.getClient();
     *   google.options({auth: authClient});
     *
     *   // Do the magic
     *   const res = await youtube.comments.markAsSpam({
     *     // Flags the comments with the given IDs as spam in the caller's opinion.
     *     id: 'placeholder-value',
     *   });
     *   console.log(res.data);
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
    markAsSpam(
      params: Params$Resource$Comments$Markasspam,
      options: StreamMethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Readable>>;
    markAsSpam(
      params?: Params$Resource$Comments$Markasspam,
      options?: MethodOptions
    ): Promise<GaxiosResponseWithHTTP2<void>>;
    markAsSpam(
      params: Params$Resource$Comments$Markasspam,
      options: StreamMethodOptions | BodyResponseCallback<Readable>,
      callback: BodyResponseCallback<Readable>
    ): void;
    markAsSpam(
      params: Params$Resource$Comments$Markasspam,
      options: MethodOptions | BodyResponseCallback<void>,
      callback: BodyResponseCallback<void>
    ): void;
    markAsSpam(
      params: Params$Resource$Comments$Markasspam,
      callback: BodyResponseCallback<void>
    ): void;
    markAsSpam(callback: BodyResponseCallback<void>): void;
    markAsSpam(
      paramsOrCallback?:
        | Params$Resource$Comments$Markasspam
        | BodyResponseCallback<void>
        | BodyResponseCallback<Readable>,
      optionsOrCallback?:
        | MethodOptions
        | StreamMethodOptions
        | BodyResponseCallback<void>
        | BodyResponseCallback<Readable>,
      callback?: BodyResponseCallback<void> | BodyResponseCallback<Readable>
    ):
      | void
      | Promise<GaxiosResponseWithHTTP2<void>>
      | Promise<GaxiosResponseWithHTTP2<Readable>> {
      let params = (paramsOrCallback ||
        {}) as Params$Resource$Comments$Markasspam;
      let options = (optionsOrCallback || {}) as MethodOptions;

      if (typeof paramsOrCallback === 'function') {
        callback = paramsOrCallback;
        params = {} as Params$Resource$Comments$Markasspam;
        options = {};
      }

      if (typeof optionsOrCallback === 'function') {
        callback = optionsOrCallback;
        options = {};
      }

      const rootUrl = options.rootUrl || 'https://youtube.googleapis.com/';
      const parameters = {
        options: Object.assign(
          {
            url: (rootUrl + '/youtube/v3/comments/markAsSpam').replace(
              /([^:]\/)\/+/g,
              '$1'
            ),
            method: 'POST',
            apiVersion: '',
          },
          options
        ),
        params,
        requiredParams: ['id'],
        pathParams: [],
        context: this.context,
      };
      if (callback) {
        createAPIRequest<void>(
          parameters,
          callback as BodyResponseCallback<unknown>
        );
      } else {
        return createAPIRequest<void>(parameters);
      }
    }

    /**
     * Sets the moderation status of one or more comments. Channel owners and comment managers can set `moderationStatus` to `heldForReview`, `published`, or `rejected`, and can set `banAuthor` to `true`. Channel moderators can set `moderationStatus` only to `heldForReview` or `rejected`, and when setting `banAuthor` to `true`, can't ban channel owners, comment managers, or other moderators. For error details, see [comments.setModerationStatus errors](https://developers.google.com/youtube/data/reference/rest/v3/errors#comments_youtube.comments.setModerationStatus). For code examples, see [comments.setModerationStatus code snippets](https://developers.google.com/youtube/data/code_samples/code_snippets?method=comments.setModerationStatus).
     * @example
     * ```js
     * // Before running the sample:
     * // - Enable the API at:
     * //   https://console.developers.google.com/apis/api/youtube.googleapis.com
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
     * const youtube = google.youtube('v3');
     *
     * async function main() {
     *   const auth = new google.auth.GoogleAuth({
     *     // Scopes can be specified either as an array or as a single, space-delimited string.
     *     scopes: ['https://www.googleapis.com/auth/youtube.force-ssl'],
     *   });
     *
     *   // Acquire an auth client, and bind it to all future calls
     *   const authClient = await auth.getClient();
     *   google.options({auth: authClient});
     *
     *   // Do the magic
     *   const res = await youtube.comments.setModerationStatus({
     *     // Sets whether to add the comment's author to the channel's banned users list. When set to `true`, all future comments from the author are automatically rejected. The default value is `false`. This parameter is valid only when `moderationStatus` is set to `rejected`.
     *     banAuthor: 'placeholder-value',
     *     // Required. The `id` parameter specifies a comma-separated list of IDs that identify the comments whose moderation status is being updated. Specify at most 50 comment IDs per request.
     *     id: 'placeholder-value',
     *     // Required. Specifies the requested moderation status. Valid values are `heldForReview`, `published`, and `rejected`. Setting a top-level comment's moderation status to `rejected` also hides all of its replies. Comments can have statuses, such as `likelySpam`, that you can't set through this method. After a comment's moderation status is set to `rejected`, it can't be changed to `published`.
     *     moderationStatus: 'placeholder-value',
     *   });
     *   console.log(res.data);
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
    setModerationStatus(
      params: Params$Resource$Comments$Setmoderationstatus,
      options: StreamMethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Readable>>;
    setModerationStatus(
      params?: Params$Resource$Comments$Setmoderationstatus,
      options?: MethodOptions
    ): Promise<GaxiosResponseWithHTTP2<void>>;
    setModerationStatus(
      params: Params$Resource$Comments$Setmoderationstatus,
      options: StreamMethodOptions | BodyResponseCallback<Readable>,
      callback: BodyResponseCallback<Readable>
    ): void;
    setModerationStatus(
      params: Params$Resource$Comments$Setmoderationstatus,
      options: MethodOptions | BodyResponseCallback<void>,
      callback: BodyResponseCallback<void>
    ): void;
    setModerationStatus(
      params: Params$Resource$Comments$Setmoderationstatus,
      callback: BodyResponseCallback<void>
    ): void;
    setModerationStatus(callback: BodyResponseCallback<void>): void;
    setModerationStatus(
      paramsOrCallback?:
        | Params$Resource$Comments$Setmoderationstatus
        | BodyResponseCallback<void>
        | BodyResponseCallback<Readable>,
      optionsOrCallback?:
        | MethodOptions
        | StreamMethodOptions
        | BodyResponseCallback<void>
        | BodyResponseCallback<Readable>,
      callback?: BodyResponseCallback<void> | BodyResponseCallback<Readable>
    ):
      | void
      | Promise<GaxiosResponseWithHTTP2<void>>
      | Promise<GaxiosResponseWithHTTP2<Readable>> {
      let params = (paramsOrCallback ||
        {}) as Params$Resource$Comments$Setmoderationstatus;
      let options = (optionsOrCallback || {}) as MethodOptions;

      if (typeof paramsOrCallback === 'function') {
        callback = paramsOrCallback;
        params = {} as Params$Resource$Comments$Setmoderationstatus;
        options = {};
      }

      if (typeof optionsOrCallback === 'function') {
        callback = optionsOrCallback;
        options = {};
      }

      const rootUrl = options.rootUrl || 'https://youtube.googleapis.com/';
      const parameters = {
        options: Object.assign(
          {
            url: (rootUrl + '/youtube/v3/comments/setModerationStatus').replace(
              /([^:]\/)\/+/g,
              '$1'
            ),
            method: 'POST',
            apiVersion: '',
          },
          options
        ),
        params,
        requiredParams: ['id', 'moderationStatus'],
        pathParams: [],
        context: this.context,
      };
      if (callback) {
        createAPIRequest<void>(
          parameters,
          callback as BodyResponseCallback<unknown>
        );
      } else {
        return createAPIRequest<void>(parameters);
      }
    }

    /**
     * Modifies a comment. Comments on posts are in a pilot phase with access limited to select launch partners (approved Google Cloud projects). Broader public API access is planned for General Availability in 2027. Provide a `comment` resource in the request body with `id` (required), and set `snippet.textOriginal`, `snippet.viewerRating` (`like` or `dislike`), or both. Setting only `snippet.viewerRating` to `none` isn't supported. Editing the text of a GIF comment isn't allowed. For error details, see [comments.update errors](https://developers.google.com/youtube/data/reference/rest/v3/errors#comments_youtube.comments.update). For code examples, see [comments.update code snippets](https://developers.google.com/youtube/data/code_samples/code_snippets?method=comments.update).
     * @example
     * ```js
     * // Before running the sample:
     * // - Enable the API at:
     * //   https://console.developers.google.com/apis/api/youtube.googleapis.com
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
     * const youtube = google.youtube('v3');
     *
     * async function main() {
     *   const auth = new google.auth.GoogleAuth({
     *     // Scopes can be specified either as an array or as a single, space-delimited string.
     *     scopes: ['https://www.googleapis.com/auth/youtube.force-ssl'],
     *   });
     *
     *   // Acquire an auth client, and bind it to all future calls
     *   const authClient = await auth.getClient();
     *   google.options({auth: authClient});
     *
     *   // Do the magic
     *   const res = await youtube.comments.update({
     *     // Required. The `part` parameter identifies the properties that the API response includes. You must include at least `snippet` in the parameter value, because that part contains all of the properties that the API request can update. Valid values are `id` and `snippet`.
     *     part: 'placeholder-value',
     *
     *     // Request body metadata
     *     requestBody: {
     *       // request body parameters
     *       // {
     *       //   "etag": "my_etag",
     *       //   "id": "my_id",
     *       //   "kind": "my_kind",
     *       //   "snippet": {}
     *       // }
     *     },
     *   });
     *   console.log(res.data);
     *
     *   // Example response
     *   // {
     *   //   "etag": "my_etag",
     *   //   "id": "my_id",
     *   //   "kind": "my_kind",
     *   //   "snippet": {}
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
    update(
      params: Params$Resource$Comments$Update,
      options: StreamMethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Readable>>;
    update(
      params?: Params$Resource$Comments$Update,
      options?: MethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Schema$Comment>>;
    update(
      params: Params$Resource$Comments$Update,
      options: StreamMethodOptions | BodyResponseCallback<Readable>,
      callback: BodyResponseCallback<Readable>
    ): void;
    update(
      params: Params$Resource$Comments$Update,
      options: MethodOptions | BodyResponseCallback<Schema$Comment>,
      callback: BodyResponseCallback<Schema$Comment>
    ): void;
    update(
      params: Params$Resource$Comments$Update,
      callback: BodyResponseCallback<Schema$Comment>
    ): void;
    update(callback: BodyResponseCallback<Schema$Comment>): void;
    update(
      paramsOrCallback?:
        | Params$Resource$Comments$Update
        | BodyResponseCallback<Schema$Comment>
        | BodyResponseCallback<Readable>,
      optionsOrCallback?:
        | MethodOptions
        | StreamMethodOptions
        | BodyResponseCallback<Schema$Comment>
        | BodyResponseCallback<Readable>,
      callback?:
        BodyResponseCallback<Schema$Comment> | BodyResponseCallback<Readable>
    ):
      | void
      | Promise<GaxiosResponseWithHTTP2<Schema$Comment>>
      | Promise<GaxiosResponseWithHTTP2<Readable>> {
      let params = (paramsOrCallback || {}) as Params$Resource$Comments$Update;
      let options = (optionsOrCallback || {}) as MethodOptions;

      if (typeof paramsOrCallback === 'function') {
        callback = paramsOrCallback;
        params = {} as Params$Resource$Comments$Update;
        options = {};
      }

      if (typeof optionsOrCallback === 'function') {
        callback = optionsOrCallback;
        options = {};
      }

      const rootUrl = options.rootUrl || 'https://youtube.googleapis.com/';
      const parameters = {
        options: Object.assign(
          {
            url: (rootUrl + '/youtube/v3/comments').replace(
              /([^:]\/)\/+/g,
              '$1'
            ),
            method: 'PUT',
            apiVersion: '',
          },
          options
        ),
        params,
        requiredParams: ['part'],
        pathParams: [],
        context: this.context,
      };
      if (callback) {
        createAPIRequest<Schema$Comment>(
          parameters,
          callback as BodyResponseCallback<unknown>
        );
      } else {
        return createAPIRequest<Schema$Comment>(parameters);
      }
    }
  }

  export interface Params$Resource$Comments$Delete extends StandardParameters {
    /**
     * Required. The `id` parameter specifies the comment ID for the resource being deleted.
     */
    id?: string;
  }
  export interface Params$Resource$Comments$Insert extends StandardParameters {
    /**
     * Required. The `part` parameter identifies the properties that the API response includes. Set the parameter value to `snippet`.
     */
    part?: string[];

    /**
     * Request body metadata
     */
    requestBody?: Schema$Comment;
  }
  export interface Params$Resource$Comments$List extends StandardParameters {
    /**
     * Returns the comments with the given IDs. Specify a single comment ID or a comma-separated list of comment IDs. A request must specify a value for either `id` or `parentId`, but not both. When using the `id` parameter, specify at most 50 comment IDs.
     */
    id?: string[];
    /**
     * The `maxResults` parameter specifies the maximum number of items returned in the result set. Acceptable values are `1` to `100`, inclusive. The default value is `20`. This parameter isn't supported when filtering by `id`.
     */
    maxResults?: number;
    /**
     * The `pageToken` parameter identifies a specific page in the result set to return. In an API response, the `nextPageToken` property identifies another page that can be retrieved. This parameter isn't supported when filtering by `id`.
     */
    pageToken?: string;
    /**
     * Returns replies to the specified comment. YouTube supports one level of replies (replies to top-level comments), though replies to replies may be supported in the future. A request must specify a value for either `parentId` or `id`, but not both.
     */
    parentId?: string;
    /**
     * Required. The `part` parameter specifies a comma-separated list of `comment` resource properties that the API response includes. Valid values are `id` and `snippet`.
     */
    part?: string[];
    /**
     * The requested text format for the returned comments. Defaults to `html`.
     */
    textFormat?: string;
  }
  export interface Params$Resource$Comments$Markasspam extends StandardParameters {
    /**
     * Flags the comments with the given IDs as spam in the caller's opinion.
     */
    id?: string[];
  }
  export interface Params$Resource$Comments$Setmoderationstatus extends StandardParameters {
    /**
     * Sets whether to add the comment's author to the channel's banned users list. When set to `true`, all future comments from the author are automatically rejected. The default value is `false`. This parameter is valid only when `moderationStatus` is set to `rejected`.
     */
    banAuthor?: boolean;
    /**
     * Required. The `id` parameter specifies a comma-separated list of IDs that identify the comments whose moderation status is being updated. Specify at most 50 comment IDs per request.
     */
    id?: string[];
    /**
     * Required. Specifies the requested moderation status. Valid values are `heldForReview`, `published`, and `rejected`. Setting a top-level comment's moderation status to `rejected` also hides all of its replies. Comments can have statuses, such as `likelySpam`, that you can't set through this method. After a comment's moderation status is set to `rejected`, it can't be changed to `published`.
     */
    moderationStatus?: string;
  }
  export interface Params$Resource$Comments$Update extends StandardParameters {
    /**
     * Required. The `part` parameter identifies the properties that the API response includes. You must include at least `snippet` in the parameter value, because that part contains all of the properties that the API request can update. Valid values are `id` and `snippet`.
     */
    part?: string[];

    /**
     * Request body metadata
     */
    requestBody?: Schema$Comment;
  }

  export class Resource$Commentthreads {
    context: APIRequestContext;
    constructor(context: APIRequestContext) {
      this.context = context;
    }

    /**
     * Creates a new top-level comment. To add a reply to an existing comment, use the [`comments.insert`](https://developers.google.com/youtube/data/reference/rest/v3/comments/insert) method instead. To add a comment to a post, set the `snippet.postId` property. Comments on posts are in a pilot phase with access limited to select launch partners (approved Google Cloud projects). Broader public API access is planned for General Availability in 2027. In the request body, specify `snippet.topLevelComment.snippet.textOriginal` (1 to 10,000 characters after trimming whitespace) and either `snippet.videoId` (for a video comment) or `snippet.postId` (for a post comment, approved projects only). For method-specific error responses, see [commentThreads.insert errors](https://developers.google.com/youtube/data/reference/rest/v3/errors#commentThreads_youtube.commentThreads.insert). For code examples, see [commentThreads.insert code snippets](https://developers.google.com/youtube/data/code_samples/code_snippets?method=commentThreads.insert).
     * @example
     * ```js
     * // Before running the sample:
     * // - Enable the API at:
     * //   https://console.developers.google.com/apis/api/youtube.googleapis.com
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
     * const youtube = google.youtube('v3');
     *
     * async function main() {
     *   const auth = new google.auth.GoogleAuth({
     *     // Scopes can be specified either as an array or as a single, space-delimited string.
     *     scopes: ['https://www.googleapis.com/auth/youtube.force-ssl'],
     *   });
     *
     *   // Acquire an auth client, and bind it to all future calls
     *   const authClient = await auth.getClient();
     *   google.options({auth: authClient});
     *
     *   // Do the magic
     *   const res = await youtube.commentThreads.insert({
     *     // Required. Identifies the `commentThread` resource properties that the API response includes. Valid values are `id`, `replies`, and `snippet`. The value must include `snippet` (for example, `part=snippet`).
     *     part: 'placeholder-value',
     *
     *     // Request body metadata
     *     requestBody: {
     *       // request body parameters
     *       // {
     *       //   "etag": "my_etag",
     *       //   "id": "my_id",
     *       //   "kind": "my_kind",
     *       //   "replies": {},
     *       //   "snippet": {}
     *       // }
     *     },
     *   });
     *   console.log(res.data);
     *
     *   // Example response
     *   // {
     *   //   "etag": "my_etag",
     *   //   "id": "my_id",
     *   //   "kind": "my_kind",
     *   //   "replies": {},
     *   //   "snippet": {}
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
    insert(
      params: Params$Resource$Commentthreads$Insert,
      options: StreamMethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Readable>>;
    insert(
      params?: Params$Resource$Commentthreads$Insert,
      options?: MethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Schema$CommentThread>>;
    insert(
      params: Params$Resource$Commentthreads$Insert,
      options: StreamMethodOptions | BodyResponseCallback<Readable>,
      callback: BodyResponseCallback<Readable>
    ): void;
    insert(
      params: Params$Resource$Commentthreads$Insert,
      options: MethodOptions | BodyResponseCallback<Schema$CommentThread>,
      callback: BodyResponseCallback<Schema$CommentThread>
    ): void;
    insert(
      params: Params$Resource$Commentthreads$Insert,
      callback: BodyResponseCallback<Schema$CommentThread>
    ): void;
    insert(callback: BodyResponseCallback<Schema$CommentThread>): void;
    insert(
      paramsOrCallback?:
        | Params$Resource$Commentthreads$Insert
        | BodyResponseCallback<Schema$CommentThread>
        | BodyResponseCallback<Readable>,
      optionsOrCallback?:
        | MethodOptions
        | StreamMethodOptions
        | BodyResponseCallback<Schema$CommentThread>
        | BodyResponseCallback<Readable>,
      callback?:
        | BodyResponseCallback<Schema$CommentThread>
        | BodyResponseCallback<Readable>
    ):
      | void
      | Promise<GaxiosResponseWithHTTP2<Schema$CommentThread>>
      | Promise<GaxiosResponseWithHTTP2<Readable>> {
      let params = (paramsOrCallback ||
        {}) as Params$Resource$Commentthreads$Insert;
      let options = (optionsOrCallback || {}) as MethodOptions;

      if (typeof paramsOrCallback === 'function') {
        callback = paramsOrCallback;
        params = {} as Params$Resource$Commentthreads$Insert;
        options = {};
      }

      if (typeof optionsOrCallback === 'function') {
        callback = optionsOrCallback;
        options = {};
      }

      const rootUrl = options.rootUrl || 'https://youtube.googleapis.com/';
      const parameters = {
        options: Object.assign(
          {
            url: (rootUrl + '/youtube/v3/commentThreads').replace(
              /([^:]\/)\/+/g,
              '$1'
            ),
            method: 'POST',
            apiVersion: '',
          },
          options
        ),
        params,
        requiredParams: ['part'],
        pathParams: [],
        context: this.context,
      };
      if (callback) {
        createAPIRequest<Schema$CommentThread>(
          parameters,
          callback as BodyResponseCallback<unknown>
        );
      } else {
        return createAPIRequest<Schema$CommentThread>(parameters);
      }
    }

    /**
     * Returns a list of comment threads that match the API request parameters. Retrieving comment threads for a post is in a pilot phase with access limited to select launch partners (approved Google Cloud projects). Broader public API access is planned for General Availability in 2027. Requests for public comment threads (`moderationStatus=published` on public videos, posts, or channels) can use an API key without OAuth 2.0 authorization; the listed OAuth scope applies only to authorized requests. Requests that set `moderationStatus=heldForReview`, retrieve comments on members-only videos, or include unlisted video comments in `allThreadsRelatedToChannelId` require OAuth 2.0 authorization. For method-specific error responses, see [commentThreads.list errors](https://developers.google.com/youtube/data/reference/rest/v3/errors#commentThreads_youtube.commentThreads.list). For code examples, see [commentThreads.list code snippets](https://developers.google.com/youtube/data/code_samples/code_snippets?method=commentThreads.list).
     * @example
     * ```js
     * // Before running the sample:
     * // - Enable the API at:
     * //   https://console.developers.google.com/apis/api/youtube.googleapis.com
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
     * const youtube = google.youtube('v3');
     *
     * async function main() {
     *   const auth = new google.auth.GoogleAuth({
     *     // Scopes can be specified either as an array or as a single, space-delimited string.
     *     scopes: ['https://www.googleapis.com/auth/youtube.force-ssl'],
     *   });
     *
     *   // Acquire an auth client, and bind it to all future calls
     *   const authClient = await auth.getClient();
     *   google.options({auth: authClient});
     *
     *   // Do the magic
     *   const res = await youtube.commentThreads.list({
     *     // Returns comment threads for all videos associated with the specified channel ID. Comment threads for posts are omitted even for approved projects, and comments on unlisted videos are included only when the authorized caller is the channel owner or a user with permission to manage comments for the channel. Specify exactly one filter parameter (`allThreadsRelatedToChannelId`, `id`, `postId`, or `videoId`). This parameter isn't supported with `order=relevance`.
     *     allThreadsRelatedToChannelId: 'placeholder-value',
     *     // Returns the comment threads for all the channel comments (ie does not include comments left on videos).
     *     channelId: 'placeholder-value',
     *     // Specifies a comma-separated list of comment thread IDs to retrieve. Specify exactly one filter parameter (`allThreadsRelatedToChannelId`, `id`, `postId`, or `videoId`). Up to 50 IDs can be requested per call.
     *     id: 'placeholder-value',
     *     // Specifies the maximum number of items returned in the result set. Acceptable values are `1` to `100`, inclusive. The default value is `20`. This parameter isn't supported with the `id` parameter.
     *     maxResults: 'placeholder-value',
     *     // Limits the returned comment threads to those with the specified moderation status. The default value is `published`. The API ignores this parameter when the request specifies `id` or `order=relevance` (except for deprecated `likelySpam`, which returns an empty list); with `order=relevance`, the response contains published comment threads. Setting `moderationStatus=heldForReview` requires an [authorized request](https://developers.google.com/youtube/data/guides/authentication) from the channel owner or a user with permission to manage comments for the channel. Valid values for this method: * `published` (default): Retrieve threads of published comments. * `heldForReview`: Retrieve comment threads awaiting review, including comments classified as likely spam. A thread is included if its top-level comment or at least one reply is awaiting review. * `likelySpam`: Deprecated. Always returns an empty list; comments classified as likely spam are returned under `heldForReview`. The `rejected` enum value isn't supported for this method and falls back to `published`.
     *     moderationStatus: 'placeholder-value',
     *     // Specifies the order in which the API response lists comment threads. The default value is `time`. The `relevance` value isn't supported with `allThreadsRelatedToChannelId` or `searchTerms`, and this parameter isn't supported with `id`.
     *     order: 'placeholder-value',
     *     // Identifies a specific page in the result set to return. In an API response, the `nextPageToken` property identifies the next page that can be retrieved. This parameter isn't supported with the `id` parameter.
     *     pageToken: 'placeholder-value',
     *     // Required. Specifies a comma-separated list of one or more `commentThread` resource properties that the API response includes. Valid values are `id`, `replies`, and `snippet`.
     *     part: 'placeholder-value',
     *     // Limits the API response to comment threads containing the specified search terms. This parameter isn't supported with `id` or `order=relevance`.
     *     searchTerms: 'placeholder-value',
     *     // Specifies whether the API returns comments formatted as HTML or plain text. The default value is `html`.
     *     textFormat: 'placeholder-value',
     *     // Returns comment threads associated with the specified video ID. Specify exactly one filter parameter (`allThreadsRelatedToChannelId`, `id`, `postId`, or `videoId`).
     *     videoId: 'placeholder-value',
     *   });
     *   console.log(res.data);
     *
     *   // Example response
     *   // {
     *   //   "etag": "my_etag",
     *   //   "eventId": "my_eventId",
     *   //   "items": [],
     *   //   "kind": "my_kind",
     *   //   "nextPageToken": "my_nextPageToken",
     *   //   "pageInfo": {},
     *   //   "tokenPagination": {},
     *   //   "visitorId": "my_visitorId"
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
      params: Params$Resource$Commentthreads$List,
      options: StreamMethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Readable>>;
    list(
      params?: Params$Resource$Commentthreads$List,
      options?: MethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Schema$CommentThreadListResponse>>;
    list(
      params: Params$Resource$Commentthreads$List,
      options: StreamMethodOptions | BodyResponseCallback<Readable>,
      callback: BodyResponseCallback<Readable>
    ): void;
    list(
      params: Params$Resource$Commentthreads$List,
      options:
        MethodOptions | BodyResponseCallback<Schema$CommentThreadListResponse>,
      callback: BodyResponseCallback<Schema$CommentThreadListResponse>
    ): void;
    list(
      params: Params$Resource$Commentthreads$List,
      callback: BodyResponseCallback<Schema$CommentThreadListResponse>
    ): void;
    list(
      callback: BodyResponseCallback<Schema$CommentThreadListResponse>
    ): void;
    list(
      paramsOrCallback?:
        | Params$Resource$Commentthreads$List
        | BodyResponseCallback<Schema$CommentThreadListResponse>
        | BodyResponseCallback<Readable>,
      optionsOrCallback?:
        | MethodOptions
        | StreamMethodOptions
        | BodyResponseCallback<Schema$CommentThreadListResponse>
        | BodyResponseCallback<Readable>,
      callback?:
        | BodyResponseCallback<Schema$CommentThreadListResponse>
        | BodyResponseCallback<Readable>
    ):
      | void
      | Promise<GaxiosResponseWithHTTP2<Schema$CommentThreadListResponse>>
      | Promise<GaxiosResponseWithHTTP2<Readable>> {
      let params = (paramsOrCallback ||
        {}) as Params$Resource$Commentthreads$List;
      let options = (optionsOrCallback || {}) as MethodOptions;

      if (typeof paramsOrCallback === 'function') {
        callback = paramsOrCallback;
        params = {} as Params$Resource$Commentthreads$List;
        options = {};
      }

      if (typeof optionsOrCallback === 'function') {
        callback = optionsOrCallback;
        options = {};
      }

      const rootUrl = options.rootUrl || 'https://youtube.googleapis.com/';
      const parameters = {
        options: Object.assign(
          {
            url: (rootUrl + '/youtube/v3/commentThreads').replace(
              /([^:]\/)\/+/g,
              '$1'
            ),
            method: 'GET',
            apiVersion: '',
          },
          options
        ),
        params,
        requiredParams: ['part'],
        pathParams: [],
        context: this.context,
      };
      if (callback) {
        createAPIRequest<Schema$CommentThreadListResponse>(
          parameters,
          callback as BodyResponseCallback<unknown>
        );
      } else {
        return createAPIRequest<Schema$CommentThreadListResponse>(parameters);
      }
    }
  }

  export interface Params$Resource$Commentthreads$Insert extends StandardParameters {
    /**
     * Required. Identifies the `commentThread` resource properties that the API response includes. Valid values are `id`, `replies`, and `snippet`. The value must include `snippet` (for example, `part=snippet`).
     */
    part?: string[];

    /**
     * Request body metadata
     */
    requestBody?: Schema$CommentThread;
  }
  export interface Params$Resource$Commentthreads$List extends StandardParameters {
    /**
     * Returns comment threads for all videos associated with the specified channel ID. Comment threads for posts are omitted even for approved projects, and comments on unlisted videos are included only when the authorized caller is the channel owner or a user with permission to manage comments for the channel. Specify exactly one filter parameter (`allThreadsRelatedToChannelId`, `id`, `postId`, or `videoId`). This parameter isn't supported with `order=relevance`.
     */
    allThreadsRelatedToChannelId?: string;
    /**
     * Returns the comment threads for all the channel comments (ie does not include comments left on videos).
     */
    channelId?: string;
    /**
     * Specifies a comma-separated list of comment thread IDs to retrieve. Specify exactly one filter parameter (`allThreadsRelatedToChannelId`, `id`, `postId`, or `videoId`). Up to 50 IDs can be requested per call.
     */
    id?: string[];
    /**
     * Specifies the maximum number of items returned in the result set. Acceptable values are `1` to `100`, inclusive. The default value is `20`. This parameter isn't supported with the `id` parameter.
     */
    maxResults?: number;
    /**
     * Limits the returned comment threads to those with the specified moderation status. The default value is `published`. The API ignores this parameter when the request specifies `id` or `order=relevance` (except for deprecated `likelySpam`, which returns an empty list); with `order=relevance`, the response contains published comment threads. Setting `moderationStatus=heldForReview` requires an [authorized request](https://developers.google.com/youtube/data/guides/authentication) from the channel owner or a user with permission to manage comments for the channel. Valid values for this method: * `published` (default): Retrieve threads of published comments. * `heldForReview`: Retrieve comment threads awaiting review, including comments classified as likely spam. A thread is included if its top-level comment or at least one reply is awaiting review. * `likelySpam`: Deprecated. Always returns an empty list; comments classified as likely spam are returned under `heldForReview`. The `rejected` enum value isn't supported for this method and falls back to `published`.
     */
    moderationStatus?: string;
    /**
     * Specifies the order in which the API response lists comment threads. The default value is `time`. The `relevance` value isn't supported with `allThreadsRelatedToChannelId` or `searchTerms`, and this parameter isn't supported with `id`.
     */
    order?: string;
    /**
     * Identifies a specific page in the result set to return. In an API response, the `nextPageToken` property identifies the next page that can be retrieved. This parameter isn't supported with the `id` parameter.
     */
    pageToken?: string;
    /**
     * Required. Specifies a comma-separated list of one or more `commentThread` resource properties that the API response includes. Valid values are `id`, `replies`, and `snippet`.
     */
    part?: string[];
    /**
     * Limits the API response to comment threads containing the specified search terms. This parameter isn't supported with `id` or `order=relevance`.
     */
    searchTerms?: string;
    /**
     * Specifies whether the API returns comments formatted as HTML or plain text. The default value is `html`.
     */
    textFormat?: string;
    /**
     * Returns comment threads associated with the specified video ID. Specify exactly one filter parameter (`allThreadsRelatedToChannelId`, `id`, `postId`, or `videoId`).
     */
    videoId?: string;
  }

  export class Resource$I18nlanguages {
    context: APIRequestContext;
    constructor(context: APIRequestContext) {
      this.context = context;
    }

    /**
     * Returns a list of application languages that the YouTube website supports. This method doesn't require OAuth 2.0 authorization and doesn't define method-specific errors. For general API errors, see [Error messages](https://developers.google.com/youtube/data/reference/rest/v3/errors#general). For code examples, see [i18nLanguages.list code snippets](https://developers.google.com/youtube/data/code_samples/code_snippets?method=i18nLanguages.list).
     * @example
     * ```js
     * // Before running the sample:
     * // - Enable the API at:
     * //   https://console.developers.google.com/apis/api/youtube.googleapis.com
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
     * const youtube = google.youtube('v3');
     *
     * async function main() {
     *   const auth = new google.auth.GoogleAuth({
     *     // Scopes can be specified either as an array or as a single, space-delimited string.
     *     scopes: [
     *       'https://www.googleapis.com/auth/youtube',
     *       'https://www.googleapis.com/auth/youtube.force-ssl',
     *       'https://www.googleapis.com/auth/youtube.readonly',
     *       'https://www.googleapis.com/auth/youtubepartner',
     *     ],
     *   });
     *
     *   // Acquire an auth client, and bind it to all future calls
     *   const authClient = await auth.getClient();
     *   google.options({auth: authClient});
     *
     *   // Do the magic
     *   const res = await youtube.i18nLanguages.list({
     *     // Specifies the language used for text values in the API response. The default value is `en_US`.
     *     hl: 'placeholder-value',
     *     // Required. Specifies the `i18nLanguage` resource properties that the API response includes. Set the parameter value to `snippet` (or `id` to omit the `snippet` object).
     *     part: 'placeholder-value',
     *   });
     *   console.log(res.data);
     *
     *   // Example response
     *   // {
     *   //   "etag": "my_etag",
     *   //   "eventId": "my_eventId",
     *   //   "items": [],
     *   //   "kind": "my_kind",
     *   //   "visitorId": "my_visitorId"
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
      params: Params$Resource$I18nlanguages$List,
      options: StreamMethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Readable>>;
    list(
      params?: Params$Resource$I18nlanguages$List,
      options?: MethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Schema$I18nLanguageListResponse>>;
    list(
      params: Params$Resource$I18nlanguages$List,
      options: StreamMethodOptions | BodyResponseCallback<Readable>,
      callback: BodyResponseCallback<Readable>
    ): void;
    list(
      params: Params$Resource$I18nlanguages$List,
      options:
        MethodOptions | BodyResponseCallback<Schema$I18nLanguageListResponse>,
      callback: BodyResponseCallback<Schema$I18nLanguageListResponse>
    ): void;
    list(
      params: Params$Resource$I18nlanguages$List,
      callback: BodyResponseCallback<Schema$I18nLanguageListResponse>
    ): void;
    list(callback: BodyResponseCallback<Schema$I18nLanguageListResponse>): void;
    list(
      paramsOrCallback?:
        | Params$Resource$I18nlanguages$List
        | BodyResponseCallback<Schema$I18nLanguageListResponse>
        | BodyResponseCallback<Readable>,
      optionsOrCallback?:
        | MethodOptions
        | StreamMethodOptions
        | BodyResponseCallback<Schema$I18nLanguageListResponse>
        | BodyResponseCallback<Readable>,
      callback?:
        | BodyResponseCallback<Schema$I18nLanguageListResponse>
        | BodyResponseCallback<Readable>
    ):
      | void
      | Promise<GaxiosResponseWithHTTP2<Schema$I18nLanguageListResponse>>
      | Promise<GaxiosResponseWithHTTP2<Readable>> {
      let params = (paramsOrCallback ||
        {}) as Params$Resource$I18nlanguages$List;
      let options = (optionsOrCallback || {}) as MethodOptions;

      if (typeof paramsOrCallback === 'function') {
        callback = paramsOrCallback;
        params = {} as Params$Resource$I18nlanguages$List;
        options = {};
      }

      if (typeof optionsOrCallback === 'function') {
        callback = optionsOrCallback;
        options = {};
      }

      const rootUrl = options.rootUrl || 'https://youtube.googleapis.com/';
      const parameters = {
        options: Object.assign(
          {
            url: (rootUrl + '/youtube/v3/i18nLanguages').replace(
              /([^:]\/)\/+/g,
              '$1'
            ),
            method: 'GET',
            apiVersion: '',
          },
          options
        ),
        params,
        requiredParams: ['part'],
        pathParams: [],
        context: this.context,
      };
      if (callback) {
        createAPIRequest<Schema$I18nLanguageListResponse>(
          parameters,
          callback as BodyResponseCallback<unknown>
        );
      } else {
        return createAPIRequest<Schema$I18nLanguageListResponse>(parameters);
      }
    }
  }

  export interface Params$Resource$I18nlanguages$List extends StandardParameters {
    /**
     * Specifies the language used for text values in the API response. The default value is `en_US`.
     */
    hl?: string;
    /**
     * Required. Specifies the `i18nLanguage` resource properties that the API response includes. Set the parameter value to `snippet` (or `id` to omit the `snippet` object).
     */
    part?: string[];
  }

  export class Resource$I18nregions {
    context: APIRequestContext;
    constructor(context: APIRequestContext) {
      this.context = context;
    }

    /**
     * Returns a list of content regions that the YouTube website supports. This method doesn't require OAuth 2.0 authorization and doesn't define method-specific errors. For general API errors, see [General errors](https://developers.google.com/youtube/data/reference/rest/v3/errors#general). For code examples, see [i18nRegions.list code snippets](https://developers.google.com/youtube/data/code_samples/code_snippets?method=i18nRegions.list).
     * @example
     * ```js
     * // Before running the sample:
     * // - Enable the API at:
     * //   https://console.developers.google.com/apis/api/youtube.googleapis.com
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
     * const youtube = google.youtube('v3');
     *
     * async function main() {
     *   const auth = new google.auth.GoogleAuth({
     *     // Scopes can be specified either as an array or as a single, space-delimited string.
     *     scopes: [
     *       'https://www.googleapis.com/auth/youtube',
     *       'https://www.googleapis.com/auth/youtube.force-ssl',
     *       'https://www.googleapis.com/auth/youtube.readonly',
     *       'https://www.googleapis.com/auth/youtubepartner',
     *     ],
     *   });
     *
     *   // Acquire an auth client, and bind it to all future calls
     *   const authClient = await auth.getClient();
     *   google.options({auth: authClient});
     *
     *   // Do the magic
     *   const res = await youtube.i18nRegions.list({
     *     // Specifies the language used for text values in the API response. The default value is `en_US`.
     *     hl: 'placeholder-value',
     *     // Required. Specifies the `i18nRegion` resource properties that the API response includes. Set the parameter value to `snippet` (or `id` to return only region IDs).
     *     part: 'placeholder-value',
     *   });
     *   console.log(res.data);
     *
     *   // Example response
     *   // {
     *   //   "etag": "my_etag",
     *   //   "eventId": "my_eventId",
     *   //   "items": [],
     *   //   "kind": "my_kind",
     *   //   "visitorId": "my_visitorId"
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
      params: Params$Resource$I18nregions$List,
      options: StreamMethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Readable>>;
    list(
      params?: Params$Resource$I18nregions$List,
      options?: MethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Schema$I18nRegionListResponse>>;
    list(
      params: Params$Resource$I18nregions$List,
      options: StreamMethodOptions | BodyResponseCallback<Readable>,
      callback: BodyResponseCallback<Readable>
    ): void;
    list(
      params: Params$Resource$I18nregions$List,
      options:
        MethodOptions | BodyResponseCallback<Schema$I18nRegionListResponse>,
      callback: BodyResponseCallback<Schema$I18nRegionListResponse>
    ): void;
    list(
      params: Params$Resource$I18nregions$List,
      callback: BodyResponseCallback<Schema$I18nRegionListResponse>
    ): void;
    list(callback: BodyResponseCallback<Schema$I18nRegionListResponse>): void;
    list(
      paramsOrCallback?:
        | Params$Resource$I18nregions$List
        | BodyResponseCallback<Schema$I18nRegionListResponse>
        | BodyResponseCallback<Readable>,
      optionsOrCallback?:
        | MethodOptions
        | StreamMethodOptions
        | BodyResponseCallback<Schema$I18nRegionListResponse>
        | BodyResponseCallback<Readable>,
      callback?:
        | BodyResponseCallback<Schema$I18nRegionListResponse>
        | BodyResponseCallback<Readable>
    ):
      | void
      | Promise<GaxiosResponseWithHTTP2<Schema$I18nRegionListResponse>>
      | Promise<GaxiosResponseWithHTTP2<Readable>> {
      let params = (paramsOrCallback || {}) as Params$Resource$I18nregions$List;
      let options = (optionsOrCallback || {}) as MethodOptions;

      if (typeof paramsOrCallback === 'function') {
        callback = paramsOrCallback;
        params = {} as Params$Resource$I18nregions$List;
        options = {};
      }

      if (typeof optionsOrCallback === 'function') {
        callback = optionsOrCallback;
        options = {};
      }

      const rootUrl = options.rootUrl || 'https://youtube.googleapis.com/';
      const parameters = {
        options: Object.assign(
          {
            url: (rootUrl + '/youtube/v3/i18nRegions').replace(
              /([^:]\/)\/+/g,
              '$1'
            ),
            method: 'GET',
            apiVersion: '',
          },
          options
        ),
        params,
        requiredParams: ['part'],
        pathParams: [],
        context: this.context,
      };
      if (callback) {
        createAPIRequest<Schema$I18nRegionListResponse>(
          parameters,
          callback as BodyResponseCallback<unknown>
        );
      } else {
        return createAPIRequest<Schema$I18nRegionListResponse>(parameters);
      }
    }
  }

  export interface Params$Resource$I18nregions$List extends StandardParameters {
    /**
     * Specifies the language used for text values in the API response. The default value is `en_US`.
     */
    hl?: string;
    /**
     * Required. Specifies the `i18nRegion` resource properties that the API response includes. Set the parameter value to `snippet` (or `id` to return only region IDs).
     */
    part?: string[];
  }

  export class Resource$Livebroadcasts {
    context: APIRequestContext;
    constructor(context: APIRequestContext) {
      this.context = context;
    }

    /**
     * Binds a YouTube broadcast to a stream or removes an existing binding between a broadcast and a stream. A broadcast can bind to only one stream at a time, while a stream can bind to multiple broadcasts. For method-specific error responses, see [liveBroadcasts.bind errors](https://developers.google.com/youtube/data/reference/rest/v3/errors#liveBroadcasts_youtube.liveBroadcasts.bind). For code examples, see [liveBroadcasts.bind code snippets](https://developers.google.com/youtube/data/code_samples/code_snippets?method=liveBroadcasts.bind).
     * @example
     * ```js
     * // Before running the sample:
     * // - Enable the API at:
     * //   https://console.developers.google.com/apis/api/youtube.googleapis.com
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
     * const youtube = google.youtube('v3');
     *
     * async function main() {
     *   const auth = new google.auth.GoogleAuth({
     *     // Scopes can be specified either as an array or as a single, space-delimited string.
     *     scopes: [
     *       'https://www.googleapis.com/auth/youtube',
     *       'https://www.googleapis.com/auth/youtube.force-ssl',
     *     ],
     *   });
     *
     *   // Acquire an auth client, and bind it to all future calls
     *   const authClient = await auth.getClient();
     *   google.options({auth: authClient});
     *
     *   // Do the magic
     *   const res = await youtube.liveBroadcasts.bind({
     *     // Required. Unique ID of the YouTube live broadcast to bind or unbind.
     *     id: 'placeholder-value',
     *     // Intended exclusively for YouTube content partners and valid only in an [authorized request](https://developers.google.com/youtube/data/guides/authentication). Indicates that the request's authorization credentials identify a YouTube CMS user acting on behalf of the specified content owner, allowing partners that manage multiple channels to authenticate once and access data for linked channels. The CMS account must be linked to the specified YouTube content owner.
     *     onBehalfOfContentOwner: 'placeholder-value',
     *     // Intended exclusively for YouTube content partners and valid only in an [authorized request](https://developers.google.com/youtube/data/guides/authentication). Specifies the YouTube channel ID of the channel to act on behalf of for this broadcast request. Required whenever `onBehalfOfContentOwner` is set, and usable only in conjunction with that parameter. The CMS account must be linked to the content owner specified by `onBehalfOfContentOwner`, and that content owner must link the channel specified by `onBehalfOfContentOwnerChannel`.
     *     onBehalfOfContentOwnerChannel: 'placeholder-value',
     *     // Required. A comma-separated list of one or more `liveBroadcast` resource properties that the API response includes. Valid values are `id`, `snippet`, `contentDetails`, `monetizationDetails`, `status`, and `statistics`.
     *     part: 'placeholder-value',
     *     // Unique ID of the stream to bind to the broadcast. If omitted, removes any existing stream binding from the broadcast.
     *     streamId: 'placeholder-value',
     *   });
     *   console.log(res.data);
     *
     *   // Example response
     *   // {
     *   //   "contentDetails": {},
     *   //   "etag": "my_etag",
     *   //   "id": "my_id",
     *   //   "kind": "my_kind",
     *   //   "monetizationDetails": {},
     *   //   "snippet": {},
     *   //   "statistics": {},
     *   //   "status": {}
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
    bind(
      params: Params$Resource$Livebroadcasts$Bind,
      options: StreamMethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Readable>>;
    bind(
      params?: Params$Resource$Livebroadcasts$Bind,
      options?: MethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Schema$LiveBroadcast>>;
    bind(
      params: Params$Resource$Livebroadcasts$Bind,
      options: StreamMethodOptions | BodyResponseCallback<Readable>,
      callback: BodyResponseCallback<Readable>
    ): void;
    bind(
      params: Params$Resource$Livebroadcasts$Bind,
      options: MethodOptions | BodyResponseCallback<Schema$LiveBroadcast>,
      callback: BodyResponseCallback<Schema$LiveBroadcast>
    ): void;
    bind(
      params: Params$Resource$Livebroadcasts$Bind,
      callback: BodyResponseCallback<Schema$LiveBroadcast>
    ): void;
    bind(callback: BodyResponseCallback<Schema$LiveBroadcast>): void;
    bind(
      paramsOrCallback?:
        | Params$Resource$Livebroadcasts$Bind
        | BodyResponseCallback<Schema$LiveBroadcast>
        | BodyResponseCallback<Readable>,
      optionsOrCallback?:
        | MethodOptions
        | StreamMethodOptions
        | BodyResponseCallback<Schema$LiveBroadcast>
        | BodyResponseCallback<Readable>,
      callback?:
        | BodyResponseCallback<Schema$LiveBroadcast>
        | BodyResponseCallback<Readable>
    ):
      | void
      | Promise<GaxiosResponseWithHTTP2<Schema$LiveBroadcast>>
      | Promise<GaxiosResponseWithHTTP2<Readable>> {
      let params = (paramsOrCallback ||
        {}) as Params$Resource$Livebroadcasts$Bind;
      let options = (optionsOrCallback || {}) as MethodOptions;

      if (typeof paramsOrCallback === 'function') {
        callback = paramsOrCallback;
        params = {} as Params$Resource$Livebroadcasts$Bind;
        options = {};
      }

      if (typeof optionsOrCallback === 'function') {
        callback = optionsOrCallback;
        options = {};
      }

      const rootUrl = options.rootUrl || 'https://youtube.googleapis.com/';
      const parameters = {
        options: Object.assign(
          {
            url: (rootUrl + '/youtube/v3/liveBroadcasts/bind').replace(
              /([^:]\/)\/+/g,
              '$1'
            ),
            method: 'POST',
            apiVersion: '',
          },
          options
        ),
        params,
        requiredParams: ['id', 'part'],
        pathParams: [],
        context: this.context,
      };
      if (callback) {
        createAPIRequest<Schema$LiveBroadcast>(
          parameters,
          callback as BodyResponseCallback<unknown>
        );
      } else {
        return createAPIRequest<Schema$LiveBroadcast>(parameters);
      }
    }

    /**
     * Deletes a broadcast. If successful, this method returns an HTTP `204 No Content` response with an empty body. For method-specific error responses, see [liveBroadcasts.delete errors](https://developers.google.com/youtube/data/reference/rest/v3/errors#liveBroadcasts_youtube.liveBroadcasts.delete). For code examples, see [liveBroadcasts.delete code snippets](https://developers.google.com/youtube/data/code_samples/code_snippets?method=liveBroadcasts.delete).
     * @example
     * ```js
     * // Before running the sample:
     * // - Enable the API at:
     * //   https://console.developers.google.com/apis/api/youtube.googleapis.com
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
     * const youtube = google.youtube('v3');
     *
     * async function main() {
     *   const auth = new google.auth.GoogleAuth({
     *     // Scopes can be specified either as an array or as a single, space-delimited string.
     *     scopes: [
     *       'https://www.googleapis.com/auth/youtube',
     *       'https://www.googleapis.com/auth/youtube.force-ssl',
     *     ],
     *   });
     *
     *   // Acquire an auth client, and bind it to all future calls
     *   const authClient = await auth.getClient();
     *   google.options({auth: authClient});
     *
     *   // Do the magic
     *   const res = await youtube.liveBroadcasts.delete({
     *     // Required. Unique ID of the YouTube live broadcast to delete.
     *     id: 'placeholder-value',
     *     // Intended exclusively for YouTube content partners and valid only in an [authorized request](https://developers.google.com/youtube/data/guides/authentication). Indicates that the request's authorization credentials identify a YouTube CMS user acting on behalf of the specified content owner, allowing partners that manage multiple channels to authenticate once and access data for linked channels. The CMS account must be linked to the specified YouTube content owner.
     *     onBehalfOfContentOwner: 'placeholder-value',
     *     // Intended exclusively for YouTube content partners and valid only in an [authorized request](https://developers.google.com/youtube/data/guides/authentication). Specifies the YouTube channel ID of the channel to act on behalf of for this broadcast request. Required whenever `onBehalfOfContentOwner` is set, and usable only in conjunction with that parameter. The CMS account must be linked to the content owner specified by `onBehalfOfContentOwner`, and that content owner must link the channel specified by `onBehalfOfContentOwnerChannel`.
     *     onBehalfOfContentOwnerChannel: 'placeholder-value',
     *   });
     *   console.log(res.data);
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
    delete(
      params: Params$Resource$Livebroadcasts$Delete,
      options: StreamMethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Readable>>;
    delete(
      params?: Params$Resource$Livebroadcasts$Delete,
      options?: MethodOptions
    ): Promise<GaxiosResponseWithHTTP2<void>>;
    delete(
      params: Params$Resource$Livebroadcasts$Delete,
      options: StreamMethodOptions | BodyResponseCallback<Readable>,
      callback: BodyResponseCallback<Readable>
    ): void;
    delete(
      params: Params$Resource$Livebroadcasts$Delete,
      options: MethodOptions | BodyResponseCallback<void>,
      callback: BodyResponseCallback<void>
    ): void;
    delete(
      params: Params$Resource$Livebroadcasts$Delete,
      callback: BodyResponseCallback<void>
    ): void;
    delete(callback: BodyResponseCallback<void>): void;
    delete(
      paramsOrCallback?:
        | Params$Resource$Livebroadcasts$Delete
        | BodyResponseCallback<void>
        | BodyResponseCallback<Readable>,
      optionsOrCallback?:
        | MethodOptions
        | StreamMethodOptions
        | BodyResponseCallback<void>
        | BodyResponseCallback<Readable>,
      callback?: BodyResponseCallback<void> | BodyResponseCallback<Readable>
    ):
      | void
      | Promise<GaxiosResponseWithHTTP2<void>>
      | Promise<GaxiosResponseWithHTTP2<Readable>> {
      let params = (paramsOrCallback ||
        {}) as Params$Resource$Livebroadcasts$Delete;
      let options = (optionsOrCallback || {}) as MethodOptions;

      if (typeof paramsOrCallback === 'function') {
        callback = paramsOrCallback;
        params = {} as Params$Resource$Livebroadcasts$Delete;
        options = {};
      }

      if (typeof optionsOrCallback === 'function') {
        callback = optionsOrCallback;
        options = {};
      }

      const rootUrl = options.rootUrl || 'https://youtube.googleapis.com/';
      const parameters = {
        options: Object.assign(
          {
            url: (rootUrl + '/youtube/v3/liveBroadcasts').replace(
              /([^:]\/)\/+/g,
              '$1'
            ),
            method: 'DELETE',
            apiVersion: '',
          },
          options
        ),
        params,
        requiredParams: ['id'],
        pathParams: [],
        context: this.context,
      };
      if (callback) {
        createAPIRequest<void>(
          parameters,
          callback as BodyResponseCallback<unknown>
        );
      } else {
        return createAPIRequest<void>(parameters);
      }
    }

    /**
     * Creates a broadcast. In the `LiveBroadcast` request body, specify values for the required properties `snippet.title`, `snippet.scheduledStartTime`, and `status.privacyStatus`. You can also set `snippet.description`, `snippet.categoryId`, `snippet.scheduledEndTime`, `status.selfDeclaredMadeForKids`, and writable `contentDetails` properties. Omitted optional properties are assigned default values (for example, `contentDetails.enableEmbed`, `contentDetails.enableDvr`, and `contentDetails.recordFromStart` default to `true`, while `contentDetails.enableAutoStart` and `contentDetails.enableAutoStop` default to `false`). For method-specific error responses, see [liveBroadcasts.insert errors](https://developers.google.com/youtube/data/reference/rest/v3/errors#liveBroadcasts_youtube.liveBroadcasts.insert). For code examples, see [liveBroadcasts.insert code snippets](https://developers.google.com/youtube/data/code_samples/code_snippets?method=liveBroadcasts.insert).
     * @example
     * ```js
     * // Before running the sample:
     * // - Enable the API at:
     * //   https://console.developers.google.com/apis/api/youtube.googleapis.com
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
     * const youtube = google.youtube('v3');
     *
     * async function main() {
     *   const auth = new google.auth.GoogleAuth({
     *     // Scopes can be specified either as an array or as a single, space-delimited string.
     *     scopes: [
     *       'https://www.googleapis.com/auth/youtube',
     *       'https://www.googleapis.com/auth/youtube.force-ssl',
     *     ],
     *   });
     *
     *   // Acquire an auth client, and bind it to all future calls
     *   const authClient = await auth.getClient();
     *   google.options({auth: authClient});
     *
     *   // Do the magic
     *   const res = await youtube.liveBroadcasts.insert({
     *     // Intended exclusively for YouTube content partners and valid only in an [authorized request](https://developers.google.com/youtube/data/guides/authentication). Indicates that the request's authorization credentials identify a YouTube CMS user acting on behalf of the specified content owner, allowing partners that manage multiple channels to authenticate once and access data for linked channels. The CMS account must be linked to the specified YouTube content owner.
     *     onBehalfOfContentOwner: 'placeholder-value',
     *     // Intended exclusively for YouTube content partners and valid only in an [authorized request](https://developers.google.com/youtube/data/guides/authentication). Specifies the YouTube channel ID of the channel to act on behalf of for this broadcast request. Required whenever `onBehalfOfContentOwner` is set, and usable only in conjunction with that parameter. The CMS account must be linked to the content owner specified by `onBehalfOfContentOwner`, and that content owner must link the channel specified by `onBehalfOfContentOwnerChannel`.
     *     onBehalfOfContentOwnerChannel: 'placeholder-value',
     *     // Required. Identifies the properties that the write operation sets as well as the properties that the API response includes. Settable parts are `contentDetails`, `snippet`, and `status`. Response parts are `contentDetails`, `id`, `monetizationDetails`, `snippet`, `statistics`, and `status`.
     *     part: 'placeholder-value',
     *
     *     // Request body metadata
     *     requestBody: {
     *       // request body parameters
     *       // {
     *       //   "contentDetails": {},
     *       //   "etag": "my_etag",
     *       //   "id": "my_id",
     *       //   "kind": "my_kind",
     *       //   "monetizationDetails": {},
     *       //   "snippet": {},
     *       //   "statistics": {},
     *       //   "status": {}
     *       // }
     *     },
     *   });
     *   console.log(res.data);
     *
     *   // Example response
     *   // {
     *   //   "contentDetails": {},
     *   //   "etag": "my_etag",
     *   //   "id": "my_id",
     *   //   "kind": "my_kind",
     *   //   "monetizationDetails": {},
     *   //   "snippet": {},
     *   //   "statistics": {},
     *   //   "status": {}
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
    insert(
      params: Params$Resource$Livebroadcasts$Insert,
      options: StreamMethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Readable>>;
    insert(
      params?: Params$Resource$Livebroadcasts$Insert,
      options?: MethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Schema$LiveBroadcast>>;
    insert(
      params: Params$Resource$Livebroadcasts$Insert,
      options: StreamMethodOptions | BodyResponseCallback<Readable>,
      callback: BodyResponseCallback<Readable>
    ): void;
    insert(
      params: Params$Resource$Livebroadcasts$Insert,
      options: MethodOptions | BodyResponseCallback<Schema$LiveBroadcast>,
      callback: BodyResponseCallback<Schema$LiveBroadcast>
    ): void;
    insert(
      params: Params$Resource$Livebroadcasts$Insert,
      callback: BodyResponseCallback<Schema$LiveBroadcast>
    ): void;
    insert(callback: BodyResponseCallback<Schema$LiveBroadcast>): void;
    insert(
      paramsOrCallback?:
        | Params$Resource$Livebroadcasts$Insert
        | BodyResponseCallback<Schema$LiveBroadcast>
        | BodyResponseCallback<Readable>,
      optionsOrCallback?:
        | MethodOptions
        | StreamMethodOptions
        | BodyResponseCallback<Schema$LiveBroadcast>
        | BodyResponseCallback<Readable>,
      callback?:
        | BodyResponseCallback<Schema$LiveBroadcast>
        | BodyResponseCallback<Readable>
    ):
      | void
      | Promise<GaxiosResponseWithHTTP2<Schema$LiveBroadcast>>
      | Promise<GaxiosResponseWithHTTP2<Readable>> {
      let params = (paramsOrCallback ||
        {}) as Params$Resource$Livebroadcasts$Insert;
      let options = (optionsOrCallback || {}) as MethodOptions;

      if (typeof paramsOrCallback === 'function') {
        callback = paramsOrCallback;
        params = {} as Params$Resource$Livebroadcasts$Insert;
        options = {};
      }

      if (typeof optionsOrCallback === 'function') {
        callback = optionsOrCallback;
        options = {};
      }

      const rootUrl = options.rootUrl || 'https://youtube.googleapis.com/';
      const parameters = {
        options: Object.assign(
          {
            url: (rootUrl + '/youtube/v3/liveBroadcasts').replace(
              /([^:]\/)\/+/g,
              '$1'
            ),
            method: 'POST',
            apiVersion: '',
          },
          options
        ),
        params,
        requiredParams: ['part'],
        pathParams: [],
        context: this.context,
      };
      if (callback) {
        createAPIRequest<Schema$LiveBroadcast>(
          parameters,
          callback as BodyResponseCallback<unknown>
        );
      } else {
        return createAPIRequest<Schema$LiveBroadcast>(parameters);
      }
    }

    /**
     * Inserts an ad cuepoint into a broadcast, replacing the Content-Owner-only [`liveCuepoints.insert`](https://developers.google.com/youtube/partner/reference/rest/v1/liveCuepoints/insert) method without requiring Content Owner authorization. In the `Cuepoint` request body, `cueType` is required (`cueTypeAd`), and `durationSecs`, `insertionOffsetTimeMs`, and `walltimeMs` are optional (`insertionOffsetTimeMs` and `walltimeMs` are mutually exclusive). For method-specific error responses, see [liveBroadcasts.insertCuepoint errors](https://developers.google.com/youtube/data/reference/rest/v3/errors#liveBroadcasts_youtube.liveBroadcasts.insertCuepoint).
     * @example
     * ```js
     * // Before running the sample:
     * // - Enable the API at:
     * //   https://console.developers.google.com/apis/api/youtube.googleapis.com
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
     * const youtube = google.youtube('v3');
     *
     * async function main() {
     *   const auth = new google.auth.GoogleAuth({
     *     // Scopes can be specified either as an array or as a single, space-delimited string.
     *     scopes: [
     *       'https://www.googleapis.com/auth/youtube',
     *       'https://www.googleapis.com/auth/youtube.force-ssl',
     *       'https://www.googleapis.com/auth/youtubepartner',
     *     ],
     *   });
     *
     *   // Acquire an auth client, and bind it to all future calls
     *   const authClient = await auth.getClient();
     *   google.options({auth: authClient});
     *
     *   // Do the magic
     *   const res = await youtube.liveBroadcasts.insertCuepoint({
     *     // Required. Unique ID of the broadcast into which the cuepoint is inserted.
     *     id: 'placeholder-value',
     *     // Intended exclusively for YouTube content partners and valid only in an [authorized request](https://developers.google.com/youtube/data/guides/authentication). Indicates that the request's authorization credentials identify a YouTube CMS user acting on behalf of the specified content owner, allowing partners that manage multiple channels to authenticate once and access data for linked channels. The CMS account must be linked to the specified YouTube content owner.
     *     onBehalfOfContentOwner: 'placeholder-value',
     *     // Intended exclusively for YouTube content partners and valid only in an [authorized request](https://developers.google.com/youtube/data/guides/authentication). Specifies the YouTube channel ID of the channel to act on behalf of for this broadcast request. Required whenever `onBehalfOfContentOwner` is set, and usable only in conjunction with that parameter. The CMS account must be linked to the content owner specified by `onBehalfOfContentOwner`, and that content owner must link the channel specified by `onBehalfOfContentOwnerChannel`.
     *     onBehalfOfContentOwnerChannel: 'placeholder-value',
     *     // The *part* parameter specifies a comma-separated list of one or more liveBroadcast resource properties that the API response will include. The part names that you can include in the parameter value are id, snippet, contentDetails, and status.
     *     part: 'placeholder-value',
     *
     *     // Request body metadata
     *     requestBody: {
     *       // request body parameters
     *       // {
     *       //   "cueType": "my_cueType",
     *       //   "durationSecs": 0,
     *       //   "etag": "my_etag",
     *       //   "id": "my_id",
     *       //   "insertionOffsetTimeMs": "my_insertionOffsetTimeMs",
     *       //   "walltimeMs": "my_walltimeMs"
     *       // }
     *     },
     *   });
     *   console.log(res.data);
     *
     *   // Example response
     *   // {
     *   //   "cueType": "my_cueType",
     *   //   "durationSecs": 0,
     *   //   "etag": "my_etag",
     *   //   "id": "my_id",
     *   //   "insertionOffsetTimeMs": "my_insertionOffsetTimeMs",
     *   //   "walltimeMs": "my_walltimeMs"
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
    insertCuepoint(
      params: Params$Resource$Livebroadcasts$Insertcuepoint,
      options: StreamMethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Readable>>;
    insertCuepoint(
      params?: Params$Resource$Livebroadcasts$Insertcuepoint,
      options?: MethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Schema$Cuepoint>>;
    insertCuepoint(
      params: Params$Resource$Livebroadcasts$Insertcuepoint,
      options: StreamMethodOptions | BodyResponseCallback<Readable>,
      callback: BodyResponseCallback<Readable>
    ): void;
    insertCuepoint(
      params: Params$Resource$Livebroadcasts$Insertcuepoint,
      options: MethodOptions | BodyResponseCallback<Schema$Cuepoint>,
      callback: BodyResponseCallback<Schema$Cuepoint>
    ): void;
    insertCuepoint(
      params: Params$Resource$Livebroadcasts$Insertcuepoint,
      callback: BodyResponseCallback<Schema$Cuepoint>
    ): void;
    insertCuepoint(callback: BodyResponseCallback<Schema$Cuepoint>): void;
    insertCuepoint(
      paramsOrCallback?:
        | Params$Resource$Livebroadcasts$Insertcuepoint
        | BodyResponseCallback<Schema$Cuepoint>
        | BodyResponseCallback<Readable>,
      optionsOrCallback?:
        | MethodOptions
        | StreamMethodOptions
        | BodyResponseCallback<Schema$Cuepoint>
        | BodyResponseCallback<Readable>,
      callback?:
        BodyResponseCallback<Schema$Cuepoint> | BodyResponseCallback<Readable>
    ):
      | void
      | Promise<GaxiosResponseWithHTTP2<Schema$Cuepoint>>
      | Promise<GaxiosResponseWithHTTP2<Readable>> {
      let params = (paramsOrCallback ||
        {}) as Params$Resource$Livebroadcasts$Insertcuepoint;
      let options = (optionsOrCallback || {}) as MethodOptions;

      if (typeof paramsOrCallback === 'function') {
        callback = paramsOrCallback;
        params = {} as Params$Resource$Livebroadcasts$Insertcuepoint;
        options = {};
      }

      if (typeof optionsOrCallback === 'function') {
        callback = optionsOrCallback;
        options = {};
      }

      const rootUrl = options.rootUrl || 'https://youtube.googleapis.com/';
      const parameters = {
        options: Object.assign(
          {
            url: (rootUrl + '/youtube/v3/liveBroadcasts/cuepoint').replace(
              /([^:]\/)\/+/g,
              '$1'
            ),
            method: 'POST',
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
        createAPIRequest<Schema$Cuepoint>(
          parameters,
          callback as BodyResponseCallback<unknown>
        );
      } else {
        return createAPIRequest<Schema$Cuepoint>(parameters);
      }
    }

    /**
     * Returns a list of YouTube broadcasts that match the API request parameters. For method-specific error responses, see [liveBroadcasts.list errors](https://developers.google.com/youtube/data/reference/rest/v3/errors#liveBroadcasts_youtube.liveBroadcasts.list). For code examples, see [liveBroadcasts.list code snippets](https://developers.google.com/youtube/data/code_samples/code_snippets?method=liveBroadcasts.list).
     * @example
     * ```js
     * // Before running the sample:
     * // - Enable the API at:
     * //   https://console.developers.google.com/apis/api/youtube.googleapis.com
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
     * const youtube = google.youtube('v3');
     *
     * async function main() {
     *   const auth = new google.auth.GoogleAuth({
     *     // Scopes can be specified either as an array or as a single, space-delimited string.
     *     scopes: [
     *       'https://www.googleapis.com/auth/youtube',
     *       'https://www.googleapis.com/auth/youtube.force-ssl',
     *       'https://www.googleapis.com/auth/youtube.readonly',
     *     ],
     *   });
     *
     *   // Acquire an auth client, and bind it to all future calls
     *   const authClient = await auth.getClient();
     *   google.options({auth: authClient});
     *
     *   // Do the magic
     *   const res = await youtube.liveBroadcasts.list({
     *     // Filters results to broadcasts with the specified status. You must specify exactly one filter parameter per request (`broadcastStatus`, `id`, or `mine`). Valid values are `active` (live broadcasts), `all` (all broadcasts), `completed` (ended broadcasts), and `upcoming` (broadcasts that haven't started).
     *     broadcastStatus: 'placeholder-value',
     *     // Filters results to broadcasts of the specified type. The default value is `event`. Valid values are `all` (behaves identically to `event`), `event` (event broadcasts), and `persistent` (returns empty results because the Stream Now workflow is deprecated).
     *     broadcastType: 'placeholder-value',
     *     // A comma-separated list of YouTube broadcast IDs to retrieve. You must specify exactly one filter parameter per request (`broadcastStatus`, `id`, or `mine`).
     *     id: 'placeholder-value',
     *     // The maximum number of items that should be returned in the result set. Acceptable values are `0` to `50`, inclusive. The default value is `5`. Applies only to `broadcastStatus` and `mine` queries; `id` lookups return all matching broadcasts without capping or pagination.
     *     maxResults: 'placeholder-value',
     *     // Set to `true` to retrieve only broadcasts owned by the authenticated user. You must specify exactly one filter parameter per request (`broadcastStatus`, `id`, or `mine`).
     *     mine: 'placeholder-value',
     *     // Intended exclusively for YouTube content partners and valid only in an [authorized request](https://developers.google.com/youtube/data/guides/authentication). Indicates that the request's authorization credentials identify a YouTube CMS user acting on behalf of the specified content owner, allowing partners that manage multiple channels to authenticate once and access data for linked channels. The CMS account must be linked to the specified YouTube content owner.
     *     onBehalfOfContentOwner: 'placeholder-value',
     *     // Intended exclusively for YouTube content partners and valid only in an [authorized request](https://developers.google.com/youtube/data/guides/authentication). Specifies the YouTube channel ID of the channel to act on behalf of for this broadcast request. Required whenever `onBehalfOfContentOwner` is set, and usable only in conjunction with that parameter. The CMS account must be linked to the content owner specified by `onBehalfOfContentOwner`, and that content owner must link the channel specified by `onBehalfOfContentOwnerChannel`.
     *     onBehalfOfContentOwnerChannel: 'placeholder-value',
     *     // Identifies a specific page in the result set that should be returned. In an API response, the `nextPageToken` and `prevPageToken` properties identify other pages that can be retrieved. Applies only to `broadcastStatus` and `mine` queries; `id` lookups return all matching broadcasts without pagination.
     *     pageToken: 'placeholder-value',
     *     // Required. A comma-separated list of one or more `liveBroadcast` resource properties that the API response includes. Valid values are `id`, `snippet`, `contentDetails`, `monetizationDetails`, `status`, and `statistics`.
     *     part: 'placeholder-value',
     *   });
     *   console.log(res.data);
     *
     *   // Example response
     *   // {
     *   //   "etag": "my_etag",
     *   //   "eventId": "my_eventId",
     *   //   "items": [],
     *   //   "kind": "my_kind",
     *   //   "nextPageToken": "my_nextPageToken",
     *   //   "pageInfo": {},
     *   //   "prevPageToken": "my_prevPageToken",
     *   //   "tokenPagination": {},
     *   //   "visitorId": "my_visitorId"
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
      params: Params$Resource$Livebroadcasts$List,
      options: StreamMethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Readable>>;
    list(
      params?: Params$Resource$Livebroadcasts$List,
      options?: MethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Schema$LiveBroadcastListResponse>>;
    list(
      params: Params$Resource$Livebroadcasts$List,
      options: StreamMethodOptions | BodyResponseCallback<Readable>,
      callback: BodyResponseCallback<Readable>
    ): void;
    list(
      params: Params$Resource$Livebroadcasts$List,
      options:
        MethodOptions | BodyResponseCallback<Schema$LiveBroadcastListResponse>,
      callback: BodyResponseCallback<Schema$LiveBroadcastListResponse>
    ): void;
    list(
      params: Params$Resource$Livebroadcasts$List,
      callback: BodyResponseCallback<Schema$LiveBroadcastListResponse>
    ): void;
    list(
      callback: BodyResponseCallback<Schema$LiveBroadcastListResponse>
    ): void;
    list(
      paramsOrCallback?:
        | Params$Resource$Livebroadcasts$List
        | BodyResponseCallback<Schema$LiveBroadcastListResponse>
        | BodyResponseCallback<Readable>,
      optionsOrCallback?:
        | MethodOptions
        | StreamMethodOptions
        | BodyResponseCallback<Schema$LiveBroadcastListResponse>
        | BodyResponseCallback<Readable>,
      callback?:
        | BodyResponseCallback<Schema$LiveBroadcastListResponse>
        | BodyResponseCallback<Readable>
    ):
      | void
      | Promise<GaxiosResponseWithHTTP2<Schema$LiveBroadcastListResponse>>
      | Promise<GaxiosResponseWithHTTP2<Readable>> {
      let params = (paramsOrCallback ||
        {}) as Params$Resource$Livebroadcasts$List;
      let options = (optionsOrCallback || {}) as MethodOptions;

      if (typeof paramsOrCallback === 'function') {
        callback = paramsOrCallback;
        params = {} as Params$Resource$Livebroadcasts$List;
        options = {};
      }

      if (typeof optionsOrCallback === 'function') {
        callback = optionsOrCallback;
        options = {};
      }

      const rootUrl = options.rootUrl || 'https://youtube.googleapis.com/';
      const parameters = {
        options: Object.assign(
          {
            url: (rootUrl + '/youtube/v3/liveBroadcasts').replace(
              /([^:]\/)\/+/g,
              '$1'
            ),
            method: 'GET',
            apiVersion: '',
          },
          options
        ),
        params,
        requiredParams: ['part'],
        pathParams: [],
        context: this.context,
      };
      if (callback) {
        createAPIRequest<Schema$LiveBroadcastListResponse>(
          parameters,
          callback as BodyResponseCallback<unknown>
        );
      } else {
        return createAPIRequest<Schema$LiveBroadcastListResponse>(parameters);
      }
    }

    /**
     * Changes the status of a YouTube live broadcast and initiates any processes associated with the new status. Verify that the bound stream's [`status.streamStatus`](https://developers.google.com/youtube/data/reference/rest/v3/liveStreams#LiveStream.FIELDS.status) property is `active` before moving a broadcast to the `testing` or `live` state. For method-specific error responses, see [liveBroadcasts.transition errors](https://developers.google.com/youtube/data/reference/rest/v3/errors#liveBroadcasts_youtube.liveBroadcasts.transition). For code examples, see [liveBroadcasts.transition code snippets](https://developers.google.com/youtube/data/code_samples/code_snippets?method=liveBroadcasts.transition).
     * @example
     * ```js
     * // Before running the sample:
     * // - Enable the API at:
     * //   https://console.developers.google.com/apis/api/youtube.googleapis.com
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
     * const youtube = google.youtube('v3');
     *
     * async function main() {
     *   const auth = new google.auth.GoogleAuth({
     *     // Scopes can be specified either as an array or as a single, space-delimited string.
     *     scopes: [
     *       'https://www.googleapis.com/auth/youtube',
     *       'https://www.googleapis.com/auth/youtube.force-ssl',
     *     ],
     *   });
     *
     *   // Acquire an auth client, and bind it to all future calls
     *   const authClient = await auth.getClient();
     *   google.options({auth: authClient});
     *
     *   // Do the magic
     *   const res = await youtube.liveBroadcasts.transition({
     *     // Required. The status to assign to the broadcast. Valid values are `complete` (the broadcast is over and YouTube stops transmitting video), `live` (the broadcast is visible to its audience), and `testing` (start testing the broadcast; YouTube transmits video to the monitor stream, valid only when `contentDetails.monitorStream.enableMonitorStream` is `true`). Before changing status to `testing` or `live`, verify that the bound stream's `status.streamStatus` is `active`.
     *     broadcastStatus: 'placeholder-value',
     *     // Required. Unique ID of the broadcast whose status you are changing.
     *     id: 'placeholder-value',
     *     // Intended exclusively for YouTube content partners and valid only in an [authorized request](https://developers.google.com/youtube/data/guides/authentication). Indicates that the request's authorization credentials identify a YouTube CMS user acting on behalf of the specified content owner, allowing partners that manage multiple channels to authenticate once and access data for linked channels. The CMS account must be linked to the specified YouTube content owner.
     *     onBehalfOfContentOwner: 'placeholder-value',
     *     // Intended exclusively for YouTube content partners and valid only in an [authorized request](https://developers.google.com/youtube/data/guides/authentication). Specifies the YouTube channel ID of the channel to act on behalf of for this broadcast request. Required whenever `onBehalfOfContentOwner` is set, and usable only in conjunction with that parameter. The CMS account must be linked to the content owner specified by `onBehalfOfContentOwner`, and that content owner must link the channel specified by `onBehalfOfContentOwnerChannel`.
     *     onBehalfOfContentOwnerChannel: 'placeholder-value',
     *     // Required. A comma-separated list of one or more `liveBroadcast` resource properties that the API response includes. Valid values are `id`, `snippet`, `contentDetails`, `monetizationDetails`, `status`, and `statistics`.
     *     part: 'placeholder-value',
     *   });
     *   console.log(res.data);
     *
     *   // Example response
     *   // {
     *   //   "contentDetails": {},
     *   //   "etag": "my_etag",
     *   //   "id": "my_id",
     *   //   "kind": "my_kind",
     *   //   "monetizationDetails": {},
     *   //   "snippet": {},
     *   //   "statistics": {},
     *   //   "status": {}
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
    transition(
      params: Params$Resource$Livebroadcasts$Transition,
      options: StreamMethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Readable>>;
    transition(
      params?: Params$Resource$Livebroadcasts$Transition,
      options?: MethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Schema$LiveBroadcast>>;
    transition(
      params: Params$Resource$Livebroadcasts$Transition,
      options: StreamMethodOptions | BodyResponseCallback<Readable>,
      callback: BodyResponseCallback<Readable>
    ): void;
    transition(
      params: Params$Resource$Livebroadcasts$Transition,
      options: MethodOptions | BodyResponseCallback<Schema$LiveBroadcast>,
      callback: BodyResponseCallback<Schema$LiveBroadcast>
    ): void;
    transition(
      params: Params$Resource$Livebroadcasts$Transition,
      callback: BodyResponseCallback<Schema$LiveBroadcast>
    ): void;
    transition(callback: BodyResponseCallback<Schema$LiveBroadcast>): void;
    transition(
      paramsOrCallback?:
        | Params$Resource$Livebroadcasts$Transition
        | BodyResponseCallback<Schema$LiveBroadcast>
        | BodyResponseCallback<Readable>,
      optionsOrCallback?:
        | MethodOptions
        | StreamMethodOptions
        | BodyResponseCallback<Schema$LiveBroadcast>
        | BodyResponseCallback<Readable>,
      callback?:
        | BodyResponseCallback<Schema$LiveBroadcast>
        | BodyResponseCallback<Readable>
    ):
      | void
      | Promise<GaxiosResponseWithHTTP2<Schema$LiveBroadcast>>
      | Promise<GaxiosResponseWithHTTP2<Readable>> {
      let params = (paramsOrCallback ||
        {}) as Params$Resource$Livebroadcasts$Transition;
      let options = (optionsOrCallback || {}) as MethodOptions;

      if (typeof paramsOrCallback === 'function') {
        callback = paramsOrCallback;
        params = {} as Params$Resource$Livebroadcasts$Transition;
        options = {};
      }

      if (typeof optionsOrCallback === 'function') {
        callback = optionsOrCallback;
        options = {};
      }

      const rootUrl = options.rootUrl || 'https://youtube.googleapis.com/';
      const parameters = {
        options: Object.assign(
          {
            url: (rootUrl + '/youtube/v3/liveBroadcasts/transition').replace(
              /([^:]\/)\/+/g,
              '$1'
            ),
            method: 'POST',
            apiVersion: '',
          },
          options
        ),
        params,
        requiredParams: ['broadcastStatus', 'id', 'part'],
        pathParams: [],
        context: this.context,
      };
      if (callback) {
        createAPIRequest<Schema$LiveBroadcast>(
          parameters,
          callback as BodyResponseCallback<unknown>
        );
      } else {
        return createAPIRequest<Schema$LiveBroadcast>(parameters);
      }
    }

    /**
     * Updates a broadcast. In the `LiveBroadcast` request body, specify `id` to identify the broadcast. Other property behavior depends on the `part` parameter: * `snippet`: Requires `snippet.scheduledStartTime`; omitted `title`, `description`, `categoryId`, and `scheduledEndTime` values preserve their existing values. * `status`: Omitting `status.privacyStatus` preserves its existing value. You can't modify `status.selfDeclaredMadeForKids` in an update. * `contentDetails`: Requires `monitorStream.enableMonitorStream` (and `monitorStream.broadcastStreamDelayMs` when `enableMonitorStream` is `true`). Omitting `enableClosedCaptions` and `closedCaptionsType` disables captions before testing; once `testing` or `live` starts, omitting them fails if captions are enabled on the broadcast and succeeds if captions are already disabled. `360` broadcasts must resend `projection: "360"` after testing starts. Omitted `enableEmbed`, `enableDvr`, `recordFromStart`, `enableAutoStart`, `enableAutoStop`, `latencyPreference`, and `availabilityConfig` values preserve their existing values. * `monetizationDetails`: Available for YouTube Partner Program (YPP) channels; requires `adsMonetizationStatus` (and `cuepointSchedule` with `enabled` when `adsMonetizationStatus` is `on`), except for pause-only updates specifying only `cuepointSchedule.pauseAdsUntil`. For method-specific error responses, see [liveBroadcasts.update errors](https://developers.google.com/youtube/data/reference/rest/v3/errors#liveBroadcasts_youtube.liveBroadcasts.update). For code examples, see [liveBroadcasts.update code snippets](https://developers.google.com/youtube/data/code_samples/code_snippets?method=liveBroadcasts.update).
     * @example
     * ```js
     * // Before running the sample:
     * // - Enable the API at:
     * //   https://console.developers.google.com/apis/api/youtube.googleapis.com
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
     * const youtube = google.youtube('v3');
     *
     * async function main() {
     *   const auth = new google.auth.GoogleAuth({
     *     // Scopes can be specified either as an array or as a single, space-delimited string.
     *     scopes: [
     *       'https://www.googleapis.com/auth/youtube',
     *       'https://www.googleapis.com/auth/youtube.force-ssl',
     *     ],
     *   });
     *
     *   // Acquire an auth client, and bind it to all future calls
     *   const authClient = await auth.getClient();
     *   google.options({auth: authClient});
     *
     *   // Do the magic
     *   const res = await youtube.liveBroadcasts.update({
     *     // Intended exclusively for YouTube content partners and valid only in an [authorized request](https://developers.google.com/youtube/data/guides/authentication). Indicates that the request's authorization credentials identify a YouTube CMS user acting on behalf of the specified content owner, allowing partners that manage multiple channels to authenticate once and access data for linked channels. The CMS account must be linked to the specified YouTube content owner.
     *     onBehalfOfContentOwner: 'placeholder-value',
     *     // Intended exclusively for YouTube content partners and valid only in an [authorized request](https://developers.google.com/youtube/data/guides/authentication). Specifies the YouTube channel ID of the channel to act on behalf of for this broadcast request. Required whenever `onBehalfOfContentOwner` is set, and usable only in conjunction with that parameter. The CMS account must be linked to the content owner specified by `onBehalfOfContentOwner`, and that content owner must link the channel specified by `onBehalfOfContentOwnerChannel`.
     *     onBehalfOfContentOwnerChannel: 'placeholder-value',
     *     // Required. Identifies the properties that the write operation sets as well as the properties that the API response includes. Settable parts are `contentDetails`, `monetizationDetails`, `snippet`, and `status`. Response parts are `contentDetails`, `id`, `monetizationDetails`, `snippet`, `statistics`, and `status`. Properties omitted from a specified writable part generally keep their existing values, except that omitting `snippet.scheduledStartTime` fails, omitting `contentDetails.monitorStream.enableMonitorStream` (or `broadcastStreamDelayMs` when the monitor stream is enabled) fails, and omitting closed-caption settings disables captions before testing.
     *     part: 'placeholder-value',
     *
     *     // Request body metadata
     *     requestBody: {
     *       // request body parameters
     *       // {
     *       //   "contentDetails": {},
     *       //   "etag": "my_etag",
     *       //   "id": "my_id",
     *       //   "kind": "my_kind",
     *       //   "monetizationDetails": {},
     *       //   "snippet": {},
     *       //   "statistics": {},
     *       //   "status": {}
     *       // }
     *     },
     *   });
     *   console.log(res.data);
     *
     *   // Example response
     *   // {
     *   //   "contentDetails": {},
     *   //   "etag": "my_etag",
     *   //   "id": "my_id",
     *   //   "kind": "my_kind",
     *   //   "monetizationDetails": {},
     *   //   "snippet": {},
     *   //   "statistics": {},
     *   //   "status": {}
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
    update(
      params: Params$Resource$Livebroadcasts$Update,
      options: StreamMethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Readable>>;
    update(
      params?: Params$Resource$Livebroadcasts$Update,
      options?: MethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Schema$LiveBroadcast>>;
    update(
      params: Params$Resource$Livebroadcasts$Update,
      options: StreamMethodOptions | BodyResponseCallback<Readable>,
      callback: BodyResponseCallback<Readable>
    ): void;
    update(
      params: Params$Resource$Livebroadcasts$Update,
      options: MethodOptions | BodyResponseCallback<Schema$LiveBroadcast>,
      callback: BodyResponseCallback<Schema$LiveBroadcast>
    ): void;
    update(
      params: Params$Resource$Livebroadcasts$Update,
      callback: BodyResponseCallback<Schema$LiveBroadcast>
    ): void;
    update(callback: BodyResponseCallback<Schema$LiveBroadcast>): void;
    update(
      paramsOrCallback?:
        | Params$Resource$Livebroadcasts$Update
        | BodyResponseCallback<Schema$LiveBroadcast>
        | BodyResponseCallback<Readable>,
      optionsOrCallback?:
        | MethodOptions
        | StreamMethodOptions
        | BodyResponseCallback<Schema$LiveBroadcast>
        | BodyResponseCallback<Readable>,
      callback?:
        | BodyResponseCallback<Schema$LiveBroadcast>
        | BodyResponseCallback<Readable>
    ):
      | void
      | Promise<GaxiosResponseWithHTTP2<Schema$LiveBroadcast>>
      | Promise<GaxiosResponseWithHTTP2<Readable>> {
      let params = (paramsOrCallback ||
        {}) as Params$Resource$Livebroadcasts$Update;
      let options = (optionsOrCallback || {}) as MethodOptions;

      if (typeof paramsOrCallback === 'function') {
        callback = paramsOrCallback;
        params = {} as Params$Resource$Livebroadcasts$Update;
        options = {};
      }

      if (typeof optionsOrCallback === 'function') {
        callback = optionsOrCallback;
        options = {};
      }

      const rootUrl = options.rootUrl || 'https://youtube.googleapis.com/';
      const parameters = {
        options: Object.assign(
          {
            url: (rootUrl + '/youtube/v3/liveBroadcasts').replace(
              /([^:]\/)\/+/g,
              '$1'
            ),
            method: 'PUT',
            apiVersion: '',
          },
          options
        ),
        params,
        requiredParams: ['part'],
        pathParams: [],
        context: this.context,
      };
      if (callback) {
        createAPIRequest<Schema$LiveBroadcast>(
          parameters,
          callback as BodyResponseCallback<unknown>
        );
      } else {
        return createAPIRequest<Schema$LiveBroadcast>(parameters);
      }
    }
  }

  export interface Params$Resource$Livebroadcasts$Bind extends StandardParameters {
    /**
     * Required. Unique ID of the YouTube live broadcast to bind or unbind.
     */
    id?: string;
    /**
     * Intended exclusively for YouTube content partners and valid only in an [authorized request](https://developers.google.com/youtube/data/guides/authentication). Indicates that the request's authorization credentials identify a YouTube CMS user acting on behalf of the specified content owner, allowing partners that manage multiple channels to authenticate once and access data for linked channels. The CMS account must be linked to the specified YouTube content owner.
     */
    onBehalfOfContentOwner?: string;
    /**
     * Intended exclusively for YouTube content partners and valid only in an [authorized request](https://developers.google.com/youtube/data/guides/authentication). Specifies the YouTube channel ID of the channel to act on behalf of for this broadcast request. Required whenever `onBehalfOfContentOwner` is set, and usable only in conjunction with that parameter. The CMS account must be linked to the content owner specified by `onBehalfOfContentOwner`, and that content owner must link the channel specified by `onBehalfOfContentOwnerChannel`.
     */
    onBehalfOfContentOwnerChannel?: string;
    /**
     * Required. A comma-separated list of one or more `liveBroadcast` resource properties that the API response includes. Valid values are `id`, `snippet`, `contentDetails`, `monetizationDetails`, `status`, and `statistics`.
     */
    part?: string[];
    /**
     * Unique ID of the stream to bind to the broadcast. If omitted, removes any existing stream binding from the broadcast.
     */
    streamId?: string;
  }
  export interface Params$Resource$Livebroadcasts$Delete extends StandardParameters {
    /**
     * Required. Unique ID of the YouTube live broadcast to delete.
     */
    id?: string;
    /**
     * Intended exclusively for YouTube content partners and valid only in an [authorized request](https://developers.google.com/youtube/data/guides/authentication). Indicates that the request's authorization credentials identify a YouTube CMS user acting on behalf of the specified content owner, allowing partners that manage multiple channels to authenticate once and access data for linked channels. The CMS account must be linked to the specified YouTube content owner.
     */
    onBehalfOfContentOwner?: string;
    /**
     * Intended exclusively for YouTube content partners and valid only in an [authorized request](https://developers.google.com/youtube/data/guides/authentication). Specifies the YouTube channel ID of the channel to act on behalf of for this broadcast request. Required whenever `onBehalfOfContentOwner` is set, and usable only in conjunction with that parameter. The CMS account must be linked to the content owner specified by `onBehalfOfContentOwner`, and that content owner must link the channel specified by `onBehalfOfContentOwnerChannel`.
     */
    onBehalfOfContentOwnerChannel?: string;
  }
  export interface Params$Resource$Livebroadcasts$Insert extends StandardParameters {
    /**
     * Intended exclusively for YouTube content partners and valid only in an [authorized request](https://developers.google.com/youtube/data/guides/authentication). Indicates that the request's authorization credentials identify a YouTube CMS user acting on behalf of the specified content owner, allowing partners that manage multiple channels to authenticate once and access data for linked channels. The CMS account must be linked to the specified YouTube content owner.
     */
    onBehalfOfContentOwner?: string;
    /**
     * Intended exclusively for YouTube content partners and valid only in an [authorized request](https://developers.google.com/youtube/data/guides/authentication). Specifies the YouTube channel ID of the channel to act on behalf of for this broadcast request. Required whenever `onBehalfOfContentOwner` is set, and usable only in conjunction with that parameter. The CMS account must be linked to the content owner specified by `onBehalfOfContentOwner`, and that content owner must link the channel specified by `onBehalfOfContentOwnerChannel`.
     */
    onBehalfOfContentOwnerChannel?: string;
    /**
     * Required. Identifies the properties that the write operation sets as well as the properties that the API response includes. Settable parts are `contentDetails`, `snippet`, and `status`. Response parts are `contentDetails`, `id`, `monetizationDetails`, `snippet`, `statistics`, and `status`.
     */
    part?: string[];

    /**
     * Request body metadata
     */
    requestBody?: Schema$LiveBroadcast;
  }
  export interface Params$Resource$Livebroadcasts$Insertcuepoint extends StandardParameters {
    /**
     * Required. Unique ID of the broadcast into which the cuepoint is inserted.
     */
    id?: string;
    /**
     * Intended exclusively for YouTube content partners and valid only in an [authorized request](https://developers.google.com/youtube/data/guides/authentication). Indicates that the request's authorization credentials identify a YouTube CMS user acting on behalf of the specified content owner, allowing partners that manage multiple channels to authenticate once and access data for linked channels. The CMS account must be linked to the specified YouTube content owner.
     */
    onBehalfOfContentOwner?: string;
    /**
     * Intended exclusively for YouTube content partners and valid only in an [authorized request](https://developers.google.com/youtube/data/guides/authentication). Specifies the YouTube channel ID of the channel to act on behalf of for this broadcast request. Required whenever `onBehalfOfContentOwner` is set, and usable only in conjunction with that parameter. The CMS account must be linked to the content owner specified by `onBehalfOfContentOwner`, and that content owner must link the channel specified by `onBehalfOfContentOwnerChannel`.
     */
    onBehalfOfContentOwnerChannel?: string;
    /**
     * The *part* parameter specifies a comma-separated list of one or more liveBroadcast resource properties that the API response will include. The part names that you can include in the parameter value are id, snippet, contentDetails, and status.
     */
    part?: string[];

    /**
     * Request body metadata
     */
    requestBody?: Schema$Cuepoint;
  }
  export interface Params$Resource$Livebroadcasts$List extends StandardParameters {
    /**
     * Filters results to broadcasts with the specified status. You must specify exactly one filter parameter per request (`broadcastStatus`, `id`, or `mine`). Valid values are `active` (live broadcasts), `all` (all broadcasts), `completed` (ended broadcasts), and `upcoming` (broadcasts that haven't started).
     */
    broadcastStatus?: string;
    /**
     * Filters results to broadcasts of the specified type. The default value is `event`. Valid values are `all` (behaves identically to `event`), `event` (event broadcasts), and `persistent` (returns empty results because the Stream Now workflow is deprecated).
     */
    broadcastType?: string;
    /**
     * A comma-separated list of YouTube broadcast IDs to retrieve. You must specify exactly one filter parameter per request (`broadcastStatus`, `id`, or `mine`).
     */
    id?: string[];
    /**
     * The maximum number of items that should be returned in the result set. Acceptable values are `0` to `50`, inclusive. The default value is `5`. Applies only to `broadcastStatus` and `mine` queries; `id` lookups return all matching broadcasts without capping or pagination.
     */
    maxResults?: number;
    /**
     * Set to `true` to retrieve only broadcasts owned by the authenticated user. You must specify exactly one filter parameter per request (`broadcastStatus`, `id`, or `mine`).
     */
    mine?: boolean;
    /**
     * Intended exclusively for YouTube content partners and valid only in an [authorized request](https://developers.google.com/youtube/data/guides/authentication). Indicates that the request's authorization credentials identify a YouTube CMS user acting on behalf of the specified content owner, allowing partners that manage multiple channels to authenticate once and access data for linked channels. The CMS account must be linked to the specified YouTube content owner.
     */
    onBehalfOfContentOwner?: string;
    /**
     * Intended exclusively for YouTube content partners and valid only in an [authorized request](https://developers.google.com/youtube/data/guides/authentication). Specifies the YouTube channel ID of the channel to act on behalf of for this broadcast request. Required whenever `onBehalfOfContentOwner` is set, and usable only in conjunction with that parameter. The CMS account must be linked to the content owner specified by `onBehalfOfContentOwner`, and that content owner must link the channel specified by `onBehalfOfContentOwnerChannel`.
     */
    onBehalfOfContentOwnerChannel?: string;
    /**
     * Identifies a specific page in the result set that should be returned. In an API response, the `nextPageToken` and `prevPageToken` properties identify other pages that can be retrieved. Applies only to `broadcastStatus` and `mine` queries; `id` lookups return all matching broadcasts without pagination.
     */
    pageToken?: string;
    /**
     * Required. A comma-separated list of one or more `liveBroadcast` resource properties that the API response includes. Valid values are `id`, `snippet`, `contentDetails`, `monetizationDetails`, `status`, and `statistics`.
     */
    part?: string[];
  }
  export interface Params$Resource$Livebroadcasts$Transition extends StandardParameters {
    /**
     * Required. The status to assign to the broadcast. Valid values are `complete` (the broadcast is over and YouTube stops transmitting video), `live` (the broadcast is visible to its audience), and `testing` (start testing the broadcast; YouTube transmits video to the monitor stream, valid only when `contentDetails.monitorStream.enableMonitorStream` is `true`). Before changing status to `testing` or `live`, verify that the bound stream's `status.streamStatus` is `active`.
     */
    broadcastStatus?: string;
    /**
     * Required. Unique ID of the broadcast whose status you are changing.
     */
    id?: string;
    /**
     * Intended exclusively for YouTube content partners and valid only in an [authorized request](https://developers.google.com/youtube/data/guides/authentication). Indicates that the request's authorization credentials identify a YouTube CMS user acting on behalf of the specified content owner, allowing partners that manage multiple channels to authenticate once and access data for linked channels. The CMS account must be linked to the specified YouTube content owner.
     */
    onBehalfOfContentOwner?: string;
    /**
     * Intended exclusively for YouTube content partners and valid only in an [authorized request](https://developers.google.com/youtube/data/guides/authentication). Specifies the YouTube channel ID of the channel to act on behalf of for this broadcast request. Required whenever `onBehalfOfContentOwner` is set, and usable only in conjunction with that parameter. The CMS account must be linked to the content owner specified by `onBehalfOfContentOwner`, and that content owner must link the channel specified by `onBehalfOfContentOwnerChannel`.
     */
    onBehalfOfContentOwnerChannel?: string;
    /**
     * Required. A comma-separated list of one or more `liveBroadcast` resource properties that the API response includes. Valid values are `id`, `snippet`, `contentDetails`, `monetizationDetails`, `status`, and `statistics`.
     */
    part?: string[];
  }
  export interface Params$Resource$Livebroadcasts$Update extends StandardParameters {
    /**
     * Intended exclusively for YouTube content partners and valid only in an [authorized request](https://developers.google.com/youtube/data/guides/authentication). Indicates that the request's authorization credentials identify a YouTube CMS user acting on behalf of the specified content owner, allowing partners that manage multiple channels to authenticate once and access data for linked channels. The CMS account must be linked to the specified YouTube content owner.
     */
    onBehalfOfContentOwner?: string;
    /**
     * Intended exclusively for YouTube content partners and valid only in an [authorized request](https://developers.google.com/youtube/data/guides/authentication). Specifies the YouTube channel ID of the channel to act on behalf of for this broadcast request. Required whenever `onBehalfOfContentOwner` is set, and usable only in conjunction with that parameter. The CMS account must be linked to the content owner specified by `onBehalfOfContentOwner`, and that content owner must link the channel specified by `onBehalfOfContentOwnerChannel`.
     */
    onBehalfOfContentOwnerChannel?: string;
    /**
     * Required. Identifies the properties that the write operation sets as well as the properties that the API response includes. Settable parts are `contentDetails`, `monetizationDetails`, `snippet`, and `status`. Response parts are `contentDetails`, `id`, `monetizationDetails`, `snippet`, `statistics`, and `status`. Properties omitted from a specified writable part generally keep their existing values, except that omitting `snippet.scheduledStartTime` fails, omitting `contentDetails.monitorStream.enableMonitorStream` (or `broadcastStreamDelayMs` when the monitor stream is enabled) fails, and omitting closed-caption settings disables captions before testing.
     */
    part?: string[];

    /**
     * Request body metadata
     */
    requestBody?: Schema$LiveBroadcast;
  }

  export class Resource$Livechatbans {
    context: APIRequestContext;
    constructor(context: APIRequestContext) {
      this.context = context;
    }

    /**
     * Removes a permanent ban that prevents a specific user from contributing to a live chat, enabling the user to rejoin the chat. The API request must be authorized by the channel owner or a moderator of the live chat associated with the ban. Temporary bans can't be removed with this method. If the specified user isn't banned, the method succeeds with an HTTP `204 No Content` status code. For method-specific error responses, see [liveChatBans.delete errors](https://developers.google.com/youtube/data/reference/rest/v3/errors#liveChatBans_youtube.liveChatBans.delete). For code examples, see [liveChatBans.delete code snippets](https://developers.google.com/youtube/data/code_samples/code_snippets?method=liveChatBans.delete).
     * @example
     * ```js
     * // Before running the sample:
     * // - Enable the API at:
     * //   https://console.developers.google.com/apis/api/youtube.googleapis.com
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
     * const youtube = google.youtube('v3');
     *
     * async function main() {
     *   const auth = new google.auth.GoogleAuth({
     *     // Scopes can be specified either as an array or as a single, space-delimited string.
     *     scopes: [
     *       'https://www.googleapis.com/auth/youtube',
     *       'https://www.googleapis.com/auth/youtube.force-ssl',
     *     ],
     *   });
     *
     *   // Acquire an auth client, and bind it to all future calls
     *   const authClient = await auth.getClient();
     *   google.options({auth: authClient});
     *
     *   // Do the magic
     *   const res = await youtube.liveChatBans.delete({
     *     // Required. Identifies the permanent chat ban to remove. The value uniquely identifies both the ban and the chat (use the `id` returned by `liveChatBans.insert` for a permanent ban).
     *     id: 'placeholder-value',
     *   });
     *   console.log(res.data);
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
    delete(
      params: Params$Resource$Livechatbans$Delete,
      options: StreamMethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Readable>>;
    delete(
      params?: Params$Resource$Livechatbans$Delete,
      options?: MethodOptions
    ): Promise<GaxiosResponseWithHTTP2<void>>;
    delete(
      params: Params$Resource$Livechatbans$Delete,
      options: StreamMethodOptions | BodyResponseCallback<Readable>,
      callback: BodyResponseCallback<Readable>
    ): void;
    delete(
      params: Params$Resource$Livechatbans$Delete,
      options: MethodOptions | BodyResponseCallback<void>,
      callback: BodyResponseCallback<void>
    ): void;
    delete(
      params: Params$Resource$Livechatbans$Delete,
      callback: BodyResponseCallback<void>
    ): void;
    delete(callback: BodyResponseCallback<void>): void;
    delete(
      paramsOrCallback?:
        | Params$Resource$Livechatbans$Delete
        | BodyResponseCallback<void>
        | BodyResponseCallback<Readable>,
      optionsOrCallback?:
        | MethodOptions
        | StreamMethodOptions
        | BodyResponseCallback<void>
        | BodyResponseCallback<Readable>,
      callback?: BodyResponseCallback<void> | BodyResponseCallback<Readable>
    ):
      | void
      | Promise<GaxiosResponseWithHTTP2<void>>
      | Promise<GaxiosResponseWithHTTP2<Readable>> {
      let params = (paramsOrCallback ||
        {}) as Params$Resource$Livechatbans$Delete;
      let options = (optionsOrCallback || {}) as MethodOptions;

      if (typeof paramsOrCallback === 'function') {
        callback = paramsOrCallback;
        params = {} as Params$Resource$Livechatbans$Delete;
        options = {};
      }

      if (typeof optionsOrCallback === 'function') {
        callback = optionsOrCallback;
        options = {};
      }

      const rootUrl = options.rootUrl || 'https://youtube.googleapis.com/';
      const parameters = {
        options: Object.assign(
          {
            url: (rootUrl + '/youtube/v3/liveChat/bans').replace(
              /([^:]\/)\/+/g,
              '$1'
            ),
            method: 'DELETE',
            apiVersion: '',
          },
          options
        ),
        params,
        requiredParams: ['id'],
        pathParams: [],
        context: this.context,
      };
      if (callback) {
        createAPIRequest<void>(
          parameters,
          callback as BodyResponseCallback<unknown>
        );
      } else {
        return createAPIRequest<void>(parameters);
      }
    }

    /**
     * Bans a specific user from participating in a live chat. The API request must be authorized by the channel owner or a moderator of the live chat associated with the ban. Standard moderators can't ban the channel owner, themselves, or any other moderator. Managing moderators can issue `temporary` (but not `permanent`) bans against standard moderators, and can't ban the channel owner, themselves, or another managing moderator. In the `liveChatBan` request body, specify values for `snippet.liveChatId`, `snippet.type` (`permanent` or `temporary`), and `snippet.bannedUserDetails.channelId`. You can optionally set `snippet.banDurationSeconds` for `temporary` bans (defaults to `300`, maximum `86400`). For method-specific error responses, see [liveChatBans.insert errors](https://developers.google.com/youtube/data/reference/rest/v3/errors#liveChatBans_youtube.liveChatBans.insert). For code examples, see [liveChatBans.insert code snippets](https://developers.google.com/youtube/data/code_samples/code_snippets?method=liveChatBans.insert).
     * @example
     * ```js
     * // Before running the sample:
     * // - Enable the API at:
     * //   https://console.developers.google.com/apis/api/youtube.googleapis.com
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
     * const youtube = google.youtube('v3');
     *
     * async function main() {
     *   const auth = new google.auth.GoogleAuth({
     *     // Scopes can be specified either as an array or as a single, space-delimited string.
     *     scopes: [
     *       'https://www.googleapis.com/auth/youtube',
     *       'https://www.googleapis.com/auth/youtube.force-ssl',
     *     ],
     *   });
     *
     *   // Acquire an auth client, and bind it to all future calls
     *   const authClient = await auth.getClient();
     *   google.options({auth: authClient});
     *
     *   // Do the magic
     *   const res = await youtube.liveChatBans.insert({
     *     // Required. Serves two purposes in this operation: identifies the properties that the write operation sets and the properties that the API response returns. Set the parameter value to `snippet`.
     *     part: 'placeholder-value',
     *
     *     // Request body metadata
     *     requestBody: {
     *       // request body parameters
     *       // {
     *       //   "etag": "my_etag",
     *       //   "id": "my_id",
     *       //   "kind": "my_kind",
     *       //   "snippet": {}
     *       // }
     *     },
     *   });
     *   console.log(res.data);
     *
     *   // Example response
     *   // {
     *   //   "etag": "my_etag",
     *   //   "id": "my_id",
     *   //   "kind": "my_kind",
     *   //   "snippet": {}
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
    insert(
      params: Params$Resource$Livechatbans$Insert,
      options: StreamMethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Readable>>;
    insert(
      params?: Params$Resource$Livechatbans$Insert,
      options?: MethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Schema$LiveChatBan>>;
    insert(
      params: Params$Resource$Livechatbans$Insert,
      options: StreamMethodOptions | BodyResponseCallback<Readable>,
      callback: BodyResponseCallback<Readable>
    ): void;
    insert(
      params: Params$Resource$Livechatbans$Insert,
      options: MethodOptions | BodyResponseCallback<Schema$LiveChatBan>,
      callback: BodyResponseCallback<Schema$LiveChatBan>
    ): void;
    insert(
      params: Params$Resource$Livechatbans$Insert,
      callback: BodyResponseCallback<Schema$LiveChatBan>
    ): void;
    insert(callback: BodyResponseCallback<Schema$LiveChatBan>): void;
    insert(
      paramsOrCallback?:
        | Params$Resource$Livechatbans$Insert
        | BodyResponseCallback<Schema$LiveChatBan>
        | BodyResponseCallback<Readable>,
      optionsOrCallback?:
        | MethodOptions
        | StreamMethodOptions
        | BodyResponseCallback<Schema$LiveChatBan>
        | BodyResponseCallback<Readable>,
      callback?:
        | BodyResponseCallback<Schema$LiveChatBan>
        | BodyResponseCallback<Readable>
    ):
      | void
      | Promise<GaxiosResponseWithHTTP2<Schema$LiveChatBan>>
      | Promise<GaxiosResponseWithHTTP2<Readable>> {
      let params = (paramsOrCallback ||
        {}) as Params$Resource$Livechatbans$Insert;
      let options = (optionsOrCallback || {}) as MethodOptions;

      if (typeof paramsOrCallback === 'function') {
        callback = paramsOrCallback;
        params = {} as Params$Resource$Livechatbans$Insert;
        options = {};
      }

      if (typeof optionsOrCallback === 'function') {
        callback = optionsOrCallback;
        options = {};
      }

      const rootUrl = options.rootUrl || 'https://youtube.googleapis.com/';
      const parameters = {
        options: Object.assign(
          {
            url: (rootUrl + '/youtube/v3/liveChat/bans').replace(
              /([^:]\/)\/+/g,
              '$1'
            ),
            method: 'POST',
            apiVersion: '',
          },
          options
        ),
        params,
        requiredParams: ['part'],
        pathParams: [],
        context: this.context,
      };
      if (callback) {
        createAPIRequest<Schema$LiveChatBan>(
          parameters,
          callback as BodyResponseCallback<unknown>
        );
      } else {
        return createAPIRequest<Schema$LiveChatBan>(parameters);
      }
    }
  }

  export interface Params$Resource$Livechatbans$Delete extends StandardParameters {
    /**
     * Required. Identifies the permanent chat ban to remove. The value uniquely identifies both the ban and the chat (use the `id` returned by `liveChatBans.insert` for a permanent ban).
     */
    id?: string;
  }
  export interface Params$Resource$Livechatbans$Insert extends StandardParameters {
    /**
     * Required. Serves two purposes in this operation: identifies the properties that the write operation sets and the properties that the API response returns. Set the parameter value to `snippet`.
     */
    part?: string[];

    /**
     * Request body metadata
     */
    requestBody?: Schema$LiveChatBan;
  }

  export class Resource$Livechatmessages {
    context: APIRequestContext;
    constructor(context: APIRequestContext) {
      this.context = context;
    }

    /**
     * Deletes a chat message. The request must be authorized by the channel owner, a moderator of the live chat, or the author of the message. Poll messages can't be deleted with this method; use [liveChatMessages.transition](https://developers.google.com/youtube/data/reference/rest/v3/liveChatMessages/transition) to close an active poll. If successful, this method returns an HTTP `204` (`No Content`) response. For method-specific error responses, see [liveChatMessages.delete errors](https://developers.google.com/youtube/data/reference/rest/v3/errors#liveChatMessages_youtube.liveChatMessages.delete). For code examples, see [liveChatMessages.delete code snippets](https://developers.google.com/youtube/data/code_samples/code_snippets?method=liveChatMessages.delete).
     * @example
     * ```js
     * // Before running the sample:
     * // - Enable the API at:
     * //   https://console.developers.google.com/apis/api/youtube.googleapis.com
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
     * const youtube = google.youtube('v3');
     *
     * async function main() {
     *   const auth = new google.auth.GoogleAuth({
     *     // Scopes can be specified either as an array or as a single, space-delimited string.
     *     scopes: [
     *       'https://www.googleapis.com/auth/youtube',
     *       'https://www.googleapis.com/auth/youtube.force-ssl',
     *     ],
     *   });
     *
     *   // Acquire an auth client, and bind it to all future calls
     *   const authClient = await auth.getClient();
     *   google.options({auth: authClient});
     *
     *   // Do the magic
     *   const res = await youtube.liveChatMessages.delete({
     *     // Required. Specifies the YouTube live chat message ID of the resource to delete.
     *     id: 'placeholder-value',
     *   });
     *   console.log(res.data);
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
    delete(
      params: Params$Resource$Livechatmessages$Delete,
      options: StreamMethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Readable>>;
    delete(
      params?: Params$Resource$Livechatmessages$Delete,
      options?: MethodOptions
    ): Promise<GaxiosResponseWithHTTP2<void>>;
    delete(
      params: Params$Resource$Livechatmessages$Delete,
      options: StreamMethodOptions | BodyResponseCallback<Readable>,
      callback: BodyResponseCallback<Readable>
    ): void;
    delete(
      params: Params$Resource$Livechatmessages$Delete,
      options: MethodOptions | BodyResponseCallback<void>,
      callback: BodyResponseCallback<void>
    ): void;
    delete(
      params: Params$Resource$Livechatmessages$Delete,
      callback: BodyResponseCallback<void>
    ): void;
    delete(callback: BodyResponseCallback<void>): void;
    delete(
      paramsOrCallback?:
        | Params$Resource$Livechatmessages$Delete
        | BodyResponseCallback<void>
        | BodyResponseCallback<Readable>,
      optionsOrCallback?:
        | MethodOptions
        | StreamMethodOptions
        | BodyResponseCallback<void>
        | BodyResponseCallback<Readable>,
      callback?: BodyResponseCallback<void> | BodyResponseCallback<Readable>
    ):
      | void
      | Promise<GaxiosResponseWithHTTP2<void>>
      | Promise<GaxiosResponseWithHTTP2<Readable>> {
      let params = (paramsOrCallback ||
        {}) as Params$Resource$Livechatmessages$Delete;
      let options = (optionsOrCallback || {}) as MethodOptions;

      if (typeof paramsOrCallback === 'function') {
        callback = paramsOrCallback;
        params = {} as Params$Resource$Livechatmessages$Delete;
        options = {};
      }

      if (typeof optionsOrCallback === 'function') {
        callback = optionsOrCallback;
        options = {};
      }

      const rootUrl = options.rootUrl || 'https://youtube.googleapis.com/';
      const parameters = {
        options: Object.assign(
          {
            url: (rootUrl + '/youtube/v3/liveChat/messages').replace(
              /([^:]\/)\/+/g,
              '$1'
            ),
            method: 'DELETE',
            apiVersion: '',
          },
          options
        ),
        params,
        requiredParams: ['id'],
        pathParams: [],
        context: this.context,
      };
      if (callback) {
        createAPIRequest<void>(
          parameters,
          callback as BodyResponseCallback<unknown>
        );
      } else {
        return createAPIRequest<void>(parameters);
      }
    }

    /**
     * Adds a text message or a poll to a live chat. Provide a `liveChatMessage` resource in the request body with these required properties: * `snippet.liveChatId`: The live chat ID for the target broadcast. * `snippet.type`: Either `textMessageEvent` or `pollEvent`. * For `textMessageEvent`, include `snippet.textMessageDetails.messageText`. * For `pollEvent` (requires channel owner or content manager authorization, with at most one active poll per chat), include `snippet.pollDetails.metadata` with: * `questionText`: Poll question text (up to 100 characters). * `options`: Between 2 and 4 items displayed in the order listed, each setting `optionText` (up to 35 characters). Do not set `tally` or `snippet.pollDetails.status`. For method-specific error responses, see [liveChatMessages.insert errors](https://developers.google.com/youtube/data/reference/rest/v3/errors#liveChatMessages_youtube.liveChatMessages.insert). For code examples, see [liveChatMessages.insert code snippets](https://developers.google.com/youtube/data/code_samples/code_snippets?method=liveChatMessages.insert).
     * @example
     * ```js
     * // Before running the sample:
     * // - Enable the API at:
     * //   https://console.developers.google.com/apis/api/youtube.googleapis.com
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
     * const youtube = google.youtube('v3');
     *
     * async function main() {
     *   const auth = new google.auth.GoogleAuth({
     *     // Scopes can be specified either as an array or as a single, space-delimited string.
     *     scopes: [
     *       'https://www.googleapis.com/auth/youtube',
     *       'https://www.googleapis.com/auth/youtube.force-ssl',
     *     ],
     *   });
     *
     *   // Acquire an auth client, and bind it to all future calls
     *   const authClient = await auth.getClient();
     *   google.options({auth: authClient});
     *
     *   // Do the magic
     *   const res = await youtube.liveChatMessages.insert({
     *     // Required. Specifies the properties that the write operation sets and the resource parts that the API response includes. This parameter must include `snippet`, and can also include `id` and `authorDetails`.
     *     part: 'placeholder-value',
     *
     *     // Request body metadata
     *     requestBody: {
     *       // request body parameters
     *       // {
     *       //   "authorDetails": {},
     *       //   "etag": "my_etag",
     *       //   "id": "my_id",
     *       //   "kind": "my_kind",
     *       //   "snippet": {}
     *       // }
     *     },
     *   });
     *   console.log(res.data);
     *
     *   // Example response
     *   // {
     *   //   "authorDetails": {},
     *   //   "etag": "my_etag",
     *   //   "id": "my_id",
     *   //   "kind": "my_kind",
     *   //   "snippet": {}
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
    insert(
      params: Params$Resource$Livechatmessages$Insert,
      options: StreamMethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Readable>>;
    insert(
      params?: Params$Resource$Livechatmessages$Insert,
      options?: MethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Schema$LiveChatMessage>>;
    insert(
      params: Params$Resource$Livechatmessages$Insert,
      options: StreamMethodOptions | BodyResponseCallback<Readable>,
      callback: BodyResponseCallback<Readable>
    ): void;
    insert(
      params: Params$Resource$Livechatmessages$Insert,
      options: MethodOptions | BodyResponseCallback<Schema$LiveChatMessage>,
      callback: BodyResponseCallback<Schema$LiveChatMessage>
    ): void;
    insert(
      params: Params$Resource$Livechatmessages$Insert,
      callback: BodyResponseCallback<Schema$LiveChatMessage>
    ): void;
    insert(callback: BodyResponseCallback<Schema$LiveChatMessage>): void;
    insert(
      paramsOrCallback?:
        | Params$Resource$Livechatmessages$Insert
        | BodyResponseCallback<Schema$LiveChatMessage>
        | BodyResponseCallback<Readable>,
      optionsOrCallback?:
        | MethodOptions
        | StreamMethodOptions
        | BodyResponseCallback<Schema$LiveChatMessage>
        | BodyResponseCallback<Readable>,
      callback?:
        | BodyResponseCallback<Schema$LiveChatMessage>
        | BodyResponseCallback<Readable>
    ):
      | void
      | Promise<GaxiosResponseWithHTTP2<Schema$LiveChatMessage>>
      | Promise<GaxiosResponseWithHTTP2<Readable>> {
      let params = (paramsOrCallback ||
        {}) as Params$Resource$Livechatmessages$Insert;
      let options = (optionsOrCallback || {}) as MethodOptions;

      if (typeof paramsOrCallback === 'function') {
        callback = paramsOrCallback;
        params = {} as Params$Resource$Livechatmessages$Insert;
        options = {};
      }

      if (typeof optionsOrCallback === 'function') {
        callback = optionsOrCallback;
        options = {};
      }

      const rootUrl = options.rootUrl || 'https://youtube.googleapis.com/';
      const parameters = {
        options: Object.assign(
          {
            url: (rootUrl + '/youtube/v3/liveChat/messages').replace(
              /([^:]\/)\/+/g,
              '$1'
            ),
            method: 'POST',
            apiVersion: '',
          },
          options
        ),
        params,
        requiredParams: ['part'],
        pathParams: [],
        context: this.context,
      };
      if (callback) {
        createAPIRequest<Schema$LiveChatMessage>(
          parameters,
          callback as BodyResponseCallback<unknown>
        );
      } else {
        return createAPIRequest<Schema$LiveChatMessage>(parameters);
      }
    }

    /**
     * Lists live chat messages for a specific chat. To reduce polling and avoid exceeding your quota, use [liveChatMessages.streamList](https://developers.google.com/youtube/data/reference/rest/v3/liveChatMessages/streamList) to receive new messages pushed from the server as they become available. On your first request, the API returns recent chat history ordered from oldest to newest. Use `nextPageToken` from the response as the `pageToken` parameter in your next request to retrieve subsequent messages after waiting at least `pollingIntervalMillis` milliseconds. Public live chats can be read with an API key or OAuth 2.0 authorization. Private, members-only, or paygated live chats, and viewing active poll tallies as the channel owner or a voter, require OAuth 2.0 authorization. For method-specific error responses, see [liveChatMessages.list errors](https://developers.google.com/youtube/data/reference/rest/v3/errors#liveChatMessages_youtube.liveChatMessages.list). For code examples, see [liveChatMessages.list code snippets](https://developers.google.com/youtube/data/code_samples/code_snippets?method=liveChatMessages.list).
     * @example
     * ```js
     * // Before running the sample:
     * // - Enable the API at:
     * //   https://console.developers.google.com/apis/api/youtube.googleapis.com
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
     * const youtube = google.youtube('v3');
     *
     * async function main() {
     *   const auth = new google.auth.GoogleAuth({
     *     // Scopes can be specified either as an array or as a single, space-delimited string.
     *     scopes: [
     *       'https://www.googleapis.com/auth/youtube',
     *       'https://www.googleapis.com/auth/youtube.force-ssl',
     *       'https://www.googleapis.com/auth/youtube.readonly',
     *     ],
     *   });
     *
     *   // Acquire an auth client, and bind it to all future calls
     *   const authClient = await auth.getClient();
     *   google.options({auth: authClient});
     *
     *   // Do the magic
     *   const res = await youtube.liveChatMessages.list({
     *     // Specifies the localization language in which system messages, Super Sticker and gift text, and currency display strings are returned. For example, English (`en-US`, the default) formats currency as `$1.50`, whereas French (`fr`) formats it as `1,50 $`. The value must be a language code returned by [i18nLanguages.list](https://developers.google.com/youtube/data/reference/rest/v3/i18nLanguages/list).
     *     hl: 'placeholder-value',
     *     // Required. The ID of the live chat for which messages should be returned. The live chat ID associated with a broadcast is returned in the [liveBroadcast](https://developers.google.com/youtube/data/reference/rest/v3/liveBroadcasts#LiveBroadcast) resource's `snippet.liveChatId` property or the [video](https://developers.google.com/youtube/data/reference/rest/v3/videos#Video.FIELDS.live_streaming_details) resource's `liveStreamingDetails.activeLiveChatId` property.
     *     liveChatId: 'placeholder-value',
     *     // Specifies the maximum number of items returned in the result set. Acceptable values are `200` to `2000`, inclusive (enforced on `liveChatMessages.list`), and the default value is `500`. On `liveChatMessages.streamList`, this caps each streamed response batch. An initial request made without a `pageToken` returns only the most recent messages (up to 75 messages plus ticker and gift events, which can be fewer than `maxResults`) and doesn't retrieve older messages.
     *     maxResults: 'placeholder-value',
     *     // Identifies a specific page in the result set to retrieve. Pass the `nextPageToken` property from a previous response to fetch subsequent messages, or to reopen `liveChatMessages.streamList` in a loop after the server closes the stream or your client disconnects.
     *     pageToken: 'placeholder-value',
     *     // Required. Specifies a comma-separated list of `liveChatMessage` resource parts that the API response includes. Supported values are `id`, `snippet`, and `authorDetails`.
     *     part: 'placeholder-value',
     *     // Specifies the square dimensions, in pixels, of user profile images returned in `authorDetails.profileImageUrl`. Acceptable values are `16` to `720`, inclusive. The default value is `88` (88px by 88px); out-of-range values on `liveChatMessages.streamList` fall back to `88`.
     *     profileImageSize: 'placeholder-value',
     *   });
     *   console.log(res.data);
     *
     *   // Example response
     *   // {
     *   //   "activePollItem": {},
     *   //   "etag": "my_etag",
     *   //   "eventId": "my_eventId",
     *   //   "items": [],
     *   //   "kind": "my_kind",
     *   //   "nextPageToken": "my_nextPageToken",
     *   //   "offlineAt": "my_offlineAt",
     *   //   "pageInfo": {},
     *   //   "pollingIntervalMillis": 0,
     *   //   "tokenPagination": {},
     *   //   "visitorId": "my_visitorId"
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
      params: Params$Resource$Livechatmessages$List,
      options: StreamMethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Readable>>;
    list(
      params?: Params$Resource$Livechatmessages$List,
      options?: MethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Schema$LiveChatMessageListResponse>>;
    list(
      params: Params$Resource$Livechatmessages$List,
      options: StreamMethodOptions | BodyResponseCallback<Readable>,
      callback: BodyResponseCallback<Readable>
    ): void;
    list(
      params: Params$Resource$Livechatmessages$List,
      options:
        | MethodOptions
        | BodyResponseCallback<Schema$LiveChatMessageListResponse>,
      callback: BodyResponseCallback<Schema$LiveChatMessageListResponse>
    ): void;
    list(
      params: Params$Resource$Livechatmessages$List,
      callback: BodyResponseCallback<Schema$LiveChatMessageListResponse>
    ): void;
    list(
      callback: BodyResponseCallback<Schema$LiveChatMessageListResponse>
    ): void;
    list(
      paramsOrCallback?:
        | Params$Resource$Livechatmessages$List
        | BodyResponseCallback<Schema$LiveChatMessageListResponse>
        | BodyResponseCallback<Readable>,
      optionsOrCallback?:
        | MethodOptions
        | StreamMethodOptions
        | BodyResponseCallback<Schema$LiveChatMessageListResponse>
        | BodyResponseCallback<Readable>,
      callback?:
        | BodyResponseCallback<Schema$LiveChatMessageListResponse>
        | BodyResponseCallback<Readable>
    ):
      | void
      | Promise<GaxiosResponseWithHTTP2<Schema$LiveChatMessageListResponse>>
      | Promise<GaxiosResponseWithHTTP2<Readable>> {
      let params = (paramsOrCallback ||
        {}) as Params$Resource$Livechatmessages$List;
      let options = (optionsOrCallback || {}) as MethodOptions;

      if (typeof paramsOrCallback === 'function') {
        callback = paramsOrCallback;
        params = {} as Params$Resource$Livechatmessages$List;
        options = {};
      }

      if (typeof optionsOrCallback === 'function') {
        callback = optionsOrCallback;
        options = {};
      }

      const rootUrl = options.rootUrl || 'https://youtube.googleapis.com/';
      const parameters = {
        options: Object.assign(
          {
            url: (rootUrl + '/youtube/v3/liveChat/messages').replace(
              /([^:]\/)\/+/g,
              '$1'
            ),
            method: 'GET',
            apiVersion: '',
          },
          options
        ),
        params,
        requiredParams: ['liveChatId', 'part'],
        pathParams: [],
        context: this.context,
      };
      if (callback) {
        createAPIRequest<Schema$LiveChatMessageListResponse>(
          parameters,
          callback as BodyResponseCallback<unknown>
        );
      } else {
        return createAPIRequest<Schema$LiveChatMessageListResponse>(parameters);
      }
    }

    /**
     * Transitions the status of a live chat poll message to close an active poll. Setting `status` to `closed` ends an active poll and returns the final results when `part` includes `snippet`. Before calling this method, confirm that `snippet.pollDetails.status` is `active`. The request must be authorized by the channel owner or content manager. For method-specific error responses, see [liveChatMessages.transition errors](https://developers.google.com/youtube/data/reference/rest/v3/errors#liveChatMessages_youtube.liveChatMessages.transition).
     * @example
     * ```js
     * // Before running the sample:
     * // - Enable the API at:
     * //   https://console.developers.google.com/apis/api/youtube.googleapis.com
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
     * const youtube = google.youtube('v3');
     *
     * async function main() {
     *   const auth = new google.auth.GoogleAuth({
     *     // Scopes can be specified either as an array or as a single, space-delimited string.
     *     scopes: [
     *       'https://www.googleapis.com/auth/youtube',
     *       'https://www.googleapis.com/auth/youtube.force-ssl',
     *     ],
     *   });
     *
     *   // Acquire an auth client, and bind it to all future calls
     *   const authClient = await auth.getClient();
     *   google.options({auth: authClient});
     *
     *   // Do the magic
     *   const res = await youtube.liveChatMessages.transition({
     *     // Required. The ID that uniquely identifies the chat message event to transition.
     *     id: 'placeholder-value',
     *     // Required. The target status for the chat message event. You can only transition to `closed` (ending the poll), and the poll's `snippet.pollDetails.status` must be `active`.
     *     status: 'placeholder-value',
     *   });
     *   console.log(res.data);
     *
     *   // Example response
     *   // {
     *   //   "authorDetails": {},
     *   //   "etag": "my_etag",
     *   //   "id": "my_id",
     *   //   "kind": "my_kind",
     *   //   "snippet": {}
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
    transition(
      params: Params$Resource$Livechatmessages$Transition,
      options: StreamMethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Readable>>;
    transition(
      params?: Params$Resource$Livechatmessages$Transition,
      options?: MethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Schema$LiveChatMessage>>;
    transition(
      params: Params$Resource$Livechatmessages$Transition,
      options: StreamMethodOptions | BodyResponseCallback<Readable>,
      callback: BodyResponseCallback<Readable>
    ): void;
    transition(
      params: Params$Resource$Livechatmessages$Transition,
      options: MethodOptions | BodyResponseCallback<Schema$LiveChatMessage>,
      callback: BodyResponseCallback<Schema$LiveChatMessage>
    ): void;
    transition(
      params: Params$Resource$Livechatmessages$Transition,
      callback: BodyResponseCallback<Schema$LiveChatMessage>
    ): void;
    transition(callback: BodyResponseCallback<Schema$LiveChatMessage>): void;
    transition(
      paramsOrCallback?:
        | Params$Resource$Livechatmessages$Transition
        | BodyResponseCallback<Schema$LiveChatMessage>
        | BodyResponseCallback<Readable>,
      optionsOrCallback?:
        | MethodOptions
        | StreamMethodOptions
        | BodyResponseCallback<Schema$LiveChatMessage>
        | BodyResponseCallback<Readable>,
      callback?:
        | BodyResponseCallback<Schema$LiveChatMessage>
        | BodyResponseCallback<Readable>
    ):
      | void
      | Promise<GaxiosResponseWithHTTP2<Schema$LiveChatMessage>>
      | Promise<GaxiosResponseWithHTTP2<Readable>> {
      let params = (paramsOrCallback ||
        {}) as Params$Resource$Livechatmessages$Transition;
      let options = (optionsOrCallback || {}) as MethodOptions;

      if (typeof paramsOrCallback === 'function') {
        callback = paramsOrCallback;
        params = {} as Params$Resource$Livechatmessages$Transition;
        options = {};
      }

      if (typeof optionsOrCallback === 'function') {
        callback = optionsOrCallback;
        options = {};
      }

      const rootUrl = options.rootUrl || 'https://youtube.googleapis.com/';
      const parameters = {
        options: Object.assign(
          {
            url: (rootUrl + '/youtube/v3/liveChat/messages/transition').replace(
              /([^:]\/)\/+/g,
              '$1'
            ),
            method: 'POST',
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
        createAPIRequest<Schema$LiveChatMessage>(
          parameters,
          callback as BodyResponseCallback<unknown>
        );
      } else {
        return createAPIRequest<Schema$LiveChatMessage>(parameters);
      }
    }
  }

  export interface Params$Resource$Livechatmessages$Delete extends StandardParameters {
    /**
     * Required. Specifies the YouTube live chat message ID of the resource to delete.
     */
    id?: string;
  }
  export interface Params$Resource$Livechatmessages$Insert extends StandardParameters {
    /**
     * Required. Specifies the properties that the write operation sets and the resource parts that the API response includes. This parameter must include `snippet`, and can also include `id` and `authorDetails`.
     */
    part?: string[];

    /**
     * Request body metadata
     */
    requestBody?: Schema$LiveChatMessage;
  }
  export interface Params$Resource$Livechatmessages$List extends StandardParameters {
    /**
     * Specifies the localization language in which system messages, Super Sticker and gift text, and currency display strings are returned. For example, English (`en-US`, the default) formats currency as `$1.50`, whereas French (`fr`) formats it as `1,50 $`. The value must be a language code returned by [i18nLanguages.list](https://developers.google.com/youtube/data/reference/rest/v3/i18nLanguages/list).
     */
    hl?: string;
    /**
     * Required. The ID of the live chat for which messages should be returned. The live chat ID associated with a broadcast is returned in the [liveBroadcast](https://developers.google.com/youtube/data/reference/rest/v3/liveBroadcasts#LiveBroadcast) resource's `snippet.liveChatId` property or the [video](https://developers.google.com/youtube/data/reference/rest/v3/videos#Video.FIELDS.live_streaming_details) resource's `liveStreamingDetails.activeLiveChatId` property.
     */
    liveChatId?: string;
    /**
     * Specifies the maximum number of items returned in the result set. Acceptable values are `200` to `2000`, inclusive (enforced on `liveChatMessages.list`), and the default value is `500`. On `liveChatMessages.streamList`, this caps each streamed response batch. An initial request made without a `pageToken` returns only the most recent messages (up to 75 messages plus ticker and gift events, which can be fewer than `maxResults`) and doesn't retrieve older messages.
     */
    maxResults?: number;
    /**
     * Identifies a specific page in the result set to retrieve. Pass the `nextPageToken` property from a previous response to fetch subsequent messages, or to reopen `liveChatMessages.streamList` in a loop after the server closes the stream or your client disconnects.
     */
    pageToken?: string;
    /**
     * Required. Specifies a comma-separated list of `liveChatMessage` resource parts that the API response includes. Supported values are `id`, `snippet`, and `authorDetails`.
     */
    part?: string[];
    /**
     * Specifies the square dimensions, in pixels, of user profile images returned in `authorDetails.profileImageUrl`. Acceptable values are `16` to `720`, inclusive. The default value is `88` (88px by 88px); out-of-range values on `liveChatMessages.streamList` fall back to `88`.
     */
    profileImageSize?: number;
  }
  export interface Params$Resource$Livechatmessages$Transition extends StandardParameters {
    /**
     * Required. The ID that uniquely identifies the chat message event to transition.
     */
    id?: string;
    /**
     * Required. The target status for the chat message event. You can only transition to `closed` (ending the poll), and the poll's `snippet.pollDetails.status` must be `active`.
     */
    status?: string;
  }

  export class Resource$Livechatmoderators {
    context: APIRequestContext;
    constructor(context: APIRequestContext) {
      this.context = context;
    }

    /**
     * Removes a moderator from a live chat. Removal applies to all live chats on the channel that owns the live chat. Requests must be authorized by the owner of the live chat's channel or a user with channel-level comment management permissions (such as a YouTube Studio Manager or Editor). This method removes either a standard or managing moderator, and succeeds with HTTP 204 if the target user is already not a moderator. For method-specific error responses, see [liveChatModerators.delete errors](https://developers.google.com/youtube/data/reference/rest/v3/errors#liveChatModerators_youtube.liveChatModerators.delete). For code examples, see [liveChatModerators.delete code snippets](https://developers.google.com/youtube/data/code_samples/code_snippets?method=liveChatModerators.delete).
     * @example
     * ```js
     * // Before running the sample:
     * // - Enable the API at:
     * //   https://console.developers.google.com/apis/api/youtube.googleapis.com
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
     * const youtube = google.youtube('v3');
     *
     * async function main() {
     *   const auth = new google.auth.GoogleAuth({
     *     // Scopes can be specified either as an array or as a single, space-delimited string.
     *     scopes: [
     *       'https://www.googleapis.com/auth/youtube',
     *       'https://www.googleapis.com/auth/youtube.force-ssl',
     *     ],
     *   });
     *
     *   // Acquire an auth client, and bind it to all future calls
     *   const authClient = await auth.getClient();
     *   google.options({auth: authClient});
     *
     *   // Do the magic
     *   const res = await youtube.liveChatModerators.delete({
     *     // Required. Identifies the chat moderator to remove. The value uniquely identifies both the moderator and the live chat, as returned by `liveChatModerators.list` or `liveChatModerators.insert`.
     *     id: 'placeholder-value',
     *   });
     *   console.log(res.data);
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
    delete(
      params: Params$Resource$Livechatmoderators$Delete,
      options: StreamMethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Readable>>;
    delete(
      params?: Params$Resource$Livechatmoderators$Delete,
      options?: MethodOptions
    ): Promise<GaxiosResponseWithHTTP2<void>>;
    delete(
      params: Params$Resource$Livechatmoderators$Delete,
      options: StreamMethodOptions | BodyResponseCallback<Readable>,
      callback: BodyResponseCallback<Readable>
    ): void;
    delete(
      params: Params$Resource$Livechatmoderators$Delete,
      options: MethodOptions | BodyResponseCallback<void>,
      callback: BodyResponseCallback<void>
    ): void;
    delete(
      params: Params$Resource$Livechatmoderators$Delete,
      callback: BodyResponseCallback<void>
    ): void;
    delete(callback: BodyResponseCallback<void>): void;
    delete(
      paramsOrCallback?:
        | Params$Resource$Livechatmoderators$Delete
        | BodyResponseCallback<void>
        | BodyResponseCallback<Readable>,
      optionsOrCallback?:
        | MethodOptions
        | StreamMethodOptions
        | BodyResponseCallback<void>
        | BodyResponseCallback<Readable>,
      callback?: BodyResponseCallback<void> | BodyResponseCallback<Readable>
    ):
      | void
      | Promise<GaxiosResponseWithHTTP2<void>>
      | Promise<GaxiosResponseWithHTTP2<Readable>> {
      let params = (paramsOrCallback ||
        {}) as Params$Resource$Livechatmoderators$Delete;
      let options = (optionsOrCallback || {}) as MethodOptions;

      if (typeof paramsOrCallback === 'function') {
        callback = paramsOrCallback;
        params = {} as Params$Resource$Livechatmoderators$Delete;
        options = {};
      }

      if (typeof optionsOrCallback === 'function') {
        callback = optionsOrCallback;
        options = {};
      }

      const rootUrl = options.rootUrl || 'https://youtube.googleapis.com/';
      const parameters = {
        options: Object.assign(
          {
            url: (rootUrl + '/youtube/v3/liveChat/moderators').replace(
              /([^:]\/)\/+/g,
              '$1'
            ),
            method: 'DELETE',
            apiVersion: '',
          },
          options
        ),
        params,
        requiredParams: ['id'],
        pathParams: [],
        context: this.context,
      };
      if (callback) {
        createAPIRequest<void>(
          parameters,
          callback as BodyResponseCallback<unknown>
        );
      } else {
        return createAPIRequest<void>(parameters);
      }
    }

    /**
     * Adds a standard moderator to a live chat. The moderator role applies to all live chats on the channel that owns the live chat. Requests must be authorized by the owner of the live chat's channel or a user with channel-level comment management permissions (such as a YouTube Studio Manager or Editor). In the request body, provide a `liveChatModerator` resource with values for the following required properties: * `snippet.liveChatId` * `snippet.moderatorDetails.channelId` Adding a user who is already a standard or managing moderator succeeds without changing their role and returns the moderator resource. For method-specific error responses, see [liveChatModerators.insert errors](https://developers.google.com/youtube/data/reference/rest/v3/errors#liveChatModerators_youtube.liveChatModerators.insert). For code examples, see [liveChatModerators.insert code snippets](https://developers.google.com/youtube/data/code_samples/code_snippets?method=liveChatModerators.insert).
     * @example
     * ```js
     * // Before running the sample:
     * // - Enable the API at:
     * //   https://console.developers.google.com/apis/api/youtube.googleapis.com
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
     * const youtube = google.youtube('v3');
     *
     * async function main() {
     *   const auth = new google.auth.GoogleAuth({
     *     // Scopes can be specified either as an array or as a single, space-delimited string.
     *     scopes: [
     *       'https://www.googleapis.com/auth/youtube',
     *       'https://www.googleapis.com/auth/youtube.force-ssl',
     *     ],
     *   });
     *
     *   // Acquire an auth client, and bind it to all future calls
     *   const authClient = await auth.getClient();
     *   google.options({auth: authClient});
     *
     *   // Do the magic
     *   const res = await youtube.liveChatModerators.insert({
     *     // Required. The *part* parameter serves two purposes in this operation. It identifies the properties that the write operation will set as well as the properties that the API response returns. Set the parameter value to snippet .
     *     part: 'placeholder-value',
     *
     *     // Request body metadata
     *     requestBody: {
     *       // request body parameters
     *       // {
     *       //   "etag": "my_etag",
     *       //   "id": "my_id",
     *       //   "kind": "my_kind",
     *       //   "snippet": {}
     *       // }
     *     },
     *   });
     *   console.log(res.data);
     *
     *   // Example response
     *   // {
     *   //   "etag": "my_etag",
     *   //   "id": "my_id",
     *   //   "kind": "my_kind",
     *   //   "snippet": {}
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
    insert(
      params: Params$Resource$Livechatmoderators$Insert,
      options: StreamMethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Readable>>;
    insert(
      params?: Params$Resource$Livechatmoderators$Insert,
      options?: MethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Schema$LiveChatModerator>>;
    insert(
      params: Params$Resource$Livechatmoderators$Insert,
      options: StreamMethodOptions | BodyResponseCallback<Readable>,
      callback: BodyResponseCallback<Readable>
    ): void;
    insert(
      params: Params$Resource$Livechatmoderators$Insert,
      options: MethodOptions | BodyResponseCallback<Schema$LiveChatModerator>,
      callback: BodyResponseCallback<Schema$LiveChatModerator>
    ): void;
    insert(
      params: Params$Resource$Livechatmoderators$Insert,
      callback: BodyResponseCallback<Schema$LiveChatModerator>
    ): void;
    insert(callback: BodyResponseCallback<Schema$LiveChatModerator>): void;
    insert(
      paramsOrCallback?:
        | Params$Resource$Livechatmoderators$Insert
        | BodyResponseCallback<Schema$LiveChatModerator>
        | BodyResponseCallback<Readable>,
      optionsOrCallback?:
        | MethodOptions
        | StreamMethodOptions
        | BodyResponseCallback<Schema$LiveChatModerator>
        | BodyResponseCallback<Readable>,
      callback?:
        | BodyResponseCallback<Schema$LiveChatModerator>
        | BodyResponseCallback<Readable>
    ):
      | void
      | Promise<GaxiosResponseWithHTTP2<Schema$LiveChatModerator>>
      | Promise<GaxiosResponseWithHTTP2<Readable>> {
      let params = (paramsOrCallback ||
        {}) as Params$Resource$Livechatmoderators$Insert;
      let options = (optionsOrCallback || {}) as MethodOptions;

      if (typeof paramsOrCallback === 'function') {
        callback = paramsOrCallback;
        params = {} as Params$Resource$Livechatmoderators$Insert;
        options = {};
      }

      if (typeof optionsOrCallback === 'function') {
        callback = optionsOrCallback;
        options = {};
      }

      const rootUrl = options.rootUrl || 'https://youtube.googleapis.com/';
      const parameters = {
        options: Object.assign(
          {
            url: (rootUrl + '/youtube/v3/liveChat/moderators').replace(
              /([^:]\/)\/+/g,
              '$1'
            ),
            method: 'POST',
            apiVersion: '',
          },
          options
        ),
        params,
        requiredParams: ['part'],
        pathParams: [],
        context: this.context,
      };
      if (callback) {
        createAPIRequest<Schema$LiveChatModerator>(
          parameters,
          callback as BodyResponseCallback<unknown>
        );
      } else {
        return createAPIRequest<Schema$LiveChatModerator>(parameters);
      }
    }

    /**
     * Lists standard moderators for a live chat. Requests must be authorized by the owner of the live chat's channel or a user with channel-level comment management permissions (such as a YouTube Studio Manager or Editor). Managing moderators and inactive channels are omitted from results. For method-specific error responses, see [liveChatModerators.list errors](https://developers.google.com/youtube/data/reference/rest/v3/errors#liveChatModerators_youtube.liveChatModerators.list). For code examples, see [liveChatModerators.list code snippets](https://developers.google.com/youtube/data/code_samples/code_snippets?method=liveChatModerators.list).
     * @example
     * ```js
     * // Before running the sample:
     * // - Enable the API at:
     * //   https://console.developers.google.com/apis/api/youtube.googleapis.com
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
     * const youtube = google.youtube('v3');
     *
     * async function main() {
     *   const auth = new google.auth.GoogleAuth({
     *     // Scopes can be specified either as an array or as a single, space-delimited string.
     *     scopes: [
     *       'https://www.googleapis.com/auth/youtube',
     *       'https://www.googleapis.com/auth/youtube.force-ssl',
     *       'https://www.googleapis.com/auth/youtube.readonly',
     *     ],
     *   });
     *
     *   // Acquire an auth client, and bind it to all future calls
     *   const authClient = await auth.getClient();
     *   google.options({auth: authClient});
     *
     *   // Do the magic
     *   const res = await youtube.liveChatModerators.list({
     *     // Required. Specifies the YouTube live chat for which the API returns moderators. The live chat ID associated with a broadcast is returned in the [liveBroadcast](https://developers.google.com/youtube/data/reference/rest/v3/liveBroadcasts#LiveBroadcast) resource's `snippet.liveChatId` property.
     *     liveChatId: 'placeholder-value',
     *     // Specifies the maximum number of items returned in the result set. Acceptable values are `0` to `50`, inclusive. The default value is `5`.
     *     maxResults: 'placeholder-value',
     *     // The *pageToken* parameter identifies a specific page in the result set that should be returned. In an API response, the nextPageToken and prevPageToken properties identify other pages that could be retrieved.
     *     pageToken: 'placeholder-value',
     *     // Required. The *part* parameter specifies the liveChatModerator resource parts that the API response will include. Supported values are id and snippet.
     *     part: 'placeholder-value',
     *   });
     *   console.log(res.data);
     *
     *   // Example response
     *   // {
     *   //   "etag": "my_etag",
     *   //   "eventId": "my_eventId",
     *   //   "items": [],
     *   //   "kind": "my_kind",
     *   //   "nextPageToken": "my_nextPageToken",
     *   //   "pageInfo": {},
     *   //   "prevPageToken": "my_prevPageToken",
     *   //   "tokenPagination": {},
     *   //   "visitorId": "my_visitorId"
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
      params: Params$Resource$Livechatmoderators$List,
      options: StreamMethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Readable>>;
    list(
      params?: Params$Resource$Livechatmoderators$List,
      options?: MethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Schema$LiveChatModeratorListResponse>>;
    list(
      params: Params$Resource$Livechatmoderators$List,
      options: StreamMethodOptions | BodyResponseCallback<Readable>,
      callback: BodyResponseCallback<Readable>
    ): void;
    list(
      params: Params$Resource$Livechatmoderators$List,
      options:
        | MethodOptions
        | BodyResponseCallback<Schema$LiveChatModeratorListResponse>,
      callback: BodyResponseCallback<Schema$LiveChatModeratorListResponse>
    ): void;
    list(
      params: Params$Resource$Livechatmoderators$List,
      callback: BodyResponseCallback<Schema$LiveChatModeratorListResponse>
    ): void;
    list(
      callback: BodyResponseCallback<Schema$LiveChatModeratorListResponse>
    ): void;
    list(
      paramsOrCallback?:
        | Params$Resource$Livechatmoderators$List
        | BodyResponseCallback<Schema$LiveChatModeratorListResponse>
        | BodyResponseCallback<Readable>,
      optionsOrCallback?:
        | MethodOptions
        | StreamMethodOptions
        | BodyResponseCallback<Schema$LiveChatModeratorListResponse>
        | BodyResponseCallback<Readable>,
      callback?:
        | BodyResponseCallback<Schema$LiveChatModeratorListResponse>
        | BodyResponseCallback<Readable>
    ):
      | void
      | Promise<GaxiosResponseWithHTTP2<Schema$LiveChatModeratorListResponse>>
      | Promise<GaxiosResponseWithHTTP2<Readable>> {
      let params = (paramsOrCallback ||
        {}) as Params$Resource$Livechatmoderators$List;
      let options = (optionsOrCallback || {}) as MethodOptions;

      if (typeof paramsOrCallback === 'function') {
        callback = paramsOrCallback;
        params = {} as Params$Resource$Livechatmoderators$List;
        options = {};
      }

      if (typeof optionsOrCallback === 'function') {
        callback = optionsOrCallback;
        options = {};
      }

      const rootUrl = options.rootUrl || 'https://youtube.googleapis.com/';
      const parameters = {
        options: Object.assign(
          {
            url: (rootUrl + '/youtube/v3/liveChat/moderators').replace(
              /([^:]\/)\/+/g,
              '$1'
            ),
            method: 'GET',
            apiVersion: '',
          },
          options
        ),
        params,
        requiredParams: ['liveChatId', 'part'],
        pathParams: [],
        context: this.context,
      };
      if (callback) {
        createAPIRequest<Schema$LiveChatModeratorListResponse>(
          parameters,
          callback as BodyResponseCallback<unknown>
        );
      } else {
        return createAPIRequest<Schema$LiveChatModeratorListResponse>(
          parameters
        );
      }
    }
  }

  export interface Params$Resource$Livechatmoderators$Delete extends StandardParameters {
    /**
     * Required. Identifies the chat moderator to remove. The value uniquely identifies both the moderator and the live chat, as returned by `liveChatModerators.list` or `liveChatModerators.insert`.
     */
    id?: string;
  }
  export interface Params$Resource$Livechatmoderators$Insert extends StandardParameters {
    /**
     * Required. The *part* parameter serves two purposes in this operation. It identifies the properties that the write operation will set as well as the properties that the API response returns. Set the parameter value to snippet .
     */
    part?: string[];

    /**
     * Request body metadata
     */
    requestBody?: Schema$LiveChatModerator;
  }
  export interface Params$Resource$Livechatmoderators$List extends StandardParameters {
    /**
     * Required. Specifies the YouTube live chat for which the API returns moderators. The live chat ID associated with a broadcast is returned in the [liveBroadcast](https://developers.google.com/youtube/data/reference/rest/v3/liveBroadcasts#LiveBroadcast) resource's `snippet.liveChatId` property.
     */
    liveChatId?: string;
    /**
     * Specifies the maximum number of items returned in the result set. Acceptable values are `0` to `50`, inclusive. The default value is `5`.
     */
    maxResults?: number;
    /**
     * The *pageToken* parameter identifies a specific page in the result set that should be returned. In an API response, the nextPageToken and prevPageToken properties identify other pages that could be retrieved.
     */
    pageToken?: string;
    /**
     * Required. The *part* parameter specifies the liveChatModerator resource parts that the API response will include. Supported values are id and snippet.
     */
    part?: string[];
  }

  export class Resource$Livestreams {
    context: APIRequestContext;
    constructor(context: APIRequestContext) {
      this.context = context;
    }

    /**
     * Deletes a video stream. A stream can't be deleted if it is bound to an active, pre-live, or persistent broadcast. For method-specific error responses, see [liveStreams.delete errors](https://developers.google.com/youtube/data/reference/rest/v3/errors#liveStreams_youtube.liveStreams.delete). For code examples, see [liveStreams.delete code snippets](https://developers.google.com/youtube/data/code_samples/code_snippets?method=liveStreams.delete).
     * @example
     * ```js
     * // Before running the sample:
     * // - Enable the API at:
     * //   https://console.developers.google.com/apis/api/youtube.googleapis.com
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
     * const youtube = google.youtube('v3');
     *
     * async function main() {
     *   const auth = new google.auth.GoogleAuth({
     *     // Scopes can be specified either as an array or as a single, space-delimited string.
     *     scopes: [
     *       'https://www.googleapis.com/auth/youtube',
     *       'https://www.googleapis.com/auth/youtube.force-ssl',
     *     ],
     *   });
     *
     *   // Acquire an auth client, and bind it to all future calls
     *   const authClient = await auth.getClient();
     *   google.options({auth: authClient});
     *
     *   // Do the magic
     *   const res = await youtube.liveStreams.delete({
     *     // Required. Specifies the YouTube live stream ID for the resource to delete.
     *     id: 'placeholder-value',
     *     // This parameter is intended exclusively for YouTube content partners. Indicates that the request's authorization credentials identify a YouTube CMS user who is acting on behalf of the content owner specified in the parameter value. This parameter is intended for YouTube content partners that own and manage many different YouTube channels. It allows content owners to authenticate once and get access to all their video and channel data, without having to provide authentication credentials for each individual channel. The CMS account that the user authenticates with must be linked to the specified YouTube content owner. To target a channel managed by the content owner, also specify `onBehalfOfContentOwnerChannel`; without it, the request targets the authenticated user's own channel.
     *     onBehalfOfContentOwner: 'placeholder-value',
     *     // This parameter can only be used in a properly [authorized request](https://developers.google.com/youtube/data/guides/authentication), and is intended exclusively for YouTube content partners. Specifies the YouTube channel ID of the managed channel for the live stream request. Specify this parameter together with `onBehalfOfContentOwner` to target a channel managed by the content owner. This parameter can only be used with `onBehalfOfContentOwner`, the authenticating CMS account must be linked to that content owner, and the specified channel must be linked to that content owner. This parameter allows content owners to authenticate once and perform actions on behalf of the specified channel without providing authentication credentials for each separate channel.
     *     onBehalfOfContentOwnerChannel: 'placeholder-value',
     *   });
     *   console.log(res.data);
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
    delete(
      params: Params$Resource$Livestreams$Delete,
      options: StreamMethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Readable>>;
    delete(
      params?: Params$Resource$Livestreams$Delete,
      options?: MethodOptions
    ): Promise<GaxiosResponseWithHTTP2<void>>;
    delete(
      params: Params$Resource$Livestreams$Delete,
      options: StreamMethodOptions | BodyResponseCallback<Readable>,
      callback: BodyResponseCallback<Readable>
    ): void;
    delete(
      params: Params$Resource$Livestreams$Delete,
      options: MethodOptions | BodyResponseCallback<void>,
      callback: BodyResponseCallback<void>
    ): void;
    delete(
      params: Params$Resource$Livestreams$Delete,
      callback: BodyResponseCallback<void>
    ): void;
    delete(callback: BodyResponseCallback<void>): void;
    delete(
      paramsOrCallback?:
        | Params$Resource$Livestreams$Delete
        | BodyResponseCallback<void>
        | BodyResponseCallback<Readable>,
      optionsOrCallback?:
        | MethodOptions
        | StreamMethodOptions
        | BodyResponseCallback<void>
        | BodyResponseCallback<Readable>,
      callback?: BodyResponseCallback<void> | BodyResponseCallback<Readable>
    ):
      | void
      | Promise<GaxiosResponseWithHTTP2<void>>
      | Promise<GaxiosResponseWithHTTP2<Readable>> {
      let params = (paramsOrCallback ||
        {}) as Params$Resource$Livestreams$Delete;
      let options = (optionsOrCallback || {}) as MethodOptions;

      if (typeof paramsOrCallback === 'function') {
        callback = paramsOrCallback;
        params = {} as Params$Resource$Livestreams$Delete;
        options = {};
      }

      if (typeof optionsOrCallback === 'function') {
        callback = optionsOrCallback;
        options = {};
      }

      const rootUrl = options.rootUrl || 'https://youtube.googleapis.com/';
      const parameters = {
        options: Object.assign(
          {
            url: (rootUrl + '/youtube/v3/liveStreams').replace(
              /([^:]\/)\/+/g,
              '$1'
            ),
            method: 'DELETE',
            apiVersion: '',
          },
          options
        ),
        params,
        requiredParams: ['id'],
        pathParams: [],
        context: this.context,
      };
      if (callback) {
        createAPIRequest<void>(
          parameters,
          callback as BodyResponseCallback<unknown>
        );
      } else {
        return createAPIRequest<void>(parameters);
      }
    }

    /**
     * Creates a video stream. The stream enables you to send your video to YouTube, which can then broadcast the video to your audience. Specify the following properties in the `LiveStream` request body: * **Required:** `snippet.title`, `cdn.frameRate`, `cdn.ingestionType`, and `cdn.resolution`. * **Optional writable properties:** `snippet.description` and `contentDetails.isReusable` (defaults to `true`). Every populated part in the request body must be included in the `part` query parameter. For method-specific error responses, see [liveStreams.insert errors](https://developers.google.com/youtube/data/reference/rest/v3/errors#liveStreams_youtube.liveStreams.insert). For code examples, see [liveStreams.insert code snippets](https://developers.google.com/youtube/data/code_samples/code_snippets?method=liveStreams.insert).
     * @example
     * ```js
     * // Before running the sample:
     * // - Enable the API at:
     * //   https://console.developers.google.com/apis/api/youtube.googleapis.com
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
     * const youtube = google.youtube('v3');
     *
     * async function main() {
     *   const auth = new google.auth.GoogleAuth({
     *     // Scopes can be specified either as an array or as a single, space-delimited string.
     *     scopes: [
     *       'https://www.googleapis.com/auth/youtube',
     *       'https://www.googleapis.com/auth/youtube.force-ssl',
     *     ],
     *   });
     *
     *   // Acquire an auth client, and bind it to all future calls
     *   const authClient = await auth.getClient();
     *   google.options({auth: authClient});
     *
     *   // Do the magic
     *   const res = await youtube.liveStreams.insert({
     *     // This parameter is intended exclusively for YouTube content partners. Indicates that the request's authorization credentials identify a YouTube CMS user who is acting on behalf of the content owner specified in the parameter value. This parameter is intended for YouTube content partners that own and manage many different YouTube channels. It allows content owners to authenticate once and get access to all their video and channel data, without having to provide authentication credentials for each individual channel. The CMS account that the user authenticates with must be linked to the specified YouTube content owner. To target a channel managed by the content owner, also specify `onBehalfOfContentOwnerChannel`; without it, the request targets the authenticated user's own channel.
     *     onBehalfOfContentOwner: 'placeholder-value',
     *     // This parameter can only be used in a properly [authorized request](https://developers.google.com/youtube/data/guides/authentication), and is intended exclusively for YouTube content partners. Specifies the YouTube channel ID of the managed channel for the live stream request. Specify this parameter together with `onBehalfOfContentOwner` to target a channel managed by the content owner. This parameter can only be used with `onBehalfOfContentOwner`, the authenticating CMS account must be linked to that content owner, and the specified channel must be linked to that content owner. This parameter allows content owners to authenticate once and perform actions on behalf of the specified channel without providing authentication credentials for each separate channel.
     *     onBehalfOfContentOwnerChannel: 'placeholder-value',
     *     // Required. Serves two purposes in this operation: it identifies the properties that the write operation sets as well as the properties that the API response includes. Valid `part` values are `cdn`, `contentDetails`, `id`, `snippet`, and `status`.
     *     part: 'placeholder-value',
     *
     *     // Request body metadata
     *     requestBody: {
     *       // request body parameters
     *       // {
     *       //   "cdn": {},
     *       //   "contentDetails": {},
     *       //   "etag": "my_etag",
     *       //   "id": "my_id",
     *       //   "kind": "my_kind",
     *       //   "snippet": {},
     *       //   "status": {}
     *       // }
     *     },
     *   });
     *   console.log(res.data);
     *
     *   // Example response
     *   // {
     *   //   "cdn": {},
     *   //   "contentDetails": {},
     *   //   "etag": "my_etag",
     *   //   "id": "my_id",
     *   //   "kind": "my_kind",
     *   //   "snippet": {},
     *   //   "status": {}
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
    insert(
      params: Params$Resource$Livestreams$Insert,
      options: StreamMethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Readable>>;
    insert(
      params?: Params$Resource$Livestreams$Insert,
      options?: MethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Schema$LiveStream>>;
    insert(
      params: Params$Resource$Livestreams$Insert,
      options: StreamMethodOptions | BodyResponseCallback<Readable>,
      callback: BodyResponseCallback<Readable>
    ): void;
    insert(
      params: Params$Resource$Livestreams$Insert,
      options: MethodOptions | BodyResponseCallback<Schema$LiveStream>,
      callback: BodyResponseCallback<Schema$LiveStream>
    ): void;
    insert(
      params: Params$Resource$Livestreams$Insert,
      callback: BodyResponseCallback<Schema$LiveStream>
    ): void;
    insert(callback: BodyResponseCallback<Schema$LiveStream>): void;
    insert(
      paramsOrCallback?:
        | Params$Resource$Livestreams$Insert
        | BodyResponseCallback<Schema$LiveStream>
        | BodyResponseCallback<Readable>,
      optionsOrCallback?:
        | MethodOptions
        | StreamMethodOptions
        | BodyResponseCallback<Schema$LiveStream>
        | BodyResponseCallback<Readable>,
      callback?:
        BodyResponseCallback<Schema$LiveStream> | BodyResponseCallback<Readable>
    ):
      | void
      | Promise<GaxiosResponseWithHTTP2<Schema$LiveStream>>
      | Promise<GaxiosResponseWithHTTP2<Readable>> {
      let params = (paramsOrCallback ||
        {}) as Params$Resource$Livestreams$Insert;
      let options = (optionsOrCallback || {}) as MethodOptions;

      if (typeof paramsOrCallback === 'function') {
        callback = paramsOrCallback;
        params = {} as Params$Resource$Livestreams$Insert;
        options = {};
      }

      if (typeof optionsOrCallback === 'function') {
        callback = optionsOrCallback;
        options = {};
      }

      const rootUrl = options.rootUrl || 'https://youtube.googleapis.com/';
      const parameters = {
        options: Object.assign(
          {
            url: (rootUrl + '/youtube/v3/liveStreams').replace(
              /([^:]\/)\/+/g,
              '$1'
            ),
            method: 'POST',
            apiVersion: '',
          },
          options
        ),
        params,
        requiredParams: ['part'],
        pathParams: [],
        context: this.context,
      };
      if (callback) {
        createAPIRequest<Schema$LiveStream>(
          parameters,
          callback as BodyResponseCallback<unknown>
        );
      } else {
        return createAPIRequest<Schema$LiveStream>(parameters);
      }
    }

    /**
     * Returns a list of video streams that match the API request parameters. For method-specific error responses, see [liveStreams.list errors](https://developers.google.com/youtube/data/reference/rest/v3/errors#liveStreams_youtube.liveStreams.list). For code examples, see [liveStreams.list code snippets](https://developers.google.com/youtube/data/code_samples/code_snippets?method=liveStreams.list).
     * @example
     * ```js
     * // Before running the sample:
     * // - Enable the API at:
     * //   https://console.developers.google.com/apis/api/youtube.googleapis.com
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
     * const youtube = google.youtube('v3');
     *
     * async function main() {
     *   const auth = new google.auth.GoogleAuth({
     *     // Scopes can be specified either as an array or as a single, space-delimited string.
     *     scopes: [
     *       'https://www.googleapis.com/auth/youtube',
     *       'https://www.googleapis.com/auth/youtube.force-ssl',
     *       'https://www.googleapis.com/auth/youtube.readonly',
     *     ],
     *   });
     *
     *   // Acquire an auth client, and bind it to all future calls
     *   const authClient = await auth.getClient();
     *   google.options({auth: authClient});
     *
     *   // Do the magic
     *   const res = await youtube.liveStreams.list({
     *     // Specifies a comma-separated list of YouTube stream IDs that identify the streams to retrieve (up to 50 IDs by default). Specify exactly one filter parameter (`id` or `mine`). Invalid or unauthorized stream IDs are ignored.
     *     id: 'placeholder-value',
     *     // Specifies the maximum number of items returned in the result set. Acceptable values are `0` to `50`, inclusive. The default value is `5`. Pagination applies only when using `mine=true`; when filtering by `id`, `maxResults` doesn't cap or paginate the returned streams (except that `maxResults=0` returns an empty list).
     *     maxResults: 'placeholder-value',
     *     // Set this parameter's value to `true` to retrieve reusable streams owned by the authenticated user. Specify exactly one filter parameter (`id` or `mine`). Setting this parameter to `false` returns an error. Non-reusable streams (`contentDetails.isReusable` set to `false`) aren't returned when using `mine=true`; retrieve them using the `id` parameter instead.
     *     mine: 'placeholder-value',
     *     // This parameter is intended exclusively for YouTube content partners. Indicates that the request's authorization credentials identify a YouTube CMS user who is acting on behalf of the content owner specified in the parameter value. This parameter is intended for YouTube content partners that own and manage many different YouTube channels. It allows content owners to authenticate once and get access to all their video and channel data, without having to provide authentication credentials for each individual channel. The CMS account that the user authenticates with must be linked to the specified YouTube content owner. To target a channel managed by the content owner, also specify `onBehalfOfContentOwnerChannel` (required when using `mine=true`).
     *     onBehalfOfContentOwner: 'placeholder-value',
     *     // This parameter can only be used in a properly [authorized request](https://developers.google.com/youtube/data/guides/authentication), and is intended exclusively for YouTube content partners. Specifies the YouTube channel ID of the managed channel for the live stream request. Specify this parameter together with `onBehalfOfContentOwner` to target a channel managed by the content owner. This parameter can only be used with `onBehalfOfContentOwner`, the authenticating CMS account must be linked to that content owner, and the specified channel must be linked to that content owner. This parameter allows content owners to authenticate once and perform actions on behalf of the specified channel without providing authentication credentials for each separate channel.
     *     onBehalfOfContentOwnerChannel: 'placeholder-value',
     *     // Identifies a specific page in the result set that should be returned. In an API response, the `nextPageToken` and `prevPageToken` properties identify other pages that can be retrieved.
     *     pageToken: 'placeholder-value',
     *     // Required. Specifies a comma-separated list of one or more `liveStream` resource properties that the API response includes. Valid `part` names are `cdn`, `contentDetails`, `id`, `snippet`, and `status`.
     *     part: 'placeholder-value',
     *   });
     *   console.log(res.data);
     *
     *   // Example response
     *   // {
     *   //   "etag": "my_etag",
     *   //   "eventId": "my_eventId",
     *   //   "items": [],
     *   //   "kind": "my_kind",
     *   //   "nextPageToken": "my_nextPageToken",
     *   //   "pageInfo": {},
     *   //   "prevPageToken": "my_prevPageToken",
     *   //   "tokenPagination": {},
     *   //   "visitorId": "my_visitorId"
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
      params: Params$Resource$Livestreams$List,
      options: StreamMethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Readable>>;
    list(
      params?: Params$Resource$Livestreams$List,
      options?: MethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Schema$LiveStreamListResponse>>;
    list(
      params: Params$Resource$Livestreams$List,
      options: StreamMethodOptions | BodyResponseCallback<Readable>,
      callback: BodyResponseCallback<Readable>
    ): void;
    list(
      params: Params$Resource$Livestreams$List,
      options:
        MethodOptions | BodyResponseCallback<Schema$LiveStreamListResponse>,
      callback: BodyResponseCallback<Schema$LiveStreamListResponse>
    ): void;
    list(
      params: Params$Resource$Livestreams$List,
      callback: BodyResponseCallback<Schema$LiveStreamListResponse>
    ): void;
    list(callback: BodyResponseCallback<Schema$LiveStreamListResponse>): void;
    list(
      paramsOrCallback?:
        | Params$Resource$Livestreams$List
        | BodyResponseCallback<Schema$LiveStreamListResponse>
        | BodyResponseCallback<Readable>,
      optionsOrCallback?:
        | MethodOptions
        | StreamMethodOptions
        | BodyResponseCallback<Schema$LiveStreamListResponse>
        | BodyResponseCallback<Readable>,
      callback?:
        | BodyResponseCallback<Schema$LiveStreamListResponse>
        | BodyResponseCallback<Readable>
    ):
      | void
      | Promise<GaxiosResponseWithHTTP2<Schema$LiveStreamListResponse>>
      | Promise<GaxiosResponseWithHTTP2<Readable>> {
      let params = (paramsOrCallback || {}) as Params$Resource$Livestreams$List;
      let options = (optionsOrCallback || {}) as MethodOptions;

      if (typeof paramsOrCallback === 'function') {
        callback = paramsOrCallback;
        params = {} as Params$Resource$Livestreams$List;
        options = {};
      }

      if (typeof optionsOrCallback === 'function') {
        callback = optionsOrCallback;
        options = {};
      }

      const rootUrl = options.rootUrl || 'https://youtube.googleapis.com/';
      const parameters = {
        options: Object.assign(
          {
            url: (rootUrl + '/youtube/v3/liveStreams').replace(
              /([^:]\/)\/+/g,
              '$1'
            ),
            method: 'GET',
            apiVersion: '',
          },
          options
        ),
        params,
        requiredParams: ['part'],
        pathParams: [],
        context: this.context,
      };
      if (callback) {
        createAPIRequest<Schema$LiveStreamListResponse>(
          parameters,
          callback as BodyResponseCallback<unknown>
        );
      } else {
        return createAPIRequest<Schema$LiveStreamListResponse>(parameters);
      }
    }

    /**
     * Updates a video stream. If the properties that you want to change can't be updated, create a new stream with the desired settings. Specify the following properties in the `LiveStream` request body: * **Required:** `id` and `snippet.title` (`snippet` must be included in the `part` query parameter). * **Writable properties:** `snippet.title` and `snippet.description`. Omitting `snippet.description` clears its existing value. Both `cdn` and `contentDetails` are optional in the request body. If you include either object (with its corresponding part in `part`), its properties must match the existing stream because `cdn.frameRate`, `cdn.ingestionType`, `cdn.resolution`, and `contentDetails.isReusable` can't be changed after creation. If you include `contentDetails` for a non-reusable stream, explicitly set `contentDetails.isReusable` to `false` because it defaults to `true`. For method-specific error responses, see [liveStreams.update errors](https://developers.google.com/youtube/data/reference/rest/v3/errors#liveStreams_youtube.liveStreams.update). For code examples, see [liveStreams.update code snippets](https://developers.google.com/youtube/data/code_samples/code_snippets?method=liveStreams.update).
     * @example
     * ```js
     * // Before running the sample:
     * // - Enable the API at:
     * //   https://console.developers.google.com/apis/api/youtube.googleapis.com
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
     * const youtube = google.youtube('v3');
     *
     * async function main() {
     *   const auth = new google.auth.GoogleAuth({
     *     // Scopes can be specified either as an array or as a single, space-delimited string.
     *     scopes: [
     *       'https://www.googleapis.com/auth/youtube',
     *       'https://www.googleapis.com/auth/youtube.force-ssl',
     *     ],
     *   });
     *
     *   // Acquire an auth client, and bind it to all future calls
     *   const authClient = await auth.getClient();
     *   google.options({auth: authClient});
     *
     *   // Do the magic
     *   const res = await youtube.liveStreams.update({
     *     // This parameter is intended exclusively for YouTube content partners. Indicates that the request's authorization credentials identify a YouTube CMS user who is acting on behalf of the content owner specified in the parameter value. This parameter is intended for YouTube content partners that own and manage many different YouTube channels. It allows content owners to authenticate once and get access to all their video and channel data, without having to provide authentication credentials for each individual channel. The CMS account that the user authenticates with must be linked to the specified YouTube content owner. To target a channel managed by the content owner, also specify `onBehalfOfContentOwnerChannel`; without it, the request targets the authenticated user's own channel.
     *     onBehalfOfContentOwner: 'placeholder-value',
     *     // This parameter can only be used in a properly [authorized request](https://developers.google.com/youtube/data/guides/authentication), and is intended exclusively for YouTube content partners. Specifies the YouTube channel ID of the managed channel for the live stream request. Specify this parameter together with `onBehalfOfContentOwner` to target a channel managed by the content owner. This parameter can only be used with `onBehalfOfContentOwner`, the authenticating CMS account must be linked to that content owner, and the specified channel must be linked to that content owner. This parameter allows content owners to authenticate once and perform actions on behalf of the specified channel without providing authentication credentials for each separate channel.
     *     onBehalfOfContentOwnerChannel: 'placeholder-value',
     *     // Required. Serves two purposes in this operation: it identifies the properties that the write operation sets as well as the properties that the API response includes. Valid `part` values are `cdn`, `contentDetails`, `id`, `snippet`, and `status`. This method overrides the existing values for all mutable properties contained in any parts that the parameter value specifies. If the request body omits a value for a mutable property, the existing value for that property is removed.
     *     part: 'placeholder-value',
     *
     *     // Request body metadata
     *     requestBody: {
     *       // request body parameters
     *       // {
     *       //   "cdn": {},
     *       //   "contentDetails": {},
     *       //   "etag": "my_etag",
     *       //   "id": "my_id",
     *       //   "kind": "my_kind",
     *       //   "snippet": {},
     *       //   "status": {}
     *       // }
     *     },
     *   });
     *   console.log(res.data);
     *
     *   // Example response
     *   // {
     *   //   "cdn": {},
     *   //   "contentDetails": {},
     *   //   "etag": "my_etag",
     *   //   "id": "my_id",
     *   //   "kind": "my_kind",
     *   //   "snippet": {},
     *   //   "status": {}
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
    update(
      params: Params$Resource$Livestreams$Update,
      options: StreamMethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Readable>>;
    update(
      params?: Params$Resource$Livestreams$Update,
      options?: MethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Schema$LiveStream>>;
    update(
      params: Params$Resource$Livestreams$Update,
      options: StreamMethodOptions | BodyResponseCallback<Readable>,
      callback: BodyResponseCallback<Readable>
    ): void;
    update(
      params: Params$Resource$Livestreams$Update,
      options: MethodOptions | BodyResponseCallback<Schema$LiveStream>,
      callback: BodyResponseCallback<Schema$LiveStream>
    ): void;
    update(
      params: Params$Resource$Livestreams$Update,
      callback: BodyResponseCallback<Schema$LiveStream>
    ): void;
    update(callback: BodyResponseCallback<Schema$LiveStream>): void;
    update(
      paramsOrCallback?:
        | Params$Resource$Livestreams$Update
        | BodyResponseCallback<Schema$LiveStream>
        | BodyResponseCallback<Readable>,
      optionsOrCallback?:
        | MethodOptions
        | StreamMethodOptions
        | BodyResponseCallback<Schema$LiveStream>
        | BodyResponseCallback<Readable>,
      callback?:
        BodyResponseCallback<Schema$LiveStream> | BodyResponseCallback<Readable>
    ):
      | void
      | Promise<GaxiosResponseWithHTTP2<Schema$LiveStream>>
      | Promise<GaxiosResponseWithHTTP2<Readable>> {
      let params = (paramsOrCallback ||
        {}) as Params$Resource$Livestreams$Update;
      let options = (optionsOrCallback || {}) as MethodOptions;

      if (typeof paramsOrCallback === 'function') {
        callback = paramsOrCallback;
        params = {} as Params$Resource$Livestreams$Update;
        options = {};
      }

      if (typeof optionsOrCallback === 'function') {
        callback = optionsOrCallback;
        options = {};
      }

      const rootUrl = options.rootUrl || 'https://youtube.googleapis.com/';
      const parameters = {
        options: Object.assign(
          {
            url: (rootUrl + '/youtube/v3/liveStreams').replace(
              /([^:]\/)\/+/g,
              '$1'
            ),
            method: 'PUT',
            apiVersion: '',
          },
          options
        ),
        params,
        requiredParams: ['part'],
        pathParams: [],
        context: this.context,
      };
      if (callback) {
        createAPIRequest<Schema$LiveStream>(
          parameters,
          callback as BodyResponseCallback<unknown>
        );
      } else {
        return createAPIRequest<Schema$LiveStream>(parameters);
      }
    }
  }

  export interface Params$Resource$Livestreams$Delete extends StandardParameters {
    /**
     * Required. Specifies the YouTube live stream ID for the resource to delete.
     */
    id?: string;
    /**
     * This parameter is intended exclusively for YouTube content partners. Indicates that the request's authorization credentials identify a YouTube CMS user who is acting on behalf of the content owner specified in the parameter value. This parameter is intended for YouTube content partners that own and manage many different YouTube channels. It allows content owners to authenticate once and get access to all their video and channel data, without having to provide authentication credentials for each individual channel. The CMS account that the user authenticates with must be linked to the specified YouTube content owner. To target a channel managed by the content owner, also specify `onBehalfOfContentOwnerChannel`; without it, the request targets the authenticated user's own channel.
     */
    onBehalfOfContentOwner?: string;
    /**
     * This parameter can only be used in a properly [authorized request](https://developers.google.com/youtube/data/guides/authentication), and is intended exclusively for YouTube content partners. Specifies the YouTube channel ID of the managed channel for the live stream request. Specify this parameter together with `onBehalfOfContentOwner` to target a channel managed by the content owner. This parameter can only be used with `onBehalfOfContentOwner`, the authenticating CMS account must be linked to that content owner, and the specified channel must be linked to that content owner. This parameter allows content owners to authenticate once and perform actions on behalf of the specified channel without providing authentication credentials for each separate channel.
     */
    onBehalfOfContentOwnerChannel?: string;
  }
  export interface Params$Resource$Livestreams$Insert extends StandardParameters {
    /**
     * This parameter is intended exclusively for YouTube content partners. Indicates that the request's authorization credentials identify a YouTube CMS user who is acting on behalf of the content owner specified in the parameter value. This parameter is intended for YouTube content partners that own and manage many different YouTube channels. It allows content owners to authenticate once and get access to all their video and channel data, without having to provide authentication credentials for each individual channel. The CMS account that the user authenticates with must be linked to the specified YouTube content owner. To target a channel managed by the content owner, also specify `onBehalfOfContentOwnerChannel`; without it, the request targets the authenticated user's own channel.
     */
    onBehalfOfContentOwner?: string;
    /**
     * This parameter can only be used in a properly [authorized request](https://developers.google.com/youtube/data/guides/authentication), and is intended exclusively for YouTube content partners. Specifies the YouTube channel ID of the managed channel for the live stream request. Specify this parameter together with `onBehalfOfContentOwner` to target a channel managed by the content owner. This parameter can only be used with `onBehalfOfContentOwner`, the authenticating CMS account must be linked to that content owner, and the specified channel must be linked to that content owner. This parameter allows content owners to authenticate once and perform actions on behalf of the specified channel without providing authentication credentials for each separate channel.
     */
    onBehalfOfContentOwnerChannel?: string;
    /**
     * Required. Serves two purposes in this operation: it identifies the properties that the write operation sets as well as the properties that the API response includes. Valid `part` values are `cdn`, `contentDetails`, `id`, `snippet`, and `status`.
     */
    part?: string[];

    /**
     * Request body metadata
     */
    requestBody?: Schema$LiveStream;
  }
  export interface Params$Resource$Livestreams$List extends StandardParameters {
    /**
     * Specifies a comma-separated list of YouTube stream IDs that identify the streams to retrieve (up to 50 IDs by default). Specify exactly one filter parameter (`id` or `mine`). Invalid or unauthorized stream IDs are ignored.
     */
    id?: string[];
    /**
     * Specifies the maximum number of items returned in the result set. Acceptable values are `0` to `50`, inclusive. The default value is `5`. Pagination applies only when using `mine=true`; when filtering by `id`, `maxResults` doesn't cap or paginate the returned streams (except that `maxResults=0` returns an empty list).
     */
    maxResults?: number;
    /**
     * Set this parameter's value to `true` to retrieve reusable streams owned by the authenticated user. Specify exactly one filter parameter (`id` or `mine`). Setting this parameter to `false` returns an error. Non-reusable streams (`contentDetails.isReusable` set to `false`) aren't returned when using `mine=true`; retrieve them using the `id` parameter instead.
     */
    mine?: boolean;
    /**
     * This parameter is intended exclusively for YouTube content partners. Indicates that the request's authorization credentials identify a YouTube CMS user who is acting on behalf of the content owner specified in the parameter value. This parameter is intended for YouTube content partners that own and manage many different YouTube channels. It allows content owners to authenticate once and get access to all their video and channel data, without having to provide authentication credentials for each individual channel. The CMS account that the user authenticates with must be linked to the specified YouTube content owner. To target a channel managed by the content owner, also specify `onBehalfOfContentOwnerChannel` (required when using `mine=true`).
     */
    onBehalfOfContentOwner?: string;
    /**
     * This parameter can only be used in a properly [authorized request](https://developers.google.com/youtube/data/guides/authentication), and is intended exclusively for YouTube content partners. Specifies the YouTube channel ID of the managed channel for the live stream request. Specify this parameter together with `onBehalfOfContentOwner` to target a channel managed by the content owner. This parameter can only be used with `onBehalfOfContentOwner`, the authenticating CMS account must be linked to that content owner, and the specified channel must be linked to that content owner. This parameter allows content owners to authenticate once and perform actions on behalf of the specified channel without providing authentication credentials for each separate channel.
     */
    onBehalfOfContentOwnerChannel?: string;
    /**
     * Identifies a specific page in the result set that should be returned. In an API response, the `nextPageToken` and `prevPageToken` properties identify other pages that can be retrieved.
     */
    pageToken?: string;
    /**
     * Required. Specifies a comma-separated list of one or more `liveStream` resource properties that the API response includes. Valid `part` names are `cdn`, `contentDetails`, `id`, `snippet`, and `status`.
     */
    part?: string[];
  }
  export interface Params$Resource$Livestreams$Update extends StandardParameters {
    /**
     * This parameter is intended exclusively for YouTube content partners. Indicates that the request's authorization credentials identify a YouTube CMS user who is acting on behalf of the content owner specified in the parameter value. This parameter is intended for YouTube content partners that own and manage many different YouTube channels. It allows content owners to authenticate once and get access to all their video and channel data, without having to provide authentication credentials for each individual channel. The CMS account that the user authenticates with must be linked to the specified YouTube content owner. To target a channel managed by the content owner, also specify `onBehalfOfContentOwnerChannel`; without it, the request targets the authenticated user's own channel.
     */
    onBehalfOfContentOwner?: string;
    /**
     * This parameter can only be used in a properly [authorized request](https://developers.google.com/youtube/data/guides/authentication), and is intended exclusively for YouTube content partners. Specifies the YouTube channel ID of the managed channel for the live stream request. Specify this parameter together with `onBehalfOfContentOwner` to target a channel managed by the content owner. This parameter can only be used with `onBehalfOfContentOwner`, the authenticating CMS account must be linked to that content owner, and the specified channel must be linked to that content owner. This parameter allows content owners to authenticate once and perform actions on behalf of the specified channel without providing authentication credentials for each separate channel.
     */
    onBehalfOfContentOwnerChannel?: string;
    /**
     * Required. Serves two purposes in this operation: it identifies the properties that the write operation sets as well as the properties that the API response includes. Valid `part` values are `cdn`, `contentDetails`, `id`, `snippet`, and `status`. This method overrides the existing values for all mutable properties contained in any parts that the parameter value specifies. If the request body omits a value for a mutable property, the existing value for that property is removed.
     */
    part?: string[];

    /**
     * Request body metadata
     */
    requestBody?: Schema$LiveStream;
  }

  export class Resource$Members {
    context: APIRequestContext;
    constructor(context: APIRequestContext) {
      this.context = context;
    }

    /**
     * Retrieves a list of members that match the request criteria for a channel. The request must be authorized for a channel-memberships-enabled YouTube channel by the channel owner or by a user who selected that channel during OAuth consent and can view its revenue reports or manage its settings. Access is restricted to allowlisted projects; reach out to your YouTube Partner Manager to request access. For method-specific error responses, see [members.list errors](https://developers.google.com/youtube/data/reference/rest/v3/errors#members_youtube.members.list).
     * @example
     * ```js
     * // Before running the sample:
     * // - Enable the API at:
     * //   https://console.developers.google.com/apis/api/youtube.googleapis.com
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
     * const youtube = google.youtube('v3');
     *
     * async function main() {
     *   const auth = new google.auth.GoogleAuth({
     *     // Scopes can be specified either as an array or as a single, space-delimited string.
     *     scopes: [
     *       'https://www.googleapis.com/auth/youtube.channel-memberships.creator',
     *     ],
     *   });
     *
     *   // Acquire an auth client, and bind it to all future calls
     *   const authClient = await auth.getClient();
     *   google.options({auth: authClient});
     *
     *   // Do the magic
     *   const res = await youtube.members.list({
     *     // Specifies a comma-separated list of YouTube channel IDs (for example, `UC_1,UC_2,UC_3`) to check the membership status of specific users. Only members in this list are included in the response, and unrecognized channel IDs are ignored. Up to 100 channel IDs can be specified per call.
     *     filterByMemberChannelId: 'placeholder-value',
     *     // Specifies a membership level ID that sets the minimum level members in the result set must have access to. Corresponds to the [`id`](https://developers.google.com/youtube/data/reference/rest/v3/membershipsLevels#MembershipsLevel.FIELDS.id) property of a `membershipsLevel` resource.
     *     hasAccessToLevel: 'placeholder-value',
     *     // Specifies the maximum number of items returned in the result set. Acceptable values are `0` to `1000`, inclusive. The default value is `5`.
     *     maxResults: 'placeholder-value',
     *     // Specifies which channel members to return. The default value is `all_current`. * `all_current` (default): Returns current members from newest to oldest. The end of the list is reached when the response doesn't contain a `nextPageToken`. * `updates`: Returns only members that joined, rejoined, or upgraded since the previous API call, ordered from oldest update to newest. The first call without a `pageToken` starts a new update stream and returns no members; poll with the returned `nextPageToken` before it expires to retrieve subsequent updates. Every `updates` response includes a `nextPageToken`.
     *     mode: 'placeholder-value',
     *     // Identifies a specific page in the result set to return. Use the `nextPageToken` value from a previous API response. Each token is specific to the `mode` used in the original request; passing a token with a different `mode` returns HTTP 400 `invalidMode`. Tokens expire after a limited time and return HTTP 400 `invalidPageToken` if reused after expiration.
     *     pageToken: 'placeholder-value',
     *     // Required. Specifies the `member` resource parts that the API response includes. Set the parameter value to `snippet`.
     *     part: 'placeholder-value',
     *   });
     *   console.log(res.data);
     *
     *   // Example response
     *   // {
     *   //   "etag": "my_etag",
     *   //   "eventId": "my_eventId",
     *   //   "items": [],
     *   //   "kind": "my_kind",
     *   //   "nextPageToken": "my_nextPageToken",
     *   //   "pageInfo": {},
     *   //   "tokenPagination": {},
     *   //   "visitorId": "my_visitorId"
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
      params: Params$Resource$Members$List,
      options: StreamMethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Readable>>;
    list(
      params?: Params$Resource$Members$List,
      options?: MethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Schema$MemberListResponse>>;
    list(
      params: Params$Resource$Members$List,
      options: StreamMethodOptions | BodyResponseCallback<Readable>,
      callback: BodyResponseCallback<Readable>
    ): void;
    list(
      params: Params$Resource$Members$List,
      options: MethodOptions | BodyResponseCallback<Schema$MemberListResponse>,
      callback: BodyResponseCallback<Schema$MemberListResponse>
    ): void;
    list(
      params: Params$Resource$Members$List,
      callback: BodyResponseCallback<Schema$MemberListResponse>
    ): void;
    list(callback: BodyResponseCallback<Schema$MemberListResponse>): void;
    list(
      paramsOrCallback?:
        | Params$Resource$Members$List
        | BodyResponseCallback<Schema$MemberListResponse>
        | BodyResponseCallback<Readable>,
      optionsOrCallback?:
        | MethodOptions
        | StreamMethodOptions
        | BodyResponseCallback<Schema$MemberListResponse>
        | BodyResponseCallback<Readable>,
      callback?:
        | BodyResponseCallback<Schema$MemberListResponse>
        | BodyResponseCallback<Readable>
    ):
      | void
      | Promise<GaxiosResponseWithHTTP2<Schema$MemberListResponse>>
      | Promise<GaxiosResponseWithHTTP2<Readable>> {
      let params = (paramsOrCallback || {}) as Params$Resource$Members$List;
      let options = (optionsOrCallback || {}) as MethodOptions;

      if (typeof paramsOrCallback === 'function') {
        callback = paramsOrCallback;
        params = {} as Params$Resource$Members$List;
        options = {};
      }

      if (typeof optionsOrCallback === 'function') {
        callback = optionsOrCallback;
        options = {};
      }

      const rootUrl = options.rootUrl || 'https://youtube.googleapis.com/';
      const parameters = {
        options: Object.assign(
          {
            url: (rootUrl + '/youtube/v3/members').replace(
              /([^:]\/)\/+/g,
              '$1'
            ),
            method: 'GET',
            apiVersion: '',
          },
          options
        ),
        params,
        requiredParams: ['part'],
        pathParams: [],
        context: this.context,
      };
      if (callback) {
        createAPIRequest<Schema$MemberListResponse>(
          parameters,
          callback as BodyResponseCallback<unknown>
        );
      } else {
        return createAPIRequest<Schema$MemberListResponse>(parameters);
      }
    }
  }

  export interface Params$Resource$Members$List extends StandardParameters {
    /**
     * Specifies a comma-separated list of YouTube channel IDs (for example, `UC_1,UC_2,UC_3`) to check the membership status of specific users. Only members in this list are included in the response, and unrecognized channel IDs are ignored. Up to 100 channel IDs can be specified per call.
     */
    filterByMemberChannelId?: string;
    /**
     * Specifies a membership level ID that sets the minimum level members in the result set must have access to. Corresponds to the [`id`](https://developers.google.com/youtube/data/reference/rest/v3/membershipsLevels#MembershipsLevel.FIELDS.id) property of a `membershipsLevel` resource.
     */
    hasAccessToLevel?: string;
    /**
     * Specifies the maximum number of items returned in the result set. Acceptable values are `0` to `1000`, inclusive. The default value is `5`.
     */
    maxResults?: number;
    /**
     * Specifies which channel members to return. The default value is `all_current`. * `all_current` (default): Returns current members from newest to oldest. The end of the list is reached when the response doesn't contain a `nextPageToken`. * `updates`: Returns only members that joined, rejoined, or upgraded since the previous API call, ordered from oldest update to newest. The first call without a `pageToken` starts a new update stream and returns no members; poll with the returned `nextPageToken` before it expires to retrieve subsequent updates. Every `updates` response includes a `nextPageToken`.
     */
    mode?: string;
    /**
     * Identifies a specific page in the result set to return. Use the `nextPageToken` value from a previous API response. Each token is specific to the `mode` used in the original request; passing a token with a different `mode` returns HTTP 400 `invalidMode`. Tokens expire after a limited time and return HTTP 400 `invalidPageToken` if reused after expiration.
     */
    pageToken?: string;
    /**
     * Required. Specifies the `member` resource parts that the API response includes. Set the parameter value to `snippet`.
     */
    part?: string[];
  }

  export class Resource$Membershipslevels {
    context: APIRequestContext;
    constructor(context: APIRequestContext) {
      this.context = context;
    }

    /**
     * Returns the approved pricing levels offered by the channel that authorized the API request. This method applies only to the authorized, channel-memberships-enabled YouTube channel (or a channel delegated during OAuth consent where the caller holds monetization read permission). Approved levels are returned in implicit display order (from lowest to highest price) with the following outcomes: * If channel memberships are enabled or paused and the channel has approved pricing levels, the API returns the list of levels. * If channel memberships are enabled or paused with no approved pricing levels, the API returns an empty list. * If channel memberships aren't enabled (or the authenticated account has no channel), the API returns a `400 channelMembershipsNotEnabled` error. For method-specific error responses, see [membershipsLevels.list errors](https://developers.google.com/youtube/data/reference/rest/v3/errors#membershipsLevels_youtube.membershipsLevels.list).
     * @example
     * ```js
     * // Before running the sample:
     * // - Enable the API at:
     * //   https://console.developers.google.com/apis/api/youtube.googleapis.com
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
     * const youtube = google.youtube('v3');
     *
     * async function main() {
     *   const auth = new google.auth.GoogleAuth({
     *     // Scopes can be specified either as an array or as a single, space-delimited string.
     *     scopes: [
     *       'https://www.googleapis.com/auth/youtube.channel-memberships.creator',
     *     ],
     *   });
     *
     *   // Acquire an auth client, and bind it to all future calls
     *   const authClient = await auth.getClient();
     *   google.options({auth: authClient});
     *
     *   // Do the magic
     *   const res = await youtube.membershipsLevels.list({
     *     // Required. Specifies a comma-separated list of one or more `membershipsLevel` resource parts that the API response includes. Valid values are `id` and `snippet`. The `id` property is always included in each returned resource, even if you only request `snippet`.
     *     part: 'placeholder-value',
     *   });
     *   console.log(res.data);
     *
     *   // Example response
     *   // {
     *   //   "etag": "my_etag",
     *   //   "eventId": "my_eventId",
     *   //   "items": [],
     *   //   "kind": "my_kind",
     *   //   "visitorId": "my_visitorId"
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
      params: Params$Resource$Membershipslevels$List,
      options: StreamMethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Readable>>;
    list(
      params?: Params$Resource$Membershipslevels$List,
      options?: MethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Schema$MembershipsLevelListResponse>>;
    list(
      params: Params$Resource$Membershipslevels$List,
      options: StreamMethodOptions | BodyResponseCallback<Readable>,
      callback: BodyResponseCallback<Readable>
    ): void;
    list(
      params: Params$Resource$Membershipslevels$List,
      options:
        | MethodOptions
        | BodyResponseCallback<Schema$MembershipsLevelListResponse>,
      callback: BodyResponseCallback<Schema$MembershipsLevelListResponse>
    ): void;
    list(
      params: Params$Resource$Membershipslevels$List,
      callback: BodyResponseCallback<Schema$MembershipsLevelListResponse>
    ): void;
    list(
      callback: BodyResponseCallback<Schema$MembershipsLevelListResponse>
    ): void;
    list(
      paramsOrCallback?:
        | Params$Resource$Membershipslevels$List
        | BodyResponseCallback<Schema$MembershipsLevelListResponse>
        | BodyResponseCallback<Readable>,
      optionsOrCallback?:
        | MethodOptions
        | StreamMethodOptions
        | BodyResponseCallback<Schema$MembershipsLevelListResponse>
        | BodyResponseCallback<Readable>,
      callback?:
        | BodyResponseCallback<Schema$MembershipsLevelListResponse>
        | BodyResponseCallback<Readable>
    ):
      | void
      | Promise<GaxiosResponseWithHTTP2<Schema$MembershipsLevelListResponse>>
      | Promise<GaxiosResponseWithHTTP2<Readable>> {
      let params = (paramsOrCallback ||
        {}) as Params$Resource$Membershipslevels$List;
      let options = (optionsOrCallback || {}) as MethodOptions;

      if (typeof paramsOrCallback === 'function') {
        callback = paramsOrCallback;
        params = {} as Params$Resource$Membershipslevels$List;
        options = {};
      }

      if (typeof optionsOrCallback === 'function') {
        callback = optionsOrCallback;
        options = {};
      }

      const rootUrl = options.rootUrl || 'https://youtube.googleapis.com/';
      const parameters = {
        options: Object.assign(
          {
            url: (rootUrl + '/youtube/v3/membershipsLevels').replace(
              /([^:]\/)\/+/g,
              '$1'
            ),
            method: 'GET',
            apiVersion: '',
          },
          options
        ),
        params,
        requiredParams: ['part'],
        pathParams: [],
        context: this.context,
      };
      if (callback) {
        createAPIRequest<Schema$MembershipsLevelListResponse>(
          parameters,
          callback as BodyResponseCallback<unknown>
        );
      } else {
        return createAPIRequest<Schema$MembershipsLevelListResponse>(
          parameters
        );
      }
    }
  }

  export interface Params$Resource$Membershipslevels$List extends StandardParameters {
    /**
     * Required. Specifies a comma-separated list of one or more `membershipsLevel` resource parts that the API response includes. Valid values are `id` and `snippet`. The `id` property is always included in each returned resource, even if you only request `snippet`.
     */
    part?: string[];
  }

  export class Resource$Playlistimages {
    context: APIRequestContext;
    constructor(context: APIRequestContext) {
      this.context = context;
    }

    /**
     * Deletes a playlist thumbnail image. Deleting images from podcast playlists isn't supported (`403 forbidden`); undesignate the playlist as a podcast before deleting its image. For method-specific error responses, see [playlistImages.delete errors](https://developers.google.com/youtube/data/reference/rest/v3/errors#playlistImages_youtube.playlistImages.delete).
     * @example
     * ```js
     * // Before running the sample:
     * // - Enable the API at:
     * //   https://console.developers.google.com/apis/api/youtube.googleapis.com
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
     * const youtube = google.youtube('v3');
     *
     * async function main() {
     *   const auth = new google.auth.GoogleAuth({
     *     // Scopes can be specified either as an array or as a single, space-delimited string.
     *     scopes: [
     *       'https://www.googleapis.com/auth/youtube',
     *       'https://www.googleapis.com/auth/youtube.force-ssl',
     *       'https://www.googleapis.com/auth/youtubepartner',
     *     ],
     *   });
     *
     *   // Acquire an auth client, and bind it to all future calls
     *   const authClient = await auth.getClient();
     *   google.options({auth: authClient});
     *
     *   // Do the magic
     *   const res = await youtube.playlistImages.delete({
     *     // Required. Identifies the playlist image to delete, using the `id` property returned by `playlistImages.list` or `playlistImages.insert`.
     *     id: 'placeholder-value',
     *     // Intended exclusively for YouTube content partners and valid only in an [authorized request](https://developers.google.com/youtube/data/guides/authentication). Indicates that the request's authorization credentials identify a YouTube CMS user acting on behalf of the specified content owner, allowing partners that manage multiple channels to authenticate once and access data for linked channels.
     *     onBehalfOfContentOwner: 'placeholder-value',
     *   });
     *   console.log(res.data);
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
    delete(
      params: Params$Resource$Playlistimages$Delete,
      options: StreamMethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Readable>>;
    delete(
      params?: Params$Resource$Playlistimages$Delete,
      options?: MethodOptions
    ): Promise<GaxiosResponseWithHTTP2<void>>;
    delete(
      params: Params$Resource$Playlistimages$Delete,
      options: StreamMethodOptions | BodyResponseCallback<Readable>,
      callback: BodyResponseCallback<Readable>
    ): void;
    delete(
      params: Params$Resource$Playlistimages$Delete,
      options: MethodOptions | BodyResponseCallback<void>,
      callback: BodyResponseCallback<void>
    ): void;
    delete(
      params: Params$Resource$Playlistimages$Delete,
      callback: BodyResponseCallback<void>
    ): void;
    delete(callback: BodyResponseCallback<void>): void;
    delete(
      paramsOrCallback?:
        | Params$Resource$Playlistimages$Delete
        | BodyResponseCallback<void>
        | BodyResponseCallback<Readable>,
      optionsOrCallback?:
        | MethodOptions
        | StreamMethodOptions
        | BodyResponseCallback<void>
        | BodyResponseCallback<Readable>,
      callback?: BodyResponseCallback<void> | BodyResponseCallback<Readable>
    ):
      | void
      | Promise<GaxiosResponseWithHTTP2<void>>
      | Promise<GaxiosResponseWithHTTP2<Readable>> {
      let params = (paramsOrCallback ||
        {}) as Params$Resource$Playlistimages$Delete;
      let options = (optionsOrCallback || {}) as MethodOptions;

      if (typeof paramsOrCallback === 'function') {
        callback = paramsOrCallback;
        params = {} as Params$Resource$Playlistimages$Delete;
        options = {};
      }

      if (typeof optionsOrCallback === 'function') {
        callback = optionsOrCallback;
        options = {};
      }

      const rootUrl = options.rootUrl || 'https://youtube.googleapis.com/';
      const parameters = {
        options: Object.assign(
          {
            url: (rootUrl + '/youtube/v3/playlistImages').replace(
              /([^:]\/)\/+/g,
              '$1'
            ),
            method: 'DELETE',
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
        createAPIRequest<void>(
          parameters,
          callback as BodyResponseCallback<unknown>
        );
      } else {
        return createAPIRequest<void>(parameters);
      }
    }

    /**
     * Uploads a custom thumbnail image and adds it to a playlist. This method requires a media upload to the upload URI (`/upload/youtube/v3/playlistImages`); metadata-only requests fail. Uploaded images must conform to these constraints: * **Maximum file size:** 50 MiB * **Accepted aspect ratio:** 1:1 (square), within 5% tolerance * **Accepted media MIME types:** `image/jpeg`, `image/png`, `application/octet-stream` (decoded image must be JPEG or PNG) In the `PlaylistImage` request body, specify `snippet.playlistId` and `snippet.type` (must be `hero`). Do not specify `id`, `snippet.width`, or `snippet.height`, which fail with `400 invalidFieldSpecified`. If an image of that type already exists on the playlist, the request fails with `409 imageTypeAlreadyExists`; call `playlistImages.update` instead. The playlist's channel must be eligible for custom thumbnails, or the request fails with `403 forbidden`. For method-specific error responses, see [playlistImages.insert errors](https://developers.google.com/youtube/data/reference/rest/v3/errors#playlistImages_youtube.playlistImages.insert).
     * @example
     * ```js
     * // Before running the sample:
     * // - Enable the API at:
     * //   https://console.developers.google.com/apis/api/youtube.googleapis.com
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
     * const youtube = google.youtube('v3');
     *
     * async function main() {
     *   const auth = new google.auth.GoogleAuth({
     *     // Scopes can be specified either as an array or as a single, space-delimited string.
     *     scopes: [
     *       'https://www.googleapis.com/auth/youtube',
     *       'https://www.googleapis.com/auth/youtube.force-ssl',
     *       'https://www.googleapis.com/auth/youtubepartner',
     *     ],
     *   });
     *
     *   // Acquire an auth client, and bind it to all future calls
     *   const authClient = await auth.getClient();
     *   google.options({auth: authClient});
     *
     *   // Do the magic
     *   const res = await youtube.playlistImages.insert({
     *     // Intended exclusively for YouTube content partners and valid only in an [authorized request](https://developers.google.com/youtube/data/guides/authentication). Indicates that the request's authorization credentials identify a YouTube CMS user acting on behalf of the specified content owner, allowing partners that manage multiple channels to authenticate once and access data for linked channels.
     *     onBehalfOfContentOwner: 'placeholder-value',
     *     // Intended exclusively for YouTube content partners and valid only in an [authorized request](https://developers.google.com/youtube/data/guides/authentication). Specifies the YouTube channel ID of a channel managed by the content owner in `onBehalfOfContentOwner`. This parameter is optional when `onBehalfOfContentOwner` is set, and can only be used together with `onBehalfOfContentOwner`. The authenticating CMS account and the specified channel must both be linked to that content owner.
     *     onBehalfOfContentOwnerChannel: 'placeholder-value',
     *     // Required. Specifies a comma-separated list of one or more `playlistImage` resource properties that the API response includes. The only supported value is `snippet`, which returns `snippet` and its child properties.
     *     part: 'placeholder-value',
     *
     *     // Request body metadata
     *     requestBody: {
     *       // request body parameters
     *       // {
     *       //   "id": "my_id",
     *       //   "kind": "my_kind",
     *       //   "snippet": {}
     *       // }
     *     },
     *     media: {
     *       mimeType: 'placeholder-value',
     *       body: 'placeholder-value',
     *     },
     *   });
     *   console.log(res.data);
     *
     *   // Example response
     *   // {
     *   //   "id": "my_id",
     *   //   "kind": "my_kind",
     *   //   "snippet": {}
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
    insert(
      params: Params$Resource$Playlistimages$Insert,
      options: StreamMethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Readable>>;
    insert(
      params?: Params$Resource$Playlistimages$Insert,
      options?: MethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Schema$PlaylistImage>>;
    insert(
      params: Params$Resource$Playlistimages$Insert,
      options: StreamMethodOptions | BodyResponseCallback<Readable>,
      callback: BodyResponseCallback<Readable>
    ): void;
    insert(
      params: Params$Resource$Playlistimages$Insert,
      options: MethodOptions | BodyResponseCallback<Schema$PlaylistImage>,
      callback: BodyResponseCallback<Schema$PlaylistImage>
    ): void;
    insert(
      params: Params$Resource$Playlistimages$Insert,
      callback: BodyResponseCallback<Schema$PlaylistImage>
    ): void;
    insert(callback: BodyResponseCallback<Schema$PlaylistImage>): void;
    insert(
      paramsOrCallback?:
        | Params$Resource$Playlistimages$Insert
        | BodyResponseCallback<Schema$PlaylistImage>
        | BodyResponseCallback<Readable>,
      optionsOrCallback?:
        | MethodOptions
        | StreamMethodOptions
        | BodyResponseCallback<Schema$PlaylistImage>
        | BodyResponseCallback<Readable>,
      callback?:
        | BodyResponseCallback<Schema$PlaylistImage>
        | BodyResponseCallback<Readable>
    ):
      | void
      | Promise<GaxiosResponseWithHTTP2<Schema$PlaylistImage>>
      | Promise<GaxiosResponseWithHTTP2<Readable>> {
      let params = (paramsOrCallback ||
        {}) as Params$Resource$Playlistimages$Insert;
      let options = (optionsOrCallback || {}) as MethodOptions;

      if (typeof paramsOrCallback === 'function') {
        callback = paramsOrCallback;
        params = {} as Params$Resource$Playlistimages$Insert;
        options = {};
      }

      if (typeof optionsOrCallback === 'function') {
        callback = optionsOrCallback;
        options = {};
      }

      const rootUrl = options.rootUrl || 'https://youtube.googleapis.com/';
      const parameters = {
        options: Object.assign(
          {
            url: (rootUrl + '/youtube/v3/playlistImages').replace(
              /([^:]\/)\/+/g,
              '$1'
            ),
            method: 'POST',
            apiVersion: '',
          },
          options
        ),
        params,
        mediaUrl: (rootUrl + '/upload/youtube/v3/playlistImages').replace(
          /([^:]\/)\/+/g,
          '$1'
        ),
        requiredParams: [],
        pathParams: [],
        context: this.context,
      };
      if (callback) {
        createAPIRequest<Schema$PlaylistImage>(
          parameters,
          callback as BodyResponseCallback<unknown>
        );
      } else {
        return createAPIRequest<Schema$PlaylistImage>(parameters);
      }
    }

    /**
     * Returns a collection of playlist images that match the API request parameters. Only standard playlists (`PL` prefix) are supported; other playlist types fail with `400 playlistTypeUnsupported`. Unauthenticated requests (using an API key) can list images for public playlists. Retrieving images for private playlists requires OAuth 2.0 authorization; unauthorized requests for private playlists return `404 notFound`. For method-specific error responses, see [playlistImages.list errors](https://developers.google.com/youtube/data/reference/rest/v3/errors#playlistImages_youtube.playlistImages.list).
     * @example
     * ```js
     * // Before running the sample:
     * // - Enable the API at:
     * //   https://console.developers.google.com/apis/api/youtube.googleapis.com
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
     * const youtube = google.youtube('v3');
     *
     * async function main() {
     *   const auth = new google.auth.GoogleAuth({
     *     // Scopes can be specified either as an array or as a single, space-delimited string.
     *     scopes: [
     *       'https://www.googleapis.com/auth/youtube',
     *       'https://www.googleapis.com/auth/youtube.force-ssl',
     *       'https://www.googleapis.com/auth/youtube.readonly',
     *       'https://www.googleapis.com/auth/youtubepartner',
     *     ],
     *   });
     *
     *   // Acquire an auth client, and bind it to all future calls
     *   const authClient = await auth.getClient();
     *   google.options({auth: authClient});
     *
     *   // Do the magic
     *   const res = await youtube.playlistImages.list({
     *     // Specifies the maximum number of items returned in the result set. Acceptable values are `0` to `50`, inclusive. The default value is `5`.
     *     maxResults: 'placeholder-value',
     *     // Intended exclusively for YouTube content partners and valid only in an [authorized request](https://developers.google.com/youtube/data/guides/authentication). Indicates that the request's authorization credentials identify a YouTube CMS user acting on behalf of the specified content owner, allowing partners that manage multiple channels to authenticate once and access data for linked channels.
     *     onBehalfOfContentOwner: 'placeholder-value',
     *     // Intended exclusively for YouTube content partners and valid only in an [authorized request](https://developers.google.com/youtube/data/guides/authentication). Specifies the YouTube channel ID of a channel managed by the content owner in `onBehalfOfContentOwner`. This parameter is optional when `onBehalfOfContentOwner` is set, and can only be used together with `onBehalfOfContentOwner`. The authenticating CMS account and the specified channel must both be linked to that content owner.
     *     onBehalfOfContentOwnerChannel: 'placeholder-value',
     *     // The `pageToken` parameter identifies a specific page in the result set that should be returned. In an API response, the `nextPageToken` and `prevPageToken` properties identify other pages that could be retrieved.
     *     pageToken: 'placeholder-value',
     *     // Required. Specifies the unique ID of the playlist whose images to retrieve. Only standard playlists (`PL` prefix) are supported.
     *     parent: 'placeholder-value',
     *     // Required. Specifies a comma-separated list of one or more `playlistImage` resource properties that the API response includes. The only supported value is `snippet`, which returns `snippet` and its child properties.
     *     part: 'placeholder-value',
     *   });
     *   console.log(res.data);
     *
     *   // Example response
     *   // {
     *   //   "items": [],
     *   //   "kind": "my_kind",
     *   //   "nextPageToken": "my_nextPageToken",
     *   //   "pageInfo": {},
     *   //   "prevPageToken": "my_prevPageToken"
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
      params: Params$Resource$Playlistimages$List,
      options: StreamMethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Readable>>;
    list(
      params?: Params$Resource$Playlistimages$List,
      options?: MethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Schema$PlaylistImageListResponse>>;
    list(
      params: Params$Resource$Playlistimages$List,
      options: StreamMethodOptions | BodyResponseCallback<Readable>,
      callback: BodyResponseCallback<Readable>
    ): void;
    list(
      params: Params$Resource$Playlistimages$List,
      options:
        MethodOptions | BodyResponseCallback<Schema$PlaylistImageListResponse>,
      callback: BodyResponseCallback<Schema$PlaylistImageListResponse>
    ): void;
    list(
      params: Params$Resource$Playlistimages$List,
      callback: BodyResponseCallback<Schema$PlaylistImageListResponse>
    ): void;
    list(
      callback: BodyResponseCallback<Schema$PlaylistImageListResponse>
    ): void;
    list(
      paramsOrCallback?:
        | Params$Resource$Playlistimages$List
        | BodyResponseCallback<Schema$PlaylistImageListResponse>
        | BodyResponseCallback<Readable>,
      optionsOrCallback?:
        | MethodOptions
        | StreamMethodOptions
        | BodyResponseCallback<Schema$PlaylistImageListResponse>
        | BodyResponseCallback<Readable>,
      callback?:
        | BodyResponseCallback<Schema$PlaylistImageListResponse>
        | BodyResponseCallback<Readable>
    ):
      | void
      | Promise<GaxiosResponseWithHTTP2<Schema$PlaylistImageListResponse>>
      | Promise<GaxiosResponseWithHTTP2<Readable>> {
      let params = (paramsOrCallback ||
        {}) as Params$Resource$Playlistimages$List;
      let options = (optionsOrCallback || {}) as MethodOptions;

      if (typeof paramsOrCallback === 'function') {
        callback = paramsOrCallback;
        params = {} as Params$Resource$Playlistimages$List;
        options = {};
      }

      if (typeof optionsOrCallback === 'function') {
        callback = optionsOrCallback;
        options = {};
      }

      const rootUrl = options.rootUrl || 'https://youtube.googleapis.com/';
      const parameters = {
        options: Object.assign(
          {
            url: (rootUrl + '/youtube/v3/playlistImages').replace(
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
        createAPIRequest<Schema$PlaylistImageListResponse>(
          parameters,
          callback as BodyResponseCallback<unknown>
        );
      } else {
        return createAPIRequest<Schema$PlaylistImageListResponse>(parameters);
      }
    }

    /**
     * Updates the thumbnail image for an existing playlist. This method requires a media upload to the upload URI (`/upload/youtube/v3/playlistImages`); metadata-only requests fail. Uploaded images must conform to these constraints: * **Maximum file size:** 50 MiB * **Accepted aspect ratio:** 1:1 (square), within 5% tolerance * **Accepted media MIME types:** `image/jpeg`, `image/png`, `application/octet-stream` (decoded image must be JPEG or PNG) In the `PlaylistImage` request body, specify `id` (the playlist image ID returned by `playlistImages.list` or `playlistImages.insert`). Do not specify `snippet` (fails with `400 snippetNotAllowed`) and do not pass a `part` query parameter (fails with `400 unexpectedPart`). The image must already exist on the playlist, or the request fails with `404 playlistImageNotFound`; call `playlistImages.insert` to add a new image. The playlist's channel must be eligible for custom thumbnails, or the request fails with `403 forbidden`. For method-specific error responses, see [playlistImages.update errors](https://developers.google.com/youtube/data/reference/rest/v3/errors#playlistImages_youtube.playlistImages.update).
     * @example
     * ```js
     * // Before running the sample:
     * // - Enable the API at:
     * //   https://console.developers.google.com/apis/api/youtube.googleapis.com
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
     * const youtube = google.youtube('v3');
     *
     * async function main() {
     *   const auth = new google.auth.GoogleAuth({
     *     // Scopes can be specified either as an array or as a single, space-delimited string.
     *     scopes: [
     *       'https://www.googleapis.com/auth/youtube',
     *       'https://www.googleapis.com/auth/youtube.force-ssl',
     *       'https://www.googleapis.com/auth/youtubepartner',
     *     ],
     *   });
     *
     *   // Acquire an auth client, and bind it to all future calls
     *   const authClient = await auth.getClient();
     *   google.options({auth: authClient});
     *
     *   // Do the magic
     *   const res = await youtube.playlistImages.update({
     *     // Intended exclusively for YouTube content partners and valid only in an [authorized request](https://developers.google.com/youtube/data/guides/authentication). Indicates that the request's authorization credentials identify a YouTube CMS user acting on behalf of the specified content owner, allowing partners that manage multiple channels to authenticate once and access data for linked channels.
     *     onBehalfOfContentOwner: 'placeholder-value',
     *     // Unsupported on `playlistImages.update`. Passing `part` fails with `400 unexpectedPart`.
     *     part: 'placeholder-value',
     *
     *     // Request body metadata
     *     requestBody: {
     *       // request body parameters
     *       // {
     *       //   "id": "my_id",
     *       //   "kind": "my_kind",
     *       //   "snippet": {}
     *       // }
     *     },
     *     media: {
     *       mimeType: 'placeholder-value',
     *       body: 'placeholder-value',
     *     },
     *   });
     *   console.log(res.data);
     *
     *   // Example response
     *   // {
     *   //   "id": "my_id",
     *   //   "kind": "my_kind",
     *   //   "snippet": {}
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
    update(
      params: Params$Resource$Playlistimages$Update,
      options: StreamMethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Readable>>;
    update(
      params?: Params$Resource$Playlistimages$Update,
      options?: MethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Schema$PlaylistImage>>;
    update(
      params: Params$Resource$Playlistimages$Update,
      options: StreamMethodOptions | BodyResponseCallback<Readable>,
      callback: BodyResponseCallback<Readable>
    ): void;
    update(
      params: Params$Resource$Playlistimages$Update,
      options: MethodOptions | BodyResponseCallback<Schema$PlaylistImage>,
      callback: BodyResponseCallback<Schema$PlaylistImage>
    ): void;
    update(
      params: Params$Resource$Playlistimages$Update,
      callback: BodyResponseCallback<Schema$PlaylistImage>
    ): void;
    update(callback: BodyResponseCallback<Schema$PlaylistImage>): void;
    update(
      paramsOrCallback?:
        | Params$Resource$Playlistimages$Update
        | BodyResponseCallback<Schema$PlaylistImage>
        | BodyResponseCallback<Readable>,
      optionsOrCallback?:
        | MethodOptions
        | StreamMethodOptions
        | BodyResponseCallback<Schema$PlaylistImage>
        | BodyResponseCallback<Readable>,
      callback?:
        | BodyResponseCallback<Schema$PlaylistImage>
        | BodyResponseCallback<Readable>
    ):
      | void
      | Promise<GaxiosResponseWithHTTP2<Schema$PlaylistImage>>
      | Promise<GaxiosResponseWithHTTP2<Readable>> {
      let params = (paramsOrCallback ||
        {}) as Params$Resource$Playlistimages$Update;
      let options = (optionsOrCallback || {}) as MethodOptions;

      if (typeof paramsOrCallback === 'function') {
        callback = paramsOrCallback;
        params = {} as Params$Resource$Playlistimages$Update;
        options = {};
      }

      if (typeof optionsOrCallback === 'function') {
        callback = optionsOrCallback;
        options = {};
      }

      const rootUrl = options.rootUrl || 'https://youtube.googleapis.com/';
      const parameters = {
        options: Object.assign(
          {
            url: (rootUrl + '/youtube/v3/playlistImages').replace(
              /([^:]\/)\/+/g,
              '$1'
            ),
            method: 'PUT',
            apiVersion: '',
          },
          options
        ),
        params,
        mediaUrl: (rootUrl + '/upload/youtube/v3/playlistImages').replace(
          /([^:]\/)\/+/g,
          '$1'
        ),
        requiredParams: [],
        pathParams: [],
        context: this.context,
      };
      if (callback) {
        createAPIRequest<Schema$PlaylistImage>(
          parameters,
          callback as BodyResponseCallback<unknown>
        );
      } else {
        return createAPIRequest<Schema$PlaylistImage>(parameters);
      }
    }
  }

  export interface Params$Resource$Playlistimages$Delete extends StandardParameters {
    /**
     * Required. Identifies the playlist image to delete, using the `id` property returned by `playlistImages.list` or `playlistImages.insert`.
     */
    id?: string;
    /**
     * Intended exclusively for YouTube content partners and valid only in an [authorized request](https://developers.google.com/youtube/data/guides/authentication). Indicates that the request's authorization credentials identify a YouTube CMS user acting on behalf of the specified content owner, allowing partners that manage multiple channels to authenticate once and access data for linked channels.
     */
    onBehalfOfContentOwner?: string;
  }
  export interface Params$Resource$Playlistimages$Insert extends StandardParameters {
    /**
     * Intended exclusively for YouTube content partners and valid only in an [authorized request](https://developers.google.com/youtube/data/guides/authentication). Indicates that the request's authorization credentials identify a YouTube CMS user acting on behalf of the specified content owner, allowing partners that manage multiple channels to authenticate once and access data for linked channels.
     */
    onBehalfOfContentOwner?: string;
    /**
     * Intended exclusively for YouTube content partners and valid only in an [authorized request](https://developers.google.com/youtube/data/guides/authentication). Specifies the YouTube channel ID of a channel managed by the content owner in `onBehalfOfContentOwner`. This parameter is optional when `onBehalfOfContentOwner` is set, and can only be used together with `onBehalfOfContentOwner`. The authenticating CMS account and the specified channel must both be linked to that content owner.
     */
    onBehalfOfContentOwnerChannel?: string;
    /**
     * Required. Specifies a comma-separated list of one or more `playlistImage` resource properties that the API response includes. The only supported value is `snippet`, which returns `snippet` and its child properties.
     */
    part?: string[];

    /**
     * Request body metadata
     */
    requestBody?: Schema$PlaylistImage;

    /**
     * Media metadata
     */
    media?: {
      /**
       * Media mime-type
       */
      mimeType?: string;

      /**
       * Media body contents
       */
      body?: any;
    };
  }
  export interface Params$Resource$Playlistimages$List extends StandardParameters {
    /**
     * Specifies the maximum number of items returned in the result set. Acceptable values are `0` to `50`, inclusive. The default value is `5`.
     */
    maxResults?: number;
    /**
     * Intended exclusively for YouTube content partners and valid only in an [authorized request](https://developers.google.com/youtube/data/guides/authentication). Indicates that the request's authorization credentials identify a YouTube CMS user acting on behalf of the specified content owner, allowing partners that manage multiple channels to authenticate once and access data for linked channels.
     */
    onBehalfOfContentOwner?: string;
    /**
     * Intended exclusively for YouTube content partners and valid only in an [authorized request](https://developers.google.com/youtube/data/guides/authentication). Specifies the YouTube channel ID of a channel managed by the content owner in `onBehalfOfContentOwner`. This parameter is optional when `onBehalfOfContentOwner` is set, and can only be used together with `onBehalfOfContentOwner`. The authenticating CMS account and the specified channel must both be linked to that content owner.
     */
    onBehalfOfContentOwnerChannel?: string;
    /**
     * The `pageToken` parameter identifies a specific page in the result set that should be returned. In an API response, the `nextPageToken` and `prevPageToken` properties identify other pages that could be retrieved.
     */
    pageToken?: string;
    /**
     * Required. Specifies the unique ID of the playlist whose images to retrieve. Only standard playlists (`PL` prefix) are supported.
     */
    parent?: string;
    /**
     * Required. Specifies a comma-separated list of one or more `playlistImage` resource properties that the API response includes. The only supported value is `snippet`, which returns `snippet` and its child properties.
     */
    part?: string[];
  }
  export interface Params$Resource$Playlistimages$Update extends StandardParameters {
    /**
     * Intended exclusively for YouTube content partners and valid only in an [authorized request](https://developers.google.com/youtube/data/guides/authentication). Indicates that the request's authorization credentials identify a YouTube CMS user acting on behalf of the specified content owner, allowing partners that manage multiple channels to authenticate once and access data for linked channels.
     */
    onBehalfOfContentOwner?: string;
    /**
     * Unsupported on `playlistImages.update`. Passing `part` fails with `400 unexpectedPart`.
     */
    part?: string[];

    /**
     * Request body metadata
     */
    requestBody?: Schema$PlaylistImage;

    /**
     * Media metadata
     */
    media?: {
      /**
       * Media mime-type
       */
      mimeType?: string;

      /**
       * Media body contents
       */
      body?: any;
    };
  }

  export class Resource$Playlistitems {
    context: APIRequestContext;
    constructor(context: APIRequestContext) {
      this.context = context;
    }

    /**
     * Deletes a playlist item. If successful, this method returns an HTTP `204 No Content` response with an empty body. For method-specific error responses, see [playlistItems.delete errors](https://developers.google.com/youtube/data/reference/rest/v3/errors#playlistItems_youtube.playlistItems.delete). For code examples, see [playlistItems.delete code snippets](https://developers.google.com/youtube/data/code_samples/code_snippets?method=playlistItems.delete).
     * @example
     * ```js
     * // Before running the sample:
     * // - Enable the API at:
     * //   https://console.developers.google.com/apis/api/youtube.googleapis.com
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
     * const youtube = google.youtube('v3');
     *
     * async function main() {
     *   const auth = new google.auth.GoogleAuth({
     *     // Scopes can be specified either as an array or as a single, space-delimited string.
     *     scopes: [
     *       'https://www.googleapis.com/auth/youtube',
     *       'https://www.googleapis.com/auth/youtube.force-ssl',
     *       'https://www.googleapis.com/auth/youtubepartner',
     *     ],
     *   });
     *
     *   // Acquire an auth client, and bind it to all future calls
     *   const authClient = await auth.getClient();
     *   google.options({auth: authClient});
     *
     *   // Do the magic
     *   const res = await youtube.playlistItems.delete({
     *     // Required. Identifies the playlist item to delete, using the `id` property from a `playlistItem` resource.
     *     id: 'placeholder-value',
     *     // Intended exclusively for YouTube content partners and valid only in an [authorized request](https://developers.google.com/youtube/data/guides/authentication). Indicates that the request's authorization credentials identify a YouTube CMS user acting on behalf of the specified content owner, allowing partners that manage multiple channels to authenticate once and access data for linked channels. The authenticating CMS account must be [linked to the specified content owner](https://support.google.com/youtube/answer/4524878).
     *     onBehalfOfContentOwner: 'placeholder-value',
     *   });
     *   console.log(res.data);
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
    delete(
      params: Params$Resource$Playlistitems$Delete,
      options: StreamMethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Readable>>;
    delete(
      params?: Params$Resource$Playlistitems$Delete,
      options?: MethodOptions
    ): Promise<GaxiosResponseWithHTTP2<void>>;
    delete(
      params: Params$Resource$Playlistitems$Delete,
      options: StreamMethodOptions | BodyResponseCallback<Readable>,
      callback: BodyResponseCallback<Readable>
    ): void;
    delete(
      params: Params$Resource$Playlistitems$Delete,
      options: MethodOptions | BodyResponseCallback<void>,
      callback: BodyResponseCallback<void>
    ): void;
    delete(
      params: Params$Resource$Playlistitems$Delete,
      callback: BodyResponseCallback<void>
    ): void;
    delete(callback: BodyResponseCallback<void>): void;
    delete(
      paramsOrCallback?:
        | Params$Resource$Playlistitems$Delete
        | BodyResponseCallback<void>
        | BodyResponseCallback<Readable>,
      optionsOrCallback?:
        | MethodOptions
        | StreamMethodOptions
        | BodyResponseCallback<void>
        | BodyResponseCallback<Readable>,
      callback?: BodyResponseCallback<void> | BodyResponseCallback<Readable>
    ):
      | void
      | Promise<GaxiosResponseWithHTTP2<void>>
      | Promise<GaxiosResponseWithHTTP2<Readable>> {
      let params = (paramsOrCallback ||
        {}) as Params$Resource$Playlistitems$Delete;
      let options = (optionsOrCallback || {}) as MethodOptions;

      if (typeof paramsOrCallback === 'function') {
        callback = paramsOrCallback;
        params = {} as Params$Resource$Playlistitems$Delete;
        options = {};
      }

      if (typeof optionsOrCallback === 'function') {
        callback = optionsOrCallback;
        options = {};
      }

      const rootUrl = options.rootUrl || 'https://youtube.googleapis.com/';
      const parameters = {
        options: Object.assign(
          {
            url: (rootUrl + '/youtube/v3/playlistItems').replace(
              /([^:]\/)\/+/g,
              '$1'
            ),
            method: 'DELETE',
            apiVersion: '',
          },
          options
        ),
        params,
        requiredParams: ['id'],
        pathParams: [],
        context: this.context,
      };
      if (callback) {
        createAPIRequest<void>(
          parameters,
          callback as BodyResponseCallback<unknown>
        );
      } else {
        return createAPIRequest<void>(parameters);
      }
    }

    /**
     * Adds a resource to a playlist. In the `PlaylistItem` request body, specify values for `snippet.playlistId` and `snippet.resourceId` (with `kind` set to `youtube#video` and `videoId` set to the video ID). You can optionally set `snippet.position` if the playlist uses manual sorting. All other request body fields (including `contentDetails.note`, `contentDetails.startAt`, and `contentDetails.endAt`) are ignored; call `playlistItems.update` after inserting to set `contentDetails.note`. For method-specific error responses, see [playlistItems.insert errors](https://developers.google.com/youtube/data/reference/rest/v3/errors#playlistItems_youtube.playlistItems.insert). For code examples, see [playlistItems.insert code snippets](https://developers.google.com/youtube/data/code_samples/code_snippets?method=playlistItems.insert).
     * @example
     * ```js
     * // Before running the sample:
     * // - Enable the API at:
     * //   https://console.developers.google.com/apis/api/youtube.googleapis.com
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
     * const youtube = google.youtube('v3');
     *
     * async function main() {
     *   const auth = new google.auth.GoogleAuth({
     *     // Scopes can be specified either as an array or as a single, space-delimited string.
     *     scopes: [
     *       'https://www.googleapis.com/auth/youtube',
     *       'https://www.googleapis.com/auth/youtube.force-ssl',
     *       'https://www.googleapis.com/auth/youtubepartner',
     *     ],
     *   });
     *
     *   // Acquire an auth client, and bind it to all future calls
     *   const authClient = await auth.getClient();
     *   google.options({auth: authClient});
     *
     *   // Do the magic
     *   const res = await youtube.playlistItems.insert({
     *     // Intended exclusively for YouTube content partners and valid only in an [authorized request](https://developers.google.com/youtube/data/guides/authentication). Indicates that the request's authorization credentials identify a YouTube CMS user acting on behalf of the specified content owner, allowing partners that manage multiple channels to authenticate once and access data for linked channels. The authenticating CMS account must be [linked to the specified content owner](https://support.google.com/youtube/answer/4524878).
     *     onBehalfOfContentOwner: 'placeholder-value',
     *     // Required. Identifies both the properties that the write operation sets and the properties that the API response includes. Valid values are `contentDetails`, `id`, `snippet`, and `status`. The value must include `snippet`, and any part populated in the request body (other than `id`) must also be listed in `part`.
     *     part: 'placeholder-value',
     *
     *     // Request body metadata
     *     requestBody: {
     *       // request body parameters
     *       // {
     *       //   "contentDetails": {},
     *       //   "etag": "my_etag",
     *       //   "id": "my_id",
     *       //   "kind": "my_kind",
     *       //   "snippet": {},
     *       //   "status": {}
     *       // }
     *     },
     *   });
     *   console.log(res.data);
     *
     *   // Example response
     *   // {
     *   //   "contentDetails": {},
     *   //   "etag": "my_etag",
     *   //   "id": "my_id",
     *   //   "kind": "my_kind",
     *   //   "snippet": {},
     *   //   "status": {}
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
    insert(
      params: Params$Resource$Playlistitems$Insert,
      options: StreamMethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Readable>>;
    insert(
      params?: Params$Resource$Playlistitems$Insert,
      options?: MethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Schema$PlaylistItem>>;
    insert(
      params: Params$Resource$Playlistitems$Insert,
      options: StreamMethodOptions | BodyResponseCallback<Readable>,
      callback: BodyResponseCallback<Readable>
    ): void;
    insert(
      params: Params$Resource$Playlistitems$Insert,
      options: MethodOptions | BodyResponseCallback<Schema$PlaylistItem>,
      callback: BodyResponseCallback<Schema$PlaylistItem>
    ): void;
    insert(
      params: Params$Resource$Playlistitems$Insert,
      callback: BodyResponseCallback<Schema$PlaylistItem>
    ): void;
    insert(callback: BodyResponseCallback<Schema$PlaylistItem>): void;
    insert(
      paramsOrCallback?:
        | Params$Resource$Playlistitems$Insert
        | BodyResponseCallback<Schema$PlaylistItem>
        | BodyResponseCallback<Readable>,
      optionsOrCallback?:
        | MethodOptions
        | StreamMethodOptions
        | BodyResponseCallback<Schema$PlaylistItem>
        | BodyResponseCallback<Readable>,
      callback?:
        | BodyResponseCallback<Schema$PlaylistItem>
        | BodyResponseCallback<Readable>
    ):
      | void
      | Promise<GaxiosResponseWithHTTP2<Schema$PlaylistItem>>
      | Promise<GaxiosResponseWithHTTP2<Readable>> {
      let params = (paramsOrCallback ||
        {}) as Params$Resource$Playlistitems$Insert;
      let options = (optionsOrCallback || {}) as MethodOptions;

      if (typeof paramsOrCallback === 'function') {
        callback = paramsOrCallback;
        params = {} as Params$Resource$Playlistitems$Insert;
        options = {};
      }

      if (typeof optionsOrCallback === 'function') {
        callback = optionsOrCallback;
        options = {};
      }

      const rootUrl = options.rootUrl || 'https://youtube.googleapis.com/';
      const parameters = {
        options: Object.assign(
          {
            url: (rootUrl + '/youtube/v3/playlistItems').replace(
              /([^:]\/)\/+/g,
              '$1'
            ),
            method: 'POST',
            apiVersion: '',
          },
          options
        ),
        params,
        requiredParams: ['part'],
        pathParams: [],
        context: this.context,
      };
      if (callback) {
        createAPIRequest<Schema$PlaylistItem>(
          parameters,
          callback as BodyResponseCallback<unknown>
        );
      } else {
        return createAPIRequest<Schema$PlaylistItem>(parameters);
      }
    }

    /**
     * Returns a collection of playlist items that match the API request parameters. You can retrieve all of the playlist items in a specified playlist or retrieve one or more playlist items by their unique IDs. Retrieving items in a public or unlisted playlist doesn't require OAuth 2.0 authorization. Retrieving items in a private playlist or using `onBehalfOfContentOwner` requires authorization. For method-specific error responses, see [playlistItems.list errors](https://developers.google.com/youtube/data/reference/rest/v3/errors#playlistItems_youtube.playlistItems.list). For code examples, see [playlistItems.list code snippets](https://developers.google.com/youtube/data/code_samples/code_snippets?method=playlistItems.list).
     * @example
     * ```js
     * // Before running the sample:
     * // - Enable the API at:
     * //   https://console.developers.google.com/apis/api/youtube.googleapis.com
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
     * const youtube = google.youtube('v3');
     *
     * async function main() {
     *   const auth = new google.auth.GoogleAuth({
     *     // Scopes can be specified either as an array or as a single, space-delimited string.
     *     scopes: [
     *       'https://www.googleapis.com/auth/youtube',
     *       'https://www.googleapis.com/auth/youtube.force-ssl',
     *       'https://www.googleapis.com/auth/youtube.readonly',
     *       'https://www.googleapis.com/auth/youtubepartner',
     *     ],
     *   });
     *
     *   // Acquire an auth client, and bind it to all future calls
     *   const authClient = await auth.getClient();
     *   google.options({auth: authClient});
     *
     *   // Do the magic
     *   const res = await youtube.playlistItems.list({
     *     // Specifies a comma-separated list of one or more unique playlist item IDs (up to 50 IDs). Specify exactly one filter parameter (`id` or `playlistId`). When `id` is specified, `maxResults`, `pageToken`, and `videoId` are ignored and all matching items are returned in a single page.
     *     id: 'placeholder-value',
     *     // Specifies the maximum number of items returned in the result set. Acceptable values are `0` to `50`, inclusive. The default value is `5`. Applies only when `playlistId` is specified; ignored when `id` is specified.
     *     maxResults: 'placeholder-value',
     *     // Intended exclusively for YouTube content partners and valid only in an [authorized request](https://developers.google.com/youtube/data/guides/authentication). Indicates that the request's authorization credentials identify a YouTube CMS user acting on behalf of the specified content owner, allowing partners that manage multiple channels to authenticate once and access data for linked channels. The authenticating CMS account must be [linked to the specified content owner](https://support.google.com/youtube/answer/4524878).
     *     onBehalfOfContentOwner: 'placeholder-value',
     *     // Identifies a specific page in the result set to return. In an API response, the `nextPageToken` and `prevPageToken` properties identify other pages that can be retrieved. Applies only when `playlistId` is specified; ignored when `id` is specified.
     *     pageToken: 'placeholder-value',
     *     // Required. Specifies a comma-separated list of one or more `playlistItem` resource properties that the API response includes. If the parameter identifies a property that contains child properties, the child properties are included in the response. For example, in a `playlistItem` resource, the `snippet` property contains fields such as `title`, `description`, `position`, and `resourceId`. Setting `part=snippet` returns all of those properties. Valid values are `contentDetails`, `id`, `snippet`, and `status`.
     *     part: 'placeholder-value',
     *     // Specifies the unique ID of the playlist for which you want to retrieve playlist items. Specify exactly one filter parameter (`id` or `playlistId`). Unsupported playlist types (such as watch history or watch later) return an empty list.
     *     playlistId: 'placeholder-value',
     *     // Specifies that the request returns only playlist items that contain the specified video. Applies only when `playlistId` is specified; ignored when `id` is specified.
     *     videoId: 'placeholder-value',
     *   });
     *   console.log(res.data);
     *
     *   // Example response
     *   // {
     *   //   "etag": "my_etag",
     *   //   "eventId": "my_eventId",
     *   //   "items": [],
     *   //   "kind": "my_kind",
     *   //   "nextPageToken": "my_nextPageToken",
     *   //   "pageInfo": {},
     *   //   "prevPageToken": "my_prevPageToken",
     *   //   "tokenPagination": {},
     *   //   "visitorId": "my_visitorId"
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
      params: Params$Resource$Playlistitems$List,
      options: StreamMethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Readable>>;
    list(
      params?: Params$Resource$Playlistitems$List,
      options?: MethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Schema$PlaylistItemListResponse>>;
    list(
      params: Params$Resource$Playlistitems$List,
      options: StreamMethodOptions | BodyResponseCallback<Readable>,
      callback: BodyResponseCallback<Readable>
    ): void;
    list(
      params: Params$Resource$Playlistitems$List,
      options:
        MethodOptions | BodyResponseCallback<Schema$PlaylistItemListResponse>,
      callback: BodyResponseCallback<Schema$PlaylistItemListResponse>
    ): void;
    list(
      params: Params$Resource$Playlistitems$List,
      callback: BodyResponseCallback<Schema$PlaylistItemListResponse>
    ): void;
    list(callback: BodyResponseCallback<Schema$PlaylistItemListResponse>): void;
    list(
      paramsOrCallback?:
        | Params$Resource$Playlistitems$List
        | BodyResponseCallback<Schema$PlaylistItemListResponse>
        | BodyResponseCallback<Readable>,
      optionsOrCallback?:
        | MethodOptions
        | StreamMethodOptions
        | BodyResponseCallback<Schema$PlaylistItemListResponse>
        | BodyResponseCallback<Readable>,
      callback?:
        | BodyResponseCallback<Schema$PlaylistItemListResponse>
        | BodyResponseCallback<Readable>
    ):
      | void
      | Promise<GaxiosResponseWithHTTP2<Schema$PlaylistItemListResponse>>
      | Promise<GaxiosResponseWithHTTP2<Readable>> {
      let params = (paramsOrCallback ||
        {}) as Params$Resource$Playlistitems$List;
      let options = (optionsOrCallback || {}) as MethodOptions;

      if (typeof paramsOrCallback === 'function') {
        callback = paramsOrCallback;
        params = {} as Params$Resource$Playlistitems$List;
        options = {};
      }

      if (typeof optionsOrCallback === 'function') {
        callback = optionsOrCallback;
        options = {};
      }

      const rootUrl = options.rootUrl || 'https://youtube.googleapis.com/';
      const parameters = {
        options: Object.assign(
          {
            url: (rootUrl + '/youtube/v3/playlistItems').replace(
              /([^:]\/)\/+/g,
              '$1'
            ),
            method: 'GET',
            apiVersion: '',
          },
          options
        ),
        params,
        requiredParams: ['part'],
        pathParams: [],
        context: this.context,
      };
      if (callback) {
        createAPIRequest<Schema$PlaylistItemListResponse>(
          parameters,
          callback as BodyResponseCallback<unknown>
        );
      } else {
        return createAPIRequest<Schema$PlaylistItemListResponse>(parameters);
      }
    }

    /**
     * Modifies a playlist item. For example, you can update the item's position in the playlist or its `contentDetails.note`. In the `PlaylistItem` request body, specify values for `id`, `snippet.playlistId`, and `snippet.resourceId` (with `kind` set to `youtube#video` and `videoId` set to the video ID). You can set `snippet.position` (for manually sorted playlists) and `contentDetails.note` (up to 280 characters, when `contentDetails` is included in `part`). If the playlist uses manual sorting and the request omits `snippet.position`, the item moves to position `0`. If `part` includes `contentDetails` and the request omits `contentDetails.note`, any existing note is cleared. All other request body fields (including deprecated `contentDetails.startAt` and `contentDetails.endAt`) are ignored. For method-specific error responses, see [playlistItems.update errors](https://developers.google.com/youtube/data/reference/rest/v3/errors#playlistItems_youtube.playlistItems.update). For code examples, see [playlistItems.update code snippets](https://developers.google.com/youtube/data/code_samples/code_snippets?method=playlistItems.update).
     * @example
     * ```js
     * // Before running the sample:
     * // - Enable the API at:
     * //   https://console.developers.google.com/apis/api/youtube.googleapis.com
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
     * const youtube = google.youtube('v3');
     *
     * async function main() {
     *   const auth = new google.auth.GoogleAuth({
     *     // Scopes can be specified either as an array or as a single, space-delimited string.
     *     scopes: [
     *       'https://www.googleapis.com/auth/youtube',
     *       'https://www.googleapis.com/auth/youtube.force-ssl',
     *       'https://www.googleapis.com/auth/youtubepartner',
     *     ],
     *   });
     *
     *   // Acquire an auth client, and bind it to all future calls
     *   const authClient = await auth.getClient();
     *   google.options({auth: authClient});
     *
     *   // Do the magic
     *   const res = await youtube.playlistItems.update({
     *     // Intended exclusively for YouTube content partners and valid only in an [authorized request](https://developers.google.com/youtube/data/guides/authentication). Indicates that the request's authorization credentials identify a YouTube CMS user acting on behalf of the specified content owner, allowing partners that manage multiple channels to authenticate once and access data for linked channels. The authenticating CMS account must be [linked to the specified content owner](https://support.google.com/youtube/answer/4524878).
     *     onBehalfOfContentOwner: 'placeholder-value',
     *     // Required. Identifies both the properties that the write operation sets and the properties that the API response includes. Valid values are `contentDetails`, `id`, `snippet`, and `status`. The value must include `snippet`, and any part populated in the request body (other than `id`) must also be listed in `part`. Updating a part overwrites mutable properties in that part. For example, if `part` includes `contentDetails`, `contentDetails.note` is updated to the value in the request body or cleared if omitted. On a manually sorted playlist, omitting `snippet.position` moves the item to position `0`.
     *     part: 'placeholder-value',
     *
     *     // Request body metadata
     *     requestBody: {
     *       // request body parameters
     *       // {
     *       //   "contentDetails": {},
     *       //   "etag": "my_etag",
     *       //   "id": "my_id",
     *       //   "kind": "my_kind",
     *       //   "snippet": {},
     *       //   "status": {}
     *       // }
     *     },
     *   });
     *   console.log(res.data);
     *
     *   // Example response
     *   // {
     *   //   "contentDetails": {},
     *   //   "etag": "my_etag",
     *   //   "id": "my_id",
     *   //   "kind": "my_kind",
     *   //   "snippet": {},
     *   //   "status": {}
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
    update(
      params: Params$Resource$Playlistitems$Update,
      options: StreamMethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Readable>>;
    update(
      params?: Params$Resource$Playlistitems$Update,
      options?: MethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Schema$PlaylistItem>>;
    update(
      params: Params$Resource$Playlistitems$Update,
      options: StreamMethodOptions | BodyResponseCallback<Readable>,
      callback: BodyResponseCallback<Readable>
    ): void;
    update(
      params: Params$Resource$Playlistitems$Update,
      options: MethodOptions | BodyResponseCallback<Schema$PlaylistItem>,
      callback: BodyResponseCallback<Schema$PlaylistItem>
    ): void;
    update(
      params: Params$Resource$Playlistitems$Update,
      callback: BodyResponseCallback<Schema$PlaylistItem>
    ): void;
    update(callback: BodyResponseCallback<Schema$PlaylistItem>): void;
    update(
      paramsOrCallback?:
        | Params$Resource$Playlistitems$Update
        | BodyResponseCallback<Schema$PlaylistItem>
        | BodyResponseCallback<Readable>,
      optionsOrCallback?:
        | MethodOptions
        | StreamMethodOptions
        | BodyResponseCallback<Schema$PlaylistItem>
        | BodyResponseCallback<Readable>,
      callback?:
        | BodyResponseCallback<Schema$PlaylistItem>
        | BodyResponseCallback<Readable>
    ):
      | void
      | Promise<GaxiosResponseWithHTTP2<Schema$PlaylistItem>>
      | Promise<GaxiosResponseWithHTTP2<Readable>> {
      let params = (paramsOrCallback ||
        {}) as Params$Resource$Playlistitems$Update;
      let options = (optionsOrCallback || {}) as MethodOptions;

      if (typeof paramsOrCallback === 'function') {
        callback = paramsOrCallback;
        params = {} as Params$Resource$Playlistitems$Update;
        options = {};
      }

      if (typeof optionsOrCallback === 'function') {
        callback = optionsOrCallback;
        options = {};
      }

      const rootUrl = options.rootUrl || 'https://youtube.googleapis.com/';
      const parameters = {
        options: Object.assign(
          {
            url: (rootUrl + '/youtube/v3/playlistItems').replace(
              /([^:]\/)\/+/g,
              '$1'
            ),
            method: 'PUT',
            apiVersion: '',
          },
          options
        ),
        params,
        requiredParams: ['part'],
        pathParams: [],
        context: this.context,
      };
      if (callback) {
        createAPIRequest<Schema$PlaylistItem>(
          parameters,
          callback as BodyResponseCallback<unknown>
        );
      } else {
        return createAPIRequest<Schema$PlaylistItem>(parameters);
      }
    }
  }

  export interface Params$Resource$Playlistitems$Delete extends StandardParameters {
    /**
     * Required. Identifies the playlist item to delete, using the `id` property from a `playlistItem` resource.
     */
    id?: string;
    /**
     * Intended exclusively for YouTube content partners and valid only in an [authorized request](https://developers.google.com/youtube/data/guides/authentication). Indicates that the request's authorization credentials identify a YouTube CMS user acting on behalf of the specified content owner, allowing partners that manage multiple channels to authenticate once and access data for linked channels. The authenticating CMS account must be [linked to the specified content owner](https://support.google.com/youtube/answer/4524878).
     */
    onBehalfOfContentOwner?: string;
  }
  export interface Params$Resource$Playlistitems$Insert extends StandardParameters {
    /**
     * Intended exclusively for YouTube content partners and valid only in an [authorized request](https://developers.google.com/youtube/data/guides/authentication). Indicates that the request's authorization credentials identify a YouTube CMS user acting on behalf of the specified content owner, allowing partners that manage multiple channels to authenticate once and access data for linked channels. The authenticating CMS account must be [linked to the specified content owner](https://support.google.com/youtube/answer/4524878).
     */
    onBehalfOfContentOwner?: string;
    /**
     * Required. Identifies both the properties that the write operation sets and the properties that the API response includes. Valid values are `contentDetails`, `id`, `snippet`, and `status`. The value must include `snippet`, and any part populated in the request body (other than `id`) must also be listed in `part`.
     */
    part?: string[];

    /**
     * Request body metadata
     */
    requestBody?: Schema$PlaylistItem;
  }
  export interface Params$Resource$Playlistitems$List extends StandardParameters {
    /**
     * Specifies a comma-separated list of one or more unique playlist item IDs (up to 50 IDs). Specify exactly one filter parameter (`id` or `playlistId`). When `id` is specified, `maxResults`, `pageToken`, and `videoId` are ignored and all matching items are returned in a single page.
     */
    id?: string[];
    /**
     * Specifies the maximum number of items returned in the result set. Acceptable values are `0` to `50`, inclusive. The default value is `5`. Applies only when `playlistId` is specified; ignored when `id` is specified.
     */
    maxResults?: number;
    /**
     * Intended exclusively for YouTube content partners and valid only in an [authorized request](https://developers.google.com/youtube/data/guides/authentication). Indicates that the request's authorization credentials identify a YouTube CMS user acting on behalf of the specified content owner, allowing partners that manage multiple channels to authenticate once and access data for linked channels. The authenticating CMS account must be [linked to the specified content owner](https://support.google.com/youtube/answer/4524878).
     */
    onBehalfOfContentOwner?: string;
    /**
     * Identifies a specific page in the result set to return. In an API response, the `nextPageToken` and `prevPageToken` properties identify other pages that can be retrieved. Applies only when `playlistId` is specified; ignored when `id` is specified.
     */
    pageToken?: string;
    /**
     * Required. Specifies a comma-separated list of one or more `playlistItem` resource properties that the API response includes. If the parameter identifies a property that contains child properties, the child properties are included in the response. For example, in a `playlistItem` resource, the `snippet` property contains fields such as `title`, `description`, `position`, and `resourceId`. Setting `part=snippet` returns all of those properties. Valid values are `contentDetails`, `id`, `snippet`, and `status`.
     */
    part?: string[];
    /**
     * Specifies the unique ID of the playlist for which you want to retrieve playlist items. Specify exactly one filter parameter (`id` or `playlistId`). Unsupported playlist types (such as watch history or watch later) return an empty list.
     */
    playlistId?: string;
    /**
     * Specifies that the request returns only playlist items that contain the specified video. Applies only when `playlistId` is specified; ignored when `id` is specified.
     */
    videoId?: string;
  }
  export interface Params$Resource$Playlistitems$Update extends StandardParameters {
    /**
     * Intended exclusively for YouTube content partners and valid only in an [authorized request](https://developers.google.com/youtube/data/guides/authentication). Indicates that the request's authorization credentials identify a YouTube CMS user acting on behalf of the specified content owner, allowing partners that manage multiple channels to authenticate once and access data for linked channels. The authenticating CMS account must be [linked to the specified content owner](https://support.google.com/youtube/answer/4524878).
     */
    onBehalfOfContentOwner?: string;
    /**
     * Required. Identifies both the properties that the write operation sets and the properties that the API response includes. Valid values are `contentDetails`, `id`, `snippet`, and `status`. The value must include `snippet`, and any part populated in the request body (other than `id`) must also be listed in `part`. Updating a part overwrites mutable properties in that part. For example, if `part` includes `contentDetails`, `contentDetails.note` is updated to the value in the request body or cleared if omitted. On a manually sorted playlist, omitting `snippet.position` moves the item to position `0`.
     */
    part?: string[];

    /**
     * Request body metadata
     */
    requestBody?: Schema$PlaylistItem;
  }

  export class Resource$Playlists {
    context: APIRequestContext;
    constructor(context: APIRequestContext) {
      this.context = context;
    }

    /**
     * Deletes a playlist. If successful, this method returns an HTTP `204 No Content` response with an empty body. Only standard user playlists (`PL` prefix) can be deleted; other playlist types fail with `400 playlistOperationUnsupported`. For method-specific error responses, see [playlists.delete errors](https://developers.google.com/youtube/data/reference/rest/v3/errors#playlists_youtube.playlists.delete). For code examples, see [playlists.delete code snippets](https://developers.google.com/youtube/data/code_samples/code_snippets?method=playlists.delete).
     * @example
     * ```js
     * // Before running the sample:
     * // - Enable the API at:
     * //   https://console.developers.google.com/apis/api/youtube.googleapis.com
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
     * const youtube = google.youtube('v3');
     *
     * async function main() {
     *   const auth = new google.auth.GoogleAuth({
     *     // Scopes can be specified either as an array or as a single, space-delimited string.
     *     scopes: [
     *       'https://www.googleapis.com/auth/youtube',
     *       'https://www.googleapis.com/auth/youtube.force-ssl',
     *       'https://www.googleapis.com/auth/youtubepartner',
     *     ],
     *   });
     *
     *   // Acquire an auth client, and bind it to all future calls
     *   const authClient = await auth.getClient();
     *   google.options({auth: authClient});
     *
     *   // Do the magic
     *   const res = await youtube.playlists.delete({
     *     // Required. Specifies the YouTube playlist ID of the playlist to delete, using the `id` property from a `playlist` resource.
     *     id: 'placeholder-value',
     *     // Intended exclusively for YouTube content partners and valid only in an [authorized request](https://developers.google.com/youtube/data/guides/authentication). Indicates that the request's authorization credentials identify a YouTube CMS user acting on behalf of the specified content owner, allowing partners that manage multiple channels to authenticate once and manage playlists for linked channels.
     *     onBehalfOfContentOwner: 'placeholder-value',
     *   });
     *   console.log(res.data);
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
    delete(
      params: Params$Resource$Playlists$Delete,
      options: StreamMethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Readable>>;
    delete(
      params?: Params$Resource$Playlists$Delete,
      options?: MethodOptions
    ): Promise<GaxiosResponseWithHTTP2<void>>;
    delete(
      params: Params$Resource$Playlists$Delete,
      options: StreamMethodOptions | BodyResponseCallback<Readable>,
      callback: BodyResponseCallback<Readable>
    ): void;
    delete(
      params: Params$Resource$Playlists$Delete,
      options: MethodOptions | BodyResponseCallback<void>,
      callback: BodyResponseCallback<void>
    ): void;
    delete(
      params: Params$Resource$Playlists$Delete,
      callback: BodyResponseCallback<void>
    ): void;
    delete(callback: BodyResponseCallback<void>): void;
    delete(
      paramsOrCallback?:
        | Params$Resource$Playlists$Delete
        | BodyResponseCallback<void>
        | BodyResponseCallback<Readable>,
      optionsOrCallback?:
        | MethodOptions
        | StreamMethodOptions
        | BodyResponseCallback<void>
        | BodyResponseCallback<Readable>,
      callback?: BodyResponseCallback<void> | BodyResponseCallback<Readable>
    ):
      | void
      | Promise<GaxiosResponseWithHTTP2<void>>
      | Promise<GaxiosResponseWithHTTP2<Readable>> {
      let params = (paramsOrCallback || {}) as Params$Resource$Playlists$Delete;
      let options = (optionsOrCallback || {}) as MethodOptions;

      if (typeof paramsOrCallback === 'function') {
        callback = paramsOrCallback;
        params = {} as Params$Resource$Playlists$Delete;
        options = {};
      }

      if (typeof optionsOrCallback === 'function') {
        callback = optionsOrCallback;
        options = {};
      }

      const rootUrl = options.rootUrl || 'https://youtube.googleapis.com/';
      const parameters = {
        options: Object.assign(
          {
            url: (rootUrl + '/youtube/v3/playlists').replace(
              /([^:]\/)\/+/g,
              '$1'
            ),
            method: 'DELETE',
            apiVersion: '',
          },
          options
        ),
        params,
        requiredParams: ['id'],
        pathParams: [],
        context: this.context,
      };
      if (callback) {
        createAPIRequest<void>(
          parameters,
          callback as BodyResponseCallback<unknown>
        );
      } else {
        return createAPIRequest<void>(parameters);
      }
    }

    /**
     * Creates a playlist. In the `Playlist` request body, specify `snippet.title` (required). You can also set `snippet.description`, `snippet.defaultLanguage`, `status.privacyStatus` (defaults to `private` when omitted), and `localizations` (requires `snippet.defaultLanguage` and `localizations` in `part`). Every resource part included in the request body must also be listed in the `part` parameter. You can't set `status.podcastStatus` when creating a playlist; use [`playlists.update`](https://developers.google.com/youtube/data/reference/rest/v3/playlists/update) after uploading a square playlist image. For method-specific error responses, see [playlists.insert errors](https://developers.google.com/youtube/data/reference/rest/v3/errors#playlists_youtube.playlists.insert). For code examples, see [playlists.insert code snippets](https://developers.google.com/youtube/data/code_samples/code_snippets?method=playlists.insert).
     * @example
     * ```js
     * // Before running the sample:
     * // - Enable the API at:
     * //   https://console.developers.google.com/apis/api/youtube.googleapis.com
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
     * const youtube = google.youtube('v3');
     *
     * async function main() {
     *   const auth = new google.auth.GoogleAuth({
     *     // Scopes can be specified either as an array or as a single, space-delimited string.
     *     scopes: [
     *       'https://www.googleapis.com/auth/youtube',
     *       'https://www.googleapis.com/auth/youtube.force-ssl',
     *       'https://www.googleapis.com/auth/youtubepartner',
     *     ],
     *   });
     *
     *   // Acquire an auth client, and bind it to all future calls
     *   const authClient = await auth.getClient();
     *   google.options({auth: authClient});
     *
     *   // Do the magic
     *   const res = await youtube.playlists.insert({
     *     // Intended exclusively for YouTube content partners and valid only in an [authorized request](https://developers.google.com/youtube/data/guides/authentication). Indicates that the request's authorization credentials identify a YouTube CMS user acting on behalf of the specified content owner, allowing partners that manage multiple channels to authenticate once and act on behalf of linked channels. You must also specify `onBehalfOfContentOwnerChannel` when using this parameter.
     *     onBehalfOfContentOwner: 'placeholder-value',
     *     // Intended exclusively for YouTube content partners and valid only in an [authorized request](https://developers.google.com/youtube/data/guides/authentication). Specifies the YouTube channel ID of the channel for which the playlist is being created. This parameter is required when `onBehalfOfContentOwner` is specified, and can only be used together with it. Both the authenticating CMS account and the specified channel must be linked to the content owner identified by `onBehalfOfContentOwner`.
     *     onBehalfOfContentOwnerChannel: 'placeholder-value',
     *     // Required. Identifies the `playlist` resource properties that the write operation sets as well as the properties that the API response includes. Valid values are `contentDetails`, `id`, `localizations`, `player`, `snippet`, and `status`. You must include `snippet` and any other writable part (`status` or `localizations`) provided in the request body.
     *     part: 'placeholder-value',
     *
     *     // Request body metadata
     *     requestBody: {
     *       // request body parameters
     *       // {
     *       //   "contentDetails": {},
     *       //   "etag": "my_etag",
     *       //   "id": "my_id",
     *       //   "kind": "my_kind",
     *       //   "localizations": {},
     *       //   "player": {},
     *       //   "snippet": {},
     *       //   "status": {}
     *       // }
     *     },
     *   });
     *   console.log(res.data);
     *
     *   // Example response
     *   // {
     *   //   "contentDetails": {},
     *   //   "etag": "my_etag",
     *   //   "id": "my_id",
     *   //   "kind": "my_kind",
     *   //   "localizations": {},
     *   //   "player": {},
     *   //   "snippet": {},
     *   //   "status": {}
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
    insert(
      params: Params$Resource$Playlists$Insert,
      options: StreamMethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Readable>>;
    insert(
      params?: Params$Resource$Playlists$Insert,
      options?: MethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Schema$Playlist>>;
    insert(
      params: Params$Resource$Playlists$Insert,
      options: StreamMethodOptions | BodyResponseCallback<Readable>,
      callback: BodyResponseCallback<Readable>
    ): void;
    insert(
      params: Params$Resource$Playlists$Insert,
      options: MethodOptions | BodyResponseCallback<Schema$Playlist>,
      callback: BodyResponseCallback<Schema$Playlist>
    ): void;
    insert(
      params: Params$Resource$Playlists$Insert,
      callback: BodyResponseCallback<Schema$Playlist>
    ): void;
    insert(callback: BodyResponseCallback<Schema$Playlist>): void;
    insert(
      paramsOrCallback?:
        | Params$Resource$Playlists$Insert
        | BodyResponseCallback<Schema$Playlist>
        | BodyResponseCallback<Readable>,
      optionsOrCallback?:
        | MethodOptions
        | StreamMethodOptions
        | BodyResponseCallback<Schema$Playlist>
        | BodyResponseCallback<Readable>,
      callback?:
        BodyResponseCallback<Schema$Playlist> | BodyResponseCallback<Readable>
    ):
      | void
      | Promise<GaxiosResponseWithHTTP2<Schema$Playlist>>
      | Promise<GaxiosResponseWithHTTP2<Readable>> {
      let params = (paramsOrCallback || {}) as Params$Resource$Playlists$Insert;
      let options = (optionsOrCallback || {}) as MethodOptions;

      if (typeof paramsOrCallback === 'function') {
        callback = paramsOrCallback;
        params = {} as Params$Resource$Playlists$Insert;
        options = {};
      }

      if (typeof optionsOrCallback === 'function') {
        callback = optionsOrCallback;
        options = {};
      }

      const rootUrl = options.rootUrl || 'https://youtube.googleapis.com/';
      const parameters = {
        options: Object.assign(
          {
            url: (rootUrl + '/youtube/v3/playlists').replace(
              /([^:]\/)\/+/g,
              '$1'
            ),
            method: 'POST',
            apiVersion: '',
          },
          options
        ),
        params,
        requiredParams: ['part'],
        pathParams: [],
        context: this.context,
      };
      if (callback) {
        createAPIRequest<Schema$Playlist>(
          parameters,
          callback as BodyResponseCallback<unknown>
        );
      } else {
        return createAPIRequest<Schema$Playlist>(parameters);
      }
    }

    /**
     * Returns a collection of playlists that match the API request parameters. For example, you can retrieve all playlists that the authenticated user owns, or retrieve one or more playlists by their unique IDs. Unauthenticated requests (using an API key) can retrieve public playlists using `channelId`, or public and unlisted playlists using `id`. Retrieving private playlists, listing unlisted playlists using `channelId`, using `mine=true`, or specifying `onBehalfOfContentOwner` requires OAuth 2.0 authorization. For method-specific error responses, see [playlists.list errors](https://developers.google.com/youtube/data/reference/rest/v3/errors#playlists_youtube.playlists.list). For code examples, see [playlists.list code snippets](https://developers.google.com/youtube/data/code_samples/code_snippets?method=playlists.list).
     * @example
     * ```js
     * // Before running the sample:
     * // - Enable the API at:
     * //   https://console.developers.google.com/apis/api/youtube.googleapis.com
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
     * const youtube = google.youtube('v3');
     *
     * async function main() {
     *   const auth = new google.auth.GoogleAuth({
     *     // Scopes can be specified either as an array or as a single, space-delimited string.
     *     scopes: [
     *       'https://www.googleapis.com/auth/youtube',
     *       'https://www.googleapis.com/auth/youtube.force-ssl',
     *       'https://www.googleapis.com/auth/youtube.readonly',
     *       'https://www.googleapis.com/auth/youtubepartner',
     *     ],
     *   });
     *
     *   // Acquire an auth client, and bind it to all future calls
     *   const authClient = await auth.getClient();
     *   google.options({auth: authClient});
     *
     *   // Do the magic
     *   const res = await youtube.playlists.list({
     *     // Specifies a YouTube channel ID to return that channel's playlists. Specify exactly one filter parameter (`channelId`, `id`, or `mine`). Unauthenticated requests return public playlists; authenticated requests by the channel owner or an authorized content owner also return private and unlisted playlists.
     *     channelId: 'placeholder-value',
     *     // Instructs the API to retrieve localized resource metadata for a specific [application language that YouTube supports](https://developers.google.com/youtube/data/reference/rest/v3/i18nLanguages). The value must be a language code returned by [`i18nLanguages.list`](https://developers.google.com/youtube/data/reference/rest/v3/i18nLanguages/list). When localized details are available in that language, `snippet.localized` contains the localized values; otherwise, `snippet.localized` contains details in the playlist's default language.
     *     hl: 'placeholder-value',
     *     // Specifies a comma-separated list of up to 50 YouTube playlist IDs for the resources to retrieve. Specify exactly one filter parameter (`channelId`, `id`, or `mine`). Unreadable or unsupported playlist IDs are omitted from the response.
     *     id: 'placeholder-value',
     *     // Specifies the maximum number of items returned in the result set. Acceptable values are `0` to `50`, inclusive. The default value is `5`. Setting `0` returns an empty result set. When filtering by `id`, non-zero values are still validated and populate pagination metadata (`pageInfo.resultsPerPage` and page tokens), but do not limit the returned `items`.
     *     maxResults: 'placeholder-value',
     *     // Set this parameter's value to `true` to return only playlists owned by the authenticated user. Requires OAuth 2.0 authorization, and setting `false` returns an error. Specify exactly one filter parameter (`channelId`, `id`, or `mine`).
     *     mine: 'placeholder-value',
     *     // Intended exclusively for YouTube content partners and valid only in an [authorized request](https://developers.google.com/youtube/data/guides/authentication). Indicates that the request's authorization credentials identify a YouTube CMS user acting on behalf of the specified content owner, allowing partners that manage multiple channels to authenticate once and access data for linked channels. When combining this parameter with `mine=true`, you must also specify `onBehalfOfContentOwnerChannel`.
     *     onBehalfOfContentOwner: 'placeholder-value',
     *     // Intended exclusively for YouTube content partners and valid only in an [authorized request](https://developers.google.com/youtube/data/guides/authentication). Specifies the YouTube channel ID of the managed channel whose playlists are being retrieved. This parameter can only be used together with `onBehalfOfContentOwner`, and is required when using `onBehalfOfContentOwner` with `mine=true`. Both the authenticating CMS account and the specified channel must be linked to the content owner identified by `onBehalfOfContentOwner`.
     *     onBehalfOfContentOwnerChannel: 'placeholder-value',
     *     // Identifies a specific page in the result set to return. In an API response, `nextPageToken` and `prevPageToken` identify other pages that can be retrieved. When filtering by `id`, `pageToken` is still validated and used to populate pagination metadata, but does not paginate the returned `items`.
     *     pageToken: 'placeholder-value',
     *     // Required. Specifies a comma-separated list of one or more `playlist` resource properties that the API response includes. If the parameter identifies a property that contains child properties, the child properties are included in the response. For example, in a `playlist` resource, `snippet` contains properties such as `title`, `description`, `channelId`, and `publishedAt`, so setting `part=snippet` returns all of those properties. Valid values are `contentDetails`, `id`, `localizations`, `player`, `snippet`, and `status`.
     *     part: 'placeholder-value',
     *   });
     *   console.log(res.data);
     *
     *   // Example response
     *   // {
     *   //   "etag": "my_etag",
     *   //   "eventId": "my_eventId",
     *   //   "items": [],
     *   //   "kind": "my_kind",
     *   //   "nextPageToken": "my_nextPageToken",
     *   //   "pageInfo": {},
     *   //   "prevPageToken": "my_prevPageToken",
     *   //   "tokenPagination": {},
     *   //   "visitorId": "my_visitorId"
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
      params: Params$Resource$Playlists$List,
      options: StreamMethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Readable>>;
    list(
      params?: Params$Resource$Playlists$List,
      options?: MethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Schema$PlaylistListResponse>>;
    list(
      params: Params$Resource$Playlists$List,
      options: StreamMethodOptions | BodyResponseCallback<Readable>,
      callback: BodyResponseCallback<Readable>
    ): void;
    list(
      params: Params$Resource$Playlists$List,
      options:
        MethodOptions | BodyResponseCallback<Schema$PlaylistListResponse>,
      callback: BodyResponseCallback<Schema$PlaylistListResponse>
    ): void;
    list(
      params: Params$Resource$Playlists$List,
      callback: BodyResponseCallback<Schema$PlaylistListResponse>
    ): void;
    list(callback: BodyResponseCallback<Schema$PlaylistListResponse>): void;
    list(
      paramsOrCallback?:
        | Params$Resource$Playlists$List
        | BodyResponseCallback<Schema$PlaylistListResponse>
        | BodyResponseCallback<Readable>,
      optionsOrCallback?:
        | MethodOptions
        | StreamMethodOptions
        | BodyResponseCallback<Schema$PlaylistListResponse>
        | BodyResponseCallback<Readable>,
      callback?:
        | BodyResponseCallback<Schema$PlaylistListResponse>
        | BodyResponseCallback<Readable>
    ):
      | void
      | Promise<GaxiosResponseWithHTTP2<Schema$PlaylistListResponse>>
      | Promise<GaxiosResponseWithHTTP2<Readable>> {
      let params = (paramsOrCallback || {}) as Params$Resource$Playlists$List;
      let options = (optionsOrCallback || {}) as MethodOptions;

      if (typeof paramsOrCallback === 'function') {
        callback = paramsOrCallback;
        params = {} as Params$Resource$Playlists$List;
        options = {};
      }

      if (typeof optionsOrCallback === 'function') {
        callback = optionsOrCallback;
        options = {};
      }

      const rootUrl = options.rootUrl || 'https://youtube.googleapis.com/';
      const parameters = {
        options: Object.assign(
          {
            url: (rootUrl + '/youtube/v3/playlists').replace(
              /([^:]\/)\/+/g,
              '$1'
            ),
            method: 'GET',
            apiVersion: '',
          },
          options
        ),
        params,
        requiredParams: ['part'],
        pathParams: [],
        context: this.context,
      };
      if (callback) {
        createAPIRequest<Schema$PlaylistListResponse>(
          parameters,
          callback as BodyResponseCallback<unknown>
        );
      } else {
        return createAPIRequest<Schema$PlaylistListResponse>(parameters);
      }
    }

    /**
     * Modifies a playlist. For example, you can change a playlist's title, description, or privacy status. In the `Playlist` request body, specify `id` and `snippet.title` (required). You can also set `snippet.description`, `snippet.defaultLanguage`, `status.privacyStatus`, `status.podcastStatus` (enabling requires a square playlist image), and `localizations` (requires `snippet.defaultLanguage` and `localizations` in `part`). Every resource part included in the request body must also be listed in the `part` parameter. Omitting `snippet.description`, `snippet.defaultLanguage`, or `localizations` clears their existing values (including when `localizations` is omitted from `part`). Omitting `status.privacyStatus` or `status.podcastStatus` preserves their existing values. Only standard user playlists (`PL` prefix) and legacy favorites playlists (`FL` prefix) can be updated; other playlist types fail with `400 playlistOperationUnsupported`. For method-specific error responses, see [playlists.update errors](https://developers.google.com/youtube/data/reference/rest/v3/errors#playlists_youtube.playlists.update). For code examples, see [playlists.update code snippets](https://developers.google.com/youtube/data/code_samples/code_snippets?method=playlists.update).
     * @example
     * ```js
     * // Before running the sample:
     * // - Enable the API at:
     * //   https://console.developers.google.com/apis/api/youtube.googleapis.com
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
     * const youtube = google.youtube('v3');
     *
     * async function main() {
     *   const auth = new google.auth.GoogleAuth({
     *     // Scopes can be specified either as an array or as a single, space-delimited string.
     *     scopes: [
     *       'https://www.googleapis.com/auth/youtube',
     *       'https://www.googleapis.com/auth/youtube.force-ssl',
     *       'https://www.googleapis.com/auth/youtubepartner',
     *     ],
     *   });
     *
     *   // Acquire an auth client, and bind it to all future calls
     *   const authClient = await auth.getClient();
     *   google.options({auth: authClient});
     *
     *   // Do the magic
     *   const res = await youtube.playlists.update({
     *     // Intended exclusively for YouTube content partners and valid only in an [authorized request](https://developers.google.com/youtube/data/guides/authentication). Indicates that the request's authorization credentials identify a YouTube CMS user acting on behalf of the specified content owner, allowing partners that manage multiple channels to authenticate once and manage playlists for linked channels.
     *     onBehalfOfContentOwner: 'placeholder-value',
     *     // Required. Identifies the `playlist` resource properties that the write operation sets as well as the properties that the API response includes. Valid values are `contentDetails`, `id`, `localizations`, `player`, `snippet`, and `status`. You must include `snippet` and any other writable part (`status` or `localizations`) provided in the request body. Omitted `snippet.description`, `snippet.defaultLanguage`, and `localizations` values are cleared, while omitted `status.privacyStatus` and `status.podcastStatus` values are preserved.
     *     part: 'placeholder-value',
     *
     *     // Request body metadata
     *     requestBody: {
     *       // request body parameters
     *       // {
     *       //   "contentDetails": {},
     *       //   "etag": "my_etag",
     *       //   "id": "my_id",
     *       //   "kind": "my_kind",
     *       //   "localizations": {},
     *       //   "player": {},
     *       //   "snippet": {},
     *       //   "status": {}
     *       // }
     *     },
     *   });
     *   console.log(res.data);
     *
     *   // Example response
     *   // {
     *   //   "contentDetails": {},
     *   //   "etag": "my_etag",
     *   //   "id": "my_id",
     *   //   "kind": "my_kind",
     *   //   "localizations": {},
     *   //   "player": {},
     *   //   "snippet": {},
     *   //   "status": {}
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
    update(
      params: Params$Resource$Playlists$Update,
      options: StreamMethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Readable>>;
    update(
      params?: Params$Resource$Playlists$Update,
      options?: MethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Schema$Playlist>>;
    update(
      params: Params$Resource$Playlists$Update,
      options: StreamMethodOptions | BodyResponseCallback<Readable>,
      callback: BodyResponseCallback<Readable>
    ): void;
    update(
      params: Params$Resource$Playlists$Update,
      options: MethodOptions | BodyResponseCallback<Schema$Playlist>,
      callback: BodyResponseCallback<Schema$Playlist>
    ): void;
    update(
      params: Params$Resource$Playlists$Update,
      callback: BodyResponseCallback<Schema$Playlist>
    ): void;
    update(callback: BodyResponseCallback<Schema$Playlist>): void;
    update(
      paramsOrCallback?:
        | Params$Resource$Playlists$Update
        | BodyResponseCallback<Schema$Playlist>
        | BodyResponseCallback<Readable>,
      optionsOrCallback?:
        | MethodOptions
        | StreamMethodOptions
        | BodyResponseCallback<Schema$Playlist>
        | BodyResponseCallback<Readable>,
      callback?:
        BodyResponseCallback<Schema$Playlist> | BodyResponseCallback<Readable>
    ):
      | void
      | Promise<GaxiosResponseWithHTTP2<Schema$Playlist>>
      | Promise<GaxiosResponseWithHTTP2<Readable>> {
      let params = (paramsOrCallback || {}) as Params$Resource$Playlists$Update;
      let options = (optionsOrCallback || {}) as MethodOptions;

      if (typeof paramsOrCallback === 'function') {
        callback = paramsOrCallback;
        params = {} as Params$Resource$Playlists$Update;
        options = {};
      }

      if (typeof optionsOrCallback === 'function') {
        callback = optionsOrCallback;
        options = {};
      }

      const rootUrl = options.rootUrl || 'https://youtube.googleapis.com/';
      const parameters = {
        options: Object.assign(
          {
            url: (rootUrl + '/youtube/v3/playlists').replace(
              /([^:]\/)\/+/g,
              '$1'
            ),
            method: 'PUT',
            apiVersion: '',
          },
          options
        ),
        params,
        requiredParams: ['part'],
        pathParams: [],
        context: this.context,
      };
      if (callback) {
        createAPIRequest<Schema$Playlist>(
          parameters,
          callback as BodyResponseCallback<unknown>
        );
      } else {
        return createAPIRequest<Schema$Playlist>(parameters);
      }
    }
  }

  export interface Params$Resource$Playlists$Delete extends StandardParameters {
    /**
     * Required. Specifies the YouTube playlist ID of the playlist to delete, using the `id` property from a `playlist` resource.
     */
    id?: string;
    /**
     * Intended exclusively for YouTube content partners and valid only in an [authorized request](https://developers.google.com/youtube/data/guides/authentication). Indicates that the request's authorization credentials identify a YouTube CMS user acting on behalf of the specified content owner, allowing partners that manage multiple channels to authenticate once and manage playlists for linked channels.
     */
    onBehalfOfContentOwner?: string;
  }
  export interface Params$Resource$Playlists$Insert extends StandardParameters {
    /**
     * Intended exclusively for YouTube content partners and valid only in an [authorized request](https://developers.google.com/youtube/data/guides/authentication). Indicates that the request's authorization credentials identify a YouTube CMS user acting on behalf of the specified content owner, allowing partners that manage multiple channels to authenticate once and act on behalf of linked channels. You must also specify `onBehalfOfContentOwnerChannel` when using this parameter.
     */
    onBehalfOfContentOwner?: string;
    /**
     * Intended exclusively for YouTube content partners and valid only in an [authorized request](https://developers.google.com/youtube/data/guides/authentication). Specifies the YouTube channel ID of the channel for which the playlist is being created. This parameter is required when `onBehalfOfContentOwner` is specified, and can only be used together with it. Both the authenticating CMS account and the specified channel must be linked to the content owner identified by `onBehalfOfContentOwner`.
     */
    onBehalfOfContentOwnerChannel?: string;
    /**
     * Required. Identifies the `playlist` resource properties that the write operation sets as well as the properties that the API response includes. Valid values are `contentDetails`, `id`, `localizations`, `player`, `snippet`, and `status`. You must include `snippet` and any other writable part (`status` or `localizations`) provided in the request body.
     */
    part?: string[];

    /**
     * Request body metadata
     */
    requestBody?: Schema$Playlist;
  }
  export interface Params$Resource$Playlists$List extends StandardParameters {
    /**
     * Specifies a YouTube channel ID to return that channel's playlists. Specify exactly one filter parameter (`channelId`, `id`, or `mine`). Unauthenticated requests return public playlists; authenticated requests by the channel owner or an authorized content owner also return private and unlisted playlists.
     */
    channelId?: string;
    /**
     * Instructs the API to retrieve localized resource metadata for a specific [application language that YouTube supports](https://developers.google.com/youtube/data/reference/rest/v3/i18nLanguages). The value must be a language code returned by [`i18nLanguages.list`](https://developers.google.com/youtube/data/reference/rest/v3/i18nLanguages/list). When localized details are available in that language, `snippet.localized` contains the localized values; otherwise, `snippet.localized` contains details in the playlist's default language.
     */
    hl?: string;
    /**
     * Specifies a comma-separated list of up to 50 YouTube playlist IDs for the resources to retrieve. Specify exactly one filter parameter (`channelId`, `id`, or `mine`). Unreadable or unsupported playlist IDs are omitted from the response.
     */
    id?: string[];
    /**
     * Specifies the maximum number of items returned in the result set. Acceptable values are `0` to `50`, inclusive. The default value is `5`. Setting `0` returns an empty result set. When filtering by `id`, non-zero values are still validated and populate pagination metadata (`pageInfo.resultsPerPage` and page tokens), but do not limit the returned `items`.
     */
    maxResults?: number;
    /**
     * Set this parameter's value to `true` to return only playlists owned by the authenticated user. Requires OAuth 2.0 authorization, and setting `false` returns an error. Specify exactly one filter parameter (`channelId`, `id`, or `mine`).
     */
    mine?: boolean;
    /**
     * Intended exclusively for YouTube content partners and valid only in an [authorized request](https://developers.google.com/youtube/data/guides/authentication). Indicates that the request's authorization credentials identify a YouTube CMS user acting on behalf of the specified content owner, allowing partners that manage multiple channels to authenticate once and access data for linked channels. When combining this parameter with `mine=true`, you must also specify `onBehalfOfContentOwnerChannel`.
     */
    onBehalfOfContentOwner?: string;
    /**
     * Intended exclusively for YouTube content partners and valid only in an [authorized request](https://developers.google.com/youtube/data/guides/authentication). Specifies the YouTube channel ID of the managed channel whose playlists are being retrieved. This parameter can only be used together with `onBehalfOfContentOwner`, and is required when using `onBehalfOfContentOwner` with `mine=true`. Both the authenticating CMS account and the specified channel must be linked to the content owner identified by `onBehalfOfContentOwner`.
     */
    onBehalfOfContentOwnerChannel?: string;
    /**
     * Identifies a specific page in the result set to return. In an API response, `nextPageToken` and `prevPageToken` identify other pages that can be retrieved. When filtering by `id`, `pageToken` is still validated and used to populate pagination metadata, but does not paginate the returned `items`.
     */
    pageToken?: string;
    /**
     * Required. Specifies a comma-separated list of one or more `playlist` resource properties that the API response includes. If the parameter identifies a property that contains child properties, the child properties are included in the response. For example, in a `playlist` resource, `snippet` contains properties such as `title`, `description`, `channelId`, and `publishedAt`, so setting `part=snippet` returns all of those properties. Valid values are `contentDetails`, `id`, `localizations`, `player`, `snippet`, and `status`.
     */
    part?: string[];
  }
  export interface Params$Resource$Playlists$Update extends StandardParameters {
    /**
     * Intended exclusively for YouTube content partners and valid only in an [authorized request](https://developers.google.com/youtube/data/guides/authentication). Indicates that the request's authorization credentials identify a YouTube CMS user acting on behalf of the specified content owner, allowing partners that manage multiple channels to authenticate once and manage playlists for linked channels.
     */
    onBehalfOfContentOwner?: string;
    /**
     * Required. Identifies the `playlist` resource properties that the write operation sets as well as the properties that the API response includes. Valid values are `contentDetails`, `id`, `localizations`, `player`, `snippet`, and `status`. You must include `snippet` and any other writable part (`status` or `localizations`) provided in the request body. Omitted `snippet.description`, `snippet.defaultLanguage`, and `localizations` values are cleared, while omitted `status.privacyStatus` and `status.podcastStatus` values are preserved.
     */
    part?: string[];

    /**
     * Request body metadata
     */
    requestBody?: Schema$Playlist;
  }

  export class Resource$Search {
    context: APIRequestContext;
    constructor(context: APIRequestContext) {
      this.context = context;
    }

    /**
     * Retrieves a list of search resources
     * @example
     * ```js
     * // Before running the sample:
     * // - Enable the API at:
     * //   https://console.developers.google.com/apis/api/youtube.googleapis.com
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
     * const youtube = google.youtube('v3');
     *
     * async function main() {
     *   const auth = new google.auth.GoogleAuth({
     *     // Scopes can be specified either as an array or as a single, space-delimited string.
     *     scopes: [
     *       'https://www.googleapis.com/auth/youtube',
     *       'https://www.googleapis.com/auth/youtube.force-ssl',
     *       'https://www.googleapis.com/auth/youtube.readonly',
     *       'https://www.googleapis.com/auth/youtubepartner',
     *     ],
     *   });
     *
     *   // Acquire an auth client, and bind it to all future calls
     *   const authClient = await auth.getClient();
     *   google.options({auth: authClient});
     *
     *   // Do the magic
     *   const res = await youtube.search.list({
     *     // Filter on resources belonging to this channelId.
     *     channelId: 'placeholder-value',
     *     // Add a filter on the channel search.
     *     channelType: 'placeholder-value',
     *     // Filter on the livestream status of the videos.
     *     eventType: 'placeholder-value',
     *     // Search owned by a content owner.
     *     forContentOwner: 'placeholder-value',
     *     // Restrict the search to only retrieve videos uploaded using the project id of the authenticated user.
     *     forDeveloper: 'placeholder-value',
     *     // Search for the private videos of the authenticated user.
     *     forMine: 'placeholder-value',
     *     // Filter on location of the video
     *     location: 'placeholder-value',
     *     // Filter on distance from the location (specified above).
     *     locationRadius: 'placeholder-value',
     *     // The *maxResults* parameter specifies the maximum number of items that should be returned in the result set.
     *     maxResults: 'placeholder-value',
     *     // *Note:* This parameter is intended exclusively for YouTube content partners. The *onBehalfOfContentOwner* parameter indicates that the request's authorization credentials identify a YouTube CMS user who is acting on behalf of the content owner specified in the parameter value. This parameter is intended for YouTube content partners that own and manage many different YouTube channels. It allows content owners to authenticate once and get access to all their video and channel data, without having to provide authentication credentials for each individual channel. The CMS account that the user authenticates with must be linked to the specified YouTube content owner.
     *     onBehalfOfContentOwner: 'placeholder-value',
     *     // Sort order of the results.
     *     order: 'placeholder-value',
     *     // The *pageToken* parameter identifies a specific page in the result set that should be returned. In an API response, the nextPageToken and prevPageToken properties identify other pages that could be retrieved.
     *     pageToken: 'placeholder-value',
     *     // The *part* parameter specifies a comma-separated list of one or more search resource properties that the API response will include. Set the parameter value to snippet.
     *     part: 'placeholder-value',
     *     // Filter on resources published after this date.
     *     publishedAfter: 'placeholder-value',
     *     // Filter on resources published before this date.
     *     publishedBefore: 'placeholder-value',
     *     // Textual search terms to match.
     *     q: 'placeholder-value',
     *     // Display the content as seen by viewers in this country.
     *     regionCode: 'placeholder-value',
     *     // Return results relevant to this language.
     *     relevanceLanguage: 'placeholder-value',
     *     // Indicates whether the search results should include restricted content as well as standard content.
     *     safeSearch: 'placeholder-value',
     *     // Restrict results to a particular topic.
     *     topicId: 'placeholder-value',
     *     // Restrict results to a particular set of resource types.
     *     type: 'placeholder-value',
     *     // Filter on the presence of captions on the videos.
     *     videoCaption: 'placeholder-value',
     *     // Filter on videos in a specific category.
     *     videoCategoryId: 'placeholder-value',
     *     // Filter on the definition of the videos.
     *     videoDefinition: 'placeholder-value',
     *     // Filter on 3d videos.
     *     videoDimension: 'placeholder-value',
     *     // Filter on the duration of the videos.
     *     videoDuration: 'placeholder-value',
     *     // Filter on embeddable videos.
     *     videoEmbeddable: 'placeholder-value',
     *     // Filter on the license of the videos.
     *     videoLicense: 'placeholder-value',
     *
     *     videoPaidProductPlacement: 'placeholder-value',
     *     // Filter on syndicated videos.
     *     videoSyndicated: 'placeholder-value',
     *     // Filter on videos of a specific type.
     *     videoType: 'placeholder-value',
     *   });
     *   console.log(res.data);
     *
     *   // Example response
     *   // {
     *   //   "etag": "my_etag",
     *   //   "eventId": "my_eventId",
     *   //   "items": [],
     *   //   "kind": "my_kind",
     *   //   "nextPageToken": "my_nextPageToken",
     *   //   "pageInfo": {},
     *   //   "prevPageToken": "my_prevPageToken",
     *   //   "regionCode": "my_regionCode",
     *   //   "tokenPagination": {},
     *   //   "visitorId": "my_visitorId"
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
      params: Params$Resource$Search$List,
      options: StreamMethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Readable>>;
    list(
      params?: Params$Resource$Search$List,
      options?: MethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Schema$SearchListResponse>>;
    list(
      params: Params$Resource$Search$List,
      options: StreamMethodOptions | BodyResponseCallback<Readable>,
      callback: BodyResponseCallback<Readable>
    ): void;
    list(
      params: Params$Resource$Search$List,
      options: MethodOptions | BodyResponseCallback<Schema$SearchListResponse>,
      callback: BodyResponseCallback<Schema$SearchListResponse>
    ): void;
    list(
      params: Params$Resource$Search$List,
      callback: BodyResponseCallback<Schema$SearchListResponse>
    ): void;
    list(callback: BodyResponseCallback<Schema$SearchListResponse>): void;
    list(
      paramsOrCallback?:
        | Params$Resource$Search$List
        | BodyResponseCallback<Schema$SearchListResponse>
        | BodyResponseCallback<Readable>,
      optionsOrCallback?:
        | MethodOptions
        | StreamMethodOptions
        | BodyResponseCallback<Schema$SearchListResponse>
        | BodyResponseCallback<Readable>,
      callback?:
        | BodyResponseCallback<Schema$SearchListResponse>
        | BodyResponseCallback<Readable>
    ):
      | void
      | Promise<GaxiosResponseWithHTTP2<Schema$SearchListResponse>>
      | Promise<GaxiosResponseWithHTTP2<Readable>> {
      let params = (paramsOrCallback || {}) as Params$Resource$Search$List;
      let options = (optionsOrCallback || {}) as MethodOptions;

      if (typeof paramsOrCallback === 'function') {
        callback = paramsOrCallback;
        params = {} as Params$Resource$Search$List;
        options = {};
      }

      if (typeof optionsOrCallback === 'function') {
        callback = optionsOrCallback;
        options = {};
      }

      const rootUrl = options.rootUrl || 'https://youtube.googleapis.com/';
      const parameters = {
        options: Object.assign(
          {
            url: (rootUrl + '/youtube/v3/search').replace(/([^:]\/)\/+/g, '$1'),
            method: 'GET',
            apiVersion: '',
          },
          options
        ),
        params,
        requiredParams: ['part'],
        pathParams: [],
        context: this.context,
      };
      if (callback) {
        createAPIRequest<Schema$SearchListResponse>(
          parameters,
          callback as BodyResponseCallback<unknown>
        );
      } else {
        return createAPIRequest<Schema$SearchListResponse>(parameters);
      }
    }
  }

  export interface Params$Resource$Search$List extends StandardParameters {
    /**
     * Filter on resources belonging to this channelId.
     */
    channelId?: string;
    /**
     * Add a filter on the channel search.
     */
    channelType?: string;
    /**
     * Filter on the livestream status of the videos.
     */
    eventType?: string;
    /**
     * Search owned by a content owner.
     */
    forContentOwner?: boolean;
    /**
     * Restrict the search to only retrieve videos uploaded using the project id of the authenticated user.
     */
    forDeveloper?: boolean;
    /**
     * Search for the private videos of the authenticated user.
     */
    forMine?: boolean;
    /**
     * Filter on location of the video
     */
    location?: string;
    /**
     * Filter on distance from the location (specified above).
     */
    locationRadius?: string;
    /**
     * The *maxResults* parameter specifies the maximum number of items that should be returned in the result set.
     */
    maxResults?: number;
    /**
     * *Note:* This parameter is intended exclusively for YouTube content partners. The *onBehalfOfContentOwner* parameter indicates that the request's authorization credentials identify a YouTube CMS user who is acting on behalf of the content owner specified in the parameter value. This parameter is intended for YouTube content partners that own and manage many different YouTube channels. It allows content owners to authenticate once and get access to all their video and channel data, without having to provide authentication credentials for each individual channel. The CMS account that the user authenticates with must be linked to the specified YouTube content owner.
     */
    onBehalfOfContentOwner?: string;
    /**
     * Sort order of the results.
     */
    order?: string;
    /**
     * The *pageToken* parameter identifies a specific page in the result set that should be returned. In an API response, the nextPageToken and prevPageToken properties identify other pages that could be retrieved.
     */
    pageToken?: string;
    /**
     * The *part* parameter specifies a comma-separated list of one or more search resource properties that the API response will include. Set the parameter value to snippet.
     */
    part?: string[];
    /**
     * Filter on resources published after this date.
     */
    publishedAfter?: string;
    /**
     * Filter on resources published before this date.
     */
    publishedBefore?: string;
    /**
     * Textual search terms to match.
     */
    q?: string;
    /**
     * Display the content as seen by viewers in this country.
     */
    regionCode?: string;
    /**
     * Return results relevant to this language.
     */
    relevanceLanguage?: string;
    /**
     * Indicates whether the search results should include restricted content as well as standard content.
     */
    safeSearch?: string;
    /**
     * Restrict results to a particular topic.
     */
    topicId?: string;
    /**
     * Restrict results to a particular set of resource types.
     */
    type?: string[];
    /**
     * Filter on the presence of captions on the videos.
     */
    videoCaption?: string;
    /**
     * Filter on videos in a specific category.
     */
    videoCategoryId?: string;
    /**
     * Filter on the definition of the videos.
     */
    videoDefinition?: string;
    /**
     * Filter on 3d videos.
     */
    videoDimension?: string;
    /**
     * Filter on the duration of the videos.
     */
    videoDuration?: string;
    /**
     * Filter on embeddable videos.
     */
    videoEmbeddable?: string;
    /**
     * Filter on the license of the videos.
     */
    videoLicense?: string;
    /**
     *
     */
    videoPaidProductPlacement?: string;
    /**
     * Filter on syndicated videos.
     */
    videoSyndicated?: string;
    /**
     * Filter on videos of a specific type.
     */
    videoType?: string;
  }

  export class Resource$Subscriptions {
    context: APIRequestContext;
    constructor(context: APIRequestContext) {
      this.context = context;
    }

    /**
     * Deletes a subscription. If successful, this method returns an HTTP `204 No Content` response with an empty body. For method-specific error responses, see [subscriptions.delete errors](https://developers.google.com/youtube/data/reference/rest/v3/errors#subscriptions_youtube.subscriptions.delete). For code examples, see [subscriptions.delete code snippets](https://developers.google.com/youtube/data/code_samples/code_snippets?method=subscriptions.delete).
     * @example
     * ```js
     * // Before running the sample:
     * // - Enable the API at:
     * //   https://console.developers.google.com/apis/api/youtube.googleapis.com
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
     * const youtube = google.youtube('v3');
     *
     * async function main() {
     *   const auth = new google.auth.GoogleAuth({
     *     // Scopes can be specified either as an array or as a single, space-delimited string.
     *     scopes: [
     *       'https://www.googleapis.com/auth/youtube',
     *       'https://www.googleapis.com/auth/youtube.force-ssl',
     *       'https://www.googleapis.com/auth/youtubepartner',
     *     ],
     *   });
     *
     *   // Acquire an auth client, and bind it to all future calls
     *   const authClient = await auth.getClient();
     *   google.options({auth: authClient});
     *
     *   // Do the magic
     *   const res = await youtube.subscriptions.delete({
     *     // Required. Identifies the YouTube subscription to delete, using the `id` property from a `subscription` resource. The authenticated user must own the subscription.
     *     id: 'placeholder-value',
     *   });
     *   console.log(res.data);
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
    delete(
      params: Params$Resource$Subscriptions$Delete,
      options: StreamMethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Readable>>;
    delete(
      params?: Params$Resource$Subscriptions$Delete,
      options?: MethodOptions
    ): Promise<GaxiosResponseWithHTTP2<void>>;
    delete(
      params: Params$Resource$Subscriptions$Delete,
      options: StreamMethodOptions | BodyResponseCallback<Readable>,
      callback: BodyResponseCallback<Readable>
    ): void;
    delete(
      params: Params$Resource$Subscriptions$Delete,
      options: MethodOptions | BodyResponseCallback<void>,
      callback: BodyResponseCallback<void>
    ): void;
    delete(
      params: Params$Resource$Subscriptions$Delete,
      callback: BodyResponseCallback<void>
    ): void;
    delete(callback: BodyResponseCallback<void>): void;
    delete(
      paramsOrCallback?:
        | Params$Resource$Subscriptions$Delete
        | BodyResponseCallback<void>
        | BodyResponseCallback<Readable>,
      optionsOrCallback?:
        | MethodOptions
        | StreamMethodOptions
        | BodyResponseCallback<void>
        | BodyResponseCallback<Readable>,
      callback?: BodyResponseCallback<void> | BodyResponseCallback<Readable>
    ):
      | void
      | Promise<GaxiosResponseWithHTTP2<void>>
      | Promise<GaxiosResponseWithHTTP2<Readable>> {
      let params = (paramsOrCallback ||
        {}) as Params$Resource$Subscriptions$Delete;
      let options = (optionsOrCallback || {}) as MethodOptions;

      if (typeof paramsOrCallback === 'function') {
        callback = paramsOrCallback;
        params = {} as Params$Resource$Subscriptions$Delete;
        options = {};
      }

      if (typeof optionsOrCallback === 'function') {
        callback = optionsOrCallback;
        options = {};
      }

      const rootUrl = options.rootUrl || 'https://youtube.googleapis.com/';
      const parameters = {
        options: Object.assign(
          {
            url: (rootUrl + '/youtube/v3/subscriptions').replace(
              /([^:]\/)\/+/g,
              '$1'
            ),
            method: 'DELETE',
            apiVersion: '',
          },
          options
        ),
        params,
        requiredParams: ['id'],
        pathParams: [],
        context: this.context,
      };
      if (callback) {
        createAPIRequest<void>(
          parameters,
          callback as BodyResponseCallback<unknown>
        );
      } else {
        return createAPIRequest<void>(parameters);
      }
    }

    /**
     * Adds a subscription for the authenticated user's channel. In the `Subscription` request body, `snippet.resourceId.channelId` is required to identify the channel to subscribe to (omitting it or passing an invalid channel ID returns `404 publisherNotFound`), and `part` must include `snippet`. If specified, `snippet.channelId` must match the authenticated user's channel ID. The authenticated user must have a verified email address. YouTube doesn't persist `contentDetails.activityType`; new subscriptions always include all public activity. For method-specific error responses, see [subscriptions.insert errors](https://developers.google.com/youtube/data/reference/rest/v3/errors#subscriptions_youtube.subscriptions.insert). For code examples, see [subscriptions.insert code snippets](https://developers.google.com/youtube/data/code_samples/code_snippets?method=subscriptions.insert).
     * @example
     * ```js
     * // Before running the sample:
     * // - Enable the API at:
     * //   https://console.developers.google.com/apis/api/youtube.googleapis.com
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
     * const youtube = google.youtube('v3');
     *
     * async function main() {
     *   const auth = new google.auth.GoogleAuth({
     *     // Scopes can be specified either as an array or as a single, space-delimited string.
     *     scopes: [
     *       'https://www.googleapis.com/auth/youtube',
     *       'https://www.googleapis.com/auth/youtube.force-ssl',
     *       'https://www.googleapis.com/auth/youtubepartner',
     *     ],
     *   });
     *
     *   // Acquire an auth client, and bind it to all future calls
     *   const authClient = await auth.getClient();
     *   google.options({auth: authClient});
     *
     *   // Do the magic
     *   const res = await youtube.subscriptions.insert({
     *     // Required. The `part` parameter serves two purposes in this operation. It identifies the properties that the write operation sets as well as the properties that the API response includes. Valid values are `contentDetails`, `id`, `snippet`, and `subscriberSnippet`. Set `part` to include `snippet`, because the request body must contain the `snippet` object.
     *     part: 'placeholder-value',
     *
     *     // Request body metadata
     *     requestBody: {
     *       // request body parameters
     *       // {
     *       //   "contentDetails": {},
     *       //   "etag": "my_etag",
     *       //   "id": "my_id",
     *       //   "kind": "my_kind",
     *       //   "snippet": {},
     *       //   "subscriberSnippet": {}
     *       // }
     *     },
     *   });
     *   console.log(res.data);
     *
     *   // Example response
     *   // {
     *   //   "contentDetails": {},
     *   //   "etag": "my_etag",
     *   //   "id": "my_id",
     *   //   "kind": "my_kind",
     *   //   "snippet": {},
     *   //   "subscriberSnippet": {}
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
    insert(
      params: Params$Resource$Subscriptions$Insert,
      options: StreamMethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Readable>>;
    insert(
      params?: Params$Resource$Subscriptions$Insert,
      options?: MethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Schema$Subscription>>;
    insert(
      params: Params$Resource$Subscriptions$Insert,
      options: StreamMethodOptions | BodyResponseCallback<Readable>,
      callback: BodyResponseCallback<Readable>
    ): void;
    insert(
      params: Params$Resource$Subscriptions$Insert,
      options: MethodOptions | BodyResponseCallback<Schema$Subscription>,
      callback: BodyResponseCallback<Schema$Subscription>
    ): void;
    insert(
      params: Params$Resource$Subscriptions$Insert,
      callback: BodyResponseCallback<Schema$Subscription>
    ): void;
    insert(callback: BodyResponseCallback<Schema$Subscription>): void;
    insert(
      paramsOrCallback?:
        | Params$Resource$Subscriptions$Insert
        | BodyResponseCallback<Schema$Subscription>
        | BodyResponseCallback<Readable>,
      optionsOrCallback?:
        | MethodOptions
        | StreamMethodOptions
        | BodyResponseCallback<Schema$Subscription>
        | BodyResponseCallback<Readable>,
      callback?:
        | BodyResponseCallback<Schema$Subscription>
        | BodyResponseCallback<Readable>
    ):
      | void
      | Promise<GaxiosResponseWithHTTP2<Schema$Subscription>>
      | Promise<GaxiosResponseWithHTTP2<Readable>> {
      let params = (paramsOrCallback ||
        {}) as Params$Resource$Subscriptions$Insert;
      let options = (optionsOrCallback || {}) as MethodOptions;

      if (typeof paramsOrCallback === 'function') {
        callback = paramsOrCallback;
        params = {} as Params$Resource$Subscriptions$Insert;
        options = {};
      }

      if (typeof optionsOrCallback === 'function') {
        callback = optionsOrCallback;
        options = {};
      }

      const rootUrl = options.rootUrl || 'https://youtube.googleapis.com/';
      const parameters = {
        options: Object.assign(
          {
            url: (rootUrl + '/youtube/v3/subscriptions').replace(
              /([^:]\/)\/+/g,
              '$1'
            ),
            method: 'POST',
            apiVersion: '',
          },
          options
        ),
        params,
        requiredParams: ['part'],
        pathParams: [],
        context: this.context,
      };
      if (callback) {
        createAPIRequest<Schema$Subscription>(
          parameters,
          callback as BodyResponseCallback<unknown>
        );
      } else {
        return createAPIRequest<Schema$Subscription>(parameters);
      }
    }

    /**
     * Returns subscription resources that match the API request criteria. Requests that use `channelId` to retrieve public subscriptions don't require OAuth 2.0 authorization. Requests that use `id`, `mine`, `mySubscribers`, or `myRecentSubscribers` require OAuth 2.0 authorization. For method-specific error responses, see [subscriptions.list errors](https://developers.google.com/youtube/data/reference/rest/v3/errors#subscriptions_youtube.subscriptions.list). For code examples, see [subscriptions.list code snippets](https://developers.google.com/youtube/data/code_samples/code_snippets?method=subscriptions.list).
     * @example
     * ```js
     * // Before running the sample:
     * // - Enable the API at:
     * //   https://console.developers.google.com/apis/api/youtube.googleapis.com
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
     * const youtube = google.youtube('v3');
     *
     * async function main() {
     *   const auth = new google.auth.GoogleAuth({
     *     // Scopes can be specified either as an array or as a single, space-delimited string.
     *     scopes: [
     *       'https://www.googleapis.com/auth/youtube',
     *       'https://www.googleapis.com/auth/youtube.force-ssl',
     *       'https://www.googleapis.com/auth/youtube.readonly',
     *       'https://www.googleapis.com/auth/youtubepartner',
     *     ],
     *   });
     *
     *   // Acquire an auth client, and bind it to all future calls
     *   const authClient = await auth.getClient();
     *   google.options({auth: authClient});
     *
     *   // Do the magic
     *   const res = await youtube.subscriptions.list({
     *     // Specifies a YouTube channel ID to return that channel's public subscriptions (or the authenticated user's subscriptions when matching the caller's channel). Requests for public subscriptions don't require OAuth 2.0 authorization. Specify exactly one filter parameter (`channelId`, `id`, `mine`, `myRecentSubscribers`, or `mySubscribers`).
     *     channelId: 'placeholder-value',
     *     // Specifies a comma-separated list of channel IDs. The API response includes only subscriptions matching those channels.
     *     forChannelId: 'placeholder-value',
     *     // Specifies a comma-separated list of up to 50 YouTube subscription IDs to retrieve. Specify exactly one filter parameter (`channelId`, `id`, `mine`, `myRecentSubscribers`, or `mySubscribers`). Requires OAuth 2.0 authorization and returns only subscriptions belonging to the authenticated user (IDs belonging to other users are skipped).
     *     id: 'placeholder-value',
     *     // Specifies the maximum number of items returned in the result set. Acceptable values are `0` to `50`, inclusive. The default value is `5`.
     *     maxResults: 'placeholder-value',
     *     // Set to `true` to retrieve a feed of the authenticated user's subscriptions (setting `false` fails with HTTP 400). Requires OAuth 2.0 authorization. Specify exactly one filter parameter (`channelId`, `id`, `mine`, `myRecentSubscribers`, or `mySubscribers`).
     *     mine: 'placeholder-value',
     *     // Set to `true` to retrieve subscribers of the authenticated user who have made their subscriptions public, sorted in reverse chronological order (newest first), up to 1,000 results. Only `true` is supported. Requires OAuth 2.0 authorization. Specify exactly one filter parameter (`channelId`, `id`, `mine`, `myRecentSubscribers`, or `mySubscribers`).
     *     myRecentSubscribers: 'placeholder-value',
     *     // Set to `true` to retrieve subscribers of the authenticated user who have made their subscriptions public, sorted in reverse chronological order (newest first), up to 1,000 results. Only `true` is supported. Requires OAuth 2.0 authorization. Specify exactly one filter parameter (`channelId`, `id`, `mine`, `myRecentSubscribers`, or `mySubscribers`).
     *     mySubscribers: 'placeholder-value',
     *     // Intended exclusively for YouTube content partners. Indicates that the request's authorization credentials identify a YouTube CMS user acting on behalf of the content owner specified in the parameter value. The CMS account that the user authenticates with must be linked to the specified YouTube content owner. Although the API validates content owner authorization (and requires `onBehalfOfContentOwnerChannel` when combined with `mine=true`), `subscriptions.list` doesn't support channel delegation and evaluates user-scoped filters (`mine`, `id`, `mySubscribers`, and `myRecentSubscribers`) against the authenticated user's account.
     *     onBehalfOfContentOwner: 'placeholder-value',
     *     // Intended exclusively for YouTube content partners and valid only in a properly [authorized request](https://developers.google.com/youtube/data/guides/authentication). Specifies a YouTube channel ID and can only be used together with `onBehalfOfContentOwner`, which is required when specifying this parameter. The authenticating CMS account must be linked to the specified content owner and have reader permissions on the specified channel. Although the API validates these permissions, `subscriptions.list` doesn't delegate subscription queries to the specified channel and evaluates user-scoped filters (`mine`, `id`, `mySubscribers`, and `myRecentSubscribers`) against the authenticated user's account.
     *     onBehalfOfContentOwnerChannel: 'placeholder-value',
     *     // Specifies how to sort returned subscriptions when listing the authenticated user's own subscriptions (`mine=true`, or `channelId` matching the caller); ignored for other filters. The default value is `relevance`. Valid values are `alphabetical` (sort alphabetically), `relevance` (sort by relevance), and `unread` (sort by order of activity).
     *     order: 'placeholder-value',
     *     // Identifies a specific page in the result set to return (up to 1,000 reachable results). In an API response, the `nextPageToken` and `prevPageToken` properties identify other pages that can be retrieved.
     *     pageToken: 'placeholder-value',
     *     // Required. Specifies a comma-separated list of one or more `subscription` resource properties that the API response includes. If the parameter identifies a property that contains child properties, the child properties are included in the response. For example, in a `subscription` resource, the `snippet` property contains other properties, such as a display title for the subscription. Setting `part=snippet` returns all of those nested properties. Valid values are `contentDetails`, `id`, `snippet`, and `subscriberSnippet`.
     *     part: 'placeholder-value',
     *   });
     *   console.log(res.data);
     *
     *   // Example response
     *   // {
     *   //   "etag": "my_etag",
     *   //   "eventId": "my_eventId",
     *   //   "items": [],
     *   //   "kind": "my_kind",
     *   //   "nextPageToken": "my_nextPageToken",
     *   //   "pageInfo": {},
     *   //   "prevPageToken": "my_prevPageToken",
     *   //   "tokenPagination": {},
     *   //   "visitorId": "my_visitorId"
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
      params: Params$Resource$Subscriptions$List,
      options: StreamMethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Readable>>;
    list(
      params?: Params$Resource$Subscriptions$List,
      options?: MethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Schema$SubscriptionListResponse>>;
    list(
      params: Params$Resource$Subscriptions$List,
      options: StreamMethodOptions | BodyResponseCallback<Readable>,
      callback: BodyResponseCallback<Readable>
    ): void;
    list(
      params: Params$Resource$Subscriptions$List,
      options:
        MethodOptions | BodyResponseCallback<Schema$SubscriptionListResponse>,
      callback: BodyResponseCallback<Schema$SubscriptionListResponse>
    ): void;
    list(
      params: Params$Resource$Subscriptions$List,
      callback: BodyResponseCallback<Schema$SubscriptionListResponse>
    ): void;
    list(callback: BodyResponseCallback<Schema$SubscriptionListResponse>): void;
    list(
      paramsOrCallback?:
        | Params$Resource$Subscriptions$List
        | BodyResponseCallback<Schema$SubscriptionListResponse>
        | BodyResponseCallback<Readable>,
      optionsOrCallback?:
        | MethodOptions
        | StreamMethodOptions
        | BodyResponseCallback<Schema$SubscriptionListResponse>
        | BodyResponseCallback<Readable>,
      callback?:
        | BodyResponseCallback<Schema$SubscriptionListResponse>
        | BodyResponseCallback<Readable>
    ):
      | void
      | Promise<GaxiosResponseWithHTTP2<Schema$SubscriptionListResponse>>
      | Promise<GaxiosResponseWithHTTP2<Readable>> {
      let params = (paramsOrCallback ||
        {}) as Params$Resource$Subscriptions$List;
      let options = (optionsOrCallback || {}) as MethodOptions;

      if (typeof paramsOrCallback === 'function') {
        callback = paramsOrCallback;
        params = {} as Params$Resource$Subscriptions$List;
        options = {};
      }

      if (typeof optionsOrCallback === 'function') {
        callback = optionsOrCallback;
        options = {};
      }

      const rootUrl = options.rootUrl || 'https://youtube.googleapis.com/';
      const parameters = {
        options: Object.assign(
          {
            url: (rootUrl + '/youtube/v3/subscriptions').replace(
              /([^:]\/)\/+/g,
              '$1'
            ),
            method: 'GET',
            apiVersion: '',
          },
          options
        ),
        params,
        requiredParams: ['part'],
        pathParams: [],
        context: this.context,
      };
      if (callback) {
        createAPIRequest<Schema$SubscriptionListResponse>(
          parameters,
          callback as BodyResponseCallback<unknown>
        );
      } else {
        return createAPIRequest<Schema$SubscriptionListResponse>(parameters);
      }
    }
  }

  export interface Params$Resource$Subscriptions$Delete extends StandardParameters {
    /**
     * Required. Identifies the YouTube subscription to delete, using the `id` property from a `subscription` resource. The authenticated user must own the subscription.
     */
    id?: string;
  }
  export interface Params$Resource$Subscriptions$Insert extends StandardParameters {
    /**
     * Required. The `part` parameter serves two purposes in this operation. It identifies the properties that the write operation sets as well as the properties that the API response includes. Valid values are `contentDetails`, `id`, `snippet`, and `subscriberSnippet`. Set `part` to include `snippet`, because the request body must contain the `snippet` object.
     */
    part?: string[];

    /**
     * Request body metadata
     */
    requestBody?: Schema$Subscription;
  }
  export interface Params$Resource$Subscriptions$List extends StandardParameters {
    /**
     * Specifies a YouTube channel ID to return that channel's public subscriptions (or the authenticated user's subscriptions when matching the caller's channel). Requests for public subscriptions don't require OAuth 2.0 authorization. Specify exactly one filter parameter (`channelId`, `id`, `mine`, `myRecentSubscribers`, or `mySubscribers`).
     */
    channelId?: string;
    /**
     * Specifies a comma-separated list of channel IDs. The API response includes only subscriptions matching those channels.
     */
    forChannelId?: string;
    /**
     * Specifies a comma-separated list of up to 50 YouTube subscription IDs to retrieve. Specify exactly one filter parameter (`channelId`, `id`, `mine`, `myRecentSubscribers`, or `mySubscribers`). Requires OAuth 2.0 authorization and returns only subscriptions belonging to the authenticated user (IDs belonging to other users are skipped).
     */
    id?: string[];
    /**
     * Specifies the maximum number of items returned in the result set. Acceptable values are `0` to `50`, inclusive. The default value is `5`.
     */
    maxResults?: number;
    /**
     * Set to `true` to retrieve a feed of the authenticated user's subscriptions (setting `false` fails with HTTP 400). Requires OAuth 2.0 authorization. Specify exactly one filter parameter (`channelId`, `id`, `mine`, `myRecentSubscribers`, or `mySubscribers`).
     */
    mine?: boolean;
    /**
     * Set to `true` to retrieve subscribers of the authenticated user who have made their subscriptions public, sorted in reverse chronological order (newest first), up to 1,000 results. Only `true` is supported. Requires OAuth 2.0 authorization. Specify exactly one filter parameter (`channelId`, `id`, `mine`, `myRecentSubscribers`, or `mySubscribers`).
     */
    myRecentSubscribers?: boolean;
    /**
     * Set to `true` to retrieve subscribers of the authenticated user who have made their subscriptions public, sorted in reverse chronological order (newest first), up to 1,000 results. Only `true` is supported. Requires OAuth 2.0 authorization. Specify exactly one filter parameter (`channelId`, `id`, `mine`, `myRecentSubscribers`, or `mySubscribers`).
     */
    mySubscribers?: boolean;
    /**
     * Intended exclusively for YouTube content partners. Indicates that the request's authorization credentials identify a YouTube CMS user acting on behalf of the content owner specified in the parameter value. The CMS account that the user authenticates with must be linked to the specified YouTube content owner. Although the API validates content owner authorization (and requires `onBehalfOfContentOwnerChannel` when combined with `mine=true`), `subscriptions.list` doesn't support channel delegation and evaluates user-scoped filters (`mine`, `id`, `mySubscribers`, and `myRecentSubscribers`) against the authenticated user's account.
     */
    onBehalfOfContentOwner?: string;
    /**
     * Intended exclusively for YouTube content partners and valid only in a properly [authorized request](https://developers.google.com/youtube/data/guides/authentication). Specifies a YouTube channel ID and can only be used together with `onBehalfOfContentOwner`, which is required when specifying this parameter. The authenticating CMS account must be linked to the specified content owner and have reader permissions on the specified channel. Although the API validates these permissions, `subscriptions.list` doesn't delegate subscription queries to the specified channel and evaluates user-scoped filters (`mine`, `id`, `mySubscribers`, and `myRecentSubscribers`) against the authenticated user's account.
     */
    onBehalfOfContentOwnerChannel?: string;
    /**
     * Specifies how to sort returned subscriptions when listing the authenticated user's own subscriptions (`mine=true`, or `channelId` matching the caller); ignored for other filters. The default value is `relevance`. Valid values are `alphabetical` (sort alphabetically), `relevance` (sort by relevance), and `unread` (sort by order of activity).
     */
    order?: string;
    /**
     * Identifies a specific page in the result set to return (up to 1,000 reachable results). In an API response, the `nextPageToken` and `prevPageToken` properties identify other pages that can be retrieved.
     */
    pageToken?: string;
    /**
     * Required. Specifies a comma-separated list of one or more `subscription` resource properties that the API response includes. If the parameter identifies a property that contains child properties, the child properties are included in the response. For example, in a `subscription` resource, the `snippet` property contains other properties, such as a display title for the subscription. Setting `part=snippet` returns all of those nested properties. Valid values are `contentDetails`, `id`, `snippet`, and `subscriberSnippet`.
     */
    part?: string[];
  }

  export class Resource$Superchatevents {
    context: APIRequestContext;
    constructor(context: APIRequestContext) {
      this.context = context;
    }

    /**
     * Lists Super Chat and Super Sticker events for a channel's live streams. Initial requests without a `pageToken` return up to `maxResults` (default `5`, maximum `50`) recent events from the previous 30 days, ordered from newest to oldest, and set `nextPageToken` to poll for newer events. Continuation requests with a `pageToken` select the oldest unreturned events newer than the token timestamp from the 50 most recent events so pages advance chronologically, while items within each page are ordered from newest to oldest. If more than 50 events newer than the token exist, older unreturned events are skipped. Removed events and events from blocked users are omitted. For method-specific error responses, see [superChatEvents.list errors](https://developers.google.com/youtube/data/reference/rest/v3/errors#superChatEvents_youtube.superChatEvents.list). For code examples, see [superChatEvents.list code snippets](https://developers.google.com/youtube/data/code_samples/code_snippets?method=superChatEvents.list).
     * @example
     * ```js
     * // Before running the sample:
     * // - Enable the API at:
     * //   https://console.developers.google.com/apis/api/youtube.googleapis.com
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
     * const youtube = google.youtube('v3');
     *
     * async function main() {
     *   const auth = new google.auth.GoogleAuth({
     *     // Scopes can be specified either as an array or as a single, space-delimited string.
     *     scopes: [
     *       'https://www.googleapis.com/auth/youtube',
     *       'https://www.googleapis.com/auth/youtube.force-ssl',
     *       'https://www.googleapis.com/auth/youtube.readonly',
     *     ],
     *   });
     *
     *   // Acquire an auth client, and bind it to all future calls
     *   const authClient = await auth.getClient();
     *   google.options({auth: authClient});
     *
     *   // Do the magic
     *   const res = await youtube.superChatEvents.list({
     *     // Specifies the language used to format `snippet.displayString` and localize `snippet.superStickerMetadata.altText`. The value must be a language code included in the list returned by the [`i18nLanguages.list`](https://developers.google.com/youtube/data/reference/rest/v3/i18nLanguages/list) method. The default value is `en-US`, which formats display strings using English conventions (for example, `$1.00` rather than `1,00 $`).
     *     hl: 'placeholder-value',
     *     // Specifies the maximum number of items returned in the result set. Acceptable values are `1` to `50`, inclusive. The default value is `5`.
     *     maxResults: 'placeholder-value',
     *     // Identifies a specific page in the result set to return. In an API response, the `nextPageToken` property identifies the next page of newer events that can be retrieved.
     *     pageToken: 'placeholder-value',
     *     // Required. Specifies the `superChatEvent` resource parts that the API response includes. Supported values are `id` and `snippet`. Both `id` and `snippet` are always returned in the response regardless of which supported value is requested. Other values return an `unknownPart` error.
     *     part: 'placeholder-value',
     *   });
     *   console.log(res.data);
     *
     *   // Example response
     *   // {
     *   //   "etag": "my_etag",
     *   //   "eventId": "my_eventId",
     *   //   "items": [],
     *   //   "kind": "my_kind",
     *   //   "nextPageToken": "my_nextPageToken",
     *   //   "pageInfo": {},
     *   //   "tokenPagination": {},
     *   //   "visitorId": "my_visitorId"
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
      params: Params$Resource$Superchatevents$List,
      options: StreamMethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Readable>>;
    list(
      params?: Params$Resource$Superchatevents$List,
      options?: MethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Schema$SuperChatEventListResponse>>;
    list(
      params: Params$Resource$Superchatevents$List,
      options: StreamMethodOptions | BodyResponseCallback<Readable>,
      callback: BodyResponseCallback<Readable>
    ): void;
    list(
      params: Params$Resource$Superchatevents$List,
      options:
        MethodOptions | BodyResponseCallback<Schema$SuperChatEventListResponse>,
      callback: BodyResponseCallback<Schema$SuperChatEventListResponse>
    ): void;
    list(
      params: Params$Resource$Superchatevents$List,
      callback: BodyResponseCallback<Schema$SuperChatEventListResponse>
    ): void;
    list(
      callback: BodyResponseCallback<Schema$SuperChatEventListResponse>
    ): void;
    list(
      paramsOrCallback?:
        | Params$Resource$Superchatevents$List
        | BodyResponseCallback<Schema$SuperChatEventListResponse>
        | BodyResponseCallback<Readable>,
      optionsOrCallback?:
        | MethodOptions
        | StreamMethodOptions
        | BodyResponseCallback<Schema$SuperChatEventListResponse>
        | BodyResponseCallback<Readable>,
      callback?:
        | BodyResponseCallback<Schema$SuperChatEventListResponse>
        | BodyResponseCallback<Readable>
    ):
      | void
      | Promise<GaxiosResponseWithHTTP2<Schema$SuperChatEventListResponse>>
      | Promise<GaxiosResponseWithHTTP2<Readable>> {
      let params = (paramsOrCallback ||
        {}) as Params$Resource$Superchatevents$List;
      let options = (optionsOrCallback || {}) as MethodOptions;

      if (typeof paramsOrCallback === 'function') {
        callback = paramsOrCallback;
        params = {} as Params$Resource$Superchatevents$List;
        options = {};
      }

      if (typeof optionsOrCallback === 'function') {
        callback = optionsOrCallback;
        options = {};
      }

      const rootUrl = options.rootUrl || 'https://youtube.googleapis.com/';
      const parameters = {
        options: Object.assign(
          {
            url: (rootUrl + '/youtube/v3/superChatEvents').replace(
              /([^:]\/)\/+/g,
              '$1'
            ),
            method: 'GET',
            apiVersion: '',
          },
          options
        ),
        params,
        requiredParams: ['part'],
        pathParams: [],
        context: this.context,
      };
      if (callback) {
        createAPIRequest<Schema$SuperChatEventListResponse>(
          parameters,
          callback as BodyResponseCallback<unknown>
        );
      } else {
        return createAPIRequest<Schema$SuperChatEventListResponse>(parameters);
      }
    }
  }

  export interface Params$Resource$Superchatevents$List extends StandardParameters {
    /**
     * Specifies the language used to format `snippet.displayString` and localize `snippet.superStickerMetadata.altText`. The value must be a language code included in the list returned by the [`i18nLanguages.list`](https://developers.google.com/youtube/data/reference/rest/v3/i18nLanguages/list) method. The default value is `en-US`, which formats display strings using English conventions (for example, `$1.00` rather than `1,00 $`).
     */
    hl?: string;
    /**
     * Specifies the maximum number of items returned in the result set. Acceptable values are `1` to `50`, inclusive. The default value is `5`.
     */
    maxResults?: number;
    /**
     * Identifies a specific page in the result set to return. In an API response, the `nextPageToken` property identifies the next page of newer events that can be retrieved.
     */
    pageToken?: string;
    /**
     * Required. Specifies the `superChatEvent` resource parts that the API response includes. Supported values are `id` and `snippet`. Both `id` and `snippet` are always returned in the response regardless of which supported value is requested. Other values return an `unknownPart` error.
     */
    part?: string[];
  }

  export class Resource$Tests {
    context: APIRequestContext;
    constructor(context: APIRequestContext) {
      this.context = context;
    }

    /**
     * POST method.
     * @example
     * ```js
     * // Before running the sample:
     * // - Enable the API at:
     * //   https://console.developers.google.com/apis/api/youtube.googleapis.com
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
     * const youtube = google.youtube('v3');
     *
     * async function main() {
     *   const auth = new google.auth.GoogleAuth({
     *     // Scopes can be specified either as an array or as a single, space-delimited string.
     *     scopes: ['https://www.googleapis.com/auth/youtube.readonly'],
     *   });
     *
     *   // Acquire an auth client, and bind it to all future calls
     *   const authClient = await auth.getClient();
     *   google.options({auth: authClient});
     *
     *   // Do the magic
     *   const res = await youtube.tests.insert({
     *     externalChannelId: 'placeholder-value',
     *
     *     onBehalfOfContentOwnerChannel: 'placeholder-value',
     *
     *     part: 'placeholder-value',
     *
     *     // Request body metadata
     *     requestBody: {
     *       // request body parameters
     *       // {
     *       //   "etag": "my_etag",
     *       //   "featuredPart": false,
     *       //   "gaia": "my_gaia",
     *       //   "id": "my_id",
     *       //   "snippet": {}
     *       // }
     *     },
     *   });
     *   console.log(res.data);
     *
     *   // Example response
     *   // {
     *   //   "etag": "my_etag",
     *   //   "featuredPart": false,
     *   //   "gaia": "my_gaia",
     *   //   "id": "my_id",
     *   //   "snippet": {}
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
    insert(
      params: Params$Resource$Tests$Insert,
      options: StreamMethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Readable>>;
    insert(
      params?: Params$Resource$Tests$Insert,
      options?: MethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Schema$TestItem>>;
    insert(
      params: Params$Resource$Tests$Insert,
      options: StreamMethodOptions | BodyResponseCallback<Readable>,
      callback: BodyResponseCallback<Readable>
    ): void;
    insert(
      params: Params$Resource$Tests$Insert,
      options: MethodOptions | BodyResponseCallback<Schema$TestItem>,
      callback: BodyResponseCallback<Schema$TestItem>
    ): void;
    insert(
      params: Params$Resource$Tests$Insert,
      callback: BodyResponseCallback<Schema$TestItem>
    ): void;
    insert(callback: BodyResponseCallback<Schema$TestItem>): void;
    insert(
      paramsOrCallback?:
        | Params$Resource$Tests$Insert
        | BodyResponseCallback<Schema$TestItem>
        | BodyResponseCallback<Readable>,
      optionsOrCallback?:
        | MethodOptions
        | StreamMethodOptions
        | BodyResponseCallback<Schema$TestItem>
        | BodyResponseCallback<Readable>,
      callback?:
        BodyResponseCallback<Schema$TestItem> | BodyResponseCallback<Readable>
    ):
      | void
      | Promise<GaxiosResponseWithHTTP2<Schema$TestItem>>
      | Promise<GaxiosResponseWithHTTP2<Readable>> {
      let params = (paramsOrCallback || {}) as Params$Resource$Tests$Insert;
      let options = (optionsOrCallback || {}) as MethodOptions;

      if (typeof paramsOrCallback === 'function') {
        callback = paramsOrCallback;
        params = {} as Params$Resource$Tests$Insert;
        options = {};
      }

      if (typeof optionsOrCallback === 'function') {
        callback = optionsOrCallback;
        options = {};
      }

      const rootUrl = options.rootUrl || 'https://youtube.googleapis.com/';
      const parameters = {
        options: Object.assign(
          {
            url: (rootUrl + '/youtube/v3/tests').replace(/([^:]\/)\/+/g, '$1'),
            method: 'POST',
            apiVersion: '',
          },
          options
        ),
        params,
        requiredParams: ['part'],
        pathParams: [],
        context: this.context,
      };
      if (callback) {
        createAPIRequest<Schema$TestItem>(
          parameters,
          callback as BodyResponseCallback<unknown>
        );
      } else {
        return createAPIRequest<Schema$TestItem>(parameters);
      }
    }
  }

  export interface Params$Resource$Tests$Insert extends StandardParameters {
    /**
     *
     */
    externalChannelId?: string;
    /**
     *
     */
    onBehalfOfContentOwnerChannel?: string;
    /**
     *
     */
    part?: string[];

    /**
     * Request body metadata
     */
    requestBody?: Schema$TestItem;
  }

  export class Resource$Thirdpartylinks {
    context: APIRequestContext;
    constructor(context: APIRequestContext) {
      this.context = context;
    }

    /**
     * Deletes a resource.
     * @example
     * ```js
     * // Before running the sample:
     * // - Enable the API at:
     * //   https://console.developers.google.com/apis/api/youtube.googleapis.com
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
     * const youtube = google.youtube('v3');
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
     *   const res = await youtube.thirdPartyLinks.delete({
     *     // Channel ID to which changes should be applied, for delegation.
     *     externalChannelId: 'placeholder-value',
     *     // Delete the partner links with the given linking token.
     *     linkingToken: 'placeholder-value',
     *     // Do not use. Required for compatibility.
     *     part: 'placeholder-value',
     *     // Type of the link to be deleted.
     *     type: 'placeholder-value',
     *   });
     *   console.log(res.data);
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
    delete(
      params: Params$Resource$Thirdpartylinks$Delete,
      options: StreamMethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Readable>>;
    delete(
      params?: Params$Resource$Thirdpartylinks$Delete,
      options?: MethodOptions
    ): Promise<GaxiosResponseWithHTTP2<void>>;
    delete(
      params: Params$Resource$Thirdpartylinks$Delete,
      options: StreamMethodOptions | BodyResponseCallback<Readable>,
      callback: BodyResponseCallback<Readable>
    ): void;
    delete(
      params: Params$Resource$Thirdpartylinks$Delete,
      options: MethodOptions | BodyResponseCallback<void>,
      callback: BodyResponseCallback<void>
    ): void;
    delete(
      params: Params$Resource$Thirdpartylinks$Delete,
      callback: BodyResponseCallback<void>
    ): void;
    delete(callback: BodyResponseCallback<void>): void;
    delete(
      paramsOrCallback?:
        | Params$Resource$Thirdpartylinks$Delete
        | BodyResponseCallback<void>
        | BodyResponseCallback<Readable>,
      optionsOrCallback?:
        | MethodOptions
        | StreamMethodOptions
        | BodyResponseCallback<void>
        | BodyResponseCallback<Readable>,
      callback?: BodyResponseCallback<void> | BodyResponseCallback<Readable>
    ):
      | void
      | Promise<GaxiosResponseWithHTTP2<void>>
      | Promise<GaxiosResponseWithHTTP2<Readable>> {
      let params = (paramsOrCallback ||
        {}) as Params$Resource$Thirdpartylinks$Delete;
      let options = (optionsOrCallback || {}) as MethodOptions;

      if (typeof paramsOrCallback === 'function') {
        callback = paramsOrCallback;
        params = {} as Params$Resource$Thirdpartylinks$Delete;
        options = {};
      }

      if (typeof optionsOrCallback === 'function') {
        callback = optionsOrCallback;
        options = {};
      }

      const rootUrl = options.rootUrl || 'https://youtube.googleapis.com/';
      const parameters = {
        options: Object.assign(
          {
            url: (rootUrl + '/youtube/v3/thirdPartyLinks').replace(
              /([^:]\/)\/+/g,
              '$1'
            ),
            method: 'DELETE',
            apiVersion: '',
          },
          options
        ),
        params,
        requiredParams: ['linkingToken', 'type'],
        pathParams: [],
        context: this.context,
      };
      if (callback) {
        createAPIRequest<void>(
          parameters,
          callback as BodyResponseCallback<unknown>
        );
      } else {
        return createAPIRequest<void>(parameters);
      }
    }

    /**
     * Inserts a new resource into this collection.
     * @example
     * ```js
     * // Before running the sample:
     * // - Enable the API at:
     * //   https://console.developers.google.com/apis/api/youtube.googleapis.com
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
     * const youtube = google.youtube('v3');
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
     *   const res = await youtube.thirdPartyLinks.insert({
     *     // Channel ID to which changes should be applied, for delegation.
     *     externalChannelId: 'placeholder-value',
     *     // The *part* parameter specifies the thirdPartyLink resource parts that the API request and response will include. Supported values are linkingToken, status, and snippet.
     *     part: 'placeholder-value',
     *
     *     // Request body metadata
     *     requestBody: {
     *       // request body parameters
     *       // {
     *       //   "etag": "my_etag",
     *       //   "kind": "my_kind",
     *       //   "linkingToken": "my_linkingToken",
     *       //   "snippet": {},
     *       //   "status": {}
     *       // }
     *     },
     *   });
     *   console.log(res.data);
     *
     *   // Example response
     *   // {
     *   //   "etag": "my_etag",
     *   //   "kind": "my_kind",
     *   //   "linkingToken": "my_linkingToken",
     *   //   "snippet": {},
     *   //   "status": {}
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
    insert(
      params: Params$Resource$Thirdpartylinks$Insert,
      options: StreamMethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Readable>>;
    insert(
      params?: Params$Resource$Thirdpartylinks$Insert,
      options?: MethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Schema$ThirdPartyLink>>;
    insert(
      params: Params$Resource$Thirdpartylinks$Insert,
      options: StreamMethodOptions | BodyResponseCallback<Readable>,
      callback: BodyResponseCallback<Readable>
    ): void;
    insert(
      params: Params$Resource$Thirdpartylinks$Insert,
      options: MethodOptions | BodyResponseCallback<Schema$ThirdPartyLink>,
      callback: BodyResponseCallback<Schema$ThirdPartyLink>
    ): void;
    insert(
      params: Params$Resource$Thirdpartylinks$Insert,
      callback: BodyResponseCallback<Schema$ThirdPartyLink>
    ): void;
    insert(callback: BodyResponseCallback<Schema$ThirdPartyLink>): void;
    insert(
      paramsOrCallback?:
        | Params$Resource$Thirdpartylinks$Insert
        | BodyResponseCallback<Schema$ThirdPartyLink>
        | BodyResponseCallback<Readable>,
      optionsOrCallback?:
        | MethodOptions
        | StreamMethodOptions
        | BodyResponseCallback<Schema$ThirdPartyLink>
        | BodyResponseCallback<Readable>,
      callback?:
        | BodyResponseCallback<Schema$ThirdPartyLink>
        | BodyResponseCallback<Readable>
    ):
      | void
      | Promise<GaxiosResponseWithHTTP2<Schema$ThirdPartyLink>>
      | Promise<GaxiosResponseWithHTTP2<Readable>> {
      let params = (paramsOrCallback ||
        {}) as Params$Resource$Thirdpartylinks$Insert;
      let options = (optionsOrCallback || {}) as MethodOptions;

      if (typeof paramsOrCallback === 'function') {
        callback = paramsOrCallback;
        params = {} as Params$Resource$Thirdpartylinks$Insert;
        options = {};
      }

      if (typeof optionsOrCallback === 'function') {
        callback = optionsOrCallback;
        options = {};
      }

      const rootUrl = options.rootUrl || 'https://youtube.googleapis.com/';
      const parameters = {
        options: Object.assign(
          {
            url: (rootUrl + '/youtube/v3/thirdPartyLinks').replace(
              /([^:]\/)\/+/g,
              '$1'
            ),
            method: 'POST',
            apiVersion: '',
          },
          options
        ),
        params,
        requiredParams: ['part'],
        pathParams: [],
        context: this.context,
      };
      if (callback) {
        createAPIRequest<Schema$ThirdPartyLink>(
          parameters,
          callback as BodyResponseCallback<unknown>
        );
      } else {
        return createAPIRequest<Schema$ThirdPartyLink>(parameters);
      }
    }

    /**
     * Retrieves a list of resources, possibly filtered.
     * @example
     * ```js
     * // Before running the sample:
     * // - Enable the API at:
     * //   https://console.developers.google.com/apis/api/youtube.googleapis.com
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
     * const youtube = google.youtube('v3');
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
     *   const res = await youtube.thirdPartyLinks.list({
     *     // Channel ID to which changes should be applied, for delegation.
     *     externalChannelId: 'placeholder-value',
     *     // Get a third party link with the given linking token.
     *     linkingToken: 'placeholder-value',
     *     // The *part* parameter specifies the thirdPartyLink resource parts that the API response will include. Supported values are linkingToken, status, and snippet.
     *     part: 'placeholder-value',
     *     // Get a third party link of the given type.
     *     type: 'placeholder-value',
     *   });
     *   console.log(res.data);
     *
     *   // Example response
     *   // {
     *   //   "etag": "my_etag",
     *   //   "items": [],
     *   //   "kind": "my_kind"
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
      params: Params$Resource$Thirdpartylinks$List,
      options: StreamMethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Readable>>;
    list(
      params?: Params$Resource$Thirdpartylinks$List,
      options?: MethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Schema$ThirdPartyLinkListResponse>>;
    list(
      params: Params$Resource$Thirdpartylinks$List,
      options: StreamMethodOptions | BodyResponseCallback<Readable>,
      callback: BodyResponseCallback<Readable>
    ): void;
    list(
      params: Params$Resource$Thirdpartylinks$List,
      options:
        MethodOptions | BodyResponseCallback<Schema$ThirdPartyLinkListResponse>,
      callback: BodyResponseCallback<Schema$ThirdPartyLinkListResponse>
    ): void;
    list(
      params: Params$Resource$Thirdpartylinks$List,
      callback: BodyResponseCallback<Schema$ThirdPartyLinkListResponse>
    ): void;
    list(
      callback: BodyResponseCallback<Schema$ThirdPartyLinkListResponse>
    ): void;
    list(
      paramsOrCallback?:
        | Params$Resource$Thirdpartylinks$List
        | BodyResponseCallback<Schema$ThirdPartyLinkListResponse>
        | BodyResponseCallback<Readable>,
      optionsOrCallback?:
        | MethodOptions
        | StreamMethodOptions
        | BodyResponseCallback<Schema$ThirdPartyLinkListResponse>
        | BodyResponseCallback<Readable>,
      callback?:
        | BodyResponseCallback<Schema$ThirdPartyLinkListResponse>
        | BodyResponseCallback<Readable>
    ):
      | void
      | Promise<GaxiosResponseWithHTTP2<Schema$ThirdPartyLinkListResponse>>
      | Promise<GaxiosResponseWithHTTP2<Readable>> {
      let params = (paramsOrCallback ||
        {}) as Params$Resource$Thirdpartylinks$List;
      let options = (optionsOrCallback || {}) as MethodOptions;

      if (typeof paramsOrCallback === 'function') {
        callback = paramsOrCallback;
        params = {} as Params$Resource$Thirdpartylinks$List;
        options = {};
      }

      if (typeof optionsOrCallback === 'function') {
        callback = optionsOrCallback;
        options = {};
      }

      const rootUrl = options.rootUrl || 'https://youtube.googleapis.com/';
      const parameters = {
        options: Object.assign(
          {
            url: (rootUrl + '/youtube/v3/thirdPartyLinks').replace(
              /([^:]\/)\/+/g,
              '$1'
            ),
            method: 'GET',
            apiVersion: '',
          },
          options
        ),
        params,
        requiredParams: ['part'],
        pathParams: [],
        context: this.context,
      };
      if (callback) {
        createAPIRequest<Schema$ThirdPartyLinkListResponse>(
          parameters,
          callback as BodyResponseCallback<unknown>
        );
      } else {
        return createAPIRequest<Schema$ThirdPartyLinkListResponse>(parameters);
      }
    }

    /**
     * Updates an existing resource.
     * @example
     * ```js
     * // Before running the sample:
     * // - Enable the API at:
     * //   https://console.developers.google.com/apis/api/youtube.googleapis.com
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
     * const youtube = google.youtube('v3');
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
     *   const res = await youtube.thirdPartyLinks.update({
     *     // Channel ID to which changes should be applied, for delegation.
     *     externalChannelId: 'placeholder-value',
     *     // The *part* parameter specifies the thirdPartyLink resource parts that the API request and response will include. Supported values are linkingToken, status, and snippet.
     *     part: 'placeholder-value',
     *
     *     // Request body metadata
     *     requestBody: {
     *       // request body parameters
     *       // {
     *       //   "etag": "my_etag",
     *       //   "kind": "my_kind",
     *       //   "linkingToken": "my_linkingToken",
     *       //   "snippet": {},
     *       //   "status": {}
     *       // }
     *     },
     *   });
     *   console.log(res.data);
     *
     *   // Example response
     *   // {
     *   //   "etag": "my_etag",
     *   //   "kind": "my_kind",
     *   //   "linkingToken": "my_linkingToken",
     *   //   "snippet": {},
     *   //   "status": {}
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
    update(
      params: Params$Resource$Thirdpartylinks$Update,
      options: StreamMethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Readable>>;
    update(
      params?: Params$Resource$Thirdpartylinks$Update,
      options?: MethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Schema$ThirdPartyLink>>;
    update(
      params: Params$Resource$Thirdpartylinks$Update,
      options: StreamMethodOptions | BodyResponseCallback<Readable>,
      callback: BodyResponseCallback<Readable>
    ): void;
    update(
      params: Params$Resource$Thirdpartylinks$Update,
      options: MethodOptions | BodyResponseCallback<Schema$ThirdPartyLink>,
      callback: BodyResponseCallback<Schema$ThirdPartyLink>
    ): void;
    update(
      params: Params$Resource$Thirdpartylinks$Update,
      callback: BodyResponseCallback<Schema$ThirdPartyLink>
    ): void;
    update(callback: BodyResponseCallback<Schema$ThirdPartyLink>): void;
    update(
      paramsOrCallback?:
        | Params$Resource$Thirdpartylinks$Update
        | BodyResponseCallback<Schema$ThirdPartyLink>
        | BodyResponseCallback<Readable>,
      optionsOrCallback?:
        | MethodOptions
        | StreamMethodOptions
        | BodyResponseCallback<Schema$ThirdPartyLink>
        | BodyResponseCallback<Readable>,
      callback?:
        | BodyResponseCallback<Schema$ThirdPartyLink>
        | BodyResponseCallback<Readable>
    ):
      | void
      | Promise<GaxiosResponseWithHTTP2<Schema$ThirdPartyLink>>
      | Promise<GaxiosResponseWithHTTP2<Readable>> {
      let params = (paramsOrCallback ||
        {}) as Params$Resource$Thirdpartylinks$Update;
      let options = (optionsOrCallback || {}) as MethodOptions;

      if (typeof paramsOrCallback === 'function') {
        callback = paramsOrCallback;
        params = {} as Params$Resource$Thirdpartylinks$Update;
        options = {};
      }

      if (typeof optionsOrCallback === 'function') {
        callback = optionsOrCallback;
        options = {};
      }

      const rootUrl = options.rootUrl || 'https://youtube.googleapis.com/';
      const parameters = {
        options: Object.assign(
          {
            url: (rootUrl + '/youtube/v3/thirdPartyLinks').replace(
              /([^:]\/)\/+/g,
              '$1'
            ),
            method: 'PUT',
            apiVersion: '',
          },
          options
        ),
        params,
        requiredParams: ['part'],
        pathParams: [],
        context: this.context,
      };
      if (callback) {
        createAPIRequest<Schema$ThirdPartyLink>(
          parameters,
          callback as BodyResponseCallback<unknown>
        );
      } else {
        return createAPIRequest<Schema$ThirdPartyLink>(parameters);
      }
    }
  }

  export interface Params$Resource$Thirdpartylinks$Delete extends StandardParameters {
    /**
     * Channel ID to which changes should be applied, for delegation.
     */
    externalChannelId?: string;
    /**
     * Delete the partner links with the given linking token.
     */
    linkingToken?: string;
    /**
     * Do not use. Required for compatibility.
     */
    part?: string[];
    /**
     * Type of the link to be deleted.
     */
    type?: string;
  }
  export interface Params$Resource$Thirdpartylinks$Insert extends StandardParameters {
    /**
     * Channel ID to which changes should be applied, for delegation.
     */
    externalChannelId?: string;
    /**
     * The *part* parameter specifies the thirdPartyLink resource parts that the API request and response will include. Supported values are linkingToken, status, and snippet.
     */
    part?: string[];

    /**
     * Request body metadata
     */
    requestBody?: Schema$ThirdPartyLink;
  }
  export interface Params$Resource$Thirdpartylinks$List extends StandardParameters {
    /**
     * Channel ID to which changes should be applied, for delegation.
     */
    externalChannelId?: string;
    /**
     * Get a third party link with the given linking token.
     */
    linkingToken?: string;
    /**
     * The *part* parameter specifies the thirdPartyLink resource parts that the API response will include. Supported values are linkingToken, status, and snippet.
     */
    part?: string[];
    /**
     * Get a third party link of the given type.
     */
    type?: string;
  }
  export interface Params$Resource$Thirdpartylinks$Update extends StandardParameters {
    /**
     * Channel ID to which changes should be applied, for delegation.
     */
    externalChannelId?: string;
    /**
     * The *part* parameter specifies the thirdPartyLink resource parts that the API request and response will include. Supported values are linkingToken, status, and snippet.
     */
    part?: string[];

    /**
     * Request body metadata
     */
    requestBody?: Schema$ThirdPartyLink;
  }

  export class Resource$Thumbnails {
    context: APIRequestContext;
    constructor(context: APIRequestContext) {
      this.context = context;
    }

    /**
     * Uploads a custom video thumbnail to YouTube and sets it for a video, including YouTube Shorts. When uploading a custom thumbnail for a YouTube Short, call this method only after the video finishes processing (when [`processingDetails.processingStatus`](https://developers.google.com/youtube/data/reference/rest/v3/videos#Video.FIELDS.processing_details) is `succeeded`). If called before video processing is complete, the custom thumbnail might not be applied to the Short. This method requires a media upload: send the raw binary image data as the media payload to the `/upload` URI. No JSON metadata body (`ThumbnailDetails`) is accepted; the empty **Request body** section applies only to JSON metadata, not the binary media upload. Uploaded files must meet the following requirements: * **Maximum file size:** 50 MiB (2 MiB for `Movies` category videos; minimum 4 bytes). Uploads larger than 50 MiB return HTTP 413 `uploadTooLarge`; uploads smaller than 4 bytes or larger than 2 MiB for `Movies` videos return HTTP 400 `invalidImage`. * **Accepted media MIME types:** `image/jpeg`, `image/png`, `application/octet-stream` For method-specific error responses, see [thumbnails.set errors](https://developers.google.com/youtube/data/reference/rest/v3/errors#thumbnails_youtube.thumbnails.set). For code examples, see [thumbnails.set code snippets](https://developers.google.com/youtube/data/code_samples/code_snippets?method=thumbnails.set).
     * @example
     * ```js
     * // Before running the sample:
     * // - Enable the API at:
     * //   https://console.developers.google.com/apis/api/youtube.googleapis.com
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
     * const youtube = google.youtube('v3');
     *
     * async function main() {
     *   const auth = new google.auth.GoogleAuth({
     *     // Scopes can be specified either as an array or as a single, space-delimited string.
     *     scopes: [
     *       'https://www.googleapis.com/auth/youtube',
     *       'https://www.googleapis.com/auth/youtube.force-ssl',
     *       'https://www.googleapis.com/auth/youtube.upload',
     *       'https://www.googleapis.com/auth/youtubepartner',
     *     ],
     *   });
     *
     *   // Acquire an auth client, and bind it to all future calls
     *   const authClient = await auth.getClient();
     *   google.options({auth: authClient});
     *
     *   // Do the magic
     *   const res = await youtube.thumbnails.set({
     *     // This parameter is intended exclusively for YouTube content partners. The `onBehalfOfContentOwner` parameter indicates that the request's authorization credentials identify a YouTube CMS user who is acting on behalf of the content owner specified in the parameter value. This parameter is intended for YouTube content partners that own and manage many different YouTube channels. It allows content owners to authenticate once and get access to all their video and channel data, without having to provide authentication credentials for each individual channel. The CMS account that the user authenticates with must be linked to the specified YouTube content owner.
     *     onBehalfOfContentOwner: 'placeholder-value',
     *     // Required. The `videoId` parameter specifies a YouTube video ID for which the custom video thumbnail is being provided.
     *     videoId: 'placeholder-value',
     *
     *     requestBody: {
     *       // request body parameters
     *     },
     *     media: {
     *       mimeType: 'placeholder-value',
     *       body: 'placeholder-value',
     *     },
     *   });
     *   console.log(res.data);
     *
     *   // Example response
     *   // {
     *   //   "etag": "my_etag",
     *   //   "eventId": "my_eventId",
     *   //   "items": [],
     *   //   "kind": "my_kind",
     *   //   "visitorId": "my_visitorId"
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
    set(
      params: Params$Resource$Thumbnails$Set,
      options: StreamMethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Readable>>;
    set(
      params?: Params$Resource$Thumbnails$Set,
      options?: MethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Schema$ThumbnailSetResponse>>;
    set(
      params: Params$Resource$Thumbnails$Set,
      options: StreamMethodOptions | BodyResponseCallback<Readable>,
      callback: BodyResponseCallback<Readable>
    ): void;
    set(
      params: Params$Resource$Thumbnails$Set,
      options:
        MethodOptions | BodyResponseCallback<Schema$ThumbnailSetResponse>,
      callback: BodyResponseCallback<Schema$ThumbnailSetResponse>
    ): void;
    set(
      params: Params$Resource$Thumbnails$Set,
      callback: BodyResponseCallback<Schema$ThumbnailSetResponse>
    ): void;
    set(callback: BodyResponseCallback<Schema$ThumbnailSetResponse>): void;
    set(
      paramsOrCallback?:
        | Params$Resource$Thumbnails$Set
        | BodyResponseCallback<Schema$ThumbnailSetResponse>
        | BodyResponseCallback<Readable>,
      optionsOrCallback?:
        | MethodOptions
        | StreamMethodOptions
        | BodyResponseCallback<Schema$ThumbnailSetResponse>
        | BodyResponseCallback<Readable>,
      callback?:
        | BodyResponseCallback<Schema$ThumbnailSetResponse>
        | BodyResponseCallback<Readable>
    ):
      | void
      | Promise<GaxiosResponseWithHTTP2<Schema$ThumbnailSetResponse>>
      | Promise<GaxiosResponseWithHTTP2<Readable>> {
      let params = (paramsOrCallback || {}) as Params$Resource$Thumbnails$Set;
      let options = (optionsOrCallback || {}) as MethodOptions;

      if (typeof paramsOrCallback === 'function') {
        callback = paramsOrCallback;
        params = {} as Params$Resource$Thumbnails$Set;
        options = {};
      }

      if (typeof optionsOrCallback === 'function') {
        callback = optionsOrCallback;
        options = {};
      }

      const rootUrl = options.rootUrl || 'https://youtube.googleapis.com/';
      const parameters = {
        options: Object.assign(
          {
            url: (rootUrl + '/youtube/v3/thumbnails/set').replace(
              /([^:]\/)\/+/g,
              '$1'
            ),
            method: 'POST',
            apiVersion: '',
          },
          options
        ),
        params,
        mediaUrl: (rootUrl + '/upload/youtube/v3/thumbnails/set').replace(
          /([^:]\/)\/+/g,
          '$1'
        ),
        requiredParams: ['videoId'],
        pathParams: [],
        context: this.context,
      };
      if (callback) {
        createAPIRequest<Schema$ThumbnailSetResponse>(
          parameters,
          callback as BodyResponseCallback<unknown>
        );
      } else {
        return createAPIRequest<Schema$ThumbnailSetResponse>(parameters);
      }
    }
  }

  export interface Params$Resource$Thumbnails$Set extends StandardParameters {
    /**
     * This parameter is intended exclusively for YouTube content partners. The `onBehalfOfContentOwner` parameter indicates that the request's authorization credentials identify a YouTube CMS user who is acting on behalf of the content owner specified in the parameter value. This parameter is intended for YouTube content partners that own and manage many different YouTube channels. It allows content owners to authenticate once and get access to all their video and channel data, without having to provide authentication credentials for each individual channel. The CMS account that the user authenticates with must be linked to the specified YouTube content owner.
     */
    onBehalfOfContentOwner?: string;
    /**
     * Required. The `videoId` parameter specifies a YouTube video ID for which the custom video thumbnail is being provided.
     */
    videoId?: string;

    /**
     * Request body metadata
     */
    requestBody?: {};

    /**
     * Media metadata
     */
    media?: {
      /**
       * Media mime-type
       */
      mimeType?: string;

      /**
       * Media body contents
       */
      body?: any;
    };
  }

  export class Resource$Videoabusereportreasons {
    context: APIRequestContext;
    constructor(context: APIRequestContext) {
      this.context = context;
    }

    /**
     * Retrieves a list of reasons that can be used to report abusive videos. For error responses, see [videoAbuseReportReasons.list errors](https://developers.google.com/youtube/data/reference/rest/v3/errors#videoAbuseReportReasons_youtube.videoAbuseReportReasons.list). For code examples, see [videoAbuseReportReasons.list code snippets](https://developers.google.com/youtube/data/code_samples/code_snippets?method=videoAbuseReportReasons.list).
     * @example
     * ```js
     * // Before running the sample:
     * // - Enable the API at:
     * //   https://console.developers.google.com/apis/api/youtube.googleapis.com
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
     * const youtube = google.youtube('v3');
     *
     * async function main() {
     *   const auth = new google.auth.GoogleAuth({
     *     // Scopes can be specified either as an array or as a single, space-delimited string.
     *     scopes: [
     *       'https://www.googleapis.com/auth/youtube',
     *       'https://www.googleapis.com/auth/youtube.force-ssl',
     *       'https://www.googleapis.com/auth/youtube.readonly',
     *     ],
     *   });
     *
     *   // Acquire an auth client, and bind it to all future calls
     *   const authClient = await auth.getClient();
     *   google.options({auth: authClient});
     *
     *   // Do the magic
     *   const res = await youtube.videoAbuseReportReasons.list({
     *     // Specifies the language used for text values in the API response. The default value is `en-US`. Specify a hyphenated language code supported by YouTube, such as `en-US`, `es`, or `fr` (available from the [`i18nLanguages.list`](https://developers.google.com/youtube/data/reference/rest/v3/i18nLanguages/list) method). Unsupported language codes return an HTTP 400 error; underscore locale identifiers such as `fr_FR` fall back to English (`en-US`).
     *     hl: 'placeholder-value',
     *     // Required. Specifies the `videoAbuseReportReason` resource parts that the API response includes. Supported values are `id` and `snippet`. Setting `part=snippet` also includes the `id` property in each returned resource. To request multiple parts, pass repeated `part` query parameters (for example, `part=id&part=snippet`) rather than a comma-separated list.
     *     part: 'placeholder-value',
     *   });
     *   console.log(res.data);
     *
     *   // Example response
     *   // {
     *   //   "etag": "my_etag",
     *   //   "eventId": "my_eventId",
     *   //   "items": [],
     *   //   "kind": "my_kind",
     *   //   "visitorId": "my_visitorId"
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
      params: Params$Resource$Videoabusereportreasons$List,
      options: StreamMethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Readable>>;
    list(
      params?: Params$Resource$Videoabusereportreasons$List,
      options?: MethodOptions
    ): Promise<
      GaxiosResponseWithHTTP2<Schema$VideoAbuseReportReasonListResponse>
    >;
    list(
      params: Params$Resource$Videoabusereportreasons$List,
      options: StreamMethodOptions | BodyResponseCallback<Readable>,
      callback: BodyResponseCallback<Readable>
    ): void;
    list(
      params: Params$Resource$Videoabusereportreasons$List,
      options:
        | MethodOptions
        | BodyResponseCallback<Schema$VideoAbuseReportReasonListResponse>,
      callback: BodyResponseCallback<Schema$VideoAbuseReportReasonListResponse>
    ): void;
    list(
      params: Params$Resource$Videoabusereportreasons$List,
      callback: BodyResponseCallback<Schema$VideoAbuseReportReasonListResponse>
    ): void;
    list(
      callback: BodyResponseCallback<Schema$VideoAbuseReportReasonListResponse>
    ): void;
    list(
      paramsOrCallback?:
        | Params$Resource$Videoabusereportreasons$List
        | BodyResponseCallback<Schema$VideoAbuseReportReasonListResponse>
        | BodyResponseCallback<Readable>,
      optionsOrCallback?:
        | MethodOptions
        | StreamMethodOptions
        | BodyResponseCallback<Schema$VideoAbuseReportReasonListResponse>
        | BodyResponseCallback<Readable>,
      callback?:
        | BodyResponseCallback<Schema$VideoAbuseReportReasonListResponse>
        | BodyResponseCallback<Readable>
    ):
      | void
      | Promise<
          GaxiosResponseWithHTTP2<Schema$VideoAbuseReportReasonListResponse>
        >
      | Promise<GaxiosResponseWithHTTP2<Readable>> {
      let params = (paramsOrCallback ||
        {}) as Params$Resource$Videoabusereportreasons$List;
      let options = (optionsOrCallback || {}) as MethodOptions;

      if (typeof paramsOrCallback === 'function') {
        callback = paramsOrCallback;
        params = {} as Params$Resource$Videoabusereportreasons$List;
        options = {};
      }

      if (typeof optionsOrCallback === 'function') {
        callback = optionsOrCallback;
        options = {};
      }

      const rootUrl = options.rootUrl || 'https://youtube.googleapis.com/';
      const parameters = {
        options: Object.assign(
          {
            url: (rootUrl + '/youtube/v3/videoAbuseReportReasons').replace(
              /([^:]\/)\/+/g,
              '$1'
            ),
            method: 'GET',
            apiVersion: '',
          },
          options
        ),
        params,
        requiredParams: ['part'],
        pathParams: [],
        context: this.context,
      };
      if (callback) {
        createAPIRequest<Schema$VideoAbuseReportReasonListResponse>(
          parameters,
          callback as BodyResponseCallback<unknown>
        );
      } else {
        return createAPIRequest<Schema$VideoAbuseReportReasonListResponse>(
          parameters
        );
      }
    }
  }

  export interface Params$Resource$Videoabusereportreasons$List extends StandardParameters {
    /**
     * Specifies the language used for text values in the API response. The default value is `en-US`. Specify a hyphenated language code supported by YouTube, such as `en-US`, `es`, or `fr` (available from the [`i18nLanguages.list`](https://developers.google.com/youtube/data/reference/rest/v3/i18nLanguages/list) method). Unsupported language codes return an HTTP 400 error; underscore locale identifiers such as `fr_FR` fall back to English (`en-US`).
     */
    hl?: string;
    /**
     * Required. Specifies the `videoAbuseReportReason` resource parts that the API response includes. Supported values are `id` and `snippet`. Setting `part=snippet` also includes the `id` property in each returned resource. To request multiple parts, pass repeated `part` query parameters (for example, `part=id&part=snippet`) rather than a comma-separated list.
     */
    part?: string[];
  }

  export class Resource$Videocategories {
    context: APIRequestContext;
    constructor(context: APIRequestContext) {
      this.context = context;
    }

    /**
     * Returns a list of categories that can be associated with YouTube videos. Requests don't require OAuth 2.0 authorization; an API key is sufficient. For error responses, see [videoCategories.list errors](https://developers.google.com/youtube/data/reference/rest/v3/errors#videoCategories_youtube.videoCategories.list). For code examples, see [videoCategories.list code snippets](https://developers.google.com/youtube/data/code_samples/code_snippets?method=videoCategories.list).
     * @example
     * ```js
     * // Before running the sample:
     * // - Enable the API at:
     * //   https://console.developers.google.com/apis/api/youtube.googleapis.com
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
     * const youtube = google.youtube('v3');
     *
     * async function main() {
     *   const auth = new google.auth.GoogleAuth({
     *     // Scopes can be specified either as an array or as a single, space-delimited string.
     *     scopes: [
     *       'https://www.googleapis.com/auth/youtube',
     *       'https://www.googleapis.com/auth/youtube.force-ssl',
     *       'https://www.googleapis.com/auth/youtube.readonly',
     *       'https://www.googleapis.com/auth/youtubepartner',
     *     ],
     *   });
     *
     *   // Acquire an auth client, and bind it to all future calls
     *   const authClient = await auth.getClient();
     *   google.options({auth: authClient});
     *
     *   // Do the magic
     *   const res = await youtube.videoCategories.list({
     *     // Specifies the language used for text values in the API response, such as `snippet.title`. Supported values are the language codes returned by [`i18nLanguages.list`](https://developers.google.com/youtube/data/reference/rest/v3/i18nLanguages/list). The default value is `en-US`.
     *     hl: 'placeholder-value',
     *     // Specifies a comma-separated list of video category IDs for the resources to retrieve (without spaces around commas), or specify `id` multiple times (up to 50 IDs by default). Specify exactly one filter parameter (`id` or `regionCode`). Unrecognized category IDs are omitted from the response.
     *     id: 'placeholder-value',
     *     // Required. Specifies the `videoCategory` resource properties that the API response includes. Valid values are `id` and `snippet` (the response includes `snippet` even when only `id` is specified).
     *     part: 'placeholder-value',
     *     // Instructs the API to return the list of video categories available in the specified country. The parameter value is an [ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) country code. Specify exactly one filter parameter (`id` or `regionCode`).
     *     regionCode: 'placeholder-value',
     *   });
     *   console.log(res.data);
     *
     *   // Example response
     *   // {
     *   //   "etag": "my_etag",
     *   //   "eventId": "my_eventId",
     *   //   "items": [],
     *   //   "kind": "my_kind",
     *   //   "nextPageToken": "my_nextPageToken",
     *   //   "pageInfo": {},
     *   //   "prevPageToken": "my_prevPageToken",
     *   //   "tokenPagination": {},
     *   //   "visitorId": "my_visitorId"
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
      params: Params$Resource$Videocategories$List,
      options: StreamMethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Readable>>;
    list(
      params?: Params$Resource$Videocategories$List,
      options?: MethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Schema$VideoCategoryListResponse>>;
    list(
      params: Params$Resource$Videocategories$List,
      options: StreamMethodOptions | BodyResponseCallback<Readable>,
      callback: BodyResponseCallback<Readable>
    ): void;
    list(
      params: Params$Resource$Videocategories$List,
      options:
        MethodOptions | BodyResponseCallback<Schema$VideoCategoryListResponse>,
      callback: BodyResponseCallback<Schema$VideoCategoryListResponse>
    ): void;
    list(
      params: Params$Resource$Videocategories$List,
      callback: BodyResponseCallback<Schema$VideoCategoryListResponse>
    ): void;
    list(
      callback: BodyResponseCallback<Schema$VideoCategoryListResponse>
    ): void;
    list(
      paramsOrCallback?:
        | Params$Resource$Videocategories$List
        | BodyResponseCallback<Schema$VideoCategoryListResponse>
        | BodyResponseCallback<Readable>,
      optionsOrCallback?:
        | MethodOptions
        | StreamMethodOptions
        | BodyResponseCallback<Schema$VideoCategoryListResponse>
        | BodyResponseCallback<Readable>,
      callback?:
        | BodyResponseCallback<Schema$VideoCategoryListResponse>
        | BodyResponseCallback<Readable>
    ):
      | void
      | Promise<GaxiosResponseWithHTTP2<Schema$VideoCategoryListResponse>>
      | Promise<GaxiosResponseWithHTTP2<Readable>> {
      let params = (paramsOrCallback ||
        {}) as Params$Resource$Videocategories$List;
      let options = (optionsOrCallback || {}) as MethodOptions;

      if (typeof paramsOrCallback === 'function') {
        callback = paramsOrCallback;
        params = {} as Params$Resource$Videocategories$List;
        options = {};
      }

      if (typeof optionsOrCallback === 'function') {
        callback = optionsOrCallback;
        options = {};
      }

      const rootUrl = options.rootUrl || 'https://youtube.googleapis.com/';
      const parameters = {
        options: Object.assign(
          {
            url: (rootUrl + '/youtube/v3/videoCategories').replace(
              /([^:]\/)\/+/g,
              '$1'
            ),
            method: 'GET',
            apiVersion: '',
          },
          options
        ),
        params,
        requiredParams: ['part'],
        pathParams: [],
        context: this.context,
      };
      if (callback) {
        createAPIRequest<Schema$VideoCategoryListResponse>(
          parameters,
          callback as BodyResponseCallback<unknown>
        );
      } else {
        return createAPIRequest<Schema$VideoCategoryListResponse>(parameters);
      }
    }
  }

  export interface Params$Resource$Videocategories$List extends StandardParameters {
    /**
     * Specifies the language used for text values in the API response, such as `snippet.title`. Supported values are the language codes returned by [`i18nLanguages.list`](https://developers.google.com/youtube/data/reference/rest/v3/i18nLanguages/list). The default value is `en-US`.
     */
    hl?: string;
    /**
     * Specifies a comma-separated list of video category IDs for the resources to retrieve (without spaces around commas), or specify `id` multiple times (up to 50 IDs by default). Specify exactly one filter parameter (`id` or `regionCode`). Unrecognized category IDs are omitted from the response.
     */
    id?: string[];
    /**
     * Required. Specifies the `videoCategory` resource properties that the API response includes. Valid values are `id` and `snippet` (the response includes `snippet` even when only `id` is specified).
     */
    part?: string[];
    /**
     * Instructs the API to return the list of video categories available in the specified country. The parameter value is an [ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) country code. Specify exactly one filter parameter (`id` or `regionCode`).
     */
    regionCode?: string;
  }

  export class Resource$Videos {
    context: APIRequestContext;
    constructor(context: APIRequestContext) {
      this.context = context;
    }

    /**
     * Retrieves a batch of video statistics for the specified video IDs. This method isn't atomic; invalid, missing, or inaccessible video IDs are omitted from `items` rather than failing the batch. **Authorization:** Public video queries work with an API key. OAuth 2.0 authorization is required for non-public videos and `onBehalfOfContentOwner`. **Quota impact:** A call to this method uses the dedicated Video Batch Get Stats quota bucket (`1` unit per call, with default limits of `10,000` calls per day and `600` calls per minute per project). For error responses, see [YouTube Data API errors](https://developers.google.com/youtube/data/reference/rest/v3/errors).
     * @example
     * ```js
     * // Before running the sample:
     * // - Enable the API at:
     * //   https://console.developers.google.com/apis/api/youtube.googleapis.com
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
     * const youtube = google.youtube('v3');
     *
     * async function main() {
     *   const auth = new google.auth.GoogleAuth({
     *     // Scopes can be specified either as an array or as a single, space-delimited string.
     *     scopes: [
     *       'https://www.googleapis.com/auth/youtube',
     *       'https://www.googleapis.com/auth/youtube.force-ssl',
     *       'https://www.googleapis.com/auth/youtube.readonly',
     *       'https://www.googleapis.com/auth/youtubepartner',
     *     ],
     *   });
     *
     *   // Acquire an auth client, and bind it to all future calls
     *   const authClient = await auth.getClient();
     *   google.options({auth: authClient});
     *
     *   // Do the magic
     *   const res = await youtube.videos.batchGetStats({
     *     // Required. Specifies a comma-separated list (or repeated query parameters) of YouTube video IDs. The number of IDs specified can't exceed 50. Invalid or inaccessible video IDs are omitted from `items`.
     *     id: 'placeholder-value',
     *     // Optional. Indicates that the request's authorization credentials identify a YouTube CMS user who is acting on behalf of the content owner specified in the parameter value. This parameter can only be used in a properly authorized request and is intended exclusively for YouTube content partners. It allows content owners that own and manage multiple YouTube channels to authenticate once and access their video and channel data without providing separate authentication credentials for each individual channel. The CMS account that the user authenticates with must be linked to the specified YouTube content owner.
     *     onBehalfOfContentOwner: 'placeholder-value',
     *     // Required. Specifies a comma-separated list of one or more `videoStat` resource properties that the API response includes. Valid values are `contentDetails`, `id`, `snippet`, and `statistics`.
     *     part: 'placeholder-value',
     *   });
     *   console.log(res.data);
     *
     *   // Example response
     *   // {
     *   //   "etag": "my_etag",
     *   //   "items": [],
     *   //   "kind": "my_kind"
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
    batchGetStats(
      params: Params$Resource$Videos$Batchgetstats,
      options: StreamMethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Readable>>;
    batchGetStats(
      params?: Params$Resource$Videos$Batchgetstats,
      options?: MethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Schema$BatchGetStatsResponse>>;
    batchGetStats(
      params: Params$Resource$Videos$Batchgetstats,
      options: StreamMethodOptions | BodyResponseCallback<Readable>,
      callback: BodyResponseCallback<Readable>
    ): void;
    batchGetStats(
      params: Params$Resource$Videos$Batchgetstats,
      options:
        MethodOptions | BodyResponseCallback<Schema$BatchGetStatsResponse>,
      callback: BodyResponseCallback<Schema$BatchGetStatsResponse>
    ): void;
    batchGetStats(
      params: Params$Resource$Videos$Batchgetstats,
      callback: BodyResponseCallback<Schema$BatchGetStatsResponse>
    ): void;
    batchGetStats(
      callback: BodyResponseCallback<Schema$BatchGetStatsResponse>
    ): void;
    batchGetStats(
      paramsOrCallback?:
        | Params$Resource$Videos$Batchgetstats
        | BodyResponseCallback<Schema$BatchGetStatsResponse>
        | BodyResponseCallback<Readable>,
      optionsOrCallback?:
        | MethodOptions
        | StreamMethodOptions
        | BodyResponseCallback<Schema$BatchGetStatsResponse>
        | BodyResponseCallback<Readable>,
      callback?:
        | BodyResponseCallback<Schema$BatchGetStatsResponse>
        | BodyResponseCallback<Readable>
    ):
      | void
      | Promise<GaxiosResponseWithHTTP2<Schema$BatchGetStatsResponse>>
      | Promise<GaxiosResponseWithHTTP2<Readable>> {
      let params = (paramsOrCallback ||
        {}) as Params$Resource$Videos$Batchgetstats;
      let options = (optionsOrCallback || {}) as MethodOptions;

      if (typeof paramsOrCallback === 'function') {
        callback = paramsOrCallback;
        params = {} as Params$Resource$Videos$Batchgetstats;
        options = {};
      }

      if (typeof optionsOrCallback === 'function') {
        callback = optionsOrCallback;
        options = {};
      }

      const rootUrl = options.rootUrl || 'https://youtube.googleapis.com/';
      const parameters = {
        options: Object.assign(
          {
            url: (rootUrl + '/youtube/v3/videos:batchGetStats').replace(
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
        createAPIRequest<Schema$BatchGetStatsResponse>(
          parameters,
          callback as BodyResponseCallback<unknown>
        );
      } else {
        return createAPIRequest<Schema$BatchGetStatsResponse>(parameters);
      }
    }

    /**
     * Deletes a YouTube video. If successful, this method returns an HTTP `204 No Content` response with an empty body. For method-specific error responses, see [videos.delete errors](https://developers.google.com/youtube/data/reference/rest/v3/errors#videos_youtube.videos.delete). For code examples, see [videos.delete code snippets](https://developers.google.com/youtube/data/code_samples/code_snippets?method=videos.delete).
     * @example
     * ```js
     * // Before running the sample:
     * // - Enable the API at:
     * //   https://console.developers.google.com/apis/api/youtube.googleapis.com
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
     * const youtube = google.youtube('v3');
     *
     * async function main() {
     *   const auth = new google.auth.GoogleAuth({
     *     // Scopes can be specified either as an array or as a single, space-delimited string.
     *     scopes: [
     *       'https://www.googleapis.com/auth/youtube',
     *       'https://www.googleapis.com/auth/youtube.force-ssl',
     *       'https://www.googleapis.com/auth/youtubepartner',
     *     ],
     *   });
     *
     *   // Acquire an auth client, and bind it to all future calls
     *   const authClient = await auth.getClient();
     *   google.options({auth: authClient});
     *
     *   // Do the magic
     *   const res = await youtube.videos.delete({
     *     // Required. Specifies the YouTube video ID for the resource that is being deleted.
     *     id: 'placeholder-value',
     *     // Indicates that the request's authorization credentials identify a YouTube CMS user who is acting on behalf of the content owner specified in the parameter value. This parameter can only be used in a properly authorized request and is intended exclusively for YouTube content partners. It allows content owners that own and manage multiple YouTube channels to authenticate once and access their video and channel data without providing separate authentication credentials for each individual channel. The CMS account that the user authenticates with must be linked to the specified YouTube content owner.
     *     onBehalfOfContentOwner: 'placeholder-value',
     *   });
     *   console.log(res.data);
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
    delete(
      params: Params$Resource$Videos$Delete,
      options: StreamMethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Readable>>;
    delete(
      params?: Params$Resource$Videos$Delete,
      options?: MethodOptions
    ): Promise<GaxiosResponseWithHTTP2<void>>;
    delete(
      params: Params$Resource$Videos$Delete,
      options: StreamMethodOptions | BodyResponseCallback<Readable>,
      callback: BodyResponseCallback<Readable>
    ): void;
    delete(
      params: Params$Resource$Videos$Delete,
      options: MethodOptions | BodyResponseCallback<void>,
      callback: BodyResponseCallback<void>
    ): void;
    delete(
      params: Params$Resource$Videos$Delete,
      callback: BodyResponseCallback<void>
    ): void;
    delete(callback: BodyResponseCallback<void>): void;
    delete(
      paramsOrCallback?:
        | Params$Resource$Videos$Delete
        | BodyResponseCallback<void>
        | BodyResponseCallback<Readable>,
      optionsOrCallback?:
        | MethodOptions
        | StreamMethodOptions
        | BodyResponseCallback<void>
        | BodyResponseCallback<Readable>,
      callback?: BodyResponseCallback<void> | BodyResponseCallback<Readable>
    ):
      | void
      | Promise<GaxiosResponseWithHTTP2<void>>
      | Promise<GaxiosResponseWithHTTP2<Readable>> {
      let params = (paramsOrCallback || {}) as Params$Resource$Videos$Delete;
      let options = (optionsOrCallback || {}) as MethodOptions;

      if (typeof paramsOrCallback === 'function') {
        callback = paramsOrCallback;
        params = {} as Params$Resource$Videos$Delete;
        options = {};
      }

      if (typeof optionsOrCallback === 'function') {
        callback = optionsOrCallback;
        options = {};
      }

      const rootUrl = options.rootUrl || 'https://youtube.googleapis.com/';
      const parameters = {
        options: Object.assign(
          {
            url: (rootUrl + '/youtube/v3/videos').replace(/([^:]\/)\/+/g, '$1'),
            method: 'DELETE',
            apiVersion: '',
          },
          options
        ),
        params,
        requiredParams: ['id'],
        pathParams: [],
        context: this.context,
      };
      if (callback) {
        createAPIRequest<void>(
          parameters,
          callback as BodyResponseCallback<unknown>
        );
      } else {
        return createAPIRequest<void>(parameters);
      }
    }

    /**
     * Retrieves the ratings that the authorized user gave to a list of specified videos. For general error responses, see [General errors](https://developers.google.com/youtube/data/reference/rest/v3/errors#general). For code examples, see [videos.getRating code snippets](https://developers.google.com/youtube/data/code_samples/code_snippets?method=videos.getRating).
     * @example
     * ```js
     * // Before running the sample:
     * // - Enable the API at:
     * //   https://console.developers.google.com/apis/api/youtube.googleapis.com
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
     * const youtube = google.youtube('v3');
     *
     * async function main() {
     *   const auth = new google.auth.GoogleAuth({
     *     // Scopes can be specified either as an array or as a single, space-delimited string.
     *     scopes: [
     *       'https://www.googleapis.com/auth/youtube',
     *       'https://www.googleapis.com/auth/youtube.force-ssl',
     *       'https://www.googleapis.com/auth/youtube.readonly',
     *       'https://www.googleapis.com/auth/youtubepartner',
     *     ],
     *   });
     *
     *   // Acquire an auth client, and bind it to all future calls
     *   const authClient = await auth.getClient();
     *   google.options({auth: authClient});
     *
     *   // Do the magic
     *   const res = await youtube.videos.getRating({
     *     // Required. Specifies a comma-separated list (or repeated query parameters) of up to 50 YouTube video IDs for which you are retrieving rating data. Invalid video IDs are silently omitted from `items`.
     *     id: 'placeholder-value',
     *     // *Note:* This parameter is intended exclusively for YouTube content partners. The *onBehalfOfContentOwner* parameter indicates that the request's authorization credentials identify a YouTube CMS user who is acting on behalf of the content owner specified in the parameter value. This parameter is intended for YouTube content partners that own and manage many different YouTube channels. It allows content owners to authenticate once and get access to all their video and channel data, without having to provide authentication credentials for each individual channel. The CMS account that the user authenticates with must be linked to the specified YouTube content owner.
     *     onBehalfOfContentOwner: 'placeholder-value',
     *   });
     *   console.log(res.data);
     *
     *   // Example response
     *   // {
     *   //   "etag": "my_etag",
     *   //   "eventId": "my_eventId",
     *   //   "items": [],
     *   //   "kind": "my_kind",
     *   //   "visitorId": "my_visitorId"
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
    getRating(
      params: Params$Resource$Videos$Getrating,
      options: StreamMethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Readable>>;
    getRating(
      params?: Params$Resource$Videos$Getrating,
      options?: MethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Schema$VideoGetRatingResponse>>;
    getRating(
      params: Params$Resource$Videos$Getrating,
      options: StreamMethodOptions | BodyResponseCallback<Readable>,
      callback: BodyResponseCallback<Readable>
    ): void;
    getRating(
      params: Params$Resource$Videos$Getrating,
      options:
        MethodOptions | BodyResponseCallback<Schema$VideoGetRatingResponse>,
      callback: BodyResponseCallback<Schema$VideoGetRatingResponse>
    ): void;
    getRating(
      params: Params$Resource$Videos$Getrating,
      callback: BodyResponseCallback<Schema$VideoGetRatingResponse>
    ): void;
    getRating(
      callback: BodyResponseCallback<Schema$VideoGetRatingResponse>
    ): void;
    getRating(
      paramsOrCallback?:
        | Params$Resource$Videos$Getrating
        | BodyResponseCallback<Schema$VideoGetRatingResponse>
        | BodyResponseCallback<Readable>,
      optionsOrCallback?:
        | MethodOptions
        | StreamMethodOptions
        | BodyResponseCallback<Schema$VideoGetRatingResponse>
        | BodyResponseCallback<Readable>,
      callback?:
        | BodyResponseCallback<Schema$VideoGetRatingResponse>
        | BodyResponseCallback<Readable>
    ):
      | void
      | Promise<GaxiosResponseWithHTTP2<Schema$VideoGetRatingResponse>>
      | Promise<GaxiosResponseWithHTTP2<Readable>> {
      let params = (paramsOrCallback || {}) as Params$Resource$Videos$Getrating;
      let options = (optionsOrCallback || {}) as MethodOptions;

      if (typeof paramsOrCallback === 'function') {
        callback = paramsOrCallback;
        params = {} as Params$Resource$Videos$Getrating;
        options = {};
      }

      if (typeof optionsOrCallback === 'function') {
        callback = optionsOrCallback;
        options = {};
      }

      const rootUrl = options.rootUrl || 'https://youtube.googleapis.com/';
      const parameters = {
        options: Object.assign(
          {
            url: (rootUrl + '/youtube/v3/videos/getRating').replace(
              /([^:]\/)\/+/g,
              '$1'
            ),
            method: 'GET',
            apiVersion: '',
          },
          options
        ),
        params,
        requiredParams: ['id'],
        pathParams: [],
        context: this.context,
      };
      if (callback) {
        createAPIRequest<Schema$VideoGetRatingResponse>(
          parameters,
          callback as BodyResponseCallback<unknown>
        );
      } else {
        return createAPIRequest<Schema$VideoGetRatingResponse>(parameters);
      }
    }

    /**
     * Uploads a video to YouTube and optionally sets the video's metadata. This method requires a media upload using the Upload URI; metadata-only requests fail with `400 badRequest`. Uploaded files must conform to these constraints: * **Maximum file size:** `256 GiB` (about 275 GB) * **Accepted media MIME types:** `video/x`, `application/octet-stream` Every part included in the `Video` request body must also appear in the `part` query parameter. No request body properties are required: omitted `snippet.title` defaults to the `Slug` HTTP header or `"unknown"`, omitted `snippet.categoryId` uses the default category, and omitted `status.privacyStatus` defaults to `public`. Writable parts are `brandPartner`, `localizations`, `paidProductPlacementDetails`, `recordingDetails`, `snippet`, and `status`. Within those parts, fields marked `Output only.` on the [`Video`](https://developers.google.com/youtube/data/reference/rest/v3/videos#Video) resource can't be set. **Quota impact:** A call to this method uses the dedicated Video Uploads [quota bucket](https://developers.google.com/youtube/data/determine_quota_cost) (`1` unit per call, with default limits of `100` uploads per day and `100` per minute per project). For method-specific error responses, see [videos.insert errors](https://developers.google.com/youtube/data/reference/rest/v3/errors#videos_youtube.videos.insert). For code examples, see [videos.insert code snippets](https://developers.google.com/youtube/data/code_samples/code_snippets?method=videos.insert).
     * @example
     * ```js
     * // Before running the sample:
     * // - Enable the API at:
     * //   https://console.developers.google.com/apis/api/youtube.googleapis.com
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
     * const youtube = google.youtube('v3');
     *
     * async function main() {
     *   const auth = new google.auth.GoogleAuth({
     *     // Scopes can be specified either as an array or as a single, space-delimited string.
     *     scopes: [
     *       'https://www.googleapis.com/auth/youtube',
     *       'https://www.googleapis.com/auth/youtube.force-ssl',
     *       'https://www.googleapis.com/auth/youtube.upload',
     *       'https://www.googleapis.com/auth/youtubepartner',
     *     ],
     *   });
     *
     *   // Acquire an auth client, and bind it to all future calls
     *   const authClient = await auth.getClient();
     *   google.options({auth: authClient});
     *
     *   // Do the magic
     *   const res = await youtube.videos.insert({
     *     // Should auto-levels be applied to the upload.
     *     autoLevels: 'placeholder-value',
     *     // Indicates whether YouTube should notify channel subscribers about the new video. Set to `true` (default) to notify subscribers, or `false` to suppress notifications.
     *     notifySubscribers: 'placeholder-value',
     *     // Indicates that the request's authorization credentials identify a YouTube CMS user who is acting on behalf of the content owner specified in the parameter value. This parameter can only be used in a properly authorized request and is intended exclusively for YouTube content partners. You must also specify `onBehalfOfContentOwnerChannel` when using this parameter with `videos.insert`. The CMS account that the user authenticates with must be linked to the specified YouTube content owner.
     *     onBehalfOfContentOwner: 'placeholder-value',
     *     // Specifies the YouTube channel ID of the channel to which a video is being added. This parameter can only be used in a properly [authorized request](https://developers.google.com/youtube/data/guides/authentication) and is intended exclusively for YouTube content partners. This parameter is required when `onBehalfOfContentOwner` is set, and can only be used in conjunction with that parameter. The request must be authorized using a CMS account linked to the content owner specified by `onBehalfOfContentOwner`, and the channel specified by `onBehalfOfContentOwnerChannel` must also be linked to that content owner.
     *     onBehalfOfContentOwnerChannel: 'placeholder-value',
     *     // Required. Serves two purposes in this operation: it identifies the properties that the write operation sets as well as the properties that the API response includes. Accepted values are `brandPartner`, `contentDetails`, `id`, `liveStreamingDetails`, `localizations`, `paidProductPlacementDetails`, `player`, `recordingDetails`, `snippet`, `statistics`, and `status`. Parts that don't contain writable values (such as `statistics`) are still included in the API response when specified. Passing `fileDetails`, `processingDetails`, `suggestions`, or `topicDetails` returns `400 unexpectedPart`.
     *     part: 'placeholder-value',
     *     // Should stabilize be applied to the upload.
     *     stabilize: 'placeholder-value',
     *
     *     // Request body metadata
     *     requestBody: {
     *       // request body parameters
     *       // {
     *       //   "ageGating": {},
     *       //   "brandPartner": {},
     *       //   "contentDetails": {},
     *       //   "etag": "my_etag",
     *       //   "fileDetails": {},
     *       //   "id": "my_id",
     *       //   "kind": "my_kind",
     *       //   "liveStreamingDetails": {},
     *       //   "localizations": {},
     *       //   "monetizationDetails": {},
     *       //   "paidProductPlacementDetails": {},
     *       //   "player": {},
     *       //   "processingDetails": {},
     *       //   "projectDetails": {},
     *       //   "recordingDetails": {},
     *       //   "snippet": {},
     *       //   "statistics": {},
     *       //   "status": {},
     *       //   "suggestions": {},
     *       //   "topicDetails": {}
     *       // }
     *     },
     *     media: {
     *       mimeType: 'placeholder-value',
     *       body: 'placeholder-value',
     *     },
     *   });
     *   console.log(res.data);
     *
     *   // Example response
     *   // {
     *   //   "ageGating": {},
     *   //   "brandPartner": {},
     *   //   "contentDetails": {},
     *   //   "etag": "my_etag",
     *   //   "fileDetails": {},
     *   //   "id": "my_id",
     *   //   "kind": "my_kind",
     *   //   "liveStreamingDetails": {},
     *   //   "localizations": {},
     *   //   "monetizationDetails": {},
     *   //   "paidProductPlacementDetails": {},
     *   //   "player": {},
     *   //   "processingDetails": {},
     *   //   "projectDetails": {},
     *   //   "recordingDetails": {},
     *   //   "snippet": {},
     *   //   "statistics": {},
     *   //   "status": {},
     *   //   "suggestions": {},
     *   //   "topicDetails": {}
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
    insert(
      params: Params$Resource$Videos$Insert,
      options: StreamMethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Readable>>;
    insert(
      params?: Params$Resource$Videos$Insert,
      options?: MethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Schema$Video>>;
    insert(
      params: Params$Resource$Videos$Insert,
      options: StreamMethodOptions | BodyResponseCallback<Readable>,
      callback: BodyResponseCallback<Readable>
    ): void;
    insert(
      params: Params$Resource$Videos$Insert,
      options: MethodOptions | BodyResponseCallback<Schema$Video>,
      callback: BodyResponseCallback<Schema$Video>
    ): void;
    insert(
      params: Params$Resource$Videos$Insert,
      callback: BodyResponseCallback<Schema$Video>
    ): void;
    insert(callback: BodyResponseCallback<Schema$Video>): void;
    insert(
      paramsOrCallback?:
        | Params$Resource$Videos$Insert
        | BodyResponseCallback<Schema$Video>
        | BodyResponseCallback<Readable>,
      optionsOrCallback?:
        | MethodOptions
        | StreamMethodOptions
        | BodyResponseCallback<Schema$Video>
        | BodyResponseCallback<Readable>,
      callback?:
        BodyResponseCallback<Schema$Video> | BodyResponseCallback<Readable>
    ):
      | void
      | Promise<GaxiosResponseWithHTTP2<Schema$Video>>
      | Promise<GaxiosResponseWithHTTP2<Readable>> {
      let params = (paramsOrCallback || {}) as Params$Resource$Videos$Insert;
      let options = (optionsOrCallback || {}) as MethodOptions;

      if (typeof paramsOrCallback === 'function') {
        callback = paramsOrCallback;
        params = {} as Params$Resource$Videos$Insert;
        options = {};
      }

      if (typeof optionsOrCallback === 'function') {
        callback = optionsOrCallback;
        options = {};
      }

      const rootUrl = options.rootUrl || 'https://youtube.googleapis.com/';
      const parameters = {
        options: Object.assign(
          {
            url: (rootUrl + '/youtube/v3/videos').replace(/([^:]\/)\/+/g, '$1'),
            method: 'POST',
            apiVersion: '',
          },
          options
        ),
        params,
        mediaUrl: (rootUrl + '/upload/youtube/v3/videos').replace(
          /([^:]\/)\/+/g,
          '$1'
        ),
        requiredParams: ['part'],
        pathParams: [],
        context: this.context,
      };
      if (callback) {
        createAPIRequest<Schema$Video>(
          parameters,
          callback as BodyResponseCallback<unknown>
        );
      } else {
        return createAPIRequest<Schema$Video>(parameters);
      }
    }

    /**
     * Returns a list of videos that match the API request parameters. **Authorization:** Public video queries using `id` or `chart` work with an API key. OAuth 2.0 authorization is required for `myRating`, private videos, the `brandPartner` part, owner-only parts (`fileDetails`, `processingDetails`, and `suggestions`), and `onBehalfOfContentOwner`. For method-specific error responses, see [videos.list errors](https://developers.google.com/youtube/data/reference/rest/v3/errors#videos_youtube.videos.list). For code examples, see [videos.list code snippets](https://developers.google.com/youtube/data/code_samples/code_snippets?method=videos.list).
     * @example
     * ```js
     * // Before running the sample:
     * // - Enable the API at:
     * //   https://console.developers.google.com/apis/api/youtube.googleapis.com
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
     * const youtube = google.youtube('v3');
     *
     * async function main() {
     *   const auth = new google.auth.GoogleAuth({
     *     // Scopes can be specified either as an array or as a single, space-delimited string.
     *     scopes: [
     *       'https://www.googleapis.com/auth/youtube',
     *       'https://www.googleapis.com/auth/youtube.force-ssl',
     *       'https://www.googleapis.com/auth/youtube.readonly',
     *       'https://www.googleapis.com/auth/youtubepartner',
     *     ],
     *   });
     *
     *   // Acquire an auth client, and bind it to all future calls
     *   const authClient = await auth.getClient();
     *   google.options({auth: authClient});
     *
     *   // Do the magic
     *   const res = await youtube.videos.list({
     *     // Identifies the chart that you want to retrieve. Specify exactly one of `chart`, `id`, or `myRating`. Set to `mostPopular` to return the most popular videos for the specified `regionCode` and `videoCategoryId`.
     *     chart: 'placeholder-value',
     *     // Specifies the localization language for metadata in `snippet.localized`. The value must be a language code from [`i18nLanguages.list`](https://developers.google.com/youtube/data/reference/rest/v3/i18nLanguages/list) (for example, `en-GB` or `es-419`; see [`i18nLanguages`](https://developers.google.com/youtube/data/reference/rest/v3/i18nLanguages)). Falls back to default-language metadata if no localization exists.
     *     hl: 'placeholder-value',
     *     // Specifies a comma-separated list of YouTube video IDs (up to 50 IDs per request). Specify exactly one of `chart`, `id`, or `myRating`. Invalid or inaccessible video IDs are omitted from `items`.
     *     id: 'placeholder-value',
     *
     *     locale: 'placeholder-value',
     *     // Specifies the maximum height in pixels of the embedded player returned in the `player.embedHtml` property. Acceptable values are 72 to 8192, inclusive. If both `maxWidth` and `maxHeight` are specified, the embedded player might be shorter than `maxHeight` to preserve the video's aspect ratio.
     *     maxHeight: 'placeholder-value',
     *     // Specifies the maximum number of items returned in the result set. Acceptable values are `1` to `50`, inclusive. The default value is `5`. Supported with `myRating` and `chart`; ignored when using `id`.
     *     maxResults: 'placeholder-value',
     *     // Specifies the maximum width in pixels of the embedded player returned in the `player.embedHtml` property. Acceptable values are 72 to 8192, inclusive. If both `maxWidth` and `maxHeight` are specified, the embedded player might be narrower than `maxWidth` to preserve the video's aspect ratio.
     *     maxWidth: 'placeholder-value',
     *     // Returns videos rated `like` or `dislike` by the authenticated user. Specify exactly one of `chart`, `id`, or `myRating`. Requires OAuth 2.0 authorization. Setting this parameter to `none` skips the rating lookup and returns an empty `items` list. Pagination stops at 1,000 videos even if `pageInfo.totalResults` is higher.
     *     myRating: 'placeholder-value',
     *     // Indicates that the request's authorization credentials identify a YouTube CMS user who is acting on behalf of the content owner specified in the parameter value. This parameter can only be used in a properly authorized request and is intended exclusively for YouTube content partners. It allows content owners that own and manage multiple YouTube channels to authenticate once and access their video and channel data without providing separate authentication credentials for each individual channel. The CMS account that the user authenticates with must be linked to the specified YouTube content owner.
     *     onBehalfOfContentOwner: 'placeholder-value',
     *     // Identifies a specific page in the result set to return. In an API response, `nextPageToken` and `prevPageToken` identify other pages that can be retrieved. Supported with `myRating` and `chart`; not supported with `id`.
     *     pageToken: 'placeholder-value',
     *     // Required. Specifies a comma-separated list of one or more `video` resource properties that the API response includes. Valid values are `brandPartner`, `contentDetails`, `fileDetails`, `id`, `liveStreamingDetails`, `localizations`, `paidProductPlacementDetails`, `player`, `processingDetails`, `recordingDetails`, `snippet`, `statistics`, `status`, `suggestions`, and `topicDetails`.
     *     part: 'placeholder-value',
     *     // Instructs the API to return a chart specific to the specified ISO 3166-1 alpha-2 country code. Use only with `chart`; the default value is `"US"`.
     *     regionCode: 'placeholder-value',
     *     // Identifies the [video category](https://developers.google.com/youtube/data/reference/rest/v3/videoCategories) for which the chart should be retrieved. Use only with `chart`; the default value is `"0"`, which doesn't restrict the chart to a category.
     *     videoCategoryId: 'placeholder-value',
     *   });
     *   console.log(res.data);
     *
     *   // Example response
     *   // {
     *   //   "etag": "my_etag",
     *   //   "eventId": "my_eventId",
     *   //   "items": [],
     *   //   "kind": "my_kind",
     *   //   "nextPageToken": "my_nextPageToken",
     *   //   "pageInfo": {},
     *   //   "prevPageToken": "my_prevPageToken",
     *   //   "tokenPagination": {},
     *   //   "visitorId": "my_visitorId"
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
      params: Params$Resource$Videos$List,
      options: StreamMethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Readable>>;
    list(
      params?: Params$Resource$Videos$List,
      options?: MethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Schema$VideoListResponse>>;
    list(
      params: Params$Resource$Videos$List,
      options: StreamMethodOptions | BodyResponseCallback<Readable>,
      callback: BodyResponseCallback<Readable>
    ): void;
    list(
      params: Params$Resource$Videos$List,
      options: MethodOptions | BodyResponseCallback<Schema$VideoListResponse>,
      callback: BodyResponseCallback<Schema$VideoListResponse>
    ): void;
    list(
      params: Params$Resource$Videos$List,
      callback: BodyResponseCallback<Schema$VideoListResponse>
    ): void;
    list(callback: BodyResponseCallback<Schema$VideoListResponse>): void;
    list(
      paramsOrCallback?:
        | Params$Resource$Videos$List
        | BodyResponseCallback<Schema$VideoListResponse>
        | BodyResponseCallback<Readable>,
      optionsOrCallback?:
        | MethodOptions
        | StreamMethodOptions
        | BodyResponseCallback<Schema$VideoListResponse>
        | BodyResponseCallback<Readable>,
      callback?:
        | BodyResponseCallback<Schema$VideoListResponse>
        | BodyResponseCallback<Readable>
    ):
      | void
      | Promise<GaxiosResponseWithHTTP2<Schema$VideoListResponse>>
      | Promise<GaxiosResponseWithHTTP2<Readable>> {
      let params = (paramsOrCallback || {}) as Params$Resource$Videos$List;
      let options = (optionsOrCallback || {}) as MethodOptions;

      if (typeof paramsOrCallback === 'function') {
        callback = paramsOrCallback;
        params = {} as Params$Resource$Videos$List;
        options = {};
      }

      if (typeof optionsOrCallback === 'function') {
        callback = optionsOrCallback;
        options = {};
      }

      const rootUrl = options.rootUrl || 'https://youtube.googleapis.com/';
      const parameters = {
        options: Object.assign(
          {
            url: (rootUrl + '/youtube/v3/videos').replace(/([^:]\/)\/+/g, '$1'),
            method: 'GET',
            apiVersion: '',
          },
          options
        ),
        params,
        requiredParams: ['part'],
        pathParams: [],
        context: this.context,
      };
      if (callback) {
        createAPIRequest<Schema$VideoListResponse>(
          parameters,
          callback as BodyResponseCallback<unknown>
        );
      } else {
        return createAPIRequest<Schema$VideoListResponse>(parameters);
      }
    }

    /**
     * Adds a like or dislike rating to a video or removes a rating from a video. Rating a video through the API doesn't affect the video's public like or dislike count; it records the authenticated user's personal rating and updates the user's Likes playlist. If successful, this method returns an HTTP `204 No Content` response with an empty body. For method-specific error responses, see [videos.rate errors](https://developers.google.com/youtube/data/reference/rest/v3/errors#videos_youtube.videos.rate). For code examples, see [videos.rate code snippets](https://developers.google.com/youtube/data/code_samples/code_snippets?method=videos.rate).
     * @example
     * ```js
     * // Before running the sample:
     * // - Enable the API at:
     * //   https://console.developers.google.com/apis/api/youtube.googleapis.com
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
     * const youtube = google.youtube('v3');
     *
     * async function main() {
     *   const auth = new google.auth.GoogleAuth({
     *     // Scopes can be specified either as an array or as a single, space-delimited string.
     *     scopes: [
     *       'https://www.googleapis.com/auth/youtube',
     *       'https://www.googleapis.com/auth/youtube.force-ssl',
     *       'https://www.googleapis.com/auth/youtubepartner',
     *     ],
     *   });
     *
     *   // Acquire an auth client, and bind it to all future calls
     *   const authClient = await auth.getClient();
     *   google.options({auth: authClient});
     *
     *   // Do the magic
     *   const res = await youtube.videos.rate({
     *     // Required. Specifies the YouTube video ID of the video that is being rated or having its rating removed.
     *     id: 'placeholder-value',
     *     // Required. Specifies the rating to record: `like` or `dislike` to set a rating, or `none` to remove any rating the authenticated user previously set for the video.
     *     rating: 'placeholder-value',
     *   });
     *   console.log(res.data);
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
    rate(
      params: Params$Resource$Videos$Rate,
      options: StreamMethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Readable>>;
    rate(
      params?: Params$Resource$Videos$Rate,
      options?: MethodOptions
    ): Promise<GaxiosResponseWithHTTP2<void>>;
    rate(
      params: Params$Resource$Videos$Rate,
      options: StreamMethodOptions | BodyResponseCallback<Readable>,
      callback: BodyResponseCallback<Readable>
    ): void;
    rate(
      params: Params$Resource$Videos$Rate,
      options: MethodOptions | BodyResponseCallback<void>,
      callback: BodyResponseCallback<void>
    ): void;
    rate(
      params: Params$Resource$Videos$Rate,
      callback: BodyResponseCallback<void>
    ): void;
    rate(callback: BodyResponseCallback<void>): void;
    rate(
      paramsOrCallback?:
        | Params$Resource$Videos$Rate
        | BodyResponseCallback<void>
        | BodyResponseCallback<Readable>,
      optionsOrCallback?:
        | MethodOptions
        | StreamMethodOptions
        | BodyResponseCallback<void>
        | BodyResponseCallback<Readable>,
      callback?: BodyResponseCallback<void> | BodyResponseCallback<Readable>
    ):
      | void
      | Promise<GaxiosResponseWithHTTP2<void>>
      | Promise<GaxiosResponseWithHTTP2<Readable>> {
      let params = (paramsOrCallback || {}) as Params$Resource$Videos$Rate;
      let options = (optionsOrCallback || {}) as MethodOptions;

      if (typeof paramsOrCallback === 'function') {
        callback = paramsOrCallback;
        params = {} as Params$Resource$Videos$Rate;
        options = {};
      }

      if (typeof optionsOrCallback === 'function') {
        callback = optionsOrCallback;
        options = {};
      }

      const rootUrl = options.rootUrl || 'https://youtube.googleapis.com/';
      const parameters = {
        options: Object.assign(
          {
            url: (rootUrl + '/youtube/v3/videos/rate').replace(
              /([^:]\/)\/+/g,
              '$1'
            ),
            method: 'POST',
            apiVersion: '',
          },
          options
        ),
        params,
        requiredParams: ['id', 'rating'],
        pathParams: [],
        context: this.context,
      };
      if (callback) {
        createAPIRequest<void>(
          parameters,
          callback as BodyResponseCallback<unknown>
        );
      } else {
        return createAPIRequest<void>(parameters);
      }
    }

    /**
     * Reports a video for containing abusive content. If successful, this method returns an HTTP `204 No Content` response with an empty body. For method-specific error responses, see [videos.reportAbuse errors](https://developers.google.com/youtube/data/reference/rest/v3/errors#videos_youtube.videos.reportAbuse).
     * @example
     * ```js
     * // Before running the sample:
     * // - Enable the API at:
     * //   https://console.developers.google.com/apis/api/youtube.googleapis.com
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
     * const youtube = google.youtube('v3');
     *
     * async function main() {
     *   const auth = new google.auth.GoogleAuth({
     *     // Scopes can be specified either as an array or as a single, space-delimited string.
     *     scopes: [
     *       'https://www.googleapis.com/auth/youtube',
     *       'https://www.googleapis.com/auth/youtube.force-ssl',
     *       'https://www.googleapis.com/auth/youtubepartner',
     *     ],
     *   });
     *
     *   // Acquire an auth client, and bind it to all future calls
     *   const authClient = await auth.getClient();
     *   google.options({auth: authClient});
     *
     *   // Do the magic
     *   const res = await youtube.videos.reportAbuse({
     *     // *Note:* This parameter is intended exclusively for YouTube content partners. The *onBehalfOfContentOwner* parameter indicates that the request's authorization credentials identify a YouTube CMS user who is acting on behalf of the content owner specified in the parameter value. This parameter is intended for YouTube content partners that own and manage many different YouTube channels. It allows content owners to authenticate once and get access to all their video and channel data, without having to provide authentication credentials for each individual channel. The CMS account that the user authenticates with must be linked to the specified YouTube content owner.
     *     onBehalfOfContentOwner: 'placeholder-value',
     *
     *     // Request body metadata
     *     requestBody: {
     *       // request body parameters
     *       // {
     *       //   "comments": "my_comments",
     *       //   "language": "my_language",
     *       //   "reasonId": "my_reasonId",
     *       //   "secondaryReasonId": "my_secondaryReasonId",
     *       //   "videoId": "my_videoId"
     *       // }
     *     },
     *   });
     *   console.log(res.data);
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
    reportAbuse(
      params: Params$Resource$Videos$Reportabuse,
      options: StreamMethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Readable>>;
    reportAbuse(
      params?: Params$Resource$Videos$Reportabuse,
      options?: MethodOptions
    ): Promise<GaxiosResponseWithHTTP2<void>>;
    reportAbuse(
      params: Params$Resource$Videos$Reportabuse,
      options: StreamMethodOptions | BodyResponseCallback<Readable>,
      callback: BodyResponseCallback<Readable>
    ): void;
    reportAbuse(
      params: Params$Resource$Videos$Reportabuse,
      options: MethodOptions | BodyResponseCallback<void>,
      callback: BodyResponseCallback<void>
    ): void;
    reportAbuse(
      params: Params$Resource$Videos$Reportabuse,
      callback: BodyResponseCallback<void>
    ): void;
    reportAbuse(callback: BodyResponseCallback<void>): void;
    reportAbuse(
      paramsOrCallback?:
        | Params$Resource$Videos$Reportabuse
        | BodyResponseCallback<void>
        | BodyResponseCallback<Readable>,
      optionsOrCallback?:
        | MethodOptions
        | StreamMethodOptions
        | BodyResponseCallback<void>
        | BodyResponseCallback<Readable>,
      callback?: BodyResponseCallback<void> | BodyResponseCallback<Readable>
    ):
      | void
      | Promise<GaxiosResponseWithHTTP2<void>>
      | Promise<GaxiosResponseWithHTTP2<Readable>> {
      let params = (paramsOrCallback ||
        {}) as Params$Resource$Videos$Reportabuse;
      let options = (optionsOrCallback || {}) as MethodOptions;

      if (typeof paramsOrCallback === 'function') {
        callback = paramsOrCallback;
        params = {} as Params$Resource$Videos$Reportabuse;
        options = {};
      }

      if (typeof optionsOrCallback === 'function') {
        callback = optionsOrCallback;
        options = {};
      }

      const rootUrl = options.rootUrl || 'https://youtube.googleapis.com/';
      const parameters = {
        options: Object.assign(
          {
            url: (rootUrl + '/youtube/v3/videos/reportAbuse').replace(
              /([^:]\/)\/+/g,
              '$1'
            ),
            method: 'POST',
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
        createAPIRequest<void>(
          parameters,
          callback as BodyResponseCallback<unknown>
        );
      } else {
        return createAPIRequest<void>(parameters);
      }
    }

    /**
     * Updates a video's metadata. In the `Video` request body, `id` is required, and every part included in the body must also appear in the `part` query parameter. When `part` includes `snippet` and `snippet` is updated, both `snippet.title` and `snippet.categoryId` are required. Updating `snippet.title` is blocked while a Title Test & Compare experiment is active. Writable parts are `brandPartner`, `localizations`, `paidProductPlacementDetails`, `recordingDetails`, `snippet`, and `status`. Within those parts, fields marked `Output only.` on the [`Video`](https://developers.google.com/youtube/data/reference/rest/v3/videos#Video) resource can't be set. When updating a part, omitted properties such as `snippet.description` and `snippet.tags` are cleared, `snippet.defaultAudioLanguage` resets to `"en-US"`, `status.embeddable` and `status.publicStatsViewable` reset to `false`, `status.license` resets to `youtube`, and including `brandPartner` in `part` with an empty or omitted `brandPartner` object removes an existing brand partner link. Omitting `status.privacyStatus`, `status.selfDeclaredMadeForKids`, `status.containsSyntheticMedia`, `snippet.defaultLanguage`, or `recordingDetails.recordingDate` preserves the existing value, except that updating `status` on forced-private or members-only videos requires sending the current `status.privacyStatus` value to avoid a `403 forbiddenPrivacySetting` error. For method-specific error responses, see [videos.update errors](https://developers.google.com/youtube/data/reference/rest/v3/errors#videos_youtube.videos.update). For code examples, see [videos.update code snippets](https://developers.google.com/youtube/data/code_samples/code_snippets?method=videos.update).
     * @example
     * ```js
     * // Before running the sample:
     * // - Enable the API at:
     * //   https://console.developers.google.com/apis/api/youtube.googleapis.com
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
     * const youtube = google.youtube('v3');
     *
     * async function main() {
     *   const auth = new google.auth.GoogleAuth({
     *     // Scopes can be specified either as an array or as a single, space-delimited string.
     *     scopes: [
     *       'https://www.googleapis.com/auth/youtube',
     *       'https://www.googleapis.com/auth/youtube.force-ssl',
     *       'https://www.googleapis.com/auth/youtubepartner',
     *     ],
     *   });
     *
     *   // Acquire an auth client, and bind it to all future calls
     *   const authClient = await auth.getClient();
     *   google.options({auth: authClient});
     *
     *   // Do the magic
     *   const res = await youtube.videos.update({
     *     // Indicates that the request's authorization credentials identify a YouTube CMS user who is acting on behalf of the content owner specified in the parameter value. This parameter can only be used in a properly authorized request and is intended exclusively for YouTube content partners. It allows content owners that own and manage multiple YouTube channels to authenticate once and access their video and channel data without providing separate authentication credentials for each individual channel. The CMS account that the user authenticates with must be linked to the specified YouTube content owner.
     *     onBehalfOfContentOwner: 'placeholder-value',
     *     // Required. Serves two purposes in this operation: it identifies the properties that the write operation sets as well as the properties that the API response includes. Valid values are `brandPartner`, `contentDetails`, `fileDetails`, `id`, `liveStreamingDetails`, `localizations`, `paidProductPlacementDetails`, `player`, `processingDetails`, `recordingDetails`, `snippet`, `statistics`, `status`, `suggestions`, and `topicDetails`. When updating a writable part, omitted properties are cleared or reset to their defaults except for the preserved fields listed in the method description (including the `status.privacyStatus` requirement for forced-private and members-only videos). Parts that don't contain writable values (such as `statistics`) are still included in the API response when specified.
     *     part: 'placeholder-value',
     *
     *     // Request body metadata
     *     requestBody: {
     *       // request body parameters
     *       // {
     *       //   "ageGating": {},
     *       //   "brandPartner": {},
     *       //   "contentDetails": {},
     *       //   "etag": "my_etag",
     *       //   "fileDetails": {},
     *       //   "id": "my_id",
     *       //   "kind": "my_kind",
     *       //   "liveStreamingDetails": {},
     *       //   "localizations": {},
     *       //   "monetizationDetails": {},
     *       //   "paidProductPlacementDetails": {},
     *       //   "player": {},
     *       //   "processingDetails": {},
     *       //   "projectDetails": {},
     *       //   "recordingDetails": {},
     *       //   "snippet": {},
     *       //   "statistics": {},
     *       //   "status": {},
     *       //   "suggestions": {},
     *       //   "topicDetails": {}
     *       // }
     *     },
     *   });
     *   console.log(res.data);
     *
     *   // Example response
     *   // {
     *   //   "ageGating": {},
     *   //   "brandPartner": {},
     *   //   "contentDetails": {},
     *   //   "etag": "my_etag",
     *   //   "fileDetails": {},
     *   //   "id": "my_id",
     *   //   "kind": "my_kind",
     *   //   "liveStreamingDetails": {},
     *   //   "localizations": {},
     *   //   "monetizationDetails": {},
     *   //   "paidProductPlacementDetails": {},
     *   //   "player": {},
     *   //   "processingDetails": {},
     *   //   "projectDetails": {},
     *   //   "recordingDetails": {},
     *   //   "snippet": {},
     *   //   "statistics": {},
     *   //   "status": {},
     *   //   "suggestions": {},
     *   //   "topicDetails": {}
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
    update(
      params: Params$Resource$Videos$Update,
      options: StreamMethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Readable>>;
    update(
      params?: Params$Resource$Videos$Update,
      options?: MethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Schema$Video>>;
    update(
      params: Params$Resource$Videos$Update,
      options: StreamMethodOptions | BodyResponseCallback<Readable>,
      callback: BodyResponseCallback<Readable>
    ): void;
    update(
      params: Params$Resource$Videos$Update,
      options: MethodOptions | BodyResponseCallback<Schema$Video>,
      callback: BodyResponseCallback<Schema$Video>
    ): void;
    update(
      params: Params$Resource$Videos$Update,
      callback: BodyResponseCallback<Schema$Video>
    ): void;
    update(callback: BodyResponseCallback<Schema$Video>): void;
    update(
      paramsOrCallback?:
        | Params$Resource$Videos$Update
        | BodyResponseCallback<Schema$Video>
        | BodyResponseCallback<Readable>,
      optionsOrCallback?:
        | MethodOptions
        | StreamMethodOptions
        | BodyResponseCallback<Schema$Video>
        | BodyResponseCallback<Readable>,
      callback?:
        BodyResponseCallback<Schema$Video> | BodyResponseCallback<Readable>
    ):
      | void
      | Promise<GaxiosResponseWithHTTP2<Schema$Video>>
      | Promise<GaxiosResponseWithHTTP2<Readable>> {
      let params = (paramsOrCallback || {}) as Params$Resource$Videos$Update;
      let options = (optionsOrCallback || {}) as MethodOptions;

      if (typeof paramsOrCallback === 'function') {
        callback = paramsOrCallback;
        params = {} as Params$Resource$Videos$Update;
        options = {};
      }

      if (typeof optionsOrCallback === 'function') {
        callback = optionsOrCallback;
        options = {};
      }

      const rootUrl = options.rootUrl || 'https://youtube.googleapis.com/';
      const parameters = {
        options: Object.assign(
          {
            url: (rootUrl + '/youtube/v3/videos').replace(/([^:]\/)\/+/g, '$1'),
            method: 'PUT',
            apiVersion: '',
          },
          options
        ),
        params,
        requiredParams: ['part'],
        pathParams: [],
        context: this.context,
      };
      if (callback) {
        createAPIRequest<Schema$Video>(
          parameters,
          callback as BodyResponseCallback<unknown>
        );
      } else {
        return createAPIRequest<Schema$Video>(parameters);
      }
    }
  }

  export interface Params$Resource$Videos$Batchgetstats extends StandardParameters {
    /**
     * Required. Specifies a comma-separated list (or repeated query parameters) of YouTube video IDs. The number of IDs specified can't exceed 50. Invalid or inaccessible video IDs are omitted from `items`.
     */
    id?: string[];
    /**
     * Optional. Indicates that the request's authorization credentials identify a YouTube CMS user who is acting on behalf of the content owner specified in the parameter value. This parameter can only be used in a properly authorized request and is intended exclusively for YouTube content partners. It allows content owners that own and manage multiple YouTube channels to authenticate once and access their video and channel data without providing separate authentication credentials for each individual channel. The CMS account that the user authenticates with must be linked to the specified YouTube content owner.
     */
    onBehalfOfContentOwner?: string;
    /**
     * Required. Specifies a comma-separated list of one or more `videoStat` resource properties that the API response includes. Valid values are `contentDetails`, `id`, `snippet`, and `statistics`.
     */
    part?: string[];
  }
  export interface Params$Resource$Videos$Delete extends StandardParameters {
    /**
     * Required. Specifies the YouTube video ID for the resource that is being deleted.
     */
    id?: string;
    /**
     * Indicates that the request's authorization credentials identify a YouTube CMS user who is acting on behalf of the content owner specified in the parameter value. This parameter can only be used in a properly authorized request and is intended exclusively for YouTube content partners. It allows content owners that own and manage multiple YouTube channels to authenticate once and access their video and channel data without providing separate authentication credentials for each individual channel. The CMS account that the user authenticates with must be linked to the specified YouTube content owner.
     */
    onBehalfOfContentOwner?: string;
  }
  export interface Params$Resource$Videos$Getrating extends StandardParameters {
    /**
     * Required. Specifies a comma-separated list (or repeated query parameters) of up to 50 YouTube video IDs for which you are retrieving rating data. Invalid video IDs are silently omitted from `items`.
     */
    id?: string[];
    /**
     * *Note:* This parameter is intended exclusively for YouTube content partners. The *onBehalfOfContentOwner* parameter indicates that the request's authorization credentials identify a YouTube CMS user who is acting on behalf of the content owner specified in the parameter value. This parameter is intended for YouTube content partners that own and manage many different YouTube channels. It allows content owners to authenticate once and get access to all their video and channel data, without having to provide authentication credentials for each individual channel. The CMS account that the user authenticates with must be linked to the specified YouTube content owner.
     */
    onBehalfOfContentOwner?: string;
  }
  export interface Params$Resource$Videos$Insert extends StandardParameters {
    /**
     * Should auto-levels be applied to the upload.
     */
    autoLevels?: boolean;
    /**
     * Indicates whether YouTube should notify channel subscribers about the new video. Set to `true` (default) to notify subscribers, or `false` to suppress notifications.
     */
    notifySubscribers?: boolean;
    /**
     * Indicates that the request's authorization credentials identify a YouTube CMS user who is acting on behalf of the content owner specified in the parameter value. This parameter can only be used in a properly authorized request and is intended exclusively for YouTube content partners. You must also specify `onBehalfOfContentOwnerChannel` when using this parameter with `videos.insert`. The CMS account that the user authenticates with must be linked to the specified YouTube content owner.
     */
    onBehalfOfContentOwner?: string;
    /**
     * Specifies the YouTube channel ID of the channel to which a video is being added. This parameter can only be used in a properly [authorized request](https://developers.google.com/youtube/data/guides/authentication) and is intended exclusively for YouTube content partners. This parameter is required when `onBehalfOfContentOwner` is set, and can only be used in conjunction with that parameter. The request must be authorized using a CMS account linked to the content owner specified by `onBehalfOfContentOwner`, and the channel specified by `onBehalfOfContentOwnerChannel` must also be linked to that content owner.
     */
    onBehalfOfContentOwnerChannel?: string;
    /**
     * Required. Serves two purposes in this operation: it identifies the properties that the write operation sets as well as the properties that the API response includes. Accepted values are `brandPartner`, `contentDetails`, `id`, `liveStreamingDetails`, `localizations`, `paidProductPlacementDetails`, `player`, `recordingDetails`, `snippet`, `statistics`, and `status`. Parts that don't contain writable values (such as `statistics`) are still included in the API response when specified. Passing `fileDetails`, `processingDetails`, `suggestions`, or `topicDetails` returns `400 unexpectedPart`.
     */
    part?: string[];
    /**
     * Should stabilize be applied to the upload.
     */
    stabilize?: boolean;

    /**
     * Request body metadata
     */
    requestBody?: Schema$Video;

    /**
     * Media metadata
     */
    media?: {
      /**
       * Media mime-type
       */
      mimeType?: string;

      /**
       * Media body contents
       */
      body?: any;
    };
  }
  export interface Params$Resource$Videos$List extends StandardParameters {
    /**
     * Identifies the chart that you want to retrieve. Specify exactly one of `chart`, `id`, or `myRating`. Set to `mostPopular` to return the most popular videos for the specified `regionCode` and `videoCategoryId`.
     */
    chart?: string;
    /**
     * Specifies the localization language for metadata in `snippet.localized`. The value must be a language code from [`i18nLanguages.list`](https://developers.google.com/youtube/data/reference/rest/v3/i18nLanguages/list) (for example, `en-GB` or `es-419`; see [`i18nLanguages`](https://developers.google.com/youtube/data/reference/rest/v3/i18nLanguages)). Falls back to default-language metadata if no localization exists.
     */
    hl?: string;
    /**
     * Specifies a comma-separated list of YouTube video IDs (up to 50 IDs per request). Specify exactly one of `chart`, `id`, or `myRating`. Invalid or inaccessible video IDs are omitted from `items`.
     */
    id?: string[];
    /**
     *
     */
    locale?: string;
    /**
     * Specifies the maximum height in pixels of the embedded player returned in the `player.embedHtml` property. Acceptable values are 72 to 8192, inclusive. If both `maxWidth` and `maxHeight` are specified, the embedded player might be shorter than `maxHeight` to preserve the video's aspect ratio.
     */
    maxHeight?: number;
    /**
     * Specifies the maximum number of items returned in the result set. Acceptable values are `1` to `50`, inclusive. The default value is `5`. Supported with `myRating` and `chart`; ignored when using `id`.
     */
    maxResults?: number;
    /**
     * Specifies the maximum width in pixels of the embedded player returned in the `player.embedHtml` property. Acceptable values are 72 to 8192, inclusive. If both `maxWidth` and `maxHeight` are specified, the embedded player might be narrower than `maxWidth` to preserve the video's aspect ratio.
     */
    maxWidth?: number;
    /**
     * Returns videos rated `like` or `dislike` by the authenticated user. Specify exactly one of `chart`, `id`, or `myRating`. Requires OAuth 2.0 authorization. Setting this parameter to `none` skips the rating lookup and returns an empty `items` list. Pagination stops at 1,000 videos even if `pageInfo.totalResults` is higher.
     */
    myRating?: string;
    /**
     * Indicates that the request's authorization credentials identify a YouTube CMS user who is acting on behalf of the content owner specified in the parameter value. This parameter can only be used in a properly authorized request and is intended exclusively for YouTube content partners. It allows content owners that own and manage multiple YouTube channels to authenticate once and access their video and channel data without providing separate authentication credentials for each individual channel. The CMS account that the user authenticates with must be linked to the specified YouTube content owner.
     */
    onBehalfOfContentOwner?: string;
    /**
     * Identifies a specific page in the result set to return. In an API response, `nextPageToken` and `prevPageToken` identify other pages that can be retrieved. Supported with `myRating` and `chart`; not supported with `id`.
     */
    pageToken?: string;
    /**
     * Required. Specifies a comma-separated list of one or more `video` resource properties that the API response includes. Valid values are `brandPartner`, `contentDetails`, `fileDetails`, `id`, `liveStreamingDetails`, `localizations`, `paidProductPlacementDetails`, `player`, `processingDetails`, `recordingDetails`, `snippet`, `statistics`, `status`, `suggestions`, and `topicDetails`.
     */
    part?: string[];
    /**
     * Instructs the API to return a chart specific to the specified ISO 3166-1 alpha-2 country code. Use only with `chart`; the default value is `"US"`.
     */
    regionCode?: string;
    /**
     * Identifies the [video category](https://developers.google.com/youtube/data/reference/rest/v3/videoCategories) for which the chart should be retrieved. Use only with `chart`; the default value is `"0"`, which doesn't restrict the chart to a category.
     */
    videoCategoryId?: string;
  }
  export interface Params$Resource$Videos$Rate extends StandardParameters {
    /**
     * Required. Specifies the YouTube video ID of the video that is being rated or having its rating removed.
     */
    id?: string;
    /**
     * Required. Specifies the rating to record: `like` or `dislike` to set a rating, or `none` to remove any rating the authenticated user previously set for the video.
     */
    rating?: string;
  }
  export interface Params$Resource$Videos$Reportabuse extends StandardParameters {
    /**
     * *Note:* This parameter is intended exclusively for YouTube content partners. The *onBehalfOfContentOwner* parameter indicates that the request's authorization credentials identify a YouTube CMS user who is acting on behalf of the content owner specified in the parameter value. This parameter is intended for YouTube content partners that own and manage many different YouTube channels. It allows content owners to authenticate once and get access to all their video and channel data, without having to provide authentication credentials for each individual channel. The CMS account that the user authenticates with must be linked to the specified YouTube content owner.
     */
    onBehalfOfContentOwner?: string;

    /**
     * Request body metadata
     */
    requestBody?: Schema$VideoAbuseReport;
  }
  export interface Params$Resource$Videos$Update extends StandardParameters {
    /**
     * Indicates that the request's authorization credentials identify a YouTube CMS user who is acting on behalf of the content owner specified in the parameter value. This parameter can only be used in a properly authorized request and is intended exclusively for YouTube content partners. It allows content owners that own and manage multiple YouTube channels to authenticate once and access their video and channel data without providing separate authentication credentials for each individual channel. The CMS account that the user authenticates with must be linked to the specified YouTube content owner.
     */
    onBehalfOfContentOwner?: string;
    /**
     * Required. Serves two purposes in this operation: it identifies the properties that the write operation sets as well as the properties that the API response includes. Valid values are `brandPartner`, `contentDetails`, `fileDetails`, `id`, `liveStreamingDetails`, `localizations`, `paidProductPlacementDetails`, `player`, `processingDetails`, `recordingDetails`, `snippet`, `statistics`, `status`, `suggestions`, and `topicDetails`. When updating a writable part, omitted properties are cleared or reset to their defaults except for the preserved fields listed in the method description (including the `status.privacyStatus` requirement for forced-private and members-only videos). Parts that don't contain writable values (such as `statistics`) are still included in the API response when specified.
     */
    part?: string[];

    /**
     * Request body metadata
     */
    requestBody?: Schema$Video;
  }

  export class Resource$Videotrainability {
    context: APIRequestContext;
    constructor(context: APIRequestContext) {
      this.context = context;
    }

    /**
     * Returns the trainability status of a video. Calling this method doesn't require authentication, an API key, or YouTube Data API quota units. Authenticated requests are also accepted. If the requested video isn't found or isn't accessible, the API returns HTTP 200 with `permitted` set to `["None"]`. For method-specific error responses, see [videoTrainability.get errors](https://developers.google.com/youtube/data/reference/rest/v3/errors#videoTrainability_youtube.videoTrainability.get).
     * @example
     * ```js
     * // Before running the sample:
     * // - Enable the API at:
     * //   https://console.developers.google.com/apis/api/youtube.googleapis.com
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
     * const youtube = google.youtube('v3');
     *
     * async function main() {
     *   const auth = new google.auth.GoogleAuth({
     *     // Scopes can be specified either as an array or as a single, space-delimited string.
     *     scopes: [
     *       'https://www.googleapis.com/auth/youtube',
     *       'https://www.googleapis.com/auth/youtube.force-ssl',
     *       'https://www.googleapis.com/auth/youtube.readonly',
     *       'https://www.googleapis.com/auth/youtubepartner',
     *     ],
     *   });
     *
     *   // Acquire an auth client, and bind it to all future calls
     *   const authClient = await auth.getClient();
     *   google.options({auth: authClient});
     *
     *   // Do the magic
     *   const res = await youtube.videoTrainability.get({
     *     // The ID of the video to retrieve. You must provide a video ID.
     *     id: 'placeholder-value',
     *   });
     *   console.log(res.data);
     *
     *   // Example response
     *   // {
     *   //   "etag": "my_etag",
     *   //   "kind": "my_kind",
     *   //   "permitted": [],
     *   //   "videoId": "my_videoId"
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
      params: Params$Resource$Videotrainability$Get,
      options: StreamMethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Readable>>;
    get(
      params?: Params$Resource$Videotrainability$Get,
      options?: MethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Schema$VideoTrainability>>;
    get(
      params: Params$Resource$Videotrainability$Get,
      options: StreamMethodOptions | BodyResponseCallback<Readable>,
      callback: BodyResponseCallback<Readable>
    ): void;
    get(
      params: Params$Resource$Videotrainability$Get,
      options: MethodOptions | BodyResponseCallback<Schema$VideoTrainability>,
      callback: BodyResponseCallback<Schema$VideoTrainability>
    ): void;
    get(
      params: Params$Resource$Videotrainability$Get,
      callback: BodyResponseCallback<Schema$VideoTrainability>
    ): void;
    get(callback: BodyResponseCallback<Schema$VideoTrainability>): void;
    get(
      paramsOrCallback?:
        | Params$Resource$Videotrainability$Get
        | BodyResponseCallback<Schema$VideoTrainability>
        | BodyResponseCallback<Readable>,
      optionsOrCallback?:
        | MethodOptions
        | StreamMethodOptions
        | BodyResponseCallback<Schema$VideoTrainability>
        | BodyResponseCallback<Readable>,
      callback?:
        | BodyResponseCallback<Schema$VideoTrainability>
        | BodyResponseCallback<Readable>
    ):
      | void
      | Promise<GaxiosResponseWithHTTP2<Schema$VideoTrainability>>
      | Promise<GaxiosResponseWithHTTP2<Readable>> {
      let params = (paramsOrCallback ||
        {}) as Params$Resource$Videotrainability$Get;
      let options = (optionsOrCallback || {}) as MethodOptions;

      if (typeof paramsOrCallback === 'function') {
        callback = paramsOrCallback;
        params = {} as Params$Resource$Videotrainability$Get;
        options = {};
      }

      if (typeof optionsOrCallback === 'function') {
        callback = optionsOrCallback;
        options = {};
      }

      const rootUrl = options.rootUrl || 'https://youtube.googleapis.com/';
      const parameters = {
        options: Object.assign(
          {
            url: (rootUrl + '/youtube/v3/videoTrainability').replace(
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
        createAPIRequest<Schema$VideoTrainability>(
          parameters,
          callback as BodyResponseCallback<unknown>
        );
      } else {
        return createAPIRequest<Schema$VideoTrainability>(parameters);
      }
    }
  }

  export interface Params$Resource$Videotrainability$Get extends StandardParameters {
    /**
     * The ID of the video to retrieve. You must provide a video ID.
     */
    id?: string;
  }

  export class Resource$Watermarks {
    context: APIRequestContext;
    constructor(context: APIRequestContext) {
      this.context = context;
    }

    /**
     * Uploads a watermark image to YouTube and sets it for a channel. Every request must include both an uploaded image and an `InvideoBranding` JSON request body (`timing` is required), sent to the upload URI (`/upload/youtube/v3/watermarks/set`). Requests sent to the metadata-only URI without image media fail. Uploaded images must meet the following requirements: * **Aspect ratio:** Square (1:1) * **Dimensions:** 150x150 pixels to 1920x1920 pixels * **Maximum file size:** 1 MiB (uploads between 1 MiB and 10 MiB are rejected with HTTP 400 `badRequest`; uploads over 10 MiB fail with HTTP 413 `uploadTooLarge`) * **Accepted media MIME types:** `image/jpeg`, `image/png`, `application/octet-stream` If successful, this method returns an HTTP `204 No Content` response with an empty body. For method-specific error responses, see [watermarks.set errors](https://developers.google.com/youtube/data/reference/rest/v3/errors#watermarks_youtube.watermarks.set).
     * @example
     * ```js
     * // Before running the sample:
     * // - Enable the API at:
     * //   https://console.developers.google.com/apis/api/youtube.googleapis.com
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
     * const youtube = google.youtube('v3');
     *
     * async function main() {
     *   const auth = new google.auth.GoogleAuth({
     *     // Scopes can be specified either as an array or as a single, space-delimited string.
     *     scopes: [
     *       'https://www.googleapis.com/auth/youtube',
     *       'https://www.googleapis.com/auth/youtube.force-ssl',
     *       'https://www.googleapis.com/auth/youtube.upload',
     *       'https://www.googleapis.com/auth/youtubepartner',
     *     ],
     *   });
     *
     *   // Acquire an auth client, and bind it to all future calls
     *   const authClient = await auth.getClient();
     *   google.options({auth: authClient});
     *
     *   // Do the magic
     *   const res = await youtube.watermarks.set({
     *     // Required. Specifies the YouTube channel ID for which the watermark is being provided. The authenticated user must have write permission on the specified channel.
     *     channelId: 'placeholder-value',
     *     // Intended exclusively for YouTube content partners and valid only in an [authorized request](https://developers.google.com/youtube/data/guides/authentication). Indicates that the request's authorization credentials identify a YouTube CMS user acting on behalf of the specified content owner, allowing partners that manage multiple channels to authenticate once and manage linked channels without authenticating separately for each channel. The authenticating CMS account must be linked to the specified YouTube content owner.
     *     onBehalfOfContentOwner: 'placeholder-value',
     *
     *     // Request body metadata
     *     requestBody: {
     *       // request body parameters
     *       // {
     *       //   "imageBytes": "my_imageBytes",
     *       //   "imageUrl": "my_imageUrl",
     *       //   "position": {},
     *       //   "targetChannelId": "my_targetChannelId",
     *       //   "timing": {}
     *       // }
     *     },
     *     media: {
     *       mimeType: 'placeholder-value',
     *       body: 'placeholder-value',
     *     },
     *   });
     *   console.log(res.data);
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
    set(
      params: Params$Resource$Watermarks$Set,
      options: StreamMethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Readable>>;
    set(
      params?: Params$Resource$Watermarks$Set,
      options?: MethodOptions
    ): Promise<GaxiosResponseWithHTTP2<void>>;
    set(
      params: Params$Resource$Watermarks$Set,
      options: StreamMethodOptions | BodyResponseCallback<Readable>,
      callback: BodyResponseCallback<Readable>
    ): void;
    set(
      params: Params$Resource$Watermarks$Set,
      options: MethodOptions | BodyResponseCallback<void>,
      callback: BodyResponseCallback<void>
    ): void;
    set(
      params: Params$Resource$Watermarks$Set,
      callback: BodyResponseCallback<void>
    ): void;
    set(callback: BodyResponseCallback<void>): void;
    set(
      paramsOrCallback?:
        | Params$Resource$Watermarks$Set
        | BodyResponseCallback<void>
        | BodyResponseCallback<Readable>,
      optionsOrCallback?:
        | MethodOptions
        | StreamMethodOptions
        | BodyResponseCallback<void>
        | BodyResponseCallback<Readable>,
      callback?: BodyResponseCallback<void> | BodyResponseCallback<Readable>
    ):
      | void
      | Promise<GaxiosResponseWithHTTP2<void>>
      | Promise<GaxiosResponseWithHTTP2<Readable>> {
      let params = (paramsOrCallback || {}) as Params$Resource$Watermarks$Set;
      let options = (optionsOrCallback || {}) as MethodOptions;

      if (typeof paramsOrCallback === 'function') {
        callback = paramsOrCallback;
        params = {} as Params$Resource$Watermarks$Set;
        options = {};
      }

      if (typeof optionsOrCallback === 'function') {
        callback = optionsOrCallback;
        options = {};
      }

      const rootUrl = options.rootUrl || 'https://youtube.googleapis.com/';
      const parameters = {
        options: Object.assign(
          {
            url: (rootUrl + '/youtube/v3/watermarks/set').replace(
              /([^:]\/)\/+/g,
              '$1'
            ),
            method: 'POST',
            apiVersion: '',
          },
          options
        ),
        params,
        mediaUrl: (rootUrl + '/upload/youtube/v3/watermarks/set').replace(
          /([^:]\/)\/+/g,
          '$1'
        ),
        requiredParams: ['channelId'],
        pathParams: [],
        context: this.context,
      };
      if (callback) {
        createAPIRequest<void>(
          parameters,
          callback as BodyResponseCallback<unknown>
        );
      } else {
        return createAPIRequest<void>(parameters);
      }
    }

    /**
     * Deletes a channel's API-configured watermark image. This method only removes a watermark configured through the YouTube Data API; it does not remove a watermark set in YouTube Studio. If successful, this method returns an HTTP `204 No Content` response with an empty body. Calling this method for a channel without an API-configured watermark returns HTTP 404 `notFound`. For method-specific error responses, see [watermarks.unset errors](https://developers.google.com/youtube/data/reference/rest/v3/errors#watermarks_youtube.watermarks.unset).
     * @example
     * ```js
     * // Before running the sample:
     * // - Enable the API at:
     * //   https://console.developers.google.com/apis/api/youtube.googleapis.com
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
     * const youtube = google.youtube('v3');
     *
     * async function main() {
     *   const auth = new google.auth.GoogleAuth({
     *     // Scopes can be specified either as an array or as a single, space-delimited string.
     *     scopes: [
     *       'https://www.googleapis.com/auth/youtube',
     *       'https://www.googleapis.com/auth/youtube.force-ssl',
     *       'https://www.googleapis.com/auth/youtubepartner',
     *     ],
     *   });
     *
     *   // Acquire an auth client, and bind it to all future calls
     *   const authClient = await auth.getClient();
     *   google.options({auth: authClient});
     *
     *   // Do the magic
     *   const res = await youtube.watermarks.unset({
     *     // Required. Specifies the YouTube channel ID for which the watermark is being removed. The authenticated user must have write permission on the specified channel.
     *     channelId: 'placeholder-value',
     *     // Intended exclusively for YouTube content partners and valid only in an [authorized request](https://developers.google.com/youtube/data/guides/authentication). Indicates that the request's authorization credentials identify a YouTube CMS user acting on behalf of the specified content owner, allowing partners that manage multiple channels to authenticate once and manage linked channels without authenticating separately for each channel. The authenticating CMS account must be linked to the specified YouTube content owner.
     *     onBehalfOfContentOwner: 'placeholder-value',
     *   });
     *   console.log(res.data);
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
    unset(
      params: Params$Resource$Watermarks$Unset,
      options: StreamMethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Readable>>;
    unset(
      params?: Params$Resource$Watermarks$Unset,
      options?: MethodOptions
    ): Promise<GaxiosResponseWithHTTP2<void>>;
    unset(
      params: Params$Resource$Watermarks$Unset,
      options: StreamMethodOptions | BodyResponseCallback<Readable>,
      callback: BodyResponseCallback<Readable>
    ): void;
    unset(
      params: Params$Resource$Watermarks$Unset,
      options: MethodOptions | BodyResponseCallback<void>,
      callback: BodyResponseCallback<void>
    ): void;
    unset(
      params: Params$Resource$Watermarks$Unset,
      callback: BodyResponseCallback<void>
    ): void;
    unset(callback: BodyResponseCallback<void>): void;
    unset(
      paramsOrCallback?:
        | Params$Resource$Watermarks$Unset
        | BodyResponseCallback<void>
        | BodyResponseCallback<Readable>,
      optionsOrCallback?:
        | MethodOptions
        | StreamMethodOptions
        | BodyResponseCallback<void>
        | BodyResponseCallback<Readable>,
      callback?: BodyResponseCallback<void> | BodyResponseCallback<Readable>
    ):
      | void
      | Promise<GaxiosResponseWithHTTP2<void>>
      | Promise<GaxiosResponseWithHTTP2<Readable>> {
      let params = (paramsOrCallback || {}) as Params$Resource$Watermarks$Unset;
      let options = (optionsOrCallback || {}) as MethodOptions;

      if (typeof paramsOrCallback === 'function') {
        callback = paramsOrCallback;
        params = {} as Params$Resource$Watermarks$Unset;
        options = {};
      }

      if (typeof optionsOrCallback === 'function') {
        callback = optionsOrCallback;
        options = {};
      }

      const rootUrl = options.rootUrl || 'https://youtube.googleapis.com/';
      const parameters = {
        options: Object.assign(
          {
            url: (rootUrl + '/youtube/v3/watermarks/unset').replace(
              /([^:]\/)\/+/g,
              '$1'
            ),
            method: 'POST',
            apiVersion: '',
          },
          options
        ),
        params,
        requiredParams: ['channelId'],
        pathParams: [],
        context: this.context,
      };
      if (callback) {
        createAPIRequest<void>(
          parameters,
          callback as BodyResponseCallback<unknown>
        );
      } else {
        return createAPIRequest<void>(parameters);
      }
    }
  }

  export interface Params$Resource$Watermarks$Set extends StandardParameters {
    /**
     * Required. Specifies the YouTube channel ID for which the watermark is being provided. The authenticated user must have write permission on the specified channel.
     */
    channelId?: string;
    /**
     * Intended exclusively for YouTube content partners and valid only in an [authorized request](https://developers.google.com/youtube/data/guides/authentication). Indicates that the request's authorization credentials identify a YouTube CMS user acting on behalf of the specified content owner, allowing partners that manage multiple channels to authenticate once and manage linked channels without authenticating separately for each channel. The authenticating CMS account must be linked to the specified YouTube content owner.
     */
    onBehalfOfContentOwner?: string;

    /**
     * Request body metadata
     */
    requestBody?: Schema$InvideoBranding;

    /**
     * Media metadata
     */
    media?: {
      /**
       * Media mime-type
       */
      mimeType?: string;

      /**
       * Media body contents
       */
      body?: any;
    };
  }
  export interface Params$Resource$Watermarks$Unset extends StandardParameters {
    /**
     * Required. Specifies the YouTube channel ID for which the watermark is being removed. The authenticated user must have write permission on the specified channel.
     */
    channelId?: string;
    /**
     * Intended exclusively for YouTube content partners and valid only in an [authorized request](https://developers.google.com/youtube/data/guides/authentication). Indicates that the request's authorization credentials identify a YouTube CMS user acting on behalf of the specified content owner, allowing partners that manage multiple channels to authenticate once and manage linked channels without authenticating separately for each channel. The authenticating CMS account must be linked to the specified YouTube content owner.
     */
    onBehalfOfContentOwner?: string;
  }

  export class Resource$Youtube {
    context: APIRequestContext;
    v3: Resource$Youtube$V3;
    constructor(context: APIRequestContext) {
      this.context = context;
      this.v3 = new Resource$Youtube$V3(this.context);
    }
  }

  export class Resource$Youtube$V3 {
    context: APIRequestContext;
    liveChat: Resource$Youtube$V3$Livechat;
    constructor(context: APIRequestContext) {
      this.context = context;
      this.liveChat = new Resource$Youtube$V3$Livechat(this.context);
    }
  }

  export class Resource$Youtube$V3$Livechat {
    context: APIRequestContext;
    messages: Resource$Youtube$V3$Livechat$Messages;
    constructor(context: APIRequestContext) {
      this.context = context;
      this.messages = new Resource$Youtube$V3$Livechat$Messages(this.context);
    }
  }

  export class Resource$Youtube$V3$Livechat$Messages {
    context: APIRequestContext;
    constructor(context: APIRequestContext) {
      this.context = context;
    }

    /**
     * Establishes a server-streaming connection to receive live chat messages for a specific chat with low latency. When you connect, the API sends recent chat history and continues pushing new messages over the open connection, ordered from oldest to newest within each response. Each stream is short-lived and closes from the server side after about 10 seconds (with a 30-second RPC deadline). Each response includes a `nextPageToken`; call `liveChatMessages.streamList` in a loop, passing the latest `nextPageToken` as `pageToken` whenever the server ends the stream or your client disconnects. For a Python gRPC streaming example, see the [Streaming Live Chat](https://developers.google.com/youtube/data/live/streaming-live-chat) guide. Public live chats can be read with an API key or OAuth 2.0 authorization. Private, members-only, or paygated live chats, and viewing active poll tallies as the channel owner or a voter, require OAuth 2.0 authorization. For method-specific HTTP REST and gRPC error responses, see [liveChatMessages.streamList errors](https://developers.google.com/youtube/data/reference/rest/v3/errors#liveChatMessages_youtube.liveChatMessages.streamList).
     * @example
     * ```js
     * // Before running the sample:
     * // - Enable the API at:
     * //   https://console.developers.google.com/apis/api/youtube.googleapis.com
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
     * const youtube = google.youtube('v3');
     *
     * async function main() {
     *   const auth = new google.auth.GoogleAuth({
     *     // Scopes can be specified either as an array or as a single, space-delimited string.
     *     scopes: [
     *       'https://www.googleapis.com/auth/youtube',
     *       'https://www.googleapis.com/auth/youtube.force-ssl',
     *       'https://www.googleapis.com/auth/youtube.readonly',
     *     ],
     *   });
     *
     *   // Acquire an auth client, and bind it to all future calls
     *   const authClient = await auth.getClient();
     *   google.options({auth: authClient});
     *
     *   // Do the magic
     *   const res = await youtube.youtube.v3.liveChat.messages.stream({
     *     // Specifies the localization language in which system messages, Super Sticker and gift text, and currency display strings are returned. For example, English (`en-US`, the default) formats currency as `$1.50`, whereas French (`fr`) formats it as `1,50 $`. The value must be a language code returned by [i18nLanguages.list](https://developers.google.com/youtube/data/reference/rest/v3/i18nLanguages/list).
     *     hl: 'placeholder-value',
     *     // Required. The ID of the live chat for which messages should be returned. The live chat ID associated with a broadcast is returned in the [liveBroadcast](https://developers.google.com/youtube/data/reference/rest/v3/liveBroadcasts#LiveBroadcast) resource's `snippet.liveChatId` property or the [video](https://developers.google.com/youtube/data/reference/rest/v3/videos#Video.FIELDS.live_streaming_details) resource's `liveStreamingDetails.activeLiveChatId` property.
     *     liveChatId: 'placeholder-value',
     *     // Specifies the maximum number of items returned in the result set. Acceptable values are `200` to `2000`, inclusive (enforced on `liveChatMessages.list`), and the default value is `500`. On `liveChatMessages.streamList`, this caps each streamed response batch. An initial request made without a `pageToken` returns only the most recent messages (up to 75 messages plus ticker and gift events, which can be fewer than `maxResults`) and doesn't retrieve older messages.
     *     maxResults: 'placeholder-value',
     *     // Identifies a specific page in the result set to retrieve. Pass the `nextPageToken` property from a previous response to fetch subsequent messages, or to reopen `liveChatMessages.streamList` in a loop after the server closes the stream or your client disconnects.
     *     pageToken: 'placeholder-value',
     *     // Required. Specifies a comma-separated list of `liveChatMessage` resource parts that the API response includes. Supported values are `id`, `snippet`, and `authorDetails`.
     *     part: 'placeholder-value',
     *     // Specifies the square dimensions, in pixels, of user profile images returned in `authorDetails.profileImageUrl`. Acceptable values are `16` to `720`, inclusive. The default value is `88` (88px by 88px); out-of-range values on `liveChatMessages.streamList` fall back to `88`.
     *     profileImageSize: 'placeholder-value',
     *   });
     *   console.log(res.data);
     *
     *   // Example response
     *   // {
     *   //   "activePollItem": {},
     *   //   "etag": "my_etag",
     *   //   "eventId": "my_eventId",
     *   //   "items": [],
     *   //   "kind": "my_kind",
     *   //   "nextPageToken": "my_nextPageToken",
     *   //   "offlineAt": "my_offlineAt",
     *   //   "pageInfo": {},
     *   //   "pollingIntervalMillis": 0,
     *   //   "tokenPagination": {},
     *   //   "visitorId": "my_visitorId"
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
    stream(
      params: Params$Resource$Youtube$V3$Livechat$Messages$Stream,
      options: StreamMethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Readable>>;
    stream(
      params?: Params$Resource$Youtube$V3$Livechat$Messages$Stream,
      options?: MethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Schema$LiveChatMessageListResponse>>;
    stream(
      params: Params$Resource$Youtube$V3$Livechat$Messages$Stream,
      options: StreamMethodOptions | BodyResponseCallback<Readable>,
      callback: BodyResponseCallback<Readable>
    ): void;
    stream(
      params: Params$Resource$Youtube$V3$Livechat$Messages$Stream,
      options:
        | MethodOptions
        | BodyResponseCallback<Schema$LiveChatMessageListResponse>,
      callback: BodyResponseCallback<Schema$LiveChatMessageListResponse>
    ): void;
    stream(
      params: Params$Resource$Youtube$V3$Livechat$Messages$Stream,
      callback: BodyResponseCallback<Schema$LiveChatMessageListResponse>
    ): void;
    stream(
      callback: BodyResponseCallback<Schema$LiveChatMessageListResponse>
    ): void;
    stream(
      paramsOrCallback?:
        | Params$Resource$Youtube$V3$Livechat$Messages$Stream
        | BodyResponseCallback<Schema$LiveChatMessageListResponse>
        | BodyResponseCallback<Readable>,
      optionsOrCallback?:
        | MethodOptions
        | StreamMethodOptions
        | BodyResponseCallback<Schema$LiveChatMessageListResponse>
        | BodyResponseCallback<Readable>,
      callback?:
        | BodyResponseCallback<Schema$LiveChatMessageListResponse>
        | BodyResponseCallback<Readable>
    ):
      | void
      | Promise<GaxiosResponseWithHTTP2<Schema$LiveChatMessageListResponse>>
      | Promise<GaxiosResponseWithHTTP2<Readable>> {
      let params = (paramsOrCallback ||
        {}) as Params$Resource$Youtube$V3$Livechat$Messages$Stream;
      let options = (optionsOrCallback || {}) as MethodOptions;

      if (typeof paramsOrCallback === 'function') {
        callback = paramsOrCallback;
        params = {} as Params$Resource$Youtube$V3$Livechat$Messages$Stream;
        options = {};
      }

      if (typeof optionsOrCallback === 'function') {
        callback = optionsOrCallback;
        options = {};
      }

      const rootUrl = options.rootUrl || 'https://youtube.googleapis.com/';
      const parameters = {
        options: Object.assign(
          {
            url: (rootUrl + '/youtube/v3/liveChat/messages/stream').replace(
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
        createAPIRequest<Schema$LiveChatMessageListResponse>(
          parameters,
          callback as BodyResponseCallback<unknown>
        );
      } else {
        return createAPIRequest<Schema$LiveChatMessageListResponse>(parameters);
      }
    }
  }

  export interface Params$Resource$Youtube$V3$Livechat$Messages$Stream extends StandardParameters {
    /**
     * Specifies the localization language in which system messages, Super Sticker and gift text, and currency display strings are returned. For example, English (`en-US`, the default) formats currency as `$1.50`, whereas French (`fr`) formats it as `1,50 $`. The value must be a language code returned by [i18nLanguages.list](https://developers.google.com/youtube/data/reference/rest/v3/i18nLanguages/list).
     */
    hl?: string;
    /**
     * Required. The ID of the live chat for which messages should be returned. The live chat ID associated with a broadcast is returned in the [liveBroadcast](https://developers.google.com/youtube/data/reference/rest/v3/liveBroadcasts#LiveBroadcast) resource's `snippet.liveChatId` property or the [video](https://developers.google.com/youtube/data/reference/rest/v3/videos#Video.FIELDS.live_streaming_details) resource's `liveStreamingDetails.activeLiveChatId` property.
     */
    liveChatId?: string;
    /**
     * Specifies the maximum number of items returned in the result set. Acceptable values are `200` to `2000`, inclusive (enforced on `liveChatMessages.list`), and the default value is `500`. On `liveChatMessages.streamList`, this caps each streamed response batch. An initial request made without a `pageToken` returns only the most recent messages (up to 75 messages plus ticker and gift events, which can be fewer than `maxResults`) and doesn't retrieve older messages.
     */
    maxResults?: number;
    /**
     * Identifies a specific page in the result set to retrieve. Pass the `nextPageToken` property from a previous response to fetch subsequent messages, or to reopen `liveChatMessages.streamList` in a loop after the server closes the stream or your client disconnects.
     */
    pageToken?: string;
    /**
     * Required. Specifies a comma-separated list of `liveChatMessage` resource parts that the API response includes. Supported values are `id`, `snippet`, and `authorDetails`.
     */
    part?: string[];
    /**
     * Specifies the square dimensions, in pixels, of user profile images returned in `authorDetails.profileImageUrl`. Acceptable values are `16` to `720`, inclusive. The default value is `88` (88px by 88px); out-of-range values on `liveChatMessages.streamList` fall back to `88`.
     */
    profileImageSize?: number;
  }
}
