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

export namespace sqladmin_v1beta4 {
  export interface Options extends GlobalOptions {
    version: 'v1beta4';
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
   * Cloud SQL Admin API
   *
   * Cloud SQL Admin API.
   *
   * @example
   * ```js
   * const {google} = require('googleapis');
   * const sqladmin = google.sqladmin('v1beta4');
   * ```
   */
  export class Sqladmin {
    context: APIRequestContext;
    backupRuns: Resource$Backupruns;
    backups: Resource$Backups;
    blueGreenDeployments: Resource$Bluegreendeployments;
    connect: Resource$Connect;
    customerManagedCertificates: Resource$Customermanagedcertificates;
    databases: Resource$Databases;
    flags: Resource$Flags;
    instances: Resource$Instances;
    operations: Resource$Operations;
    projects: Resource$Projects;
    sslCerts: Resource$Sslcerts;
    tiers: Resource$Tiers;
    users: Resource$Users;
    workloadCaptures: Resource$Workloadcaptures;

    constructor(options: GlobalOptions, google?: GoogleConfigurable) {
      this.context = {
        _options: options || {},
        google,
      };

      this.backupRuns = new Resource$Backupruns(this.context);
      this.backups = new Resource$Backups(this.context);
      this.blueGreenDeployments = new Resource$Bluegreendeployments(
        this.context
      );
      this.connect = new Resource$Connect(this.context);
      this.customerManagedCertificates =
        new Resource$Customermanagedcertificates(this.context);
      this.databases = new Resource$Databases(this.context);
      this.flags = new Resource$Flags(this.context);
      this.instances = new Resource$Instances(this.context);
      this.operations = new Resource$Operations(this.context);
      this.projects = new Resource$Projects(this.context);
      this.sslCerts = new Resource$Sslcerts(this.context);
      this.tiers = new Resource$Tiers(this.context);
      this.users = new Resource$Users(this.context);
      this.workloadCaptures = new Resource$Workloadcaptures(this.context);
    }
  }

  /**
   * An entry for an Access Control list.
   */
  export interface Schema$AclEntry {
    /**
     * The time when this access control entry expires in [RFC 3339](https://tools.ietf.org/html/rfc3339) format, for example `2012-11-15T16:19:00.094Z`.
     */
    expirationTime?: string | null;
    /**
     * This is always `sql#aclEntry`.
     */
    kind?: string | null;
    /**
     * Optional. A label to identify this entry.
     */
    name?: string | null;
    /**
     * The allowlisted value for the access control list.
     */
    value?: string | null;
  }
  /**
   * Acquire SSRS lease context.
   */
  export interface Schema$AcquireSsrsLeaseContext {
    /**
     * Lease duration needed for the SSRS setup.
     */
    duration?: string | null;
    /**
     * The report database to be used for the SSRS setup.
     */
    reportDatabase?: string | null;
    /**
     * The username to be used as the service login to connect to the report database for SSRS setup.
     */
    serviceLogin?: string | null;
    /**
     * The username to be used as the setup login to connect to the database server for SSRS setup.
     */
    setupLogin?: string | null;
  }
  /**
   * Specifies options for controlling advanced machine features.
   */
  export interface Schema$AdvancedMachineFeatures {
    /**
     * The number of threads per physical core.
     */
    threadsPerCore?: number | null;
  }
  /**
   * An Admin API warning message.
   */
  export interface Schema$ApiWarning {
    /**
     * Code to uniquely identify the warning type.
     */
    code?: string | null;
    /**
     * The warning message.
     */
    message?: string | null;
    /**
     * The region name for REGION_UNREACHABLE warning.
     */
    region?: string | null;
  }
  /**
   * Configuration for automatic CMEK re-encryption when the primary version of the instance's Cloud KMS key rotates.
   */
  export interface Schema$AutoReencryptConfig {
    /**
     * Optional. The resources to re-encrypt automatically when the key rotates. An empty list disables automatic re-encryption. Duplicates are rejected. Order is not significant.
     */
    resources?: string[] | null;
  }
  /**
   * An available database version. It can be a major or a minor version.
   */
  export interface Schema$AvailableDatabaseVersion {
    /**
     * The database version's display name.
     */
    displayName?: string | null;
    /**
     * The version's major version name.
     */
    majorVersion?: string | null;
    /**
     * The database version name. For MySQL 8.0, this string provides the database major and minor version.
     */
    name?: string | null;
  }
  /**
   * A backup resource.
   */
  export interface Schema$Backup {
    /**
     * Output only. This output contains the following values: start_time: All database writes up to this time are available. end_time: Any database writes after this time aren't available.
     */
    backupInterval?: Schema$Interval;
    /**
     * Output only. Specifies the kind of backup, PHYSICAL or DEFAULT_SNAPSHOT.
     */
    backupKind?: string | null;
    /**
     * Output only. The mapping to backup run resource used for IAM validations.
     */
    backupRun?: string | null;
    /**
     * Output only. The database version of the instance of at the time this backup was made.
     */
    databaseVersion?: string | null;
    /**
     * The description of this backup.
     */
    description?: string | null;
    /**
     * Output only. Information about why the backup operation fails (for example, when the backup state fails).
     */
    error?: Schema$OperationError;
    /**
     * Backup expiration time. A UTC timestamp of when this resource expired.
     */
    expiryTime?: string | null;
    /**
     * The name of the database instance.
     */
    instance?: string | null;
    /**
     * Optional. Output only. Timestamp in UTC of when the instance associated with this backup is deleted.
     */
    instanceDeletionTime?: string | null;
    /**
     * Optional. Output only. Instance setting of the source instance that's associated with this backup.
     */
    instanceSettings?: Schema$DatabaseInstance;
    /**
     * Output only. This is always `sql#backup`.
     */
    kind?: string | null;
    /**
     * Output only. This output contains the encryption configuration for a backup and the resource name of the KMS key for disk encryption.
     */
    kmsKey?: string | null;
    /**
     * Output only. This output contains the encryption status for a backup and the version of the KMS key that's used to encrypt the Cloud SQL instance.
     */
    kmsKeyVersion?: string | null;
    /**
     * The storage location of the backups. The location can be multi-regional.
     */
    location?: string | null;
    /**
     * Output only. The maximum chargeable bytes for the backup.
     */
    maxChargeableBytes?: string | null;
    /**
     * Output only. The resource name of the backup. Format: projects/{project\}/backups/{backup\}.
     */
    name?: string | null;
    /**
     * Output only. This status indicates whether the backup satisfies PZI. The status is reserved for future use.
     */
    satisfiesPzi?: boolean | null;
    /**
     * Output only. This status indicates whether the backup satisfies PZS. The status is reserved for future use.
     */
    satisfiesPzs?: boolean | null;
    /**
     * Output only. The URI of this resource.
     */
    selfLink?: string | null;
    /**
     * Output only. The state of this backup.
     */
    state?: string | null;
    /**
     * Output only. This output contains a backup time zone. If a Cloud SQL for SQL Server instance has a different time zone from the backup's time zone, then the restore to the instance doesn't happen.
     */
    timeZone?: string | null;
    /**
     * Input only. The time-to-live (TTL) interval for this resource (in days). For example: ttlDays:7, means 7 days from the current time. The expiration time can't exceed 365 days from the time that the backup is created.
     */
    ttlDays?: string | null;
    /**
     * Output only. The type of this backup. The type can be "AUTOMATED", "ON_DEMAND", or “FINAL”.
     */
    type?: string | null;
  }
  /**
   * Database instance backup configuration.
   */
  export interface Schema$BackupConfiguration {
    /**
     * Backup retention settings.
     */
    backupRetentionSettings?: Schema$BackupRetentionSettings;
    /**
     * Output only. Backup tier that manages the backups for the instance.
     */
    backupTier?: string | null;
    /**
     * (MySQL only) Whether binary log is enabled. If backup configuration is disabled, binarylog must be disabled as well.
     */
    binaryLogEnabled?: boolean | null;
    /**
     * Whether this configuration is enabled.
     */
    enabled?: boolean | null;
    /**
     * This is always `sql#backupConfiguration`.
     */
    kind?: string | null;
    /**
     * Location of the backup
     */
    location?: string | null;
    /**
     * Whether point in time recovery is enabled.
     */
    pointInTimeRecoveryEnabled?: boolean | null;
    /**
     * Optional. Deprecated: replication_log_archiving_enabled is deprecated and will be removed from a future version of the API. Use point_in_time_recovery_enabled instead.
     */
    replicationLogArchivingEnabled?: boolean | null;
    /**
     * Start time for the daily backup configuration in UTC timezone in the 24 hour format - `HH:MM`.
     */
    startTime?: string | null;
    /**
     * Output only. This value contains the storage location of transactional logs for the database for point-in-time recovery.
     */
    transactionalLogStorageState?: string | null;
    /**
     * The number of days of transaction logs we retain for point in time restore, from 1-7.
     */
    transactionLogRetentionDays?: number | null;
  }
  /**
   * Backup context.
   */
  export interface Schema$BackupContext {
    /**
     * The identifier of the backup.
     */
    backupId?: string | null;
    /**
     * This is always `sql#backupContext`.
     */
    kind?: string | null;
    /**
     * The name of the backup. Format: projects/{project\}/backups/{backup\}
     */
    name?: string | null;
  }
  /**
   * Backup Reencryption Config
   */
  export interface Schema$BackupReencryptionConfig {
    /**
     * Backup re-encryption limit
     */
    backupLimit?: number | null;
    /**
     * Type of backups users want to re-encrypt.
     */
    backupType?: string | null;
  }
  /**
   * We currently only support backup retention by specifying the number of backups we will retain.
   */
  export interface Schema$BackupRetentionSettings {
    /**
     * Depending on the value of retention_unit, this is used to determine if a backup needs to be deleted. If retention_unit is 'COUNT', we will retain this many backups.
     */
    retainedBackups?: number | null;
    /**
     * The unit that 'retained_backups' represents.
     */
    retentionUnit?: string | null;
  }
  /**
   * A BackupRun resource.
   */
  export interface Schema$BackupRun {
    /**
     * Specifies the kind of backup, PHYSICAL or DEFAULT_SNAPSHOT.
     */
    backupKind?: string | null;
    /**
     * Output only. The instance database version at the time this backup was made.
     */
    databaseVersion?: string | null;
    /**
     * The description of this run, only applicable to on-demand backups.
     */
    description?: string | null;
    /**
     * Encryption configuration specific to a backup.
     */
    diskEncryptionConfiguration?: Schema$DiskEncryptionConfiguration;
    /**
     * Encryption status specific to a backup.
     */
    diskEncryptionStatus?: Schema$DiskEncryptionStatus;
    /**
     * The time the backup operation completed in UTC timezone in [RFC 3339](https://tools.ietf.org/html/rfc3339) format, for example `2012-11-15T16:19:00.094Z`.
     */
    endTime?: string | null;
    /**
     * The time the run was enqueued in UTC timezone in [RFC 3339](https://tools.ietf.org/html/rfc3339) format, for example `2012-11-15T16:19:00.094Z`.
     */
    enqueuedTime?: string | null;
    /**
     * Information about why the backup operation failed. This is only present if the run has the FAILED status.
     */
    error?: Schema$OperationError;
    /**
     * The identifier for this backup run. Unique only for a specific Cloud SQL instance.
     */
    id?: string | null;
    /**
     * Name of the database instance.
     */
    instance?: string | null;
    /**
     * This is always `sql#backupRun`.
     */
    kind?: string | null;
    /**
     * Location of the backups.
     */
    location?: string | null;
    /**
     * Output only. The maximum chargeable bytes for the backup.
     */
    maxChargeableBytes?: string | null;
    /**
     * The URI of this resource.
     */
    selfLink?: string | null;
    /**
     * The time the backup operation actually started in UTC timezone in [RFC 3339](https://tools.ietf.org/html/rfc3339) format, for example `2012-11-15T16:19:00.094Z`.
     */
    startTime?: string | null;
    /**
     * The status of this run.
     */
    status?: string | null;
    /**
     * Backup time zone to prevent restores to an instance with a different time zone. Now relevant only for SQL Server.
     */
    timeZone?: string | null;
    /**
     * The type of this run; can be either "AUTOMATED" or "ON_DEMAND" or "FINAL". This field defaults to "ON_DEMAND" and is ignored, when specified for insert requests.
     */
    type?: string | null;
    /**
     * The start time of the backup window during which this the backup was attempted in [RFC 3339](https://tools.ietf.org/html/rfc3339) format, for example `2012-11-15T16:19:00.094Z`.
     */
    windowStartTime?: string | null;
  }
  /**
   * Backup run list results.
   */
  export interface Schema$BackupRunsListResponse {
    /**
     * A list of backup runs in reverse chronological order of the enqueued time.
     */
    items?: Schema$BackupRun[];
    /**
     * This is always `sql#backupRunsList`.
     */
    kind?: string | null;
    /**
     * The continuation token, used to page through large result sets. Provide this value in a subsequent request to return the next page of results.
     */
    nextPageToken?: string | null;
  }
  /**
   * Binary log coordinates.
   */
  export interface Schema$BinLogCoordinates {
    /**
     * Name of the binary log file for a Cloud SQL instance.
     */
    binLogFileName?: string | null;
    /**
     * Position (offset) within the binary log file.
     */
    binLogPosition?: string | null;
    /**
     * This is always `sql#binLogCoordinates`.
     */
    kind?: string | null;
  }
  /**
   * A `BlueGreenDeployment` resource represents a Cloud SQL blue-green deployment setup. It orchestrates the lifecycle of creating a synchronized "green" environment from a "blue" production environment, performing updates, and managing the switchover process to minimize downtime.
   */
  export interface Schema$BlueGreenDeployment {
    /**
     * Output only. The time when the deployment was created.
     */
    createTime?: string | null;
    /**
     * Output only. A list representing the pairs of source and target instances in the deployment.
     */
    deploymentMappings?: Schema$SourceTargetPairedNode[];
    /**
     * Output only. Combined list of tasks for all paired nodes.
     */
    deploymentTasks?: Schema$DeploymentTasks;
    /**
     * Optional. User-provided description for the deployment.
     */
    description?: string | null;
    /**
     * Output only. Provides an error message with details on why switchover is not possible.
     */
    errorDetail?: string | null;
    /**
     * Output only. Identifier. The full resource name of the deployment. Format: projects/{project\}/locations/{location\}/blueGreenDeployments/{deployment_id\}
     */
    name?: string | null;
    /**
     * Output only. Deprecated: Use deployment_mappings instead. Output only. A list representing the pairs of source and target instances in the deployment.
     */
    pairedNodes?: Schema$SourceTargetPairedNode[];
    /**
     * Optional. Immutable. Optional on create, and immutable. The configuration intended for the target instance(s) when the deployment was created.
     */
    requestedConfig?: Schema$RequestedConfig;
    /**
     * Required. Immutable. The instance ID of the source instance (the "blue" instance). The value for this field does not include the project ID, for example, `my-instance-id`. This field is immutable.
     */
    sourceInstance?: string | null;
    /**
     * Output only. The current state of the blue-green deployment.
     */
    state?: string | null;
    /**
     * Output only. Details about the primary target instance (the "Green" instance) that will be promoted during switchover.
     */
    switchoverTargetInstance?: string | null;
    /**
     * Optional. Immutable. Deprecated: Use requested_config instead. The configuration intended for the target instance(s) when the deployment was created. This field is immutable.
     */
    targetConfig?: Schema$TargetConfig;
  }
  /**
   * Blue-green deployment metadata for a database instance. In a blue-green deployment, we maintain two environments, one of which is live. This message contains details about the blue-green deployment.
   */
  export interface Schema$BlueGreenDeploymentInfo {
    /**
     * Output only. The resource ID of the blue-green deployment.
     */
    deploymentId?: string | null;
    /**
     * Output only. The source instance for the Blue-Green deployment.
     */
    source?: Schema$SourceRole;
    /**
     * Output only. The current state of blue-green-deployment for UI tags
     */
    state?: string | null;
    /**
     * Output only. The target instance for the Blue-Green deployment.
     */
    target?: Schema$TargetRole;
  }
  /**
   * Database instance clone context.
   */
  export interface Schema$CloneContext {
    /**
     * The name of the allocated ip range for the private ip Cloud SQL instance. For example: "google-managed-services-default". If set, the cloned instance ip will be created in the allocated range. The range name must comply with [RFC 1035](https://tools.ietf.org/html/rfc1035). Specifically, the name must be 1-63 characters long and match the regular expression [a-z]([-a-z0-9]*[a-z0-9])?. Reserved for future use.
     */
    allocatedIpRange?: string | null;
    /**
     * Binary log coordinates, if specified, identify the position up to which the source instance is cloned. If not specified, the source instance is cloned up to the most recent binary log coordinates.
     */
    binLogCoordinates?: Schema$BinLogCoordinates;
    /**
     * (SQL Server only) Clone only the specified databases from the source instance. Clone all databases if empty.
     */
    databaseNames?: string[] | null;
    /**
     * Name of the Cloud SQL instance to be created as a clone.
     */
    destinationInstanceName?: string | null;
    /**
     * Optional. The fully qualified URI of the VPC network to which the cloned instance will be connected via private services access for private IP. For example:`projects/my-network-project/global/networks/my-network`. This field is only required for cross-project cloning.
     */
    destinationNetwork?: string | null;
    /**
     * Optional. The project ID of the destination project where the cloned instance will be created. To perform a cross-project clone, this field is required. If not specified, the clone is created in the same project as the source instance.
     */
    destinationProject?: string | null;
    /**
     * This is always `sql#cloneContext`.
     */
    kind?: string | null;
    /**
     * Reserved for future use.
     */
    pitrTimestampMs?: string | null;
    /**
     * Timestamp, if specified, identifies the time to which the source instance is cloned.
     */
    pointInTime?: string | null;
    /**
     * Optional. Copy clone and point-in-time recovery clone of a regional instance in the specified zones. If not specified, clone to the same secondary zone as the source instance. This value cannot be the same as the preferred_zone field.
     */
    preferredSecondaryZone?: string | null;
    /**
     * Optional. Copy clone and point-in-time recovery clone of an instance to the specified zone. If no zone is specified, clone to the same primary zone as the source instance.
     */
    preferredZone?: string | null;
    /**
     * The timestamp used to identify the time when the source instance is deleted. If this instance is deleted, then you must set the timestamp.
     */
    sourceInstanceDeletionTime?: string | null;
  }
  /**
   * Contains the name and datatype of a column.
   */
  export interface Schema$Column {
    /**
     * Name of the column.
     */
    name?: string | null;
    /**
     * Datatype of the column.
     */
    type?: string | null;
  }
  /**
   * Represents a specific configuration difference between Blue and Green instances.
   */
  export interface Schema$ConfigDiff {
    /**
     * Output only. The name of the field that differs, fully-qualified. Example: settings.tier
     */
    field?: string | null;
    /**
     * Output only. The value on the source instance.
     */
    sourceValue?: string | null;
    /**
     * Output only. The value on the target instance.
     */
    targetValue?: string | null;
  }
  /**
   * The managed connection pooling configuration.
   */
  export interface Schema$ConnectionPoolConfig {
    /**
     * Whether managed connection pooling is enabled.
     */
    connectionPoolingEnabled?: boolean | null;
    /**
     * Optional. List of connection pool configuration flags.
     */
    flags?: Schema$ConnectionPoolFlags[];
    /**
     * Output only. Number of connection poolers.
     */
    poolerCount?: number | null;
  }
  /**
   * Connection pool flags for Cloud SQL instances managed connection pool configuration.
   */
  export interface Schema$ConnectionPoolFlags {
    /**
     * Required. The name of the flag.
     */
    name?: string | null;
    /**
     * Required. The value of the flag. Boolean flags are set to `on` for true and `off` for false. This field must be omitted if the flag doesn't take a value.
     */
    value?: string | null;
  }
  /**
   * Details of a single read pool node of a read pool.
   */
  export interface Schema$ConnectPoolNodeConfig {
    /**
     * Output only. The DNS name of the read pool node.
     */
    dnsName?: string | null;
    /**
     * Output only. The list of DNS names used by this read pool node.
     */
    dnsNames?: Schema$DnsNameMapping[];
    /**
     * Output only. Mappings containing IP addresses that can be used to connect to the read pool node.
     */
    ipAddresses?: Schema$IpMapping[];
    /**
     * Output only. The name of the read pool node. Doesn't include the project ID.
     */
    name?: string | null;
  }
  /**
   * Connect settings retrieval response.
   */
  export interface Schema$ConnectSettings {
    /**
     * `SECOND_GEN`: Cloud SQL database instance. `EXTERNAL`: A database server that is not managed by Google. This property is read-only; use the `tier` property in the `settings` object to determine the database type.
     */
    backendType?: string | null;
    /**
     * Optional. Output only. Connection name of the Cloud SQL instance used in connection strings, in the format project:region:instance.
     */
    connectionName?: string | null;
    /**
     * Custom subject alternative names for the server certificate.
     */
    customSubjectAlternativeNames?: string[] | null;
    /**
     * The database engine type and version. The `databaseVersion` field cannot be changed after instance creation. MySQL instances: `MYSQL_8_0`, `MYSQL_5_7` (default), or `MYSQL_5_6`. PostgreSQL instances: `POSTGRES_9_6`, `POSTGRES_10`, `POSTGRES_11` or `POSTGRES_12` (default), `POSTGRES_13`, or `POSTGRES_14`. SQL Server instances: `SQLSERVER_2017_STANDARD` (default), `SQLSERVER_2017_ENTERPRISE`, `SQLSERVER_2017_EXPRESS`, `SQLSERVER_2017_WEB`, `SQLSERVER_2019_STANDARD`, `SQLSERVER_2019_ENTERPRISE`, `SQLSERVER_2019_EXPRESS`, or `SQLSERVER_2019_WEB`.
     */
    databaseVersion?: string | null;
    /**
     * The dns name of the instance.
     */
    dnsName?: string | null;
    /**
     * Output only. The list of DNS names used by this instance.
     */
    dnsNames?: Schema$DnsNameMapping[];
    /**
     * The assigned IP addresses for the instance.
     */
    ipAddresses?: Schema$IpMapping[];
    /**
     * This is always `sql#connectSettings`.
     */
    kind?: string | null;
    /**
     * Optional. Output only. mdx_protocol_support controls how the client uses metadata exchange when connecting to the instance. The values in the list representing parts of the MDX protocol that are supported by this instance. When the list is empty, the instance does not support MDX, so the client must not send an MDX request. The default is empty.
     */
    mdxProtocolSupport?: string[] | null;
    /**
     * The number of read pool nodes in a read pool.
     */
    nodeCount?: number | null;
    /**
     * Output only. Entries containing information about each read pool node of the read pool.
     */
    nodes?: Schema$ConnectPoolNodeConfig[];
    /**
     * Whether PSC connectivity is enabled for this instance.
     */
    pscEnabled?: boolean | null;
    /**
     * The cloud region for the instance. e.g. `us-central1`, `europe-west1`. The region cannot be changed after instance creation.
     */
    region?: string | null;
    /**
     * SSL configuration.
     */
    serverCaCert?: Schema$SslCert;
    /**
     * Specify what type of CA is used for the server certificate.
     */
    serverCaMode?: string | null;
  }
  /**
   * A single certificate or key in a customer managed certificate bundle.
   */
  export interface Schema$CustomerManagedCertificate {
    /**
     * Required. The certificate type.
     */
    certificateType?: string | null;
    /**
     * Required. Input only. The PEM-encoded certificate or key content in base64 format.
     */
    content?: string | null;
    /**
     * Output only. File path of the PEM-encoded certificate or key content.
     */
    filePath?: string | null;
  }
  /**
   * Customer managed certificate SSL configuration.
   */
  export interface Schema$CustomerManagedCertificateConfig {
    /**
     * Output only. The name of the customer managed certificate configuration. This name will be used to identify a certificate bundle.
     */
    bundle?: string | null;
    /**
     * Required. The server CA certificate, client key and client certificate.
     */
    customerManagedCertificates?: Schema$CustomerManagedCertificate[];
    /**
     * Required. The intent for this customer managed certificate configuration.
     */
    intent?: string | null;
    /**
     * DNS name associated with the primary instance in a replication topology. This is needed to insert a DNS entry in a replica VM.
     */
    primaryDnsRecord?: Schema$DNSEntry;
  }
  /**
   * Represents a SQL database on the Cloud SQL instance.
   */
  export interface Schema$Database {
    /**
     * The Cloud SQL charset value.
     */
    charset?: string | null;
    /**
     * The Cloud SQL collation value.
     */
    collation?: string | null;
    /**
     * This field is deprecated and will be removed from a future version of the API.
     */
    etag?: string | null;
    /**
     * The name of the Cloud SQL instance. This does not include the project ID.
     */
    instance?: string | null;
    /**
     * This is always `sql#database`.
     */
    kind?: string | null;
    /**
     * The name of the database in the Cloud SQL instance. This does not include the project ID or instance name.
     */
    name?: string | null;
    /**
     * The project ID of the project containing the Cloud SQL database. The Google apps domain is prefixed if applicable.
     */
    project?: string | null;
    /**
     * The URI of this resource.
     */
    selfLink?: string | null;
    sqlserverDatabaseDetails?: Schema$SqlServerDatabaseDetails;
  }
  /**
   * Database flags for Cloud SQL instances.
   */
  export interface Schema$DatabaseFlags {
    /**
     * The name of the flag. These flags are passed at instance startup, so include both server options and system variables. Flags are specified with underscores, not hyphens. For more information, see [Configuring Database Flags](https://cloud.google.com/sql/docs/mysql/flags) in the Cloud SQL documentation.
     */
    name?: string | null;
    /**
     * The value of the flag. Boolean flags are set to `on` for true and `off` for false. This field must be omitted if the flag doesn't take a value.
     */
    value?: string | null;
  }
  /**
   * A Cloud SQL instance resource.
   */
  export interface Schema$DatabaseInstance {
    /**
     * Output only. List all maintenance versions applicable on the instance
     */
    availableMaintenanceVersions?: string[] | null;
    /**
     * The backend type. `SECOND_GEN`: Cloud SQL database instance. `EXTERNAL`: A database server that is not managed by Google. This property is read-only; use the `tier` property in the `settings` object to determine the database type.
     */
    backendType?: string | null;
    /**
     * Connection name of the Cloud SQL instance used in connection strings.
     */
    connectionName?: string | null;
    /**
     * Output only. The time when the instance was created in [RFC 3339](https://tools.ietf.org/html/rfc3339) format, for example `2012-11-15T16:19:00.094Z`.
     */
    createTime?: string | null;
    /**
     * The current disk usage of the instance in bytes. This property has been deprecated. Use the "cloudsql.googleapis.com/database/disk/bytes_used" metric in Cloud Monitoring API instead. Please see [this announcement](https://groups.google.com/d/msg/google-cloud-sql-announce/I_7-F9EBhT0/BtvFtdFeAgAJ) for details.
     */
    currentDiskSize?: string | null;
    /**
     * Optional. State of the Database Center integration for this instance. When unspecified, Database Center integration is enabled by default.
     */
    databaseCenterIntegration?: string | null;
    /**
     * Optional. If true, instance metadata is sent to the Database Center. If false, instance metadata is not sent to the Database Center.
     */
    databaseCenterIntegrationEnabled?: boolean | null;
    /**
     * Output only. Stores the current database version running on the instance including minor version such as `MYSQL_8_0_18`.
     */
    databaseInstalledVersion?: string | null;
    /**
     * The database engine type and version. The `databaseVersion` field cannot be changed after instance creation.
     */
    databaseVersion?: string | null;
    /**
     * Output only. Deployment info for the instance. This is set if the instance is currently part of any blue-green setup.
     */
    deploymentInfo?: Schema$BlueGreenDeploymentInfo;
    /**
     * Disk encryption configuration specific to an instance.
     */
    diskEncryptionConfiguration?: Schema$DiskEncryptionConfiguration;
    /**
     * Disk encryption status specific to an instance.
     */
    diskEncryptionStatus?: Schema$DiskEncryptionStatus;
    /**
     * Output only. The dns name of the instance.
     */
    dnsName?: string | null;
    /**
     * Output only. The list of DNS names used by this instance.
     */
    dnsNames?: Schema$DnsNameMapping[];
    /**
     * This field is deprecated and will be removed from a future version of the API. Use the `settings.settingsVersion` field instead.
     */
    etag?: string | null;
    /**
     * The name and status of the failover replica.
     */
    failoverReplica?: {available?: boolean; name?: string} | null;
    /**
     * The Compute Engine zone that the instance is currently serving from. This value could be different from the zone that was specified when the instance was created if the instance has failed over to its secondary zone. WARNING: Changing this might restart the instance.
     */
    gceZone?: string | null;
    /**
     * Gemini instance configuration.
     */
    geminiConfig?: Schema$GeminiInstanceConfig;
    /**
     * Input only. Determines whether an in-place major version upgrade of replicas happens when an in-place major version upgrade of a primary instance is initiated.
     */
    includeReplicasForMajorVersionUpgrade?: boolean | null;
    /**
     * The instance type.
     */
    instanceType?: string | null;
    /**
     * The assigned IP addresses for the instance.
     */
    ipAddresses?: Schema$IpMapping[];
    /**
     * The IPv6 address assigned to the instance. (Deprecated) This property was applicable only to First Generation instances.
     */
    ipv6Address?: string | null;
    /**
     * This is always `sql#instance`.
     */
    kind?: string | null;
    /**
     * The current software version on the instance.
     */
    maintenanceVersion?: string | null;
    /**
     * The name of the instance which will act as primary in the replication setup.
     */
    masterInstanceName?: string | null;
    /**
     * The maximum disk size of the instance in bytes.
     */
    maxDiskSize?: string | null;
    /**
     * Name of the Cloud SQL instance. This does not include the project ID.
     */
    name?: string | null;
    /**
     * The number of read pool nodes in a read pool.
     */
    nodeCount?: number | null;
    /**
     * Output only. Entries containing information about each read pool node of the read pool.
     */
    nodes?: Schema$PoolNodeConfig[];
    /**
     * Configuration specific to on-premises instances.
     */
    onPremisesConfiguration?: Schema$OnPremisesConfiguration;
    /**
     * This field represents the report generated by the proactive database wellness job for OutOfDisk issues. * Writers: * the proactive database wellness job for OOD. * Readers: * the proactive database wellness job
     */
    outOfDiskReport?: Schema$SqlOutOfDiskReport;
    /**
     * Output only. DEPRECATED: please use write_endpoint instead.
     */
    primaryDnsName?: string | null;
    /**
     * The project ID of the project containing the Cloud SQL instance. The Google apps domain is prefixed if applicable.
     */
    project?: string | null;
    /**
     * Output only. The link to service attachment of PSC instance.
     */
    pscServiceAttachmentLink?: string | null;
    /**
     * The geographical region of the Cloud SQL instance. It can be one of the [regions](https://cloud.google.com/sql/docs/mysql/locations#location-r) where Cloud SQL operates: For example, `asia-east1`, `europe-west1`, and `us-central1`. The default value is `us-central1`.
     */
    region?: string | null;
    /**
     * Configuration specific to failover replicas and read replicas.
     */
    replicaConfiguration?: Schema$ReplicaConfiguration;
    /**
     * The replicas of the instance.
     */
    replicaNames?: string[] | null;
    /**
     * A primary instance and disaster recovery (DR) replica pair. A DR replica is a cross-region replica that you designate for failover in the event that the primary instance experiences regional failure. Applicable to MySQL and PostgreSQL.
     */
    replicationCluster?: Schema$ReplicationCluster;
    /**
     * Initial root password. Use only on creation. You must set root passwords before you can connect to PostgreSQL instances.
     */
    rootPassword?: string | null;
    /**
     * Output only. This status indicates whether the instance satisfies PZI. The status is reserved for future use.
     */
    satisfiesPzi?: boolean | null;
    /**
     * This status indicates whether the instance satisfies PZS. The status is reserved for future use.
     */
    satisfiesPzs?: boolean | null;
    /**
     * The start time of any upcoming scheduled maintenance for this instance.
     */
    scheduledMaintenance?: Schema$SqlScheduledMaintenance;
    /**
     * The Compute Engine zone that the failover instance is currently serving from for a regional instance. This value could be different from the zone that was specified when the instance was created if the instance has failed over to its secondary/failover zone.
     */
    secondaryGceZone?: string | null;
    /**
     * The URI of this resource.
     */
    selfLink?: string | null;
    /**
     * SSL configuration.
     */
    serverCaCert?: Schema$SslCert;
    /**
     * The service account email address assigned to the instance. \This property is read-only.
     */
    serviceAccountEmailAddress?: string | null;
    /**
     * The user settings.
     */
    settings?: Schema$Settings;
    /**
     * Optional. Input only. Determines whether the precheck step is skipped during a major version upgrade.
     */
    skipPrecheck?: boolean | null;
    /**
     * The SQL network architecture for the instance.
     */
    sqlNetworkArchitecture?: string | null;
    /**
     * The current serving state of the Cloud SQL instance.
     */
    state?: string | null;
    /**
     * If the instance state is SUSPENDED, the reason for the suspension.
     */
    suspensionReason?: string[] | null;
    /**
     * Input only. Whether Cloud SQL is enabled to switch storing point-in-time recovery log files from a data disk to Cloud Storage.
     */
    switchTransactionLogsToCloudStorageEnabled?: boolean | null;
    /**
     * Optional. Input only. Immutable. Tag keys and tag values that are bound to this instance. You must represent each item in the map as: `"" : ""`. For example, a single resource can have the following tags: ``` "123/environment": "production", "123/costCenter": "marketing", ``` For more information on tag creation and management, see https://cloud.google.com/resource-manager/docs/tags/tags-overview.
     */
    tags?: {[key: string]: string} | null;
    /**
     * Output only. All database versions that are available for upgrade.
     */
    upgradableDatabaseVersions?: Schema$AvailableDatabaseVersion[];
    /**
     * Output only. The workload capture configuration for this instance. This field is set only when an active workload capture is present on the instance.
     */
    workloadCaptureConfig?: Schema$WorkloadCaptureConfig;
    /**
     * Output only. The workload replay configuration for this instance. This field is set only for workload replay instances.
     */
    workloadReplayConfig?: Schema$WorkloadReplayConfig;
    /**
     * Output only. The dns name of the primary instance in a replication group.
     */
    writeEndpoint?: string | null;
  }
  /**
   * Database list response.
   */
  export interface Schema$DatabasesListResponse {
    /**
     * List of database resources in the instance.
     */
    items?: Schema$Database[];
    /**
     * This is always `sql#databasesList`.
     */
    kind?: string | null;
  }
  /**
   * Data cache configurations.
   */
  export interface Schema$DataCacheConfig {
    /**
     * Whether data cache is enabled for the instance.
     */
    dataCacheEnabled?: boolean | null;
  }
  /**
   * This context is used to demote an existing standalone instance to be a Cloud SQL read replica for an external database server.
   */
  export interface Schema$DemoteContext {
    /**
     * This is always `sql#demoteContext`.
     */
    kind?: string | null;
    /**
     * Required. The name of the instance which acts as an on-premises primary instance in the replication setup.
     */
    sourceRepresentativeInstanceName?: string | null;
  }
  /**
   * Read-replica configuration for connecting to the on-premises primary instance.
   */
  export interface Schema$DemoteMasterConfiguration {
    /**
     * This is always `sql#demoteMasterConfiguration`.
     */
    kind?: string | null;
    /**
     * MySQL specific configuration when replicating from a MySQL on-premises primary instance. Replication configuration information such as the username, password, certificates, and keys are not stored in the instance metadata. The configuration information is used only to set up the replication connection and is stored by MySQL in a file named `master.info` in the data directory.
     */
    mysqlReplicaConfiguration?: Schema$DemoteMasterMySqlReplicaConfiguration;
  }
  /**
   * Database instance demote primary instance context.
   */
  export interface Schema$DemoteMasterContext {
    /**
     * This is always `sql#demoteMasterContext`.
     */
    kind?: string | null;
    /**
     * The name of the instance which will act as on-premises primary instance in the replication setup.
     */
    masterInstanceName?: string | null;
    /**
     * Configuration specific to read-replicas replicating from the on-premises primary instance.
     */
    replicaConfiguration?: Schema$DemoteMasterConfiguration;
    /**
     * Flag to skip replication setup on the instance.
     */
    skipReplicationSetup?: boolean | null;
    /**
     * Verify the GTID consistency for demote operation. Default value: `True`. Setting this flag to `false` enables you to bypass the GTID consistency check between on-premises primary instance and Cloud SQL instance during the demotion operation but also exposes you to the risk of future replication failures. Change the value only if you know the reason for the GTID divergence and are confident that doing so will not cause any replication issues.
     */
    verifyGtidConsistency?: boolean | null;
  }
  /**
   * Read-replica configuration specific to MySQL databases.
   */
  export interface Schema$DemoteMasterMySqlReplicaConfiguration {
    /**
     * PEM representation of the trusted CA's x509 certificate.
     */
    caCertificate?: string | null;
    /**
     * PEM representation of the replica's x509 certificate.
     */
    clientCertificate?: string | null;
    /**
     * PEM representation of the replica's private key. The corresponding public key is encoded in the client's certificate. The format of the replica's private key can be either PKCS #1 or PKCS #8.
     */
    clientKey?: string | null;
    /**
     * This is always `sql#demoteMasterMysqlReplicaConfiguration`.
     */
    kind?: string | null;
    /**
     * The password for the replication connection.
     */
    password?: string | null;
    /**
     * The username for the replication connection.
     */
    username?: string | null;
  }
  /**
   * Deny Maintenance Periods. This specifies a date range during when all CSA rollout will be denied.
   */
  export interface Schema$DenyMaintenancePeriod {
    /**
     * "deny maintenance period" end date. If the year of the end date is empty, the year of the start date also must be empty. In this case, it means the deny maintenance period recurs every year. The date is in format yyyy-mm-dd i.e., 2020-11-01, or mm-dd, i.e., 11-01
     */
    endDate?: string | null;
    /**
     * "deny maintenance period" start date. If the year of the start date is empty, the year of the end date also must be empty. In this case, it means the deny maintenance period recurs every year. The date is in format yyyy-mm-dd i.e., 2020-11-01, or mm-dd, i.e., 11-01
     */
    startDate?: string | null;
    /**
     * Time in UTC when the "deny maintenance period" starts on start_date and ends on end_date. The time is in format: HH:mm:SS, i.e., 00:00:00
     */
    time?: string | null;
  }
  /**
   * Represents a task executed as part of the deployment on a target instance.
   */
  export interface Schema$DeploymentTask {
    /**
     * Output only. Task end time (if completed).
     */
    endTime?: string | null;
    /**
     * Output only. Optional Error details if the task state is FAILED.
     */
    errorMessage?: string | null;
    /**
     * Output only. Task start time.
     */
    startTime?: string | null;
    /**
     * Output only. The current state of the task.
     */
    state?: string | null;
    /**
     * Output only. The type of the task.
     */
    type?: string | null;
  }
  /**
   * Combined list of tasks for all paired nodes in the deployment.
   */
  export interface Schema$DeploymentTasks {
    /**
     * Output only. Tasks performed or being performed on the paired nodes of the deployment at a consolidated level.
     */
    task?: Schema$DeploymentTask[];
  }
  /**
   * Disk encryption configuration for an instance.
   */
  export interface Schema$DiskEncryptionConfiguration {
    /**
     * Optional. Automatic CMEK re-encryption configuration. If not set on create, the server applies the default (`[INSTANCE]` for CMEK instances). If not set on update, the current value is kept. Set it with an empty `resources` list to opt out.
     */
    autoReencryptConfig?: Schema$AutoReencryptConfig;
    /**
     * Optional. Whether to enforce CMEK log encryption at source. When enforced, transaction logs are encrypted prior to being uploaded to Cloud Storage. If not enforced, then CMEK logs are encrypted by the Cloud Storage service.
     */
    cmekSourceLogEncryptionEnforced?: boolean | null;
    /**
     * Optional. If true, enables Confidential Mode for the instance's Hyperdisk Balanced volumes. Only supported for zonal C4A instances currently.
     */
    confidentialMode?: boolean | null;
    /**
     * This is always `sql#diskEncryptionConfiguration`.
     */
    kind?: string | null;
    /**
     * Resource name of KMS key for disk encryption
     */
    kmsKeyName?: string | null;
  }
  /**
   * Disk encryption status for an instance.
   */
  export interface Schema$DiskEncryptionStatus {
    /**
     * This is always `sql#diskEncryptionStatus`.
     */
    kind?: string | null;
    /**
     * KMS key version used to encrypt the Cloud SQL instance resource
     */
    kmsKeyVersionName?: string | null;
  }
  /**
   * DNS Entry for the primary instance in a replication topology.
   */
  export interface Schema$DNSEntry {
    /**
     * Required. The DNS name.
     */
    dns?: string | null;
    /**
     * Required. The IP address.
     */
    ipv4Address?: string | null;
  }
  /**
   * DNS metadata.
   */
  export interface Schema$DnsNameMapping {
    /**
     * Output only. The connection type of the DNS name.
     */
    connectionType?: string | null;
    /**
     * Output only. The scope that the DNS name applies to.
     */
    dnsScope?: string | null;
    /**
     * Output only. The DNS name.
     */
    name?: string | null;
    /**
     * Output only. The manager for this DNS record.
     */
    recordManager?: string | null;
  }
  /**
   * A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); \}
   */
  export interface Schema$Empty {}
  /**
   * The request payload used to execute SQL statements.
   */
  export interface Schema$ExecuteSqlPayload {
    /**
     * Optional. Specifies the name of the application that is making the request. This field is used for telemetry. Only alphanumeric characters, dashes, and underscores are allowed. The maximum length is 32 characters.
     */
    application?: string | null;
    /**
     * Optional. When set to true, the API caller identity associated with the request is used for database authentication. The API caller must be an IAM user in the database.
     */
    autoIamAuthn?: boolean | null;
    /**
     * Optional. Name of the database on which the statement will be executed. For Postgres and SQL Server it's required, for MySQL it's optional.
     */
    database?: string | null;
    /**
     * Optional. Controls how the API should respond when the SQL execution result is incomplete due to the size limit or another error. The default mode is to throw an error.
     */
    partialResultMode?: string | null;
    /**
     * Optional. The resource name of the Secret Manager secret holding the password for the user to log into the database. The secret should be created using the regional endpoint (for API) or from the Regional Secrets page (for UI), and stored in the same region as the Cloud SQL instance. The expected resource name format is `projects/{project\}/locations/{location\}/secrets/{secret\}/versions/{secret_version\}`. This field is used together with the `user` field. The secret resource name will not be stored.
     */
    passwordSecretVersion?: string | null;
    /**
     * Optional. The maximum number of rows returned per SQL statement.
     */
    rowLimit?: string | null;
    /**
     * Required. SQL statements to run on the database. It can be a single statement or a sequence of statements separated by semicolons.
     */
    sqlStatement?: string | null;
    /**
     * Optional. The name of an existing database user to connect to the database. When `auto_iam_authn` is set to true, this field is ignored and the API caller's IAM user is used.
     */
    user?: string | null;
  }
  /**
   * The request payload used to execute SQL statements in read-only mode.
   */
  export interface Schema$ExecuteSqlReadOnlyPayload {
    /**
     * Optional. When set to true, the API caller identity associated with the request is used for database authentication. The API caller must be an IAM user in the database.
     */
    autoIamAuthn?: boolean | null;
    /**
     * Optional. Name of the database on which the statement will be executed. For Postgres and SQL Server it's required, for MySQL it's optional.
     */
    database?: string | null;
    /**
     * Optional. The resource name of the Secret Manager secret holding the password for the user to log into the database. The secret should be created using the regional endpoint (for API) or from the Regional Secrets page (for UI), and stored in the same region as the Cloud SQL instance. The expected resource name format is `projects/{project\}/locations/{location\}/secrets/{secret\}/versions/{secret_version\}`. This field is used together with the `user` field. The secret resource name will not be stored.
     */
    passwordSecretVersion?: string | null;
    /**
     * Optional. The maximum number of rows returned per SQL statement.
     */
    rowLimit?: string | null;
    /**
     * Required. SQL statements to run on the database. It can be a single statement or a sequence of statements separated by semicolons.
     */
    sqlStatement?: string | null;
    /**
     * Optional. The name of an existing database user to connect to the database. When `auto_iam_authn` is set to true, this field is ignored and the API caller's IAM user is used.
     */
    user?: string | null;
  }
  /**
   * Database instance export context.
   */
  export interface Schema$ExportContext {
    /**
     * Options for exporting BAK files (SQL Server-only)
     */
    bakExportOptions?: {
      bakType?: string;
      copyOnly?: boolean;
      differentialBase?: boolean;
      exportLogEndTime?: string;
      exportLogStartTime?: string;
      stripeCount?: number;
      striped?: boolean;
    } | null;
    /**
     * Options for exporting data as CSV. `MySQL` and `PostgreSQL` instances only.
     */
    csvExportOptions?: {
      escapeCharacter?: string;
      fieldsTerminatedBy?: string;
      linesTerminatedBy?: string;
      quoteCharacter?: string;
      selectQuery?: string;
    } | null;
    /**
     * Databases to be exported. `MySQL instances:` If `fileType` is `SQL` and no database is specified, all databases are exported, except for the `mysql` system database. If `fileType` is `CSV`, you can specify one database, either by using this property or by using the `csvExportOptions.selectQuery` property, which takes precedence over this property. `PostgreSQL instances:` If you don't specify a database by name, all user databases in the instance are exported. This excludes system databases and Cloud SQL databases used to manage internal operations. Exporting all user databases is only available for directory-formatted parallel export. If `fileType` is `CSV`, this database must match the one specified in the `csvExportOptions.selectQuery` property. `SQL Server instances:` You must specify one database to be exported, and the `fileType` must be `BAK`.
     */
    databases?: string[] | null;
    /**
     * The file type for the specified uri.
     */
    fileType?: string | null;
    /**
     * This is always `sql#exportContext`.
     */
    kind?: string | null;
    /**
     * Whether to perform a serverless export.
     */
    offload?: boolean | null;
    /**
     * Options for exporting data as SQL statements.
     */
    sqlExportOptions?: {
      mysqlExportOptions?: {masterData?: number};
      parallel?: boolean;
      postgresExportOptions?: {clean?: boolean; ifExists?: boolean};
      schemaOnly?: boolean;
      tables?: string[];
      threads?: number;
    } | null;
    /**
     * Optional. Export parameters specific to SQL Server TDE certificates
     */
    tdeExportOptions?: {
      certificatePath?: string;
      name?: string;
      privateKeyPassword?: string;
      privateKeyPath?: string;
    } | null;
    /**
     * The path to the file in Google Cloud Storage where the export will be stored. The URI is in the form `gs://bucketName/fileName`. If the file already exists, the request succeeds, but the operation fails. If `fileType` is `SQL` and the filename ends with .gz, the contents are compressed.
     */
    uri?: string | null;
  }
  /**
   * The selected object that Cloud SQL migrates.
   */
  export interface Schema$ExternalSyncSelectedObject {
    /**
     * The name of the database that Cloud SQL migrates.
     */
    database?: string | null;
  }
  /**
   * Database instance failover context.
   */
  export interface Schema$FailoverContext {
    /**
     * This is always `sql#failoverContext`.
     */
    kind?: string | null;
    /**
     * The current settings version of this instance. Request will be rejected if this version doesn't match the current settings version.
     */
    settingsVersion?: string | null;
  }
  /**
   * Config used to determine the final backup settings for the instance.
   */
  export interface Schema$FinalBackupConfig {
    /**
     * Whether the final backup is enabled for the instance.
     */
    enabled?: boolean | null;
    /**
     * The number of days to retain the final backup after the instance deletion. The final backup will be purged at (time_of_instance_deletion + retention_days).
     */
    retentionDays?: number | null;
  }
  /**
   * A flag resource.
   */
  export interface Schema$Flag {
    /**
     * Use this field if only certain integers are accepted. Can be combined with min_value and max_value to add additional values.
     */
    allowedIntValues?: string[] | null;
    /**
     * For `STRING` flags, a list of strings that the value can be set to.
     */
    allowedStringValues?: string[] | null;
    /**
     * The database version this flag applies to. Can be MySQL instances: `MYSQL_8_0`, `MYSQL_8_0_18`, `MYSQL_8_0_26`, `MYSQL_5_7`, or `MYSQL_5_6`. PostgreSQL instances: `POSTGRES_9_6`, `POSTGRES_10`, `POSTGRES_11` or `POSTGRES_12`. SQL Server instances: `SQLSERVER_2017_STANDARD`, `SQLSERVER_2017_ENTERPRISE`, `SQLSERVER_2017_EXPRESS`, `SQLSERVER_2017_WEB`, `SQLSERVER_2019_STANDARD`, `SQLSERVER_2019_ENTERPRISE`, `SQLSERVER_2019_EXPRESS`, or `SQLSERVER_2019_WEB`. See [the complete list](/sql/docs/mysql/admin-api/rest/v1/SqlDatabaseVersion).
     */
    appliesTo?: string[] | null;
    /**
     * Scope of flag.
     */
    flagScope?: string | null;
    /**
     * Whether or not the flag is considered in beta.
     */
    inBeta?: boolean | null;
    /**
     * This is always `sql#flag`.
     */
    kind?: string | null;
    /**
     * For `INTEGER` flags, the maximum allowed value.
     */
    maxValue?: string | null;
    /**
     * For `INTEGER` flags, the minimum allowed value.
     */
    minValue?: string | null;
    /**
     * This is the name of the flag. Flag names always use underscores, not hyphens, for example: `max_allowed_packet`
     */
    name?: string | null;
    /**
     * Recommended flag value in integer format for UI display.
     */
    recommendedIntValue?: string | null;
    /**
     * Recommended flag value in string format for UI display.
     */
    recommendedStringValue?: string | null;
    /**
     * Indicates whether changing this flag will trigger a database restart. Only applicable to Second Generation instances.
     */
    requiresRestart?: boolean | null;
    /**
     * The type of the flag. Flags are typed to being `BOOLEAN`, `STRING`, `INTEGER` or `NONE`. `NONE` is used for flags which do not take a value, such as `skip_grant_tables`.
     */
    type?: string | null;
  }
  /**
   * Flags list response.
   */
  export interface Schema$FlagsListResponse {
    /**
     * List of flags.
     */
    items?: Schema$Flag[];
    /**
     * This is always `sql#flagsList`.
     */
    kind?: string | null;
  }
  /**
   * Gemini instance configuration.
   */
  export interface Schema$GeminiInstanceConfig {
    /**
     * Output only. Whether the active query is enabled.
     */
    activeQueryEnabled?: boolean | null;
    /**
     * Output only. Whether Gemini is enabled.
     */
    entitled?: boolean | null;
    /**
     * Output only. Whether the flag recommender is enabled.
     */
    flagRecommenderEnabled?: boolean | null;
    /**
     * Output only. Whether the vacuum management is enabled.
     */
    googleVacuumMgmtEnabled?: boolean | null;
    /**
     * Output only. Whether the index advisor is enabled.
     */
    indexAdvisorEnabled?: boolean | null;
    /**
     * Output only. Whether canceling the out-of-memory (OOM) session is enabled.
     */
    oomSessionCancelEnabled?: boolean | null;
  }
  /**
   * Ephemeral certificate creation request.
   */
  export interface Schema$GenerateEphemeralCertRequest {
    /**
     * Optional. Access token to include in the signed certificate.
     */
    access_token?: string | null;
    /**
     * PEM encoded public key to include in the signed certificate.
     */
    public_key?: string | null;
    /**
     * Optional. Optional snapshot read timestamp to trade freshness for performance.
     */
    readTime?: string | null;
    /**
     * Optional. The valid duration of the certificate. The maximum duration is 25 hours.
     */
    validDuration?: string | null;
  }
  /**
   * Ephemeral certificate creation request.
   */
  export interface Schema$GenerateEphemeralCertResponse {
    /**
     * Generated cert
     */
    ephemeralCert?: Schema$SslCert;
  }
  /**
   * Database instance import context.
   */
  export interface Schema$ImportContext {
    /**
     * Import parameters specific to SQL Server .BAK files
     */
    bakImportOptions?: {
      bakType?: string;
      encryptionOptions?: {
        certPath?: string;
        keepEncrypted?: boolean;
        pvkPassword?: string;
        pvkPath?: string;
      };
      noRecovery?: boolean;
      recoveryOnly?: boolean;
      stopAt?: string;
      stopAtMark?: string;
      striped?: boolean;
    } | null;
    /**
     * Options for importing data as CSV.
     */
    csvImportOptions?: {
      columns?: string[];
      escapeCharacter?: string;
      fieldsTerminatedBy?: string;
      linesTerminatedBy?: string;
      quoteCharacter?: string;
      table?: string;
    } | null;
    /**
     * The target database for the import. If `fileType` is `SQL`, this field is required only if the import file does not specify a database, and is overridden by any database specification in the import file. For entire instance parallel import operations, the database is overridden by the database name stored in subdirectory name. If `fileType` is `CSV`, one database must be specified.
     */
    database?: string | null;
    /**
     * The file type for the specified uri. * `SQL`: The file contains SQL statements. * `CSV`: The file contains CSV data. * `BAK`: The file contains backup data for a SQL Server instance.
     */
    fileType?: string | null;
    /**
     * The PostgreSQL user for this import operation. PostgreSQL instances only.
     */
    importUser?: string | null;
    /**
     * This is always `sql#importContext`.
     */
    kind?: string | null;
    /**
     * Optional. Options for importing data from SQL statements.
     */
    sqlImportOptions?: {
      parallel?: boolean;
      postgresImportOptions?: {clean?: boolean; ifExists?: boolean};
      threads?: number;
    } | null;
    /**
     * Optional. Import parameters specific to SQL Server .TDE files Import parameters specific to SQL Server TDE certificates
     */
    tdeImportOptions?: {
      certificatePath?: string;
      name?: string;
      privateKeyPassword?: string;
      privateKeyPath?: string;
    } | null;
    /**
     * Path to the import file in Cloud Storage, in the form `gs://bucketName/fileName`. Compressed gzip files (.gz) are supported when `fileType` is `SQL`. The instance must have write permissions to the bucket and read access to the file.
     */
    uri?: string | null;
  }
  /**
   * Configuration for an IAM user created during instance creation.
   */
  export interface Schema$InitialUser {
    /**
     * Required. The name of the user in the Cloud SQL instance.
     */
    name?: string | null;
    /**
     * Optional. The database roles to be assigned to the user. If empty, will grant role `cloudsqlsuperuser`.
     */
    roles?: string[] | null;
    /**
     * Required. The user type. Cannot be BUILT_IN.
     */
    type?: string | null;
  }
  /**
   * Configuration for users created during instance creation.
   */
  export interface Schema$InitialUsersConfig {
    /**
     * Optional. List of IAM users to be created during instance creation. A maximum of 5 users are allowed.
     */
    initialUsers?: Schema$InitialUser[];
  }
  /**
   * Insights configuration. This specifies when Cloud SQL Insights feature is enabled and optional configuration.
   */
  export interface Schema$InsightsConfig {
    /**
     * Optional. Whether enhanced query insights feature is enabled.
     */
    enhancedQueryInsightsEnabled?: boolean | null;
    /**
     * Whether Query Insights feature is enabled.
     */
    queryInsightsEnabled?: boolean | null;
    /**
     * Number of query execution plans captured by Insights per minute for all queries combined. Default is 5.
     */
    queryPlansPerMinute?: number | null;
    /**
     * Maximum query length stored in bytes. Default value: 1024 bytes. Range: 256-4500 bytes. Query lengths greater than this field value will be truncated to this value. When unset, query length will be the default value. Changing query length will restart the database.
     */
    queryStringLength?: number | null;
    /**
     * Whether Query Insights will record application tags from query when enabled.
     */
    recordApplicationTags?: boolean | null;
    /**
     * Whether Query Insights will record client address when enabled.
     */
    recordClientAddress?: boolean | null;
  }
  /**
   * Reference to another Cloud SQL instance.
   */
  export interface Schema$InstanceReference {
    /**
     * The name of the Cloud SQL instance being referenced. This does not include the project ID.
     */
    name?: string | null;
    /**
     * The project ID of the Cloud SQL instance being referenced. The default is the same project ID as the instance references it.
     */
    project?: string | null;
    /**
     * The region of the Cloud SQL instance being referenced.
     */
    region?: string | null;
  }
  /**
   * Request to acquire an SSRS lease for an instance.
   */
  export interface Schema$InstancesAcquireSsrsLeaseRequest {
    /**
     * Contains details about the acquire SSRS lease operation.
     */
    acquireSsrsLeaseContext?: Schema$AcquireSsrsLeaseContext;
  }
  /**
   * Database instance clone request.
   */
  export interface Schema$InstancesCloneRequest {
    /**
     * Contains details about the clone operation.
     */
    cloneContext?: Schema$CloneContext;
  }
  /**
   * Database demote primary instance request.
   */
  export interface Schema$InstancesDemoteMasterRequest {
    /**
     * Contains details about the demoteMaster operation.
     */
    demoteMasterContext?: Schema$DemoteMasterContext;
  }
  /**
   * This request is used to demote an existing standalone instance to be a Cloud SQL read replica for an external database server.
   */
  export interface Schema$InstancesDemoteRequest {
    /**
     * Required. This context is used to demote an existing standalone instance to be a Cloud SQL read replica for an external database server.
     */
    demoteContext?: Schema$DemoteContext;
  }
  /**
   * Database instance export request.
   */
  export interface Schema$InstancesExportRequest {
    /**
     * Contains details about the export operation.
     */
    exportContext?: Schema$ExportContext;
  }
  /**
   * Instance failover request.
   */
  export interface Schema$InstancesFailoverRequest {
    /**
     * Failover Context.
     */
    failoverContext?: Schema$FailoverContext;
  }
  /**
   * Database instance import request.
   */
  export interface Schema$InstancesImportRequest {
    /**
     * Contains details about the import operation.
     */
    importContext?: Schema$ImportContext;
  }
  /**
   * Instances ListEntraIdCertificates response.
   */
  export interface Schema$InstancesListEntraIdCertificatesResponse {
    /**
     * The `sha1_fingerprint` of the active certificate from `certs`.
     */
    activeVersion?: string | null;
    /**
     * List of Entra ID certificates for the instance.
     */
    certs?: Schema$SslCert[];
    /**
     * This is always `sql#instancesListEntraIdCertificates`.
     */
    kind?: string | null;
  }
  /**
   * Database instances list response.
   */
  export interface Schema$InstancesListResponse {
    /**
     * List of database instance resources.
     */
    items?: Schema$DatabaseInstance[];
    /**
     * This is always `sql#instancesList`.
     */
    kind?: string | null;
    /**
     * The continuation token, used to page through large result sets. Provide this value in a subsequent request to return the next page of results.
     */
    nextPageToken?: string | null;
    /**
     * List of warnings that occurred while handling the request.
     */
    warnings?: Schema$ApiWarning[];
  }
  /**
   * Instances ListServerCas response.
   */
  export interface Schema$InstancesListServerCasResponse {
    activeVersion?: string | null;
    /**
     * List of server CA certificates for the instance.
     */
    certs?: Schema$SslCert[];
    /**
     * This is always `sql#instancesListServerCas`.
     */
    kind?: string | null;
  }
  /**
   * Instances ListServerCertificatess response.
   */
  export interface Schema$InstancesListServerCertificatesResponse {
    /**
     * The `sha1_fingerprint` of the active certificate from `server_certs`.
     */
    activeVersion?: string | null;
    /**
     * List of server CA certificates for the instance.
     */
    caCerts?: Schema$SslCert[];
    /**
     * This is always `sql#instancesListServerCertificates`.
     */
    kind?: string | null;
    /**
     * List of server certificates for the instance, signed by the corresponding CA from the `ca_certs` list.
     */
    serverCerts?: Schema$SslCert[];
  }
  /**
   * Request for Pre-checks for MVU
   */
  export interface Schema$InstancesPreCheckMajorVersionUpgradeRequest {
    /**
     * Required. Contains details about the pre-check major version upgrade operation.
     */
    preCheckMajorVersionUpgradeContext?: Schema$PreCheckMajorVersionUpgradeContext;
  }
  /**
   * Database Instance reencrypt request.
   */
  export interface Schema$InstancesReencryptRequest {
    /**
     * Configuration specific to backup re-encryption
     */
    backupReencryptionConfig?: Schema$BackupReencryptionConfig;
  }
  /**
   * Database instance restore backup request.
   */
  export interface Schema$InstancesRestoreBackupRequest {
    /**
     * The name of the backup that's used to restore a Cloud SQL instance: Format: projects/{project-id\}/backups/{backup-uid\}. Only one of restore_backup_context, backup, backupdr_backup can be passed to the input.
     */
    backup?: string | null;
    /**
     * The name of the backup that's used to restore a Cloud SQL instance: Format: "projects/{project-id\}/locations/{location\}/backupVaults/{backupvault\}/dataSources/{datasource\}/backups/{backup-uid\}". Only one of restore_backup_context, backup, backupdr_backup can be passed to the input.
     */
    backupdrBackup?: string | null;
    /**
     * Optional. If true, the restore operation proceeds even if the target instance's maintenance version is older than the source instance's maintenance version.
     */
    ignoreMaintenanceVersion?: boolean | null;
    /**
     * Parameters required to perform the restore backup operation.
     */
    restoreBackupContext?: Schema$RestoreBackupContext;
    /**
     * Optional. This field has the same purpose as restore_instance_settings, changes any instance settings stored in the backup you are restoring from. With the difference that these fields are cleared in the settings.
     */
    restoreInstanceClearOverridesFieldNames?: string[] | null;
    /**
     * Optional. By using this parameter, Cloud SQL overrides any instance settings stored in the backup you are restoring from. You can't change the instance's major database version and you can only increase the disk size. You can use this field to restore new instances only. This field is not applicable for restore to existing instances.
     */
    restoreInstanceSettings?: Schema$DatabaseInstance;
  }
  /**
   * Rotate Entra ID Certificate request.
   */
  export interface Schema$InstancesRotateEntraIdCertificateRequest {
    /**
     * Optional. Contains details about the rotate Entra ID certificate operation.
     */
    rotateEntraIdCertificateContext?: Schema$RotateEntraIdCertificateContext;
  }
  /**
   * Rotate Server CA request.
   */
  export interface Schema$InstancesRotateServerCaRequest {
    /**
     * Contains details about the rotate server CA operation.
     */
    rotateServerCaContext?: Schema$RotateServerCaContext;
  }
  /**
   * Rotate Server Certificate request.
   */
  export interface Schema$InstancesRotateServerCertificateRequest {
    /**
     * Optional. Contains details about the rotate server CA operation.
     */
    rotateServerCertificateContext?: Schema$RotateServerCertificateContext;
  }
  /**
   * Instance truncate log request.
   */
  export interface Schema$InstancesTruncateLogRequest {
    /**
     * Contains details about the truncate log operation.
     */
    truncateLogContext?: Schema$TruncateLogContext;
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
   * IP Management configuration.
   */
  export interface Schema$IpConfiguration {
    /**
     * The name of the allocated ip range for the private ip Cloud SQL instance. For example: "google-managed-services-default". If set, the instance ip will be created in the allocated range. The range name must comply with [RFC 1035](https://tools.ietf.org/html/rfc1035). Specifically, the name must be 1-63 characters long and match the regular expression `[a-z]([-a-z0-9]*[a-z0-9])?.`
     */
    allocatedIpRange?: string | null;
    /**
     * The list of external networks that are allowed to connect to the instance using the IP. In 'CIDR' notation, also known as 'slash' notation (for example: `157.197.200.0/24`).
     */
    authorizedNetworks?: Schema$AclEntry[];
    /**
     * Optional. Custom Subject Alternative Name(SAN)s for a Cloud SQL instance.
     */
    customSubjectAlternativeNames?: string[] | null;
    /**
     * Controls connectivity to private IP instances from Google services, such as BigQuery.
     */
    enablePrivatePathForGoogleCloudServices?: boolean | null;
    /**
     * Whether the instance is assigned a public IP address or not.
     */
    ipv4Enabled?: boolean | null;
    /**
     * The resource name for the VPC network that your Cloud SQL instance uses for private IP connectivity. For example: `projects/myProject/global/networks/default`. After you set this field, you can update it, but you can't remove it.
     */
    privateNetwork?: string | null;
    /**
     * PSC settings for this instance.
     */
    pscConfig?: Schema$PscConfig;
    /**
     * Use `ssl_mode` instead. Whether SSL/TLS connections over IP are enforced. If set to false, then allow both non-SSL/non-TLS and SSL/TLS connections. For SSL/TLS connections, the client certificate won't be verified. If set to true, then only allow connections encrypted with SSL/TLS and with valid client certificates. If you want to enforce SSL/TLS without enforcing the requirement for valid client certificates, then use the `ssl_mode` flag instead of the legacy `require_ssl` flag.
     */
    requireSsl?: boolean | null;
    /**
     * Specify what type of CA is used for the server certificate.
     */
    serverCaMode?: string | null;
    /**
     * Optional. The resource name of the server CA pool for an instance with `CUSTOMER_MANAGED_CAS_CA` as the `server_ca_mode`. Format: projects/{PROJECT\}/locations/{REGION\}/caPools/{CA_POOL_ID\}
     */
    serverCaPool?: string | null;
    /**
     * Optional. Controls the automatic server certificate rotation feature. This feature is disabled by default. When enabled, the server certificate will be automatically rotated during Cloud SQL scheduled maintenance or self-service maintenance updates up to six months before it expires. This setting can only be set if server_ca_mode is either GOOGLE_MANAGED_CAS_CA or CUSTOMER_MANAGED_CAS_CA.
     */
    serverCertificateRotationMode?: string | null;
    /**
     * Specify how SSL/TLS is enforced in database connections. If you must use the `require_ssl` flag for backward compatibility, then only the following value pairs are valid: For PostgreSQL and MySQL: * `ssl_mode=ALLOW_UNENCRYPTED_AND_ENCRYPTED` and `require_ssl=false` * `ssl_mode=ENCRYPTED_ONLY` and `require_ssl=false` * `ssl_mode=TRUSTED_CLIENT_CERTIFICATE_REQUIRED` and `require_ssl=true` For SQL Server: * `ssl_mode=ALLOW_UNENCRYPTED_AND_ENCRYPTED` and `require_ssl=false` * `ssl_mode=ENCRYPTED_ONLY` and `require_ssl=true` The value of `ssl_mode` has priority over the value of `require_ssl`. For example, for the pair `ssl_mode=ENCRYPTED_ONLY` and `require_ssl=false`, `ssl_mode=ENCRYPTED_ONLY` means accept only SSL connections, while `require_ssl=false` means accept both non-SSL and SSL connections. In this case, MySQL and PostgreSQL databases respect `ssl_mode` and accepts only SSL connections.
     */
    sslMode?: string | null;
  }
  /**
   * Database instance IP mapping
   */
  export interface Schema$IpMapping {
    /**
     * The IP address assigned.
     */
    ipAddress?: string | null;
    /**
     * The due time for this IP to be retired in [RFC 3339](https://tools.ietf.org/html/rfc3339) format, for example `2012-11-15T16:19:00.094Z`. This field is only available when the IP is scheduled to be retired.
     */
    timeToRetire?: string | null;
    /**
     * The type of this IP address. A `PRIMARY` address is a public address that can accept incoming connections. A `PRIVATE` address is a private address that can accept incoming connections. An `OUTGOING` address is the source address of connections originating from the instance, if supported.
     */
    type?: string | null;
  }
  /**
   * The response payload containing a list of the backups.
   */
  export interface Schema$ListBackupsResponse {
    /**
     * A list of backups.
     */
    backups?: Schema$Backup[];
    /**
     * A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, then there aren't subsequent pages.
     */
    nextPageToken?: string | null;
    /**
     * If a region isn't unavailable or if an unknown error occurs, then a warning message is returned.
     */
    warnings?: Schema$ApiWarning[];
  }
  /**
   * The response message for listing blue-green deployment resources.
   */
  export interface Schema$ListBlueGreenDeploymentsResponse {
    /**
     * The list of blue-green deployment resources.
     */
    blueGreenDeployments?: Schema$BlueGreenDeployment[];
    /**
     * A token to retrieve the next page of results, or empty if there are no more results.
     */
    nextPageToken?: string | null;
  }
  /**
   * Response message for SqlSslCertsService.ListCustomerManagedCertificates.
   */
  export interface Schema$ListCustomerManagedCertificatesResponse {
    /**
     * Required. List of customer managed SSL configurations for the instance. Note: Sensitive private keys (e.g., PEER_CLIENT_KEY) are redacted in this response.
     */
    customerManagedCertificates?: Schema$CustomerManagedCertificateConfig[];
  }
  /**
   * Preferred location. This specifies where a Cloud SQL instance is located. Note that if the preferred location is not available, the instance will be located as close as possible within the region. Only one location may be specified.
   */
  export interface Schema$LocationPreference {
    /**
     * The App Engine application to follow, it must be in the same region as the Cloud SQL instance. WARNING: Changing this might restart the instance.
     */
    followGaeApplication?: string | null;
    /**
     * This is always `sql#locationPreference`.
     */
    kind?: string | null;
    /**
     * The preferred Compute Engine zone for the secondary/failover (for example: us-central1-a, us-central1-b, etc.). To disable this field, set it to 'no_secondary_zone'.
     */
    secondaryZone?: string | null;
    /**
     * The preferred Compute Engine zone (for example: us-central1-a, us-central1-b, etc.). WARNING: Changing this might restart the instance.
     */
    zone?: string | null;
  }
  /**
   * Maintenance window. This specifies when a Cloud SQL instance is restarted for system maintenance purposes.
   */
  export interface Schema$MaintenanceWindow {
    /**
     * Day of week - `MONDAY`, `TUESDAY`, `WEDNESDAY`, `THURSDAY`, `FRIDAY`, `SATURDAY`, or `SUNDAY`. Specify in the UTC time zone. Returned in output as an integer, 1 to 7, where `1` equals Monday.
     */
    day?: number | null;
    /**
     * Hour of day - 0 to 23. Specify in the UTC time zone.
     */
    hour?: number | null;
    /**
     * This is always `sql#maintenanceWindow`.
     */
    kind?: string | null;
    /**
     * Maintenance timing settings: `canary`, `stable`, or `week5`. For more information, see [About maintenance on Cloud SQL instances](https://cloud.google.com/sql/docs/mysql/maintenance).
     */
    updateTrack?: string | null;
  }
  /**
   * Represents a notice or warning message from the database.
   */
  export interface Schema$Message {
    /**
     * The full message string. For PostgreSQL, this is a formatted string that may include severity, code, and the notice/warning message. For MySQL, this contains the warning message.
     */
    message?: string | null;
    /**
     * The severity of the message (e.g., "NOTICE" for PostgreSQL, "WARNING" for MySQL).
     */
    severity?: string | null;
  }
  /**
   * The additional metadata information regarding the execution of the SQL statements.
   */
  export interface Schema$Metadata {
    /**
     * The time taken to execute the SQL statements.
     */
    sqlStatementExecutionTime?: string | null;
  }
  /**
   * Read-replica configuration specific to MySQL databases.
   */
  export interface Schema$MySqlReplicaConfiguration {
    /**
     * PEM representation of the trusted CA's x509 certificate.
     */
    caCertificate?: string | null;
    /**
     * PEM representation of the replica's x509 certificate.
     */
    clientCertificate?: string | null;
    /**
     * PEM representation of the replica's private key. The corresponding public key is encoded in the client's certificate.
     */
    clientKey?: string | null;
    /**
     * Seconds to wait between connect retries. MySQL's default is 60 seconds.
     */
    connectRetryInterval?: number | null;
    /**
     * Path to a SQL dump file in Google Cloud Storage from which the replica instance is to be created. The URI is in the form gs://bucketName/fileName. Compressed gzip files (.gz) are also supported. Dumps have the binlog co-ordinates from which replication begins. This can be accomplished by setting --master-data to 1 when using mysqldump.
     */
    dumpFilePath?: string | null;
    /**
     * This is always `sql#mysqlReplicaConfiguration`.
     */
    kind?: string | null;
    /**
     * Interval in milliseconds between replication heartbeats.
     */
    masterHeartbeatPeriod?: string | null;
    /**
     * The password for the replication connection.
     */
    password?: string | null;
    /**
     * A list of permissible ciphers to use for SSL encryption.
     */
    sslCipher?: string | null;
    /**
     * The username for the replication connection.
     */
    username?: string | null;
    /**
     * Whether or not to check the primary instance's Common Name value in the certificate that it sends during the SSL handshake.
     */
    verifyServerCertificate?: boolean | null;
  }
  /**
   * MySQL-specific external server sync settings.
   */
  export interface Schema$MySqlSyncConfig {
    /**
     * Flags to use for the initial dump.
     */
    initialSyncFlags?: Schema$SyncFlags[];
  }
  /**
   * Details about an instance within the deployment.
   */
  export interface Schema$NodeInfo {
    /**
     * Output only. The instance connection name.
     */
    connection?: string | null;
    /**
     * Output only. The unique DNS name for this instance.
     */
    dns?: string | null;
    /**
     * Output only. The full resource name of the instance. Format: projects/{project\}/instances/{instance\}
     */
    instance?: string | null;
    /**
     * Output only. The list of IP addresses for this instance.
     */
    ipMappings?: Schema$IpMapping[];
  }
  /**
   * On-premises instance configuration.
   */
  export interface Schema$OnPremisesConfiguration {
    /**
     * PEM representation of the trusted CA's x509 certificate.
     */
    caCertificate?: string | null;
    /**
     * PEM representation of the replica's x509 certificate.
     */
    clientCertificate?: string | null;
    /**
     * PEM representation of the replica's private key. The corresponding public key is encoded in the client's certificate.
     */
    clientKey?: string | null;
    /**
     * Output only. Indicates whether the resource is managed by Database Migration Service.
     */
    dmsManaged?: boolean | null;
    /**
     * The dump file to create the Cloud SQL replica.
     */
    dumpFilePath?: string | null;
    /**
     * The host and port of the on-premises instance in host:port format
     */
    hostPort?: string | null;
    /**
     * This is always `sql#onPremisesConfiguration`.
     */
    kind?: string | null;
    /**
     * The password for connecting to on-premises instance.
     */
    password?: string | null;
    /**
     * Optional. A list of objects that the user selects for replication from an external source instance.
     */
    selectedObjects?: Schema$SelectedObjects[];
    /**
     * The reference to Cloud SQL instance if the source is Cloud SQL.
     */
    sourceInstance?: Schema$InstanceReference;
    /**
     * Optional. SslOption for replica connection to the on-premises source.
     */
    sslOption?: string | null;
    /**
     * The username for connecting to on-premises instance.
     */
    username?: string | null;
  }
  /**
   * An Operation resource. For successful operations that return an Operation resource, only the fields relevant to the operation are populated in the resource.
   */
  export interface Schema$Operation {
    /**
     * The context for acquire SSRS lease operation, if applicable.
     */
    acquireSsrsLeaseContext?: Schema$AcquireSsrsLeaseContext;
    /**
     * An Admin API warning message.
     */
    apiWarning?: Schema$ApiWarning;
    /**
     * The context for backup operation, if applicable.
     */
    backupContext?: Schema$BackupContext;
    /**
     * The time this operation finished in UTC timezone in [RFC 3339](https://tools.ietf.org/html/rfc3339) format, for example `2012-11-15T16:19:00.094Z`.
     */
    endTime?: string | null;
    /**
     * If errors occurred during processing of this operation, this field will be populated.
     */
    error?: Schema$OperationErrors;
    /**
     * The context for export operation, if applicable.
     */
    exportContext?: Schema$ExportContext;
    /**
     * The context for import operation, if applicable.
     */
    importContext?: Schema$ImportContext;
    /**
     * The time this operation was enqueued in UTC timezone in [RFC 3339](https://tools.ietf.org/html/rfc3339) format, for example `2012-11-15T16:19:00.094Z`.
     */
    insertTime?: string | null;
    /**
     * This is always `sql#operation`.
     */
    kind?: string | null;
    /**
     * An identifier that uniquely identifies the operation. You can use this identifier to retrieve the Operations resource that has information about the operation.
     */
    name?: string | null;
    /**
     * The type of the operation. Valid values are: * `CREATE` * `DELETE` * `UPDATE` * `RESTART` * `IMPORT` * `EXPORT` * `BACKUP_VOLUME` * `RESTORE_VOLUME` * `CREATE_USER` * `DELETE_USER` * `CREATE_DATABASE` * `DELETE_DATABASE`
     */
    operationType?: string | null;
    /**
     * The context for pre-check major version upgrade operation, if applicable. This field is only populated when the operation_type is PRE_CHECK_MAJOR_VERSION_UPGRADE. The PreCheckMajorVersionUpgradeContext message itself contains the details for that pre-check, such as the target database version for the upgrade and the results of the check (including any warnings or errors found).
     */
    preCheckMajorVersionUpgradeContext?: Schema$PreCheckMajorVersionUpgradeContext;
    /**
     * The URI of this resource.
     */
    selfLink?: string | null;
    /**
     * The time this operation actually started in UTC timezone in [RFC 3339](https://tools.ietf.org/html/rfc3339) format, for example `2012-11-15T16:19:00.094Z`.
     */
    startTime?: string | null;
    /**
     * The context for the `StartWorkloadCapture` operation, which contains details to start recording the workload (SQL queries) on a Cloud SQL instance.
     */
    startWorkloadCaptureContext?: Schema$StartWorkloadCaptureContext;
    /**
     * The context for the `StartWorkloadReplay` operation, which contains details about starting the execution of a captured workload (recorded read and write SQL queries) on a replay instance (the Cloud SQL instance where the recorded SQL queries are executed).
     */
    startWorkloadReplayContext?: Schema$StartWorkloadReplayContext;
    /**
     * The status of an operation.
     */
    status?: string | null;
    /**
     * The context for the `StopWorkloadCapture` operation, which contains details to stop recording the workload (SQL queries) on a Cloud SQL instance.
     */
    stopWorkloadCaptureContext?: Schema$StopWorkloadCaptureContext;
    /**
     * The context for the `StopWorkloadReplay` operation, which contains details about stopping the execution of a captured workload (recorded read and write SQL queries) on a replay instance.
     */
    stopWorkloadReplayContext?: Schema$StopWorkloadReplayContext;
    /**
     * Optional. The sub operation based on the operation type.
     */
    subOperationType?: Schema$SqlSubOperationType;
    /**
     * Name of the resource on which this operation runs.
     */
    targetId?: string | null;
    targetLink?: string | null;
    /**
     * The project ID of the target instance related to this operation.
     */
    targetProject?: string | null;
    /**
     * The email address of the user who initiated this operation.
     */
    user?: string | null;
  }
  /**
   * Database instance operation error.
   */
  export interface Schema$OperationError {
    /**
     * Identifies the specific error that occurred.
     */
    code?: string | null;
    /**
     * This is always `sql#operationError`.
     */
    kind?: string | null;
    /**
     * Additional information about the error encountered.
     */
    message?: string | null;
  }
  /**
   * Database instance operation errors list wrapper.
   */
  export interface Schema$OperationErrors {
    /**
     * The list of errors encountered while processing this operation.
     */
    errors?: Schema$OperationError[];
    /**
     * This is always `sql#operationErrors`.
     */
    kind?: string | null;
  }
  /**
   * Represents the metadata of the long-running operation.
   */
  export interface Schema$OperationMetadata {
    /**
     * Output only. API version used to start the operation.
     */
    apiVersion?: string | null;
    /**
     * Output only. Identifies whether the user has requested cancellation of the operation. Operations that have been cancelled successfully have google.longrunning.Operation.error value with a google.rpc.Status.code of `1`, corresponding to `Code.CANCELLED`.
     */
    cancelRequested?: boolean | null;
    /**
     * Output only. The time the operation was created.
     */
    createTime?: string | null;
    /**
     * Output only. The time the operation finished running.
     */
    endTime?: string | null;
    /**
     * Output only. Human-readable status of the operation, if any.
     */
    statusDetail?: string | null;
    /**
     * Output only. Server-defined resource path for the target of the operation.
     */
    target?: string | null;
    /**
     * Output only. Name of the verb executed by the operation.
     */
    verb?: string | null;
  }
  /**
   * Operations list response.
   */
  export interface Schema$OperationsListResponse {
    /**
     * List of operation resources.
     */
    items?: Schema$Operation[];
    /**
     * This is always `sql#operationsList`.
     */
    kind?: string | null;
    /**
     * The continuation token, used to page through large result sets. Provide this value in a subsequent request to return the next page of results.
     */
    nextPageToken?: string | null;
  }
  /**
   * Read-only password status.
   */
  export interface Schema$PasswordStatus {
    /**
     * If true, user does not have login privileges.
     */
    locked?: boolean | null;
    /**
     * The expiration time of the current password.
     */
    passwordExpirationTime?: string | null;
  }
  /**
   * Database instance local user password validation policy. This message defines the password policy for local database users. When enabled, it enforces constraints on password complexity, length, and reuse. Keep this policy enabled to help prevent unauthorized access.
   */
  export interface Schema$PasswordValidationPolicy {
    /**
     * The complexity of the password.
     */
    complexity?: string | null;
    /**
     * This field is deprecated and will be removed in a future version of the API.
     */
    disallowCompromisedCredentials?: boolean | null;
    /**
     * Disallow username as a part of the password.
     */
    disallowUsernameSubstring?: boolean | null;
    /**
     * Whether to enable the password policy or not. When enabled, passwords must meet complexity requirements. Keep this policy enabled to help prevent unauthorized access. Disabling this policy allows weak passwords.
     */
    enablePasswordPolicy?: boolean | null;
    /**
     * Minimum number of characters allowed.
     */
    minLength?: number | null;
    /**
     * Minimum interval after which the password can be changed. This flag is only supported for PostgreSQL.
     */
    passwordChangeInterval?: string | null;
    /**
     * Number of previous passwords that cannot be reused.
     */
    reuseInterval?: number | null;
  }
  /**
   * Performance capture configuration.
   */
  export interface Schema$PerformanceCaptureConfig {
    /**
     * Optional. Specifies the minimum percentage of CPU utilization to trigger the performance capture. Valid integers range from `10` to `99`. Enter `0` to disable the check.
     */
    cpuUtilizationThresholdPercent?: number | null;
    /**
     * Optional. Enables or disables the performance capture feature.
     */
    enabled?: boolean | null;
    /**
     * Optional. Specifies the minimum number of undo log entries in the history list length to trigger the performance capture. Valid integers range from `10000` to `10000000`. Enter `0` to disable the check.
     */
    historyListLengthThresholdCount?: number | null;
    /**
     * Optional. Specifies the minimum percentage of memory usage to trigger the performance capture. Valid integers range from `10` to `99`. Enter `0` to disable the check.
     */
    memoryUsageThresholdPercent?: number | null;
    /**
     * Optional. Specifies the minimum number of consecutive probe threshold that triggers performance capture.
     */
    probeThreshold?: number | null;
    /**
     * Optional. Specifies the interval in seconds between consecutive probes that check if any trigger condition thresholds have been reached.
     */
    probingIntervalSeconds?: number | null;
    /**
     * Optional. Specifies the minimum number of MySQL `Threads_running` to trigger the performance capture on the primary instance.
     */
    runningThreadsThreshold?: number | null;
    /**
     * Optional. Specifies the minimum number of seconds replica must be lagging behind primary instance to trigger the performance capture on replica.
     */
    secondsBehindSourceThreshold?: number | null;
    /**
     * Optional. Specifies the minimum allowed number of semaphore waits to trigger the performance capture. Valid integers range from `10` to `10000`. Enter `0` to disable the check.
     */
    semaphoreWaitThresholdCount?: number | null;
    /**
     * Optional. Specifies the amount of time in seconds that a transaction needs to have been open before the watcher starts recording it.
     */
    transactionDurationThreshold?: number | null;
    /**
     * Optional. Specifies a customer-defined list of users to exclude from transaction termination. Entries can be in the format 'user@host' or just 'user'. A standalone 'user' implies 'user@%', excluding the user from any host. Wildcard '%' is allowed in the host part of the 'user@host' format. Example: `["app_user", "db_admin@10.1.2.3", "report_user@%"]`
     */
    transactionKillExcludedUserHosts?: string[] | null;
    /**
     * Optional. Specifies the amount of time in seconds that a transaction needs to have been open before the watcher starts terminating it. Valid integers range from `60` to `604800` (7 days). Enter `0` to disable. If enabled (i.e., \> 0), this value must be greater than or equal to `transaction_duration_threshold`. Configurations where `0 < transaction_kill_threshold_seconds < transaction_duration_threshold` will be rejected.
     */
    transactionKillThresholdSeconds?: number | null;
    /**
     * Optional. Determines which transactions are allowed to be terminated when they exceed `transaction_kill_threshold_seconds`. This allows protecting write-heavy transactions from auto-termination if desired. Defaults to `READ_ONLY_TRANSACTIONS` if unspecified.
     */
    transactionKillType?: string | null;
    /**
     * Optional. Specifies the minimum allowed number of transactions in lock wait state to trigger the performance capture. Valid integers range from `10` to `10000`. Enter `0` to disable the check.
     */
    transactionLockWaitThresholdCount?: number | null;
  }
  /**
   * Perform disk shrink context.
   */
  export interface Schema$PerformDiskShrinkContext {
    /**
     * The target disk shrink size in GigaBytes.
     */
    targetSizeGb?: string | null;
  }
  /**
   * Context to perform a point-in-time restore of an instance managed by Backup and Disaster Recovery (DR) Service.
   */
  export interface Schema$PointInTimeRestoreContext {
    /**
     * Optional. The name of the allocated IP range for the internal IP Cloud SQL instance. For example: "google-managed-services-default". If you set this, then Cloud SQL creates the IP address for the cloned instance in the allocated range. This range must comply with [RFC 1035](https://tools.ietf.org/html/rfc1035) standards. Specifically, the name must be 1-63 characters long and match the regular expression [a-z]([-a-z0-9]*[a-z0-9])?. Reserved for future use.
     */
    allocatedIpRange?: string | null;
    /**
     * The Backup and Disaster Recovery (DR) Service Datasource URI. Format: projects/{project\}/locations/{region\}/backupVaults/{backupvault\}/dataSources/{datasource\}.
     */
    datasource?: string | null;
    /**
     * Required. The date and time to which you want to restore the instance.
     */
    pointInTime?: string | null;
    /**
     * Optional. Point-in-time recovery of a regional instance in the specified zones. If not specified, clone to the same secondary zone as the source instance. This value cannot be the same as the preferred_zone field.
     */
    preferredSecondaryZone?: string | null;
    /**
     * Optional. Point-in-time recovery of an instance to the specified zone. If no zone is specified, then clone to the same primary zone as the source instance.
     */
    preferredZone?: string | null;
    /**
     * Optional. The resource name for the VPC network that your Cloud SQL instance uses for private IP connectivity. For example: `projects/myProject/global/networks/default`.
     */
    privateNetwork?: string | null;
    /**
     * Optional. The region of the target instance where the datasource will be restored. For example: "us-central1".
     */
    region?: string | null;
    /**
     * Target instance name.
     */
    targetInstance?: string | null;
    /**
     * Optional. Specifies the instance settings that will be cleared from the source instance. This field is only applicable for cross project PITRs.
     */
    targetInstanceClearSettingsFieldNames?: string[] | null;
    /**
     * Optional. Specifies the instance settings that will be overridden from the source instance. This field is only applicable for cross project PITRs.
     */
    targetInstanceSettings?: Schema$DatabaseInstance;
  }
  /**
   * Details of a single read pool node of a read pool.
   */
  export interface Schema$PoolNodeConfig {
    /**
     * Output only. The DNS name of the read pool node.
     */
    dnsName?: string | null;
    /**
     * Output only. The list of DNS names used by this read pool node.
     */
    dnsNames?: Schema$DnsNameMapping[];
    /**
     * Output only. The zone of the read pool node.
     */
    gceZone?: string | null;
    /**
     * Output only. Mappings containing IP addresses that can be used to connect to the read pool node.
     */
    ipAddresses?: Schema$IpMapping[];
    /**
     * Output only. The name of the read pool node, to be used for retrieving metrics and logs.
     */
    name?: string | null;
    /**
     * Output only. The list of settings for requested automatically-setup Private Service Connect (PSC) consumer endpoints that can be used to connect to this read pool node.
     */
    pscAutoConnections?: Schema$PscAutoConnectionConfig[];
    /**
     * Output only. The Private Service Connect (PSC) service attachment of the read pool node.
     */
    pscServiceAttachmentLink?: string | null;
    /**
     * Output only. The current state of the read pool node.
     */
    state?: string | null;
  }
  /**
   * Pre-check major version upgrade context.
   */
  export interface Schema$PreCheckMajorVersionUpgradeContext {
    /**
     * Optional. This is always `sql#preCheckMajorVersionUpgradeContext`.
     */
    kind?: string | null;
    /**
     * Optional. The maximum allowed runtime for the precheck operation.
     */
    maxRuntime?: string | null;
    /**
     * Output only. The responses from the precheck operation.
     */
    preCheckResponse?: Schema$PreCheckResponse[];
    /**
     * Required. The target database version to upgrade to.
     */
    targetDatabaseVersion?: string | null;
  }
  /**
   * Structured PreCheckResponse containing message, type, and required actions.
   */
  export interface Schema$PreCheckResponse {
    /**
     * The actions that the user needs to take. Use repeated for multiple actions.
     */
    actionsRequired?: string[] | null;
    /**
     * The message to be displayed to the user.
     */
    message?: string | null;
    /**
     * The type of message whether it is an info, warning, or error.
     */
    messageType?: string | null;
  }
  /**
   * Settings for an automatically-setup Private Service Connect consumer endpoint that is used to connect to a Cloud SQL instance.
   */
  export interface Schema$PscAutoConnectionConfig {
    /**
     * Optional. The consumer network of this consumer endpoint. This must be a resource path that includes both the host project and the network name. For example, `projects/project1/global/networks/network1`. The consumer host project of this network might be different from the consumer service project.
     */
    consumerNetwork?: string | null;
    /**
     * The connection policy status of the consumer network.
     */
    consumerNetworkStatus?: string | null;
    /**
     * Optional. This is the project ID of consumer service project of this consumer endpoint. Optional. This is only applicable if consumer_network is a shared vpc network.
     */
    consumerProject?: string | null;
    /**
     * Output only. The status of automated DNS provisioning.
     */
    instanceAutoDnsStatus?: string | null;
    /**
     * The IP address of the consumer endpoint.
     */
    ipAddress?: string | null;
    /**
     * Output only. The service connection policy created automatically for the consumer network when `psc_auto_connection_policy_enabled` is true. It is in the format of: `projects/{project\}/regions/{region\}/serviceConnectionPolicies/{policy_id\}` The `policy_id` is in format of `$NETWORK-$RANDOM`.
     */
    serviceConnectionPolicy?: string | null;
    /**
     * Output only. The status of service connection policy creation.
     */
    serviceConnectionPolicyCreationResult?: string | null;
    /**
     * The connection status of the consumer endpoint.
     */
    status?: string | null;
    /**
     * Output only. The status of automated DNS provisioning for the write endpoint.
     */
    writeEndpointAutoDnsStatus?: string | null;
  }
  /**
   * PSC settings for a Cloud SQL instance.
   */
  export interface Schema$PscConfig {
    /**
     * Optional. The list of consumer projects that are allow-listed for PSC connections to this instance. This instance can be connected to with PSC from any network in these projects. Each consumer project in this list may be represented by a project number (numeric) or by a project id (alphanumeric).
     */
    allowedConsumerProjects?: string[] | null;
    /**
     * Optional. The network attachment of the consumer network that the Private Service Connect enabled Cloud SQL instance is authorized to connect using the PSC interface. format: projects/PROJECT/regions/REGION/networkAttachments/ID
     */
    networkAttachmentUri?: string | null;
    /**
     * Optional. Whether to set up the PSC service connection policy automatically.
     */
    pscAutoConnectionPolicyEnabled?: boolean | null;
    /**
     * Optional. The list of settings for requested Private Service Connect consumer endpoints that can be used to connect to this Cloud SQL instance.
     */
    pscAutoConnections?: Schema$PscAutoConnectionConfig[];
    /**
     * Optional. Indicates whether Private Service Connect DNS automation is enabled for this instance. When enabled, Cloud SQL provisions a universal DNS record across all networks configured with Private Service Connect auto-connections. This will default to true for new instances when Private Service Connect is enabled.
     */
    pscAutoDnsEnabled?: boolean | null;
    /**
     * Whether PSC connectivity is enabled for this instance.
     */
    pscEnabled?: boolean | null;
    /**
     * Optional. Indicates whether Private Service Connect write endpoint DNS automation is enabled for this instance. When enabled, Cloud SQL provisions a universal global DNS record across all networks configured with Private Service Connect auto-connections that points to the cluster primary instance. This feature is only supported for Enterprise Plus edition. This will default to true for new enterprise plus instances when `psc_auto_dns_enabled` is enabled.
     */
    pscWriteEndpointDnsEnabled?: boolean | null;
  }
  /**
   * Request parameters specific to PSC DNS networking reconciliation.
   */
  export interface Schema$PscDnsReconcileNetworkingRequest {
    /**
     * Optional. Set `true` to force the reset and reapplication of Private Service Connect connectivity infrastructure if standard reconciliation does not resolve automated DNS issues. This operation might cause a brief disruption in network connectivity for connected VPC networks while settings are reapplied. Use this option only when standard reconciliation fails to resolve networking issues (for example, if connectivity resources are stuck in an updating or creating state).
     */
    force?: boolean | null;
    /**
     * Optional. List of specific consumer VPC networks to reconcile. They must be specified as full resource names (e.g., "projects/my-consumer-project/global/networks/prod-vpc"). If empty, recreates Write Endpoints for all the consumer networks associated with this instance.
     */
    networks?: string[] | null;
  }
  /**
   * QueryResult contains the result of executing a single SQL statement.
   */
  export interface Schema$QueryResult {
    /**
     * List of columns included in the result. This also includes the data type of the column.
     */
    columns?: Schema$Column[];
    /**
     * Message related to the SQL execution result.
     */
    message?: string | null;
    /**
     * Set to true if the SQL execution's result is truncated due to size limits or an error retrieving results.
     */
    partialResult?: boolean | null;
    /**
     * Rows returned by the SQL statement.
     */
    rows?: Schema$Row[];
    /**
     * If results were truncated due to an error, details of that error.
     */
    status?: Schema$Status;
  }
  /**
   * The read pool auto-scale configuration.
   */
  export interface Schema$ReadPoolAutoScaleConfig {
    /**
     * Indicates whether read pool auto scaling supports scale in operations (removing nodes).
     */
    disableScaleIn?: boolean | null;
    /**
     * Indicates whether read pool auto scaling is enabled.
     */
    enabled?: boolean | null;
    /**
     * Maximum number of read pool nodes to be maintained.
     */
    maxNodeCount?: number | null;
    /**
     * Minimum number of read pool nodes to be maintained.
     */
    minNodeCount?: number | null;
    /**
     * The cooldown period for scale in operations.
     */
    scaleInCooldownSeconds?: number | null;
    /**
     * The cooldown period for scale out operations.
     */
    scaleOutCooldownSeconds?: number | null;
    /**
     * Optional. Target metrics for read pool auto scaling.
     */
    targetMetrics?: Schema$TargetMetric[];
  }
  /**
   * Read-replica configuration for connecting to the primary instance.
   */
  export interface Schema$ReplicaConfiguration {
    /**
     * Optional. Specifies if a SQL Server replica is a cascadable replica. A cascadable replica is a SQL Server cross region replica that supports replica(s) under it.
     */
    cascadableReplica?: boolean | null;
    /**
     * Specifies if the replica is the failover target. If the field is set to `true` the replica will be designated as a failover replica. In case the primary instance fails, the replica instance will be promoted as the new primary instance. Only one replica can be specified as failover target, and the replica has to be in different zone with the primary instance.
     */
    failoverTarget?: boolean | null;
    /**
     * This is always `sql#replicaConfiguration`.
     */
    kind?: string | null;
    /**
     * MySQL specific configuration when replicating from a MySQL on-premises primary instance. Replication configuration information such as the username, password, certificates, and keys are not stored in the instance metadata. The configuration information is used only to set up the replication connection and is stored by MySQL in a file named `master.info` in the data directory.
     */
    mysqlReplicaConfiguration?: Schema$MySqlReplicaConfiguration;
  }
  /**
   * A primary instance and disaster recovery (DR) replica pair. A DR replica is a cross-region replica that you designate for failover in the event that the primary instance has regional failure. Applicable to MySQL and PostgreSQL.
   */
  export interface Schema$ReplicationCluster {
    /**
     * Output only. Read-only field that indicates whether the replica is a DR replica. This field is not set if the instance is a primary instance.
     */
    drReplica?: boolean | null;
    /**
     * Optional. If the instance is a primary instance, then this field identifies the disaster recovery (DR) replica. A DR replica is an optional configuration for Enterprise Plus edition instances. If the instance is a read replica, then the field is not set. Set this field to a replica name to designate a DR replica for a primary instance. Remove the replica name to remove the DR replica designation.
     */
    failoverDrReplicaName?: string | null;
    /**
     * Output only. If set, this field indicates this instance has a private service access (PSA) DNS endpoint that is pointing to the primary instance of the cluster. If this instance is the primary, then the DNS endpoint points to this instance. After a switchover or replica failover operation, this DNS endpoint points to the promoted instance. This is a read-only field, returned to the user as information. This field can exist even if a standalone instance doesn't have a DR replica yet or the DR replica is deleted.
     */
    psaWriteEndpoint?: string | null;
  }
  /**
   * Configuration specified by the user at creation time for the target (Green) instance.
   */
  export interface Schema$RequestedConfig {
    /**
     * Optional. The target database major version for the upgrade.
     */
    databaseVersion?: string | null;
  }
  export interface Schema$Reschedule {
    /**
     * Required. The type of the reschedule.
     */
    rescheduleType?: string | null;
    /**
     * Optional. Timestamp when the maintenance shall be rescheduled to if reschedule_type=SPECIFIC_TIME, in [RFC 3339](https://tools.ietf.org/html/rfc3339) format, for example `2012-11-15T16:19:00.094Z`.
     */
    scheduleTime?: string | null;
  }
  /**
   * Database instance restore from backup context. Backup context contains source instance id and project id.
   */
  export interface Schema$RestoreBackupContext {
    /**
     * The ID of the backup run to restore from.
     */
    backupRunId?: string | null;
    /**
     * The ID of the instance that the backup was taken from.
     */
    instanceId?: string | null;
    /**
     * This is always `sql#restoreBackupContext`.
     */
    kind?: string | null;
    /**
     * The full project ID of the source instance.
     */
    project?: string | null;
  }
  /**
   * Instance rotate Entra ID certificate context.
   */
  export interface Schema$RotateEntraIdCertificateContext {
    /**
     * Optional. This is always `sql#rotateEntraIdCertificateContext`.
     */
    kind?: string | null;
    /**
     * Optional. The fingerprint of the next version to be rotated to. If left unspecified, will be rotated to the most recently added Entra ID certificate version.
     */
    nextVersion?: string | null;
  }
  /**
   * Instance rotate server CA context.
   */
  export interface Schema$RotateServerCaContext {
    /**
     * This is always `sql#rotateServerCaContext`.
     */
    kind?: string | null;
    /**
     * The fingerprint of the next version to be rotated to. If left unspecified, will be rotated to the most recently added server CA version.
     */
    nextVersion?: string | null;
  }
  /**
   * Instance rotate server certificate context.
   */
  export interface Schema$RotateServerCertificateContext {
    /**
     * Optional. This is always `sql#rotateServerCertificateContext`.
     */
    kind?: string | null;
    /**
     * Optional. The fingerprint of the next version to be rotated to. If left unspecified, will be rotated to the most recently added server certificate version.
     */
    nextVersion?: string | null;
  }
  /**
   * Contains the values for a row.
   */
  export interface Schema$Row {
    /**
     * The values for the row.
     */
    values?: Schema$Value[];
  }
  /**
   * A list of objects that the user selects for replication from an external source instance.
   */
  export interface Schema$SelectedObjects {
    /**
     * Required. The name of the database to migrate.
     */
    database?: string | null;
  }
  /**
   * Database instance settings.
   */
  export interface Schema$Settings {
    /**
     * Optional. Configures whether the replica is in accelerated mode. This feature is in private preview and requires allowlisting to take effect.
     */
    acceleratedReplicaMode?: boolean | null;
    /**
     * The activation policy specifies when the instance is activated; it is applicable only when the instance state is RUNNABLE. Valid values: * `ALWAYS`: The instance is on, and remains so even in the absence of connection requests. * `NEVER`: The instance is off; it is not activated, even if a connection request arrives.
     */
    activationPolicy?: string | null;
    /**
     * Active Directory configuration, relevant only for Cloud SQL for SQL Server.
     */
    activeDirectoryConfig?: Schema$SqlActiveDirectoryConfig;
    /**
     * Specifies advanced machine configuration for the instances relevant only for SQL Server.
     */
    advancedMachineFeatures?: Schema$AdvancedMachineFeatures;
    /**
     * The App Engine app IDs that can access this instance. (Deprecated) Applied to First Generation instances only.
     */
    authorizedGaeApplications?: string[] | null;
    /**
     * Optional. Cloud SQL for MySQL auto-upgrade configuration. When this parameter is set to true, auto-upgrade is enabled for MySQL 8.0 minor versions. The MySQL version must be 8.0.35 or higher.
     */
    autoUpgradeEnabled?: boolean | null;
    /**
     * Availability type. Potential values: * `ZONAL`: The instance serves data from only one zone. Outages in that zone affect data accessibility. * `REGIONAL`: The instance can serve data from more than one zone in a region (it is highly available)./ For more information, see [Overview of the High Availability Configuration](https://cloud.google.com/sql/docs/mysql/high-availability).
     */
    availabilityType?: string | null;
    /**
     * The daily backup configuration for the instance.
     */
    backupConfiguration?: Schema$BackupConfiguration;
    /**
     * The name of server Instance collation.
     */
    collation?: string | null;
    /**
     * Optional. The managed connection pooling configuration for the instance.
     */
    connectionPoolConfig?: Schema$ConnectionPoolConfig;
    /**
     * Specifies if connections must use Cloud SQL connectors. Option values include the following: `NOT_REQUIRED` (Cloud SQL instances can be connected without Cloud SQL Connectors) and `REQUIRED` (Only allow connections that use Cloud SQL Connectors) Note that using REQUIRED disables all existing authorized networks. If this field is not specified when creating a new instance, NOT_REQUIRED is used. If this field is not specified when patching or updating an existing instance, it is left unchanged in the instance.
     */
    connectorEnforcement?: string | null;
    /**
     * Optional. Controls whether to allow connecting to the instance using the managed connect tunnel. When `ENABLED`, authorized users can connect to the instance through the managed connect tunnel. When `DISABLED` (the default), connections through the managed connect tunnel are rejected.
     */
    connectTunnelAccess?: string | null;
    /**
     * Configuration specific to read replica instances. Indicates whether database flags for crash-safe replication are enabled. This property was only applicable to First Generation instances.
     */
    crashSafeReplicationEnabled?: boolean | null;
    /**
     * This parameter controls whether to allow using ExecuteSql API to connect to the instance. Not allowed by default.
     */
    dataApiAccess?: string | null;
    /**
     * The database flags passed to the instance at startup.
     */
    databaseFlags?: Schema$DatabaseFlags[];
    /**
     * Configuration specific to read replica instances. Indicates whether replication is enabled or not. WARNING: Changing this restarts the instance.
     */
    databaseReplicationEnabled?: boolean | null;
    /**
     * Configuration for data cache.
     */
    dataCacheConfig?: Schema$DataCacheConfig;
    /**
     * Optional. Provisioned number of I/O operations per second for the data disk. This field is only used for hyperdisk-balanced disk types.
     */
    dataDiskProvisionedIops?: string | null;
    /**
     * Optional. Provisioned throughput measured in MiB per second for the data disk. This field is only used for hyperdisk-balanced disk types.
     */
    dataDiskProvisionedThroughput?: string | null;
    /**
     * The size of data disk, in GB. The data disk size minimum is 10GB.
     */
    dataDiskSizeGb?: string | null;
    /**
     * The type of data disk: `PD_SSD` (default) or `PD_HDD`. Not used for First Generation instances.
     */
    dataDiskType?: string | null;
    /**
     * Configuration to protect against accidental instance deletion.
     */
    deletionProtectionEnabled?: boolean | null;
    /**
     * Deny maintenance periods
     */
    denyMaintenancePeriods?: Schema$DenyMaintenancePeriod[];
    /**
     * Optional. The edition type of the Cloud SQL instance.
     */
    edition?: string | null;
    /**
     * Optional. By default, Cloud SQL instances have schema extraction disabled for Dataplex. When this parameter is set to true, schema extraction for Dataplex on Cloud SQL instances is activated.
     */
    enableDataplexIntegration?: boolean | null;
    /**
     * Optional. When this parameter is set to true, Cloud SQL instances can connect to Vertex AI to pass requests for real-time predictions and insights to the AI. The default value is false. This applies only to Cloud SQL for MySQL and Cloud SQL for PostgreSQL instances.
     */
    enableGoogleMlIntegration?: boolean | null;
    /**
     * Optional. The Microsoft Entra ID configuration for the SQL Server instance.
     */
    entraidConfig?: Schema$SqlServerEntraIdConfig;
    /**
     * Optional. The final backup configuration for the instance.
     */
    finalBackupConfig?: Schema$FinalBackupConfig;
    /**
     * Optional. Input only. Users to be created on the instance during instance creation.
     */
    initialUsersConfig?: Schema$InitialUsersConfig;
    /**
     * Insights configuration, for now relevant only for Postgres.
     */
    insightsConfig?: Schema$InsightsConfig;
    /**
     * The settings for IP Management. This allows to enable or disable the instance IP and manage which external networks can connect to the instance. The IPv4 address cannot be disabled for Second Generation instances.
     */
    ipConfiguration?: Schema$IpConfiguration;
    /**
     * This is always `sql#settings`.
     */
    kind?: string | null;
    /**
     * The location preference settings. This allows the instance to be located as near as possible to either an App Engine app or Compute Engine zone for better performance. App Engine co-location was only applicable to First Generation instances.
     */
    locationPreference?: Schema$LocationPreference;
    /**
     * The maintenance window for this instance. This specifies when the instance can be restarted for maintenance purposes.
     */
    maintenanceWindow?: Schema$MaintenanceWindow;
    /**
     * Optional. Whether Microsoft Distributed Transaction Coordinator (MSDTC) is enabled for the instance. MSDTC is supported only for Cloud SQL for SQL Server instances that use private services access, with public IP and Private Service Connect disabled.
     */
    msdtcEnabled?: boolean | null;
    /**
     * Optional. The RPC authentication mode for Microsoft Distributed Transaction Coordinator (MSDTC). Takes effect only when `msdtc_enabled` is `true`.
     */
    msdtcRpcAuthMode?: string | null;
    /**
     * The local user password validation policy of the instance for PostgreSQL and MySQL. For SQL Server, see `sql_server_password_validation_policy`.
     */
    passwordValidationPolicy?: Schema$PasswordValidationPolicy;
    /**
     * Optional. Configuration for Performance Capture, provides diagnostic metrics during high load situations.
     */
    performanceCaptureConfig?: Schema$PerformanceCaptureConfig;
    /**
     * The pricing plan for this instance. This can be either `PER_USE` or `PACKAGE`. Only `PER_USE` is supported for Second Generation instances.
     */
    pricingPlan?: string | null;
    /**
     * Optional. The read pool auto-scale configuration for the instance.
     */
    readPoolAutoScaleConfig?: Schema$ReadPoolAutoScaleConfig;
    /**
     * Optional. Configuration value for recreation of replica after certain replication lag.
     */
    replicationLagMaxSeconds?: number | null;
    /**
     * The type of replication this instance uses. This can be either `ASYNCHRONOUS` or `SYNCHRONOUS`. (Deprecated) This property was only applicable to First Generation instances.
     */
    replicationType?: string | null;
    /**
     * Optional. When this parameter is set to true, Cloud SQL retains backups of the instance even after the instance is deleted. The ON_DEMAND backup will be retained until customer deletes the backup or the project. The AUTOMATED backup will be retained based on the backups retention setting.
     */
    retainBackupsOnDelete?: boolean | null;
    /**
     * The version of instance settings. This is a required field for update method to make sure concurrent updates are handled properly. During update, use the most recent settingsVersion value for this instance and do not try to update this value.
     */
    settingsVersion?: string | null;
    /**
     * SQL Server specific audit configuration.
     */
    sqlServerAuditConfig?: Schema$SqlServerAuditConfig;
    /**
     * Optional. Instance-level password validation policy configuration for SQL Server local logins.
     */
    sqlServerPasswordValidationPolicy?: Schema$SqlServerPasswordValidationPolicy;
    /**
     * Configuration to increase storage size automatically. The default value is true.
     */
    storageAutoResize?: boolean | null;
    /**
     * The maximum size to which storage capacity can be automatically increased. The default value is 0, which specifies that there is no limit.
     */
    storageAutoResizeLimit?: string | null;
    /**
     * The tier (or machine type) for this instance, for example `db-custom-1-3840`. WARNING: Changing this restarts the instance.
     */
    tier?: string | null;
    /**
     * Server timezone, relevant only for Cloud SQL for SQL Server.
     */
    timeZone?: string | null;
    /**
     * User-provided labels, represented as a dictionary where each label is a single key value pair.
     */
    userLabels?: {[key: string]: string} | null;
  }
  /**
   * The source instance for the Blue-Green deployment.
   */
  export interface Schema$SourceRole {
    /**
     * Output only. The target instance paired with this source instance in a blue-green deployment.
     */
    targetId?: Schema$InstanceReference;
  }
  /**
   * Represents a pairing of a source instance node and a target instance node.
   */
  export interface Schema$SourceTargetPairedNode {
    /**
     * Output only. Deprecated: Indicates which instance (SOURCE or TARGET) in the pair is currently live. Used for internal implementation and deprecated for external use.
     */
    currentlyServingTraffic?: string | null;
    /**
     * Output only. Describes the list of differences for this pair.
     */
    diffs?: Schema$ConfigDiff[];
    /**
     * Output only. Resource name of the source instance in this pair.
     */
    source?: Schema$NodeInfo;
    /**
     * Output only. The current state of this specific source-target pair.
     */
    state?: string | null;
    /**
     * Output only. Details of the corresponding target instance in this pair.
     */
    target?: Schema$NodeInfo;
    /**
     * Output only. Tasks performed or being performed on the target instance of this pair.
     */
    tasks?: Schema$DeploymentTask[];
  }
  /**
   * Active Directory configuration, relevant only for Cloud SQL for SQL Server.
   */
  export interface Schema$SqlActiveDirectoryConfig {
    /**
     * Optional. The secret manager key storing the administrator credential. (e.g., projects/{project\}/secrets/{secret\}).
     */
    adminCredentialSecretName?: string | null;
    /**
     * Optional. Domain controller IPv4 addresses used to bootstrap Active Directory.
     */
    dnsServers?: string[] | null;
    /**
     * The name of the domain (e.g., mydomain.com).
     */
    domain?: string | null;
    /**
     * This is always sql#activeDirectoryConfig.
     */
    kind?: string | null;
    /**
     * Optional. The mode of the Active Directory configuration.
     */
    mode?: string | null;
    /**
     * Optional. The organizational unit distinguished name. This is the full hierarchical path to the organizational unit.
     */
    organizationalUnit?: string | null;
  }
  /**
   * External primary instance migration setting error/warning.
   */
  export interface Schema$SqlExternalSyncSettingError {
    /**
     * Additional information about the error encountered.
     */
    detail?: string | null;
    /**
     * Can be `sql#externalSyncSettingError` or `sql#externalSyncSettingWarning`.
     */
    kind?: string | null;
    /**
     * Identifies the specific error that occurred.
     */
    type?: string | null;
  }
  /**
   * Acquire SSRS lease response.
   */
  export interface Schema$SqlInstancesAcquireSsrsLeaseResponse {
    /**
     * The unique identifier for this operation.
     */
    operationId?: string | null;
  }
  /**
   * Execute SQL statements response. Execute SQL statements in read-only mode response.
   */
  export interface Schema$SqlInstancesExecuteSqlReadOnlyResponse {
    /**
     * A list of notices and warnings generated during query execution. For PostgreSQL, this includes all notices and warnings. For MySQL, this includes warnings generated by the last executed statement. To retrieve all warnings for a multi-statement query, `SHOW WARNINGS` must be executed after each statement.
     */
    messages?: Schema$Message[];
    /**
     * The additional metadata information regarding the execution of the SQL statements.
     */
    metadata?: Schema$Metadata;
    /**
     * The list of results after executing all the SQL statements.
     */
    results?: Schema$QueryResult[];
    /**
     * Contains the error from the database if the SQL execution failed.
     */
    status?: Schema$Status;
  }
  export interface Schema$SqlInstancesExecuteSqlResponse {
    /**
     * A list of notices and warnings generated during query execution. For PostgreSQL, this includes all notices and warnings. For MySQL, this includes warnings generated by the last executed statement. To retrieve all warnings for a multi-statement query, `SHOW WARNINGS` must be executed after each statement.
     */
    messages?: Schema$Message[];
    /**
     * The additional metadata information regarding the execution of the SQL statements.
     */
    metadata?: Schema$Metadata;
    /**
     * The list of results after executing all the SQL statements.
     */
    results?: Schema$QueryResult[];
    /**
     * Contains the error from the database if the SQL execution failed.
     */
    status?: Schema$Status;
  }
  /**
   * Instance get disk shrink config response.
   */
  export interface Schema$SqlInstancesGetDiskShrinkConfigResponse {
    /**
     * This is always `sql#getDiskShrinkConfig`.
     */
    kind?: string | null;
    /**
     * Additional message to customers.
     */
    message?: string | null;
    /**
     * The minimum size to which a disk can be shrunk in GigaBytes.
     */
    minimalTargetSizeGb?: string | null;
  }
  /**
   * Instance get latest recovery time response.
   */
  export interface Schema$SqlInstancesGetLatestRecoveryTimeResponse {
    /**
     * Timestamp, identifies the earliest recovery time of the source instance.
     */
    earliestRecoveryTime?: string | null;
    /**
     * This is always `sql#getLatestRecoveryTime`.
     */
    kind?: string | null;
    /**
     * Timestamp, identifies the latest recovery time of the source instance.
     */
    latestRecoveryTime?: string | null;
  }
  /**
   * Request message for SqlInstancesService.ReconcileNetworking.
   */
  export interface Schema$SqlInstancesReconcileNetworkingRequest {
    /**
     * Optional. Region of the Cloud SQL instance.
     */
    location?: string | null;
    /**
     * Request to recreate Private Service Connect DNS write endpoints and reconcile Private Service Connect connectivity infrastructure for the instance.
     */
    pscDns?: Schema$PscDnsReconcileNetworkingRequest;
  }
  /**
   * The response for the release of the SSRS lease.
   */
  export interface Schema$SqlInstancesReleaseSsrsLeaseResponse {
    /**
     * The operation ID.
     */
    operationId?: string | null;
  }
  /**
   * Reschedule options for maintenance windows.
   */
  export interface Schema$SqlInstancesRescheduleMaintenanceRequestBody {
    /**
     * Required. The type of the reschedule the user wants.
     */
    reschedule?: Schema$Reschedule;
  }
  /**
   * Instance reset replica size request.
   */
  export interface Schema$SqlInstancesResetReplicaSizeRequest {
    /**
     * Optional. Region of the Cloud SQL instance.
     */
    location?: string | null;
  }
  export interface Schema$SqlInstancesStartExternalSyncRequest {
    /**
     * Optional. Region of the Cloud SQL instance.
     */
    location?: string | null;
    /**
     * Optional. MigrationType configures the migration to use physical files or logical dump files. If not set, then the logical dump file configuration is used. Valid values are `LOGICAL` or `PHYSICAL`. Only applicable to MySQL.
     */
    migrationType?: string | null;
    /**
     * MySQL-specific settings for start external sync.
     */
    mysqlSyncConfig?: Schema$MySqlSyncConfig;
    /**
     * Optional. MySQL only. True if end-user has confirmed that this SES call will wipe replica databases overlapping with the proposed selected_objects. If this field is not set and there are both overlapping and additional databases proposed, an error will be returned.
     */
    replicaOverwriteEnabled?: boolean | null;
    /**
     * Whether to skip the verification step (VESS).
     */
    skipVerification?: boolean | null;
    /**
     * External sync mode.
     */
    syncMode?: string | null;
    /**
     * Optional. Parallel level for initial data sync. Currently only applicable for MySQL.
     */
    syncParallelLevel?: string | null;
  }
  export interface Schema$SqlInstancesVerifyExternalSyncSettingsRequest {
    /**
     * Optional. Region of the Cloud SQL instance.
     */
    location?: string | null;
    /**
     * Optional. MigrationType configures the migration to use physical files or logical dump files. If not set, then the logical dump file configuration is used. Valid values are `LOGICAL` or `PHYSICAL`. Only applicable to MySQL.
     */
    migrationType?: string | null;
    /**
     * Optional. MySQL-specific settings for start external sync.
     */
    mysqlSyncConfig?: Schema$MySqlSyncConfig;
    /**
     * Optional. Migrate only the specified objects from the source instance. If this field is empty, then migrate all objects.
     */
    selectedObjects?: Schema$ExternalSyncSelectedObject[];
    /**
     * External sync mode
     */
    syncMode?: string | null;
    /**
     * Optional. Parallel level for initial data sync. Only applicable for PostgreSQL.
     */
    syncParallelLevel?: string | null;
    /**
     * Flag to enable verifying connection only
     */
    verifyConnectionOnly?: boolean | null;
    /**
     * Optional. Flag to verify settings required by replication setup only
     */
    verifyReplicationOnly?: boolean | null;
  }
  /**
   * Instance verify external sync settings response.
   */
  export interface Schema$SqlInstancesVerifyExternalSyncSettingsResponse {
    /**
     * List of migration violations.
     */
    errors?: Schema$SqlExternalSyncSettingError[];
    /**
     * This is always `sql#migrationSettingErrorList`.
     */
    kind?: string | null;
    /**
     * List of migration warnings.
     */
    warnings?: Schema$SqlExternalSyncSettingError[];
  }
  /**
   * This message wraps up the information written by out-of-disk detection job.
   */
  export interface Schema$SqlOutOfDiskReport {
    /**
     * The minimum recommended increase size in GigaBytes This field is consumed by the frontend * Writers: * the proactive database wellness job for OOD. * Readers:
     */
    sqlMinRecommendedIncreaseSizeGb?: number | null;
    /**
     * This field represents the state generated by the proactive database wellness job for OutOfDisk issues. * Writers: * the proactive database wellness job for OOD. * Readers: * the proactive database wellness job
     */
    sqlOutOfDiskState?: string | null;
  }
  /**
   * Any scheduled maintenance for this instance.
   */
  export interface Schema$SqlScheduledMaintenance {
    canDefer?: boolean | null;
    /**
     * If the scheduled maintenance can be rescheduled.
     */
    canReschedule?: boolean | null;
    /**
     * Maintenance cannot be rescheduled to start beyond this deadline.
     */
    scheduleDeadlineTime?: string | null;
    /**
     * The start time of any upcoming scheduled maintenance for this instance.
     */
    startTime?: string | null;
  }
  /**
   * SQL Server specific audit configuration.
   */
  export interface Schema$SqlServerAuditConfig {
    /**
     * The name of the destination bucket (e.g., gs://mybucket).
     */
    bucket?: string | null;
    /**
     * This is always sql#sqlServerAuditConfig
     */
    kind?: string | null;
    /**
     * How long to keep generated audit files.
     */
    retentionInterval?: string | null;
    /**
     * How often to upload generated audit files.
     */
    uploadInterval?: string | null;
  }
  /**
   * Represents a Sql Server database on the Cloud SQL instance.
   */
  export interface Schema$SqlServerDatabaseDetails {
    /**
     * The version of SQL Server with which the database is to be made compatible
     */
    compatibilityLevel?: number | null;
    /**
     * The recovery model of a SQL Server database
     */
    recoveryModel?: string | null;
  }
  /**
   * SQL Server Entra ID configuration.
   */
  export interface Schema$SqlServerEntraIdConfig {
    /**
     * Optional. The application ID for the Entra ID configuration.
     */
    applicationId?: string | null;
    /**
     * Output only. This is always sql#sqlServerEntraIdConfig
     */
    kind?: string | null;
    /**
     * Optional. The tenant ID for the Entra ID configuration.
     */
    tenantId?: string | null;
  }
  /**
   * Represents instance-level password validation policy configurations for SQL Server local logins.
   */
  export interface Schema$SqlServerPasswordValidationPolicy {
    /**
     * Optional. Enables password policy enforcement for SQL Server logins created via Cloud SQL APIs. When set to `true`, Cloud SQL enforces default password policy rules when creating or altering logins via the Control Plane: - Minimum length of 8 characters (can be overridden by `password_minimum_length`). - Character complexity (password must contain characters from at least 3 of 4 categories: uppercase, lowercase, numbers, and special characters). - Password must not contain the SQL Server login name. Setting this flag to `true` also allows configuring custom password policy rules on the instance (such as history length, minimum age, and maximum age). Note: Password policies are already enforced by default for logins created directly within SQL Server T-SQL. Setting this flag to `true` will also enable password policy enforcement for logins created via Cloud SQL APIs.
     */
    enablePasswordPolicy?: boolean | null;
    /**
     * Optional. Specifies the number of previously used passwords that cannot be reused when creating or updating a password for a local login. Allowed values range from 1 to 24. If set to `null`, password history validation is disabled for the instance. Requires `enable_password_policy` to be `true`.
     */
    passwordHistoryLength?: number | null;
    /**
     * Optional. Specifies the maximum duration that a password remains valid before it expires for a local login. Allowed values range from 1 to 999 days (must be a whole number of days; sub-day values are not supported). If set to `null`, password expiration validation is disabled for the instance. Requires `enable_password_policy` to be `true`.
     */
    passwordMaximumAge?: string | null;
    /**
     * Optional. Specifies the minimum duration that must pass before a password can be changed for a local login. Allowed values range from 1 to 999 days (must be a whole number of days; sub-day values are not supported). If set to `null`, minimum age validation is disabled for the instance. Requires `enable_password_policy` to be `true`.
     */
    passwordMinimumAge?: string | null;
    /**
     * Optional. Specifies the minimum number of characters required for passwords on local logins. Allowed values range from 8 to 14 for SQL Server 2022, and 8 to 128 for SQL Server 2025. If unspecified, defaults to 8. Requires `enable_password_policy` to be `true`.
     */
    passwordMinimumLength?: number | null;
  }
  /**
   * Represents a Sql Server user on the Cloud SQL instance.
   */
  export interface Schema$SqlServerUserDetails {
    /**
     * Indicates if the user has been disabled.
     */
    disabled?: boolean | null;
    /**
     * Optional. Lists the password policy boolean flags for this user. This includes flags to enable or disable password policy and password expiration rules configured on the Cloud SQL for SQL Server instance.
     */
    passwordPolicy?: Schema$SqlServerUserPasswordPolicy;
    /**
     * Indicates the server roles for this user.
     */
    serverRoles?: string[] | null;
  }
  /**
   * Represents password policy boolean flags for a SQL Server login that control whether instance-level password policy and expiration rules apply to this user.
   */
  export interface Schema$SqlServerUserPasswordPolicy {
    /**
     * Optional. Indicates whether the SQL Server `CHECK_EXPIRATION` policy is enforced for this login. If set to `true`, the login follows the password expiration rules configured on the instance, and the password periodically expires, requiring the user to change it to maintain access. If set to `false`, expiration rules are ignored for this login.
     */
    checkExpiry?: boolean | null;
    /**
     * Optional. Indicates whether the SQL Server `CHECK_POLICY` policy is enforced for this login. If set to `true`, the login follows the custom password policy configured on the instance (or the default policy if no custom policy is configured). If set to `false`, password policy rules are ignored for this login.
     */
    checkPolicy?: boolean | null;
  }
  /**
   * The sub operation type based on the operation type.
   */
  export interface Schema$SqlSubOperationType {
    /**
     * The type of maintenance to be performed on the instance.
     */
    maintenanceType?: string | null;
  }
  /**
   * SslCerts Resource
   */
  export interface Schema$SslCert {
    /**
     * PEM representation.
     */
    cert?: string | null;
    /**
     * Serial number, as extracted from the certificate.
     */
    certSerialNumber?: string | null;
    /**
     * User supplied name. Constrained to [a-zA-Z.-_ ]+.
     */
    commonName?: string | null;
    /**
     * The time when the certificate was created in [RFC 3339](https://tools.ietf.org/html/rfc3339) format, for example `2012-11-15T16:19:00.094Z`.
     */
    createTime?: string | null;
    /**
     * The time when the certificate expires in [RFC 3339](https://tools.ietf.org/html/rfc3339) format, for example `2012-11-15T16:19:00.094Z`.
     */
    expirationTime?: string | null;
    /**
     * Name of the database instance.
     */
    instance?: string | null;
    /**
     * This is always `sql#sslCert`.
     */
    kind?: string | null;
    /**
     * The URI of this resource.
     */
    selfLink?: string | null;
    /**
     * Sha1 Fingerprint.
     */
    sha1Fingerprint?: string | null;
  }
  /**
   * SslCertDetail.
   */
  export interface Schema$SslCertDetail {
    /**
     * The public information about the cert.
     */
    certInfo?: Schema$SslCert;
    /**
     * The private key for the client cert, in pem format. Keep private in order to protect your security.
     */
    certPrivateKey?: string | null;
  }
  /**
   * SslCerts create ephemeral certificate request.
   */
  export interface Schema$SslCertsCreateEphemeralRequest {
    /**
     * Access token to include in the signed certificate.
     */
    access_token?: string | null;
    /**
     * PEM encoded public key to include in the signed certificate.
     */
    public_key?: string | null;
  }
  /**
   * SslCerts insert request.
   */
  export interface Schema$SslCertsInsertRequest {
    /**
     * User supplied name. Must be a distinct name from the other certificates for this instance.
     */
    commonName?: string | null;
  }
  /**
   * SslCert insert response.
   */
  export interface Schema$SslCertsInsertResponse {
    /**
     * The new client certificate and private key.
     */
    clientCert?: Schema$SslCertDetail;
    /**
     * This is always `sql#sslCertsInsert`.
     */
    kind?: string | null;
    /**
     * The operation to track the ssl certs insert request.
     */
    operation?: Schema$Operation;
    /**
     * The server Certificate Authority's certificate. If this is missing you can force a new one to be generated by calling resetSslConfig method on instances resource.
     */
    serverCaCert?: Schema$SslCert;
  }
  /**
   * SslCerts list response.
   */
  export interface Schema$SslCertsListResponse {
    /**
     * List of client certificates for the instance.
     */
    items?: Schema$SslCert[];
    /**
     * This is always `sql#sslCertsList`.
     */
    kind?: string | null;
  }
  /**
   * The context for the `StartWorkloadCapture` operation, which contains details to start recording the workload (SQL queries) on a Cloud SQL instance.
   */
  export interface Schema$StartWorkloadCaptureContext {
    /**
     * Optional. If true, the captured workload is simultaneously executed on a separate, ephemeral Cloud SQL instance. This "live replay" instance is automatically provisioned and is cloned from the source instance. If false (the default), the workload is only stored and no live replay occurs. It can be replayed later using a separate `StartWorkloadReplayRequest`. Note: The workload capture runs continuously until an explicit `StopWorkloadCaptureRequest` is issued.
     */
    enableLiveReplay?: boolean | null;
    /**
     * Optional. Required if `enable_live_replay` is true. The name of the Cloud SQL instance where the captured workload (SQL queries) is being executed, excluding the project ID (for example, `my-replay-instance`). The instance name must start with a lowercase letter and contain only lowercase letters, numbers, and hyphens. The combined length of `project-ID:instance-name` must be 98 characters or less.
     */
    replayInstance?: string | null;
  }
  /**
   * The context for the `StartWorkloadReplay` operation, which contains details about starting the execution of a captured workload (recorded read and write SQL queries) on a replay instance (the Cloud SQL instance where the recorded SQL queries are executed).
   */
  export interface Schema$StartWorkloadReplayContext {
    /**
     * Required. The name of the Cloud SQL instance where the captured workload (SQL queries) is being executed, excluding the project ID (for example, `my-replay-instance`). The instance name must start with a lowercase letter and contain only lowercase letters, numbers, and hyphens. The combined length of `project-ID:instance-name` must be 98 characters or less.
     */
    replayInstance?: string | null;
    /**
     * Output only. The name of the source Cloud SQL instance where the workload was captured, excluding the project ID (for example, `my-source-instance`).
     */
    sourceInstance?: string | null;
    /**
     * Output only. The ID of the workload to start executing on the replay instance. Each workload capture generates a unique ID in the format `workload-` (for example, `workload-1786046400`). Use this ID to start executing the recorded SQL queries.
     */
    workloadId?: string | null;
  }
  /**
   * The `Status` type defines a logical error model that is suitable for different programming environments, including REST APIs and RPC APIs. It is used by [gRPC](https://github.com/grpc). Each `Status` message contains three pieces of data: error code, error message, and error details. You can find out more about this error model and how to work with it in the [API Design Guide](https://cloud.google.com/apis/design/errors).
   */
  export interface Schema$Status {
    /**
     * The status code, which should be an enum value of google.rpc.Code.
     */
    code?: number | null;
    /**
     * A list of messages that carry the error details. There is a common set of message types for APIs to use.
     */
    details?: Array<{[key: string]: any}> | null;
    /**
     * A developer-facing error message, which should be in English. Any user-facing error message should be localized and sent in the google.rpc.Status.details field, or localized by the client.
     */
    message?: string | null;
  }
  /**
   * The context for the `StopWorkloadCapture` operation, which contains details to stop recording the workload (SQL queries) on a Cloud SQL instance.
   */
  export interface Schema$StopWorkloadCaptureContext {
    /**
     * Optional. If true, immediately aborts the concurrent live replay and discards any un-replayed traffic alongside stopping the capture. If false (the default), the capture stops recording new traffic, but the live replay will continue executing until the entire backlog of captured traffic has been replayed.
     */
    abortLiveReplay?: boolean | null;
  }
  /**
   * The context for the `StopWorkloadReplay` operation, which represents an operation that stops an active workload replay on a target Cloud SQL replay instance.
   */
  export interface Schema$StopWorkloadReplayContext {}
  /**
   * Request message for switching over a `BlueGreenDeployment` resource.
   */
  export interface Schema$SwitchoverBlueGreenDeploymentRequest {}
  /**
   * Initial sync flags for certain Cloud SQL APIs. Currently used for the MySQL external server initial dump.
   */
  export interface Schema$SyncFlags {
    /**
     * The name of the flag.
     */
    name?: string | null;
    /**
     * The value of the flag. This field must be omitted if the flag doesn't take a value.
     */
    value?: string | null;
  }
  /**
   * Deprecated: Use RequestedConfig instead. Configuration specified by the user at creation time for the target (Green) instance.
   */
  export interface Schema$TargetConfig {
    /**
     * Optional. The target database major version for the upgrade.
     */
    databaseVersion?: string | null;
  }
  /**
   * Target metric for read pool auto scaling.
   */
  export interface Schema$TargetMetric {
    /**
     * The metric name to be used for auto scaling.
     */
    metric?: string | null;
    /**
     * The target value for the metric.
     */
    targetValue?: number | null;
  }
  /**
   * The target instance for the Blue-Green deployment.
   */
  export interface Schema$TargetRole {
    /**
     * Output only. The source instance paired with this target instance in a blue-green deployment.
     */
    sourceId?: Schema$InstanceReference;
  }
  /**
   * A Google Cloud SQL service tier resource.
   */
  export interface Schema$Tier {
    /**
     * The maximum disk size of this tier in bytes.
     */
    DiskQuota?: string | null;
    /**
     * This is always `sql#tier`.
     */
    kind?: string | null;
    /**
     * The maximum RAM usage of this tier in bytes.
     */
    RAM?: string | null;
    /**
     * The applicable regions for this tier.
     */
    region?: string[] | null;
    /**
     * An identifier for the machine type, for example, `db-custom-1-3840`. For related information, see [Pricing](/sql/pricing).
     */
    tier?: string | null;
  }
  /**
   * Tiers list response.
   */
  export interface Schema$TiersListResponse {
    /**
     * List of tiers.
     */
    items?: Schema$Tier[];
    /**
     * This is always `sql#tiersList`.
     */
    kind?: string | null;
  }
  /**
   * Database Instance truncate log context.
   */
  export interface Schema$TruncateLogContext {
    /**
     * This is always `sql#truncateLogContext`.
     */
    kind?: string | null;
    /**
     * The type of log to truncate. Valid values are `MYSQL_GENERAL_TABLE` and `MYSQL_SLOW_TABLE`.
     */
    logType?: string | null;
  }
  /**
   * Request message for SqlSslCertsService.UpdateCustomerManagedCertificate.
   */
  export interface Schema$UpdateCustomerManagedCertificateRequest {
    /**
     * Optional. If set to true, and the customer managed certificate bundle configuration is not found, a new customer managed certificate bundle configuration will be created. In this situation, `update_mask` is ignored.
     */
    allowMissing?: boolean | null;
    /**
     * Required. The customer managed certificate bundle SSL configuration to update.
     */
    customerManagedCertificateConfig?: Schema$CustomerManagedCertificateConfig;
    /**
     * Optional. The list of fields to be updated.
     */
    updateMask?: string | null;
  }
  /**
   * A Cloud SQL user resource.
   */
  export interface Schema$User {
    /**
     * Optional. Role memberships of the user
     */
    databaseRoles?: string[] | null;
    /**
     * Dual password status for the user.
     */
    dualPasswordType?: string | null;
    /**
     * This field is deprecated and will be removed from a future version of the API.
     */
    etag?: string | null;
    /**
     * Optional. The host from which the user can connect. For `insert` operations, host defaults to an empty string. For `update` operations, host is specified as part of the request URL. The host name cannot be updated after insertion. For a MySQL instance, it's required; for a PostgreSQL or SQL Server instance, it's optional.
     */
    host?: string | null;
    /**
     * Optional. The full email for an IAM user. For normal database users, this will not be filled. Only applicable to MySQL database users.
     */
    iamEmail?: string | null;
    /**
     * Indicates if a group is active or inactive for IAM database authentication.
     */
    iamStatus?: string | null;
    /**
     * The name of the Cloud SQL instance. This does not include the project ID. Can be omitted for *update* because it is already specified on the URL.
     */
    instance?: string | null;
    /**
     * This is always `sql#user`.
     */
    kind?: string | null;
    /**
     * The name of the user in the Cloud SQL instance. Can be omitted for `update` because it is already specified in the URL.
     */
    name?: string | null;
    /**
     * The password for the user.
     */
    password?: string | null;
    /**
     * User level password validation policy.
     */
    passwordPolicy?: Schema$UserPasswordValidationPolicy;
    /**
     * The project ID of the project containing the Cloud SQL database. The Google apps domain is prefixed if applicable. Can be omitted for *update* because it is already specified on the URL.
     */
    project?: string | null;
    /**
     * Optional. The server roles for the SQL Server login.
     */
    serverRoles?: string[] | null;
    sqlserverUserDetails?: Schema$SqlServerUserDetails;
    /**
     * The user type. It determines the method to authenticate the user during login. The default is the database's built-in user type.
     */
    type?: string | null;
  }
  /**
   * User level password validation policy.
   */
  export interface Schema$UserPasswordValidationPolicy {
    /**
     * Number of failed login attempts allowed before user get locked.
     */
    allowedFailedAttempts?: number | null;
    /**
     * If true, failed login attempts check will be enabled.
     */
    enableFailedAttemptsCheck?: boolean | null;
    /**
     * If true, the user must specify the current password before changing the password. This flag is supported only for MySQL.
     */
    enablePasswordVerification?: boolean | null;
    /**
     * Expiration duration after password is updated.
     */
    passwordExpirationDuration?: string | null;
    /**
     * Output only. Read-only password status.
     */
    status?: Schema$PasswordStatus;
  }
  /**
   * User list response.
   */
  export interface Schema$UsersListResponse {
    /**
     * List of user resources in the instance.
     */
    items?: Schema$User[];
    /**
     * This is always *sql#usersList*.
     */
    kind?: string | null;
    /**
     * Unused.
     */
    nextPageToken?: string | null;
  }
  /**
   * The cell value of the table.
   */
  export interface Schema$Value {
    /**
     * If cell value is null, then this flag will be set to true.
     */
    nullValue?: boolean | null;
    /**
     * The cell value represented in string format.
     */
    value?: string | null;
  }
  /**
   * Captured workload for an instance.
   */
  export interface Schema$WorkloadCapture {
    /**
     * Output only. The base backup ID associated with the workload capture.
     */
    backupId?: string | null;
    /**
     * Output only. The capture mode of the workload capture.
     */
    captureMode?: string | null;
    /**
     * Output only. The end time of the workload capture.
     */
    endTime?: string | null;
    /**
     * Output only. The maximum duration for this workload capture.
     */
    maxCaptureDuration?: string | null;
    /**
     * Output only. The name of the replay instance, if live replay was enabled.
     */
    replayInstance?: string | null;
    /**
     * Output only. The retention period in days for the captured workload.
     */
    retentionDays?: number | null;
    /**
     * Output only. The name of the source instance.
     */
    sourceInstance?: string | null;
    /**
     * Output only. The start time of the workload capture.
     */
    startTime?: string | null;
    /**
     * Output only. The state of the workload capture.
     */
    workloadCaptureState?: string | null;
    /**
     * Output only. The ID of the captured workload.
     */
    workloadId?: string | null;
  }
  /**
   * The workload capture configuration for a Cloud SQL primary instance.
   */
  export interface Schema$WorkloadCaptureConfig {
    /**
     * Output only. The base backup ID associated with the workload capture.
     */
    backupId?: string | null;
    /**
     * Output only. The mode of the workload capture.
     */
    captureMode?: string | null;
    /**
     * Output only. The end time of the workload capture. This field is unset while the capture is running.
     */
    endTime?: string | null;
    /**
     * Output only. The maximum duration for this workload capture.
     */
    maxCaptureDuration?: string | null;
    /**
     * Output only. The name of the replay instance, excluding the project ID, if live replay is enabled.
     */
    replayInstance?: string | null;
    /**
     * Output only. The retention period in days for the captured workload.
     */
    retentionDays?: number | null;
    /**
     * Output only. The start time of the workload capture.
     */
    startTime?: string | null;
    /**
     * Output only. The state of the workload capture.
     */
    state?: string | null;
    /**
     * Output only. The ID of the captured workload.
     */
    workloadId?: string | null;
  }
  /**
   * Instance list captured workloads response.
   */
  export interface Schema$WorkloadCapturesListResponse {
    /**
     * This is always `sql#workloadCapturesList`.
     */
    kind?: string | null;
    /**
     * List of captured workloads for the instance.
     */
    workloadCaptures?: Schema$WorkloadCapture[];
  }
  /**
   * Request to start executing a captured workload on a replay instance (the Cloud SQL instance where the recorded SQL queries are executed).
   */
  export interface Schema$WorkloadCapturesStartReplayRequest {
    /**
     * Required. Contains details about the start workload replay operation.
     */
    startWorkloadReplayContext?: Schema$StartWorkloadReplayContext;
  }
  /**
   * Request to start recording traffic from the primary instance (captured workload).
   */
  export interface Schema$WorkloadCapturesStartRequest {
    /**
     * Optional. Contains details about the start workload capture operation.
     */
    startWorkloadCaptureContext?: Schema$StartWorkloadCaptureContext;
  }
  /**
   * Request to stop an active workload replay on a target Cloud SQL replay instance.
   */
  export interface Schema$WorkloadCapturesStopReplayRequest {
    /**
     * Optional. Contains details about the stop workload replay operation.
     */
    stopWorkloadReplayContext?: Schema$StopWorkloadReplayContext;
  }
  /**
   * Request to stop recording traffic from the primary instance.
   */
  export interface Schema$WorkloadCapturesStopRequest {
    /**
     * Optional. Contains details about the stop workload capture operation.
     */
    stopWorkloadCaptureContext?: Schema$StopWorkloadCaptureContext;
  }
  /**
   * The workload replay configuration for a Cloud SQL replay instance.
   */
  export interface Schema$WorkloadReplayConfig {
    /**
     * Output only. The end time of the workload replay. This field is unset while the replay is running.
     */
    endTime?: string | null;
    /**
     * Output only. The mode of the workload replay.
     */
    replayMode?: string | null;
    /**
     * Output only. The name of the source instance, excluding the project ID, where the workload was captured.
     */
    sourceInstance?: string | null;
    /**
     * Output only. The start time of the workload replay.
     */
    startTime?: string | null;
    /**
     * Output only. The state of the workload replay.
     */
    state?: string | null;
    /**
     * Output only. The ID of the captured workload being replayed.
     */
    workloadId?: string | null;
  }

  export class Resource$Backupruns {
    context: APIRequestContext;
    constructor(context: APIRequestContext) {
      this.context = context;
    }

    /**
     * Deletes the backup taken by a backup run.
     * @example
     * ```js
     * // Before running the sample:
     * // - Enable the API at:
     * //   https://console.developers.google.com/apis/api/sqladmin.googleapis.com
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
     * const sqladmin = google.sqladmin('v1beta4');
     *
     * async function main() {
     *   const auth = new google.auth.GoogleAuth({
     *     // Scopes can be specified either as an array or as a single, space-delimited string.
     *     scopes: [
     *       'https://www.googleapis.com/auth/cloud-platform',
     *       'https://www.googleapis.com/auth/sqlservice.admin',
     *     ],
     *   });
     *
     *   // Acquire an auth client, and bind it to all future calls
     *   const authClient = await auth.getClient();
     *   google.options({auth: authClient});
     *
     *   // Do the magic
     *   const res = await sql.backupRuns.delete({
     *     // The ID of the backup run to delete. To find a backup run ID, use the [list](https://cloud.google.com/sql/docs/mysql/admin-api/rest/v1beta4/backupRuns/list) method.
     *     id: 'placeholder-value',
     *     // Cloud SQL instance ID. This does not include the project ID.
     *     instance: 'placeholder-value',
     *     // Project ID of the project that contains the instance.
     *     project: 'placeholder-value',
     *   });
     *   console.log(res.data);
     *
     *   // Example response
     *   // {
     *   //   "acquireSsrsLeaseContext": {},
     *   //   "apiWarning": {},
     *   //   "backupContext": {},
     *   //   "endTime": "my_endTime",
     *   //   "error": {},
     *   //   "exportContext": {},
     *   //   "importContext": {},
     *   //   "insertTime": "my_insertTime",
     *   //   "kind": "my_kind",
     *   //   "name": "my_name",
     *   //   "operationType": "my_operationType",
     *   //   "preCheckMajorVersionUpgradeContext": {},
     *   //   "selfLink": "my_selfLink",
     *   //   "startTime": "my_startTime",
     *   //   "startWorkloadCaptureContext": {},
     *   //   "startWorkloadReplayContext": {},
     *   //   "status": "my_status",
     *   //   "stopWorkloadCaptureContext": {},
     *   //   "stopWorkloadReplayContext": {},
     *   //   "subOperationType": {},
     *   //   "targetId": "my_targetId",
     *   //   "targetLink": "my_targetLink",
     *   //   "targetProject": "my_targetProject",
     *   //   "user": "my_user"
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
    delete(
      params: Params$Resource$Backupruns$Delete,
      options: StreamMethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Readable>>;
    delete(
      params?: Params$Resource$Backupruns$Delete,
      options?: MethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Schema$Operation>>;
    delete(
      params: Params$Resource$Backupruns$Delete,
      options: StreamMethodOptions | BodyResponseCallback<Readable>,
      callback: BodyResponseCallback<Readable>
    ): void;
    delete(
      params: Params$Resource$Backupruns$Delete,
      options: MethodOptions | BodyResponseCallback<Schema$Operation>,
      callback: BodyResponseCallback<Schema$Operation>
    ): void;
    delete(
      params: Params$Resource$Backupruns$Delete,
      callback: BodyResponseCallback<Schema$Operation>
    ): void;
    delete(callback: BodyResponseCallback<Schema$Operation>): void;
    delete(
      paramsOrCallback?:
        | Params$Resource$Backupruns$Delete
        | BodyResponseCallback<Schema$Operation>
        | BodyResponseCallback<Readable>,
      optionsOrCallback?:
        | MethodOptions
        | StreamMethodOptions
        | BodyResponseCallback<Schema$Operation>
        | BodyResponseCallback<Readable>,
      callback?:
        BodyResponseCallback<Schema$Operation> | BodyResponseCallback<Readable>
    ):
      | void
      | Promise<GaxiosResponseWithHTTP2<Schema$Operation>>
      | Promise<GaxiosResponseWithHTTP2<Readable>> {
      let params = (paramsOrCallback ||
        {}) as Params$Resource$Backupruns$Delete;
      let options = (optionsOrCallback || {}) as MethodOptions;

      if (typeof paramsOrCallback === 'function') {
        callback = paramsOrCallback;
        params = {} as Params$Resource$Backupruns$Delete;
        options = {};
      }

      if (typeof optionsOrCallback === 'function') {
        callback = optionsOrCallback;
        options = {};
      }

      const rootUrl = options.rootUrl || 'https://sqladmin.googleapis.com/';
      const parameters = {
        options: Object.assign(
          {
            url: (
              rootUrl +
              '/sql/v1beta4/projects/{project}/instances/{instance}/backupRuns/{id}'
            ).replace(/([^:]\/)\/+/g, '$1'),
            method: 'DELETE',
            apiVersion: '',
          },
          options
        ),
        params,
        requiredParams: ['project', 'instance', 'id'],
        pathParams: ['id', 'instance', 'project'],
        context: this.context,
      };
      if (callback) {
        createAPIRequest<Schema$Operation>(
          parameters,
          callback as BodyResponseCallback<unknown>
        );
      } else {
        return createAPIRequest<Schema$Operation>(parameters);
      }
    }

    /**
     * Retrieves a resource containing information about a backup run.
     * @example
     * ```js
     * // Before running the sample:
     * // - Enable the API at:
     * //   https://console.developers.google.com/apis/api/sqladmin.googleapis.com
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
     * const sqladmin = google.sqladmin('v1beta4');
     *
     * async function main() {
     *   const auth = new google.auth.GoogleAuth({
     *     // Scopes can be specified either as an array or as a single, space-delimited string.
     *     scopes: [
     *       'https://www.googleapis.com/auth/cloud-platform',
     *       'https://www.googleapis.com/auth/sqlservice.admin',
     *     ],
     *   });
     *
     *   // Acquire an auth client, and bind it to all future calls
     *   const authClient = await auth.getClient();
     *   google.options({auth: authClient});
     *
     *   // Do the magic
     *   const res = await sql.backupRuns.get({
     *     // The ID of this backup run.
     *     id: 'placeholder-value',
     *     // Cloud SQL instance ID. This does not include the project ID.
     *     instance: 'placeholder-value',
     *     // Project ID of the project that contains the instance.
     *     project: 'placeholder-value',
     *   });
     *   console.log(res.data);
     *
     *   // Example response
     *   // {
     *   //   "backupKind": "my_backupKind",
     *   //   "databaseVersion": "my_databaseVersion",
     *   //   "description": "my_description",
     *   //   "diskEncryptionConfiguration": {},
     *   //   "diskEncryptionStatus": {},
     *   //   "endTime": "my_endTime",
     *   //   "enqueuedTime": "my_enqueuedTime",
     *   //   "error": {},
     *   //   "id": "my_id",
     *   //   "instance": "my_instance",
     *   //   "kind": "my_kind",
     *   //   "location": "my_location",
     *   //   "maxChargeableBytes": "my_maxChargeableBytes",
     *   //   "selfLink": "my_selfLink",
     *   //   "startTime": "my_startTime",
     *   //   "status": "my_status",
     *   //   "timeZone": "my_timeZone",
     *   //   "type": "my_type",
     *   //   "windowStartTime": "my_windowStartTime"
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
      params: Params$Resource$Backupruns$Get,
      options: StreamMethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Readable>>;
    get(
      params?: Params$Resource$Backupruns$Get,
      options?: MethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Schema$BackupRun>>;
    get(
      params: Params$Resource$Backupruns$Get,
      options: StreamMethodOptions | BodyResponseCallback<Readable>,
      callback: BodyResponseCallback<Readable>
    ): void;
    get(
      params: Params$Resource$Backupruns$Get,
      options: MethodOptions | BodyResponseCallback<Schema$BackupRun>,
      callback: BodyResponseCallback<Schema$BackupRun>
    ): void;
    get(
      params: Params$Resource$Backupruns$Get,
      callback: BodyResponseCallback<Schema$BackupRun>
    ): void;
    get(callback: BodyResponseCallback<Schema$BackupRun>): void;
    get(
      paramsOrCallback?:
        | Params$Resource$Backupruns$Get
        | BodyResponseCallback<Schema$BackupRun>
        | BodyResponseCallback<Readable>,
      optionsOrCallback?:
        | MethodOptions
        | StreamMethodOptions
        | BodyResponseCallback<Schema$BackupRun>
        | BodyResponseCallback<Readable>,
      callback?:
        BodyResponseCallback<Schema$BackupRun> | BodyResponseCallback<Readable>
    ):
      | void
      | Promise<GaxiosResponseWithHTTP2<Schema$BackupRun>>
      | Promise<GaxiosResponseWithHTTP2<Readable>> {
      let params = (paramsOrCallback || {}) as Params$Resource$Backupruns$Get;
      let options = (optionsOrCallback || {}) as MethodOptions;

      if (typeof paramsOrCallback === 'function') {
        callback = paramsOrCallback;
        params = {} as Params$Resource$Backupruns$Get;
        options = {};
      }

      if (typeof optionsOrCallback === 'function') {
        callback = optionsOrCallback;
        options = {};
      }

      const rootUrl = options.rootUrl || 'https://sqladmin.googleapis.com/';
      const parameters = {
        options: Object.assign(
          {
            url: (
              rootUrl +
              '/sql/v1beta4/projects/{project}/instances/{instance}/backupRuns/{id}'
            ).replace(/([^:]\/)\/+/g, '$1'),
            method: 'GET',
            apiVersion: '',
          },
          options
        ),
        params,
        requiredParams: ['project', 'instance', 'id'],
        pathParams: ['id', 'instance', 'project'],
        context: this.context,
      };
      if (callback) {
        createAPIRequest<Schema$BackupRun>(
          parameters,
          callback as BodyResponseCallback<unknown>
        );
      } else {
        return createAPIRequest<Schema$BackupRun>(parameters);
      }
    }

    /**
     * Creates a new backup run on demand.
     * @example
     * ```js
     * // Before running the sample:
     * // - Enable the API at:
     * //   https://console.developers.google.com/apis/api/sqladmin.googleapis.com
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
     * const sqladmin = google.sqladmin('v1beta4');
     *
     * async function main() {
     *   const auth = new google.auth.GoogleAuth({
     *     // Scopes can be specified either as an array or as a single, space-delimited string.
     *     scopes: [
     *       'https://www.googleapis.com/auth/cloud-platform',
     *       'https://www.googleapis.com/auth/sqlservice.admin',
     *     ],
     *   });
     *
     *   // Acquire an auth client, and bind it to all future calls
     *   const authClient = await auth.getClient();
     *   google.options({auth: authClient});
     *
     *   // Do the magic
     *   const res = await sql.backupRuns.insert({
     *     // Cloud SQL instance ID. This does not include the project ID.
     *     instance: 'placeholder-value',
     *     // Project ID of the project that contains the instance.
     *     project: 'placeholder-value',
     *
     *     // Request body metadata
     *     requestBody: {
     *       // request body parameters
     *       // {
     *       //   "backupKind": "my_backupKind",
     *       //   "databaseVersion": "my_databaseVersion",
     *       //   "description": "my_description",
     *       //   "diskEncryptionConfiguration": {},
     *       //   "diskEncryptionStatus": {},
     *       //   "endTime": "my_endTime",
     *       //   "enqueuedTime": "my_enqueuedTime",
     *       //   "error": {},
     *       //   "id": "my_id",
     *       //   "instance": "my_instance",
     *       //   "kind": "my_kind",
     *       //   "location": "my_location",
     *       //   "maxChargeableBytes": "my_maxChargeableBytes",
     *       //   "selfLink": "my_selfLink",
     *       //   "startTime": "my_startTime",
     *       //   "status": "my_status",
     *       //   "timeZone": "my_timeZone",
     *       //   "type": "my_type",
     *       //   "windowStartTime": "my_windowStartTime"
     *       // }
     *     },
     *   });
     *   console.log(res.data);
     *
     *   // Example response
     *   // {
     *   //   "acquireSsrsLeaseContext": {},
     *   //   "apiWarning": {},
     *   //   "backupContext": {},
     *   //   "endTime": "my_endTime",
     *   //   "error": {},
     *   //   "exportContext": {},
     *   //   "importContext": {},
     *   //   "insertTime": "my_insertTime",
     *   //   "kind": "my_kind",
     *   //   "name": "my_name",
     *   //   "operationType": "my_operationType",
     *   //   "preCheckMajorVersionUpgradeContext": {},
     *   //   "selfLink": "my_selfLink",
     *   //   "startTime": "my_startTime",
     *   //   "startWorkloadCaptureContext": {},
     *   //   "startWorkloadReplayContext": {},
     *   //   "status": "my_status",
     *   //   "stopWorkloadCaptureContext": {},
     *   //   "stopWorkloadReplayContext": {},
     *   //   "subOperationType": {},
     *   //   "targetId": "my_targetId",
     *   //   "targetLink": "my_targetLink",
     *   //   "targetProject": "my_targetProject",
     *   //   "user": "my_user"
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
      params: Params$Resource$Backupruns$Insert,
      options: StreamMethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Readable>>;
    insert(
      params?: Params$Resource$Backupruns$Insert,
      options?: MethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Schema$Operation>>;
    insert(
      params: Params$Resource$Backupruns$Insert,
      options: StreamMethodOptions | BodyResponseCallback<Readable>,
      callback: BodyResponseCallback<Readable>
    ): void;
    insert(
      params: Params$Resource$Backupruns$Insert,
      options: MethodOptions | BodyResponseCallback<Schema$Operation>,
      callback: BodyResponseCallback<Schema$Operation>
    ): void;
    insert(
      params: Params$Resource$Backupruns$Insert,
      callback: BodyResponseCallback<Schema$Operation>
    ): void;
    insert(callback: BodyResponseCallback<Schema$Operation>): void;
    insert(
      paramsOrCallback?:
        | Params$Resource$Backupruns$Insert
        | BodyResponseCallback<Schema$Operation>
        | BodyResponseCallback<Readable>,
      optionsOrCallback?:
        | MethodOptions
        | StreamMethodOptions
        | BodyResponseCallback<Schema$Operation>
        | BodyResponseCallback<Readable>,
      callback?:
        BodyResponseCallback<Schema$Operation> | BodyResponseCallback<Readable>
    ):
      | void
      | Promise<GaxiosResponseWithHTTP2<Schema$Operation>>
      | Promise<GaxiosResponseWithHTTP2<Readable>> {
      let params = (paramsOrCallback ||
        {}) as Params$Resource$Backupruns$Insert;
      let options = (optionsOrCallback || {}) as MethodOptions;

      if (typeof paramsOrCallback === 'function') {
        callback = paramsOrCallback;
        params = {} as Params$Resource$Backupruns$Insert;
        options = {};
      }

      if (typeof optionsOrCallback === 'function') {
        callback = optionsOrCallback;
        options = {};
      }

      const rootUrl = options.rootUrl || 'https://sqladmin.googleapis.com/';
      const parameters = {
        options: Object.assign(
          {
            url: (
              rootUrl +
              '/sql/v1beta4/projects/{project}/instances/{instance}/backupRuns'
            ).replace(/([^:]\/)\/+/g, '$1'),
            method: 'POST',
            apiVersion: '',
          },
          options
        ),
        params,
        requiredParams: ['project', 'instance'],
        pathParams: ['instance', 'project'],
        context: this.context,
      };
      if (callback) {
        createAPIRequest<Schema$Operation>(
          parameters,
          callback as BodyResponseCallback<unknown>
        );
      } else {
        return createAPIRequest<Schema$Operation>(parameters);
      }
    }

    /**
     * Lists all backup runs associated with the project or a given instance and configuration in the reverse chronological order of the backup initiation time.
     * @example
     * ```js
     * // Before running the sample:
     * // - Enable the API at:
     * //   https://console.developers.google.com/apis/api/sqladmin.googleapis.com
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
     * const sqladmin = google.sqladmin('v1beta4');
     *
     * async function main() {
     *   const auth = new google.auth.GoogleAuth({
     *     // Scopes can be specified either as an array or as a single, space-delimited string.
     *     scopes: [
     *       'https://www.googleapis.com/auth/cloud-platform',
     *       'https://www.googleapis.com/auth/sqlservice.admin',
     *     ],
     *   });
     *
     *   // Acquire an auth client, and bind it to all future calls
     *   const authClient = await auth.getClient();
     *   google.options({auth: authClient});
     *
     *   // Do the magic
     *   const res = await sql.backupRuns.list({
     *     // Cloud SQL instance ID, or "-" for all instances. This does not include the project ID.
     *     instance: 'placeholder-value',
     *     // Maximum number of backup runs per response.
     *     maxResults: 'placeholder-value',
     *     // A previously-returned page token representing part of the larger set of results to view.
     *     pageToken: 'placeholder-value',
     *     // Project ID of the project that contains the instance.
     *     project: 'placeholder-value',
     *   });
     *   console.log(res.data);
     *
     *   // Example response
     *   // {
     *   //   "items": [],
     *   //   "kind": "my_kind",
     *   //   "nextPageToken": "my_nextPageToken"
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
      params: Params$Resource$Backupruns$List,
      options: StreamMethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Readable>>;
    list(
      params?: Params$Resource$Backupruns$List,
      options?: MethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Schema$BackupRunsListResponse>>;
    list(
      params: Params$Resource$Backupruns$List,
      options: StreamMethodOptions | BodyResponseCallback<Readable>,
      callback: BodyResponseCallback<Readable>
    ): void;
    list(
      params: Params$Resource$Backupruns$List,
      options:
        MethodOptions | BodyResponseCallback<Schema$BackupRunsListResponse>,
      callback: BodyResponseCallback<Schema$BackupRunsListResponse>
    ): void;
    list(
      params: Params$Resource$Backupruns$List,
      callback: BodyResponseCallback<Schema$BackupRunsListResponse>
    ): void;
    list(callback: BodyResponseCallback<Schema$BackupRunsListResponse>): void;
    list(
      paramsOrCallback?:
        | Params$Resource$Backupruns$List
        | BodyResponseCallback<Schema$BackupRunsListResponse>
        | BodyResponseCallback<Readable>,
      optionsOrCallback?:
        | MethodOptions
        | StreamMethodOptions
        | BodyResponseCallback<Schema$BackupRunsListResponse>
        | BodyResponseCallback<Readable>,
      callback?:
        | BodyResponseCallback<Schema$BackupRunsListResponse>
        | BodyResponseCallback<Readable>
    ):
      | void
      | Promise<GaxiosResponseWithHTTP2<Schema$BackupRunsListResponse>>
      | Promise<GaxiosResponseWithHTTP2<Readable>> {
      let params = (paramsOrCallback || {}) as Params$Resource$Backupruns$List;
      let options = (optionsOrCallback || {}) as MethodOptions;

      if (typeof paramsOrCallback === 'function') {
        callback = paramsOrCallback;
        params = {} as Params$Resource$Backupruns$List;
        options = {};
      }

      if (typeof optionsOrCallback === 'function') {
        callback = optionsOrCallback;
        options = {};
      }

      const rootUrl = options.rootUrl || 'https://sqladmin.googleapis.com/';
      const parameters = {
        options: Object.assign(
          {
            url: (
              rootUrl +
              '/sql/v1beta4/projects/{project}/instances/{instance}/backupRuns'
            ).replace(/([^:]\/)\/+/g, '$1'),
            method: 'GET',
            apiVersion: '',
          },
          options
        ),
        params,
        requiredParams: ['project', 'instance'],
        pathParams: ['instance', 'project'],
        context: this.context,
      };
      if (callback) {
        createAPIRequest<Schema$BackupRunsListResponse>(
          parameters,
          callback as BodyResponseCallback<unknown>
        );
      } else {
        return createAPIRequest<Schema$BackupRunsListResponse>(parameters);
      }
    }
  }

  export interface Params$Resource$Backupruns$Delete extends StandardParameters {
    /**
     * The ID of the backup run to delete. To find a backup run ID, use the [list](https://cloud.google.com/sql/docs/mysql/admin-api/rest/v1beta4/backupRuns/list) method.
     */
    id?: string;
    /**
     * Cloud SQL instance ID. This does not include the project ID.
     */
    instance?: string;
    /**
     * Project ID of the project that contains the instance.
     */
    project?: string;
  }
  export interface Params$Resource$Backupruns$Get extends StandardParameters {
    /**
     * The ID of this backup run.
     */
    id?: string;
    /**
     * Cloud SQL instance ID. This does not include the project ID.
     */
    instance?: string;
    /**
     * Project ID of the project that contains the instance.
     */
    project?: string;
  }
  export interface Params$Resource$Backupruns$Insert extends StandardParameters {
    /**
     * Cloud SQL instance ID. This does not include the project ID.
     */
    instance?: string;
    /**
     * Project ID of the project that contains the instance.
     */
    project?: string;

    /**
     * Request body metadata
     */
    requestBody?: Schema$BackupRun;
  }
  export interface Params$Resource$Backupruns$List extends StandardParameters {
    /**
     * Cloud SQL instance ID, or "-" for all instances. This does not include the project ID.
     */
    instance?: string;
    /**
     * Maximum number of backup runs per response.
     */
    maxResults?: number;
    /**
     * A previously-returned page token representing part of the larger set of results to view.
     */
    pageToken?: string;
    /**
     * Project ID of the project that contains the instance.
     */
    project?: string;
  }

  export class Resource$Backups {
    context: APIRequestContext;
    constructor(context: APIRequestContext) {
      this.context = context;
    }

    /**
     * Creates a backup for a Cloud SQL instance. This API can be used only to create on-demand backups.
     * @example
     * ```js
     * // Before running the sample:
     * // - Enable the API at:
     * //   https://console.developers.google.com/apis/api/sqladmin.googleapis.com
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
     * const sqladmin = google.sqladmin('v1beta4');
     *
     * async function main() {
     *   const auth = new google.auth.GoogleAuth({
     *     // Scopes can be specified either as an array or as a single, space-delimited string.
     *     scopes: [
     *       'https://www.googleapis.com/auth/cloud-platform',
     *       'https://www.googleapis.com/auth/sqlservice.admin',
     *     ],
     *   });
     *
     *   // Acquire an auth client, and bind it to all future calls
     *   const authClient = await auth.getClient();
     *   google.options({auth: authClient});
     *
     *   // Do the magic
     *   const res = await sql.backups.createBackup({
     *     // Required. The parent resource where this backup is created. Format: projects/{project\}
     *     parent: 'projects/my-project',
     *
     *     // Request body metadata
     *     requestBody: {
     *       // request body parameters
     *       // {
     *       //   "backupInterval": {},
     *       //   "backupKind": "my_backupKind",
     *       //   "backupRun": "my_backupRun",
     *       //   "databaseVersion": "my_databaseVersion",
     *       //   "description": "my_description",
     *       //   "error": {},
     *       //   "expiryTime": "my_expiryTime",
     *       //   "instance": "my_instance",
     *       //   "instanceDeletionTime": "my_instanceDeletionTime",
     *       //   "instanceSettings": {},
     *       //   "kind": "my_kind",
     *       //   "kmsKey": "my_kmsKey",
     *       //   "kmsKeyVersion": "my_kmsKeyVersion",
     *       //   "location": "my_location",
     *       //   "maxChargeableBytes": "my_maxChargeableBytes",
     *       //   "name": "my_name",
     *       //   "satisfiesPzi": false,
     *       //   "satisfiesPzs": false,
     *       //   "selfLink": "my_selfLink",
     *       //   "state": "my_state",
     *       //   "timeZone": "my_timeZone",
     *       //   "ttlDays": "my_ttlDays",
     *       //   "type": "my_type"
     *       // }
     *     },
     *   });
     *   console.log(res.data);
     *
     *   // Example response
     *   // {
     *   //   "acquireSsrsLeaseContext": {},
     *   //   "apiWarning": {},
     *   //   "backupContext": {},
     *   //   "endTime": "my_endTime",
     *   //   "error": {},
     *   //   "exportContext": {},
     *   //   "importContext": {},
     *   //   "insertTime": "my_insertTime",
     *   //   "kind": "my_kind",
     *   //   "name": "my_name",
     *   //   "operationType": "my_operationType",
     *   //   "preCheckMajorVersionUpgradeContext": {},
     *   //   "selfLink": "my_selfLink",
     *   //   "startTime": "my_startTime",
     *   //   "startWorkloadCaptureContext": {},
     *   //   "startWorkloadReplayContext": {},
     *   //   "status": "my_status",
     *   //   "stopWorkloadCaptureContext": {},
     *   //   "stopWorkloadReplayContext": {},
     *   //   "subOperationType": {},
     *   //   "targetId": "my_targetId",
     *   //   "targetLink": "my_targetLink",
     *   //   "targetProject": "my_targetProject",
     *   //   "user": "my_user"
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
    createBackup(
      params: Params$Resource$Backups$Createbackup,
      options: StreamMethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Readable>>;
    createBackup(
      params?: Params$Resource$Backups$Createbackup,
      options?: MethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Schema$Operation>>;
    createBackup(
      params: Params$Resource$Backups$Createbackup,
      options: StreamMethodOptions | BodyResponseCallback<Readable>,
      callback: BodyResponseCallback<Readable>
    ): void;
    createBackup(
      params: Params$Resource$Backups$Createbackup,
      options: MethodOptions | BodyResponseCallback<Schema$Operation>,
      callback: BodyResponseCallback<Schema$Operation>
    ): void;
    createBackup(
      params: Params$Resource$Backups$Createbackup,
      callback: BodyResponseCallback<Schema$Operation>
    ): void;
    createBackup(callback: BodyResponseCallback<Schema$Operation>): void;
    createBackup(
      paramsOrCallback?:
        | Params$Resource$Backups$Createbackup
        | BodyResponseCallback<Schema$Operation>
        | BodyResponseCallback<Readable>,
      optionsOrCallback?:
        | MethodOptions
        | StreamMethodOptions
        | BodyResponseCallback<Schema$Operation>
        | BodyResponseCallback<Readable>,
      callback?:
        BodyResponseCallback<Schema$Operation> | BodyResponseCallback<Readable>
    ):
      | void
      | Promise<GaxiosResponseWithHTTP2<Schema$Operation>>
      | Promise<GaxiosResponseWithHTTP2<Readable>> {
      let params = (paramsOrCallback ||
        {}) as Params$Resource$Backups$Createbackup;
      let options = (optionsOrCallback || {}) as MethodOptions;

      if (typeof paramsOrCallback === 'function') {
        callback = paramsOrCallback;
        params = {} as Params$Resource$Backups$Createbackup;
        options = {};
      }

      if (typeof optionsOrCallback === 'function') {
        callback = optionsOrCallback;
        options = {};
      }

      const rootUrl = options.rootUrl || 'https://sqladmin.googleapis.com/';
      const parameters = {
        options: Object.assign(
          {
            url: (rootUrl + '/sql/v1beta4/{+parent}/backups').replace(
              /([^:]\/)\/+/g,
              '$1'
            ),
            method: 'POST',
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
        createAPIRequest<Schema$Operation>(
          parameters,
          callback as BodyResponseCallback<unknown>
        );
      } else {
        return createAPIRequest<Schema$Operation>(parameters);
      }
    }

    /**
     * Deletes the backup.
     * @example
     * ```js
     * // Before running the sample:
     * // - Enable the API at:
     * //   https://console.developers.google.com/apis/api/sqladmin.googleapis.com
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
     * const sqladmin = google.sqladmin('v1beta4');
     *
     * async function main() {
     *   const auth = new google.auth.GoogleAuth({
     *     // Scopes can be specified either as an array or as a single, space-delimited string.
     *     scopes: [
     *       'https://www.googleapis.com/auth/cloud-platform',
     *       'https://www.googleapis.com/auth/sqlservice.admin',
     *     ],
     *   });
     *
     *   // Acquire an auth client, and bind it to all future calls
     *   const authClient = await auth.getClient();
     *   google.options({auth: authClient});
     *
     *   // Do the magic
     *   const res = await sql.backups.deleteBackup({
     *     // Required. The name of the backup to delete. Format: projects/{project\}/backups/{backup\}
     *     name: 'projects/my-project/backups/my-backup',
     *   });
     *   console.log(res.data);
     *
     *   // Example response
     *   // {
     *   //   "acquireSsrsLeaseContext": {},
     *   //   "apiWarning": {},
     *   //   "backupContext": {},
     *   //   "endTime": "my_endTime",
     *   //   "error": {},
     *   //   "exportContext": {},
     *   //   "importContext": {},
     *   //   "insertTime": "my_insertTime",
     *   //   "kind": "my_kind",
     *   //   "name": "my_name",
     *   //   "operationType": "my_operationType",
     *   //   "preCheckMajorVersionUpgradeContext": {},
     *   //   "selfLink": "my_selfLink",
     *   //   "startTime": "my_startTime",
     *   //   "startWorkloadCaptureContext": {},
     *   //   "startWorkloadReplayContext": {},
     *   //   "status": "my_status",
     *   //   "stopWorkloadCaptureContext": {},
     *   //   "stopWorkloadReplayContext": {},
     *   //   "subOperationType": {},
     *   //   "targetId": "my_targetId",
     *   //   "targetLink": "my_targetLink",
     *   //   "targetProject": "my_targetProject",
     *   //   "user": "my_user"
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
    deleteBackup(
      params: Params$Resource$Backups$Deletebackup,
      options: StreamMethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Readable>>;
    deleteBackup(
      params?: Params$Resource$Backups$Deletebackup,
      options?: MethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Schema$Operation>>;
    deleteBackup(
      params: Params$Resource$Backups$Deletebackup,
      options: StreamMethodOptions | BodyResponseCallback<Readable>,
      callback: BodyResponseCallback<Readable>
    ): void;
    deleteBackup(
      params: Params$Resource$Backups$Deletebackup,
      options: MethodOptions | BodyResponseCallback<Schema$Operation>,
      callback: BodyResponseCallback<Schema$Operation>
    ): void;
    deleteBackup(
      params: Params$Resource$Backups$Deletebackup,
      callback: BodyResponseCallback<Schema$Operation>
    ): void;
    deleteBackup(callback: BodyResponseCallback<Schema$Operation>): void;
    deleteBackup(
      paramsOrCallback?:
        | Params$Resource$Backups$Deletebackup
        | BodyResponseCallback<Schema$Operation>
        | BodyResponseCallback<Readable>,
      optionsOrCallback?:
        | MethodOptions
        | StreamMethodOptions
        | BodyResponseCallback<Schema$Operation>
        | BodyResponseCallback<Readable>,
      callback?:
        BodyResponseCallback<Schema$Operation> | BodyResponseCallback<Readable>
    ):
      | void
      | Promise<GaxiosResponseWithHTTP2<Schema$Operation>>
      | Promise<GaxiosResponseWithHTTP2<Readable>> {
      let params = (paramsOrCallback ||
        {}) as Params$Resource$Backups$Deletebackup;
      let options = (optionsOrCallback || {}) as MethodOptions;

      if (typeof paramsOrCallback === 'function') {
        callback = paramsOrCallback;
        params = {} as Params$Resource$Backups$Deletebackup;
        options = {};
      }

      if (typeof optionsOrCallback === 'function') {
        callback = optionsOrCallback;
        options = {};
      }

      const rootUrl = options.rootUrl || 'https://sqladmin.googleapis.com/';
      const parameters = {
        options: Object.assign(
          {
            url: (rootUrl + '/sql/v1beta4/{+name}').replace(
              /([^:]\/)\/+/g,
              '$1'
            ),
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
        createAPIRequest<Schema$Operation>(
          parameters,
          callback as BodyResponseCallback<unknown>
        );
      } else {
        return createAPIRequest<Schema$Operation>(parameters);
      }
    }

    /**
     * Retrieves a resource containing information about a backup.
     * @example
     * ```js
     * // Before running the sample:
     * // - Enable the API at:
     * //   https://console.developers.google.com/apis/api/sqladmin.googleapis.com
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
     * const sqladmin = google.sqladmin('v1beta4');
     *
     * async function main() {
     *   const auth = new google.auth.GoogleAuth({
     *     // Scopes can be specified either as an array or as a single, space-delimited string.
     *     scopes: [
     *       'https://www.googleapis.com/auth/cloud-platform',
     *       'https://www.googleapis.com/auth/sqlservice.admin',
     *     ],
     *   });
     *
     *   // Acquire an auth client, and bind it to all future calls
     *   const authClient = await auth.getClient();
     *   google.options({auth: authClient});
     *
     *   // Do the magic
     *   const res = await sql.backups.getBackup({
     *     // Required. The name of the backup to retrieve. Format: projects/{project\}/backups/{backup\}
     *     name: 'projects/my-project/backups/my-backup',
     *   });
     *   console.log(res.data);
     *
     *   // Example response
     *   // {
     *   //   "backupInterval": {},
     *   //   "backupKind": "my_backupKind",
     *   //   "backupRun": "my_backupRun",
     *   //   "databaseVersion": "my_databaseVersion",
     *   //   "description": "my_description",
     *   //   "error": {},
     *   //   "expiryTime": "my_expiryTime",
     *   //   "instance": "my_instance",
     *   //   "instanceDeletionTime": "my_instanceDeletionTime",
     *   //   "instanceSettings": {},
     *   //   "kind": "my_kind",
     *   //   "kmsKey": "my_kmsKey",
     *   //   "kmsKeyVersion": "my_kmsKeyVersion",
     *   //   "location": "my_location",
     *   //   "maxChargeableBytes": "my_maxChargeableBytes",
     *   //   "name": "my_name",
     *   //   "satisfiesPzi": false,
     *   //   "satisfiesPzs": false,
     *   //   "selfLink": "my_selfLink",
     *   //   "state": "my_state",
     *   //   "timeZone": "my_timeZone",
     *   //   "ttlDays": "my_ttlDays",
     *   //   "type": "my_type"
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
    getBackup(
      params: Params$Resource$Backups$Getbackup,
      options: StreamMethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Readable>>;
    getBackup(
      params?: Params$Resource$Backups$Getbackup,
      options?: MethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Schema$Backup>>;
    getBackup(
      params: Params$Resource$Backups$Getbackup,
      options: StreamMethodOptions | BodyResponseCallback<Readable>,
      callback: BodyResponseCallback<Readable>
    ): void;
    getBackup(
      params: Params$Resource$Backups$Getbackup,
      options: MethodOptions | BodyResponseCallback<Schema$Backup>,
      callback: BodyResponseCallback<Schema$Backup>
    ): void;
    getBackup(
      params: Params$Resource$Backups$Getbackup,
      callback: BodyResponseCallback<Schema$Backup>
    ): void;
    getBackup(callback: BodyResponseCallback<Schema$Backup>): void;
    getBackup(
      paramsOrCallback?:
        | Params$Resource$Backups$Getbackup
        | BodyResponseCallback<Schema$Backup>
        | BodyResponseCallback<Readable>,
      optionsOrCallback?:
        | MethodOptions
        | StreamMethodOptions
        | BodyResponseCallback<Schema$Backup>
        | BodyResponseCallback<Readable>,
      callback?:
        BodyResponseCallback<Schema$Backup> | BodyResponseCallback<Readable>
    ):
      | void
      | Promise<GaxiosResponseWithHTTP2<Schema$Backup>>
      | Promise<GaxiosResponseWithHTTP2<Readable>> {
      let params = (paramsOrCallback ||
        {}) as Params$Resource$Backups$Getbackup;
      let options = (optionsOrCallback || {}) as MethodOptions;

      if (typeof paramsOrCallback === 'function') {
        callback = paramsOrCallback;
        params = {} as Params$Resource$Backups$Getbackup;
        options = {};
      }

      if (typeof optionsOrCallback === 'function') {
        callback = optionsOrCallback;
        options = {};
      }

      const rootUrl = options.rootUrl || 'https://sqladmin.googleapis.com/';
      const parameters = {
        options: Object.assign(
          {
            url: (rootUrl + '/sql/v1beta4/{+name}').replace(
              /([^:]\/)\/+/g,
              '$1'
            ),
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
        createAPIRequest<Schema$Backup>(
          parameters,
          callback as BodyResponseCallback<unknown>
        );
      } else {
        return createAPIRequest<Schema$Backup>(parameters);
      }
    }

    /**
     * Lists all backups associated with the project.
     * @example
     * ```js
     * // Before running the sample:
     * // - Enable the API at:
     * //   https://console.developers.google.com/apis/api/sqladmin.googleapis.com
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
     * const sqladmin = google.sqladmin('v1beta4');
     *
     * async function main() {
     *   const auth = new google.auth.GoogleAuth({
     *     // Scopes can be specified either as an array or as a single, space-delimited string.
     *     scopes: [
     *       'https://www.googleapis.com/auth/cloud-platform',
     *       'https://www.googleapis.com/auth/sqlservice.admin',
     *     ],
     *   });
     *
     *   // Acquire an auth client, and bind it to all future calls
     *   const authClient = await auth.getClient();
     *   google.options({auth: authClient});
     *
     *   // Do the magic
     *   const res = await sql.backups.listBackups({
     *     // Multiple filter queries are separated by spaces. For example, 'instance:abc AND type:FINAL, 'location:us', 'backupInterval.startTime\>=1950-01-01T01:01:25.771Z'. You can filter by type, instance, backupInterval.startTime (creation time), or location.
     *     filter: 'placeholder-value',
     *     // The maximum number of backups to return per response. The service might return fewer backups than this value. If a value for this parameter isn't specified, then, at most, 500 backups are returned. The maximum value is 2,000. Any values that you set, which are greater than 2,000, are changed to 2,000.
     *     pageSize: 'placeholder-value',
     *     // A page token, received from a previous `ListBackups` call. Provide this to retrieve the subsequent page. When paginating, all other parameters provided to `ListBackups` must match the call that provided the page token.
     *     pageToken: 'placeholder-value',
     *     // Required. The parent that owns this collection of backups. Format: projects/{project\}
     *     parent: 'projects/my-project',
     *   });
     *   console.log(res.data);
     *
     *   // Example response
     *   // {
     *   //   "backups": [],
     *   //   "nextPageToken": "my_nextPageToken",
     *   //   "warnings": []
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
    listBackups(
      params: Params$Resource$Backups$Listbackups,
      options: StreamMethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Readable>>;
    listBackups(
      params?: Params$Resource$Backups$Listbackups,
      options?: MethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Schema$ListBackupsResponse>>;
    listBackups(
      params: Params$Resource$Backups$Listbackups,
      options: StreamMethodOptions | BodyResponseCallback<Readable>,
      callback: BodyResponseCallback<Readable>
    ): void;
    listBackups(
      params: Params$Resource$Backups$Listbackups,
      options: MethodOptions | BodyResponseCallback<Schema$ListBackupsResponse>,
      callback: BodyResponseCallback<Schema$ListBackupsResponse>
    ): void;
    listBackups(
      params: Params$Resource$Backups$Listbackups,
      callback: BodyResponseCallback<Schema$ListBackupsResponse>
    ): void;
    listBackups(
      callback: BodyResponseCallback<Schema$ListBackupsResponse>
    ): void;
    listBackups(
      paramsOrCallback?:
        | Params$Resource$Backups$Listbackups
        | BodyResponseCallback<Schema$ListBackupsResponse>
        | BodyResponseCallback<Readable>,
      optionsOrCallback?:
        | MethodOptions
        | StreamMethodOptions
        | BodyResponseCallback<Schema$ListBackupsResponse>
        | BodyResponseCallback<Readable>,
      callback?:
        | BodyResponseCallback<Schema$ListBackupsResponse>
        | BodyResponseCallback<Readable>
    ):
      | void
      | Promise<GaxiosResponseWithHTTP2<Schema$ListBackupsResponse>>
      | Promise<GaxiosResponseWithHTTP2<Readable>> {
      let params = (paramsOrCallback ||
        {}) as Params$Resource$Backups$Listbackups;
      let options = (optionsOrCallback || {}) as MethodOptions;

      if (typeof paramsOrCallback === 'function') {
        callback = paramsOrCallback;
        params = {} as Params$Resource$Backups$Listbackups;
        options = {};
      }

      if (typeof optionsOrCallback === 'function') {
        callback = optionsOrCallback;
        options = {};
      }

      const rootUrl = options.rootUrl || 'https://sqladmin.googleapis.com/';
      const parameters = {
        options: Object.assign(
          {
            url: (rootUrl + '/sql/v1beta4/{+parent}/backups').replace(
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
        createAPIRequest<Schema$ListBackupsResponse>(
          parameters,
          callback as BodyResponseCallback<unknown>
        );
      } else {
        return createAPIRequest<Schema$ListBackupsResponse>(parameters);
      }
    }

    /**
     * Updates the retention period and the description of the backup. You can use this API to update final backups only.
     * @example
     * ```js
     * // Before running the sample:
     * // - Enable the API at:
     * //   https://console.developers.google.com/apis/api/sqladmin.googleapis.com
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
     * const sqladmin = google.sqladmin('v1beta4');
     *
     * async function main() {
     *   const auth = new google.auth.GoogleAuth({
     *     // Scopes can be specified either as an array or as a single, space-delimited string.
     *     scopes: [
     *       'https://www.googleapis.com/auth/cloud-platform',
     *       'https://www.googleapis.com/auth/sqlservice.admin',
     *     ],
     *   });
     *
     *   // Acquire an auth client, and bind it to all future calls
     *   const authClient = await auth.getClient();
     *   google.options({auth: authClient});
     *
     *   // Do the magic
     *   const res = await sql.backups.updateBackup({
     *     // Output only. The resource name of the backup. Format: projects/{project\}/backups/{backup\}.
     *     name: 'projects/my-project/backups/my-backup',
     *     // The list of fields that you can update. You can update only the description and retention period of the final backup.
     *     updateMask: 'placeholder-value',
     *
     *     // Request body metadata
     *     requestBody: {
     *       // request body parameters
     *       // {
     *       //   "backupInterval": {},
     *       //   "backupKind": "my_backupKind",
     *       //   "backupRun": "my_backupRun",
     *       //   "databaseVersion": "my_databaseVersion",
     *       //   "description": "my_description",
     *       //   "error": {},
     *       //   "expiryTime": "my_expiryTime",
     *       //   "instance": "my_instance",
     *       //   "instanceDeletionTime": "my_instanceDeletionTime",
     *       //   "instanceSettings": {},
     *       //   "kind": "my_kind",
     *       //   "kmsKey": "my_kmsKey",
     *       //   "kmsKeyVersion": "my_kmsKeyVersion",
     *       //   "location": "my_location",
     *       //   "maxChargeableBytes": "my_maxChargeableBytes",
     *       //   "name": "my_name",
     *       //   "satisfiesPzi": false,
     *       //   "satisfiesPzs": false,
     *       //   "selfLink": "my_selfLink",
     *       //   "state": "my_state",
     *       //   "timeZone": "my_timeZone",
     *       //   "ttlDays": "my_ttlDays",
     *       //   "type": "my_type"
     *       // }
     *     },
     *   });
     *   console.log(res.data);
     *
     *   // Example response
     *   // {
     *   //   "acquireSsrsLeaseContext": {},
     *   //   "apiWarning": {},
     *   //   "backupContext": {},
     *   //   "endTime": "my_endTime",
     *   //   "error": {},
     *   //   "exportContext": {},
     *   //   "importContext": {},
     *   //   "insertTime": "my_insertTime",
     *   //   "kind": "my_kind",
     *   //   "name": "my_name",
     *   //   "operationType": "my_operationType",
     *   //   "preCheckMajorVersionUpgradeContext": {},
     *   //   "selfLink": "my_selfLink",
     *   //   "startTime": "my_startTime",
     *   //   "startWorkloadCaptureContext": {},
     *   //   "startWorkloadReplayContext": {},
     *   //   "status": "my_status",
     *   //   "stopWorkloadCaptureContext": {},
     *   //   "stopWorkloadReplayContext": {},
     *   //   "subOperationType": {},
     *   //   "targetId": "my_targetId",
     *   //   "targetLink": "my_targetLink",
     *   //   "targetProject": "my_targetProject",
     *   //   "user": "my_user"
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
    updateBackup(
      params: Params$Resource$Backups$Updatebackup,
      options: StreamMethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Readable>>;
    updateBackup(
      params?: Params$Resource$Backups$Updatebackup,
      options?: MethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Schema$Operation>>;
    updateBackup(
      params: Params$Resource$Backups$Updatebackup,
      options: StreamMethodOptions | BodyResponseCallback<Readable>,
      callback: BodyResponseCallback<Readable>
    ): void;
    updateBackup(
      params: Params$Resource$Backups$Updatebackup,
      options: MethodOptions | BodyResponseCallback<Schema$Operation>,
      callback: BodyResponseCallback<Schema$Operation>
    ): void;
    updateBackup(
      params: Params$Resource$Backups$Updatebackup,
      callback: BodyResponseCallback<Schema$Operation>
    ): void;
    updateBackup(callback: BodyResponseCallback<Schema$Operation>): void;
    updateBackup(
      paramsOrCallback?:
        | Params$Resource$Backups$Updatebackup
        | BodyResponseCallback<Schema$Operation>
        | BodyResponseCallback<Readable>,
      optionsOrCallback?:
        | MethodOptions
        | StreamMethodOptions
        | BodyResponseCallback<Schema$Operation>
        | BodyResponseCallback<Readable>,
      callback?:
        BodyResponseCallback<Schema$Operation> | BodyResponseCallback<Readable>
    ):
      | void
      | Promise<GaxiosResponseWithHTTP2<Schema$Operation>>
      | Promise<GaxiosResponseWithHTTP2<Readable>> {
      let params = (paramsOrCallback ||
        {}) as Params$Resource$Backups$Updatebackup;
      let options = (optionsOrCallback || {}) as MethodOptions;

      if (typeof paramsOrCallback === 'function') {
        callback = paramsOrCallback;
        params = {} as Params$Resource$Backups$Updatebackup;
        options = {};
      }

      if (typeof optionsOrCallback === 'function') {
        callback = optionsOrCallback;
        options = {};
      }

      const rootUrl = options.rootUrl || 'https://sqladmin.googleapis.com/';
      const parameters = {
        options: Object.assign(
          {
            url: (rootUrl + '/sql/v1beta4/{+name}').replace(
              /([^:]\/)\/+/g,
              '$1'
            ),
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
        createAPIRequest<Schema$Operation>(
          parameters,
          callback as BodyResponseCallback<unknown>
        );
      } else {
        return createAPIRequest<Schema$Operation>(parameters);
      }
    }
  }

  export interface Params$Resource$Backups$Createbackup extends StandardParameters {
    /**
     * Required. The parent resource where this backup is created. Format: projects/{project\}
     */
    parent?: string;

    /**
     * Request body metadata
     */
    requestBody?: Schema$Backup;
  }
  export interface Params$Resource$Backups$Deletebackup extends StandardParameters {
    /**
     * Required. The name of the backup to delete. Format: projects/{project\}/backups/{backup\}
     */
    name?: string;
  }
  export interface Params$Resource$Backups$Getbackup extends StandardParameters {
    /**
     * Required. The name of the backup to retrieve. Format: projects/{project\}/backups/{backup\}
     */
    name?: string;
  }
  export interface Params$Resource$Backups$Listbackups extends StandardParameters {
    /**
     * Multiple filter queries are separated by spaces. For example, 'instance:abc AND type:FINAL, 'location:us', 'backupInterval.startTime\>=1950-01-01T01:01:25.771Z'. You can filter by type, instance, backupInterval.startTime (creation time), or location.
     */
    filter?: string;
    /**
     * The maximum number of backups to return per response. The service might return fewer backups than this value. If a value for this parameter isn't specified, then, at most, 500 backups are returned. The maximum value is 2,000. Any values that you set, which are greater than 2,000, are changed to 2,000.
     */
    pageSize?: number;
    /**
     * A page token, received from a previous `ListBackups` call. Provide this to retrieve the subsequent page. When paginating, all other parameters provided to `ListBackups` must match the call that provided the page token.
     */
    pageToken?: string;
    /**
     * Required. The parent that owns this collection of backups. Format: projects/{project\}
     */
    parent?: string;
  }
  export interface Params$Resource$Backups$Updatebackup extends StandardParameters {
    /**
     * Output only. The resource name of the backup. Format: projects/{project\}/backups/{backup\}.
     */
    name?: string;
    /**
     * The list of fields that you can update. You can update only the description and retention period of the final backup.
     */
    updateMask?: string;

    /**
     * Request body metadata
     */
    requestBody?: Schema$Backup;
  }

  export class Resource$Bluegreendeployments {
    context: APIRequestContext;
    constructor(context: APIRequestContext) {
      this.context = context;
    }

    /**
     * Creates a blue-green deployment under a given project and location. This deployment provisions a synchronized green environment (target instance) from a blue production environment (source instance), facilitating updates like major version upgrades on the green instance without impacting the blue instance.
     * @example
     * ```js
     * // Before running the sample:
     * // - Enable the API at:
     * //   https://console.developers.google.com/apis/api/sqladmin.googleapis.com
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
     * const sqladmin = google.sqladmin('v1beta4');
     *
     * async function main() {
     *   const auth = new google.auth.GoogleAuth({
     *     // Scopes can be specified either as an array or as a single, space-delimited string.
     *     scopes: [
     *       'https://www.googleapis.com/auth/cloud-platform',
     *       'https://www.googleapis.com/auth/sqlservice.admin',
     *     ],
     *   });
     *
     *   // Acquire an auth client, and bind it to all future calls
     *   const authClient = await auth.getClient();
     *   google.options({auth: authClient});
     *
     *   // Do the magic
     *   const res = await sql.blueGreenDeployments.create({
     *     // Required. The ID to use for the blue-green deployment, which will become the final component of the deployment's resource name.
     *     blueGreenDeploymentId: 'placeholder-value',
     *     // Required. The parent resource where this blue-green deployment will be created. Format: projects/{project\}/locations/{location\}
     *     parent: 'projects/my-project/locations/my-location',
     *
     *     // Request body metadata
     *     requestBody: {
     *       // request body parameters
     *       // {
     *       //   "createTime": "my_createTime",
     *       //   "deploymentMappings": [],
     *       //   "deploymentTasks": {},
     *       //   "description": "my_description",
     *       //   "errorDetail": "my_errorDetail",
     *       //   "name": "my_name",
     *       //   "pairedNodes": [],
     *       //   "requestedConfig": {},
     *       //   "sourceInstance": "my_sourceInstance",
     *       //   "state": "my_state",
     *       //   "switchoverTargetInstance": "my_switchoverTargetInstance",
     *       //   "targetConfig": {}
     *       // }
     *     },
     *   });
     *   console.log(res.data);
     *
     *   // Example response
     *   // {
     *   //   "acquireSsrsLeaseContext": {},
     *   //   "apiWarning": {},
     *   //   "backupContext": {},
     *   //   "endTime": "my_endTime",
     *   //   "error": {},
     *   //   "exportContext": {},
     *   //   "importContext": {},
     *   //   "insertTime": "my_insertTime",
     *   //   "kind": "my_kind",
     *   //   "name": "my_name",
     *   //   "operationType": "my_operationType",
     *   //   "preCheckMajorVersionUpgradeContext": {},
     *   //   "selfLink": "my_selfLink",
     *   //   "startTime": "my_startTime",
     *   //   "startWorkloadCaptureContext": {},
     *   //   "startWorkloadReplayContext": {},
     *   //   "status": "my_status",
     *   //   "stopWorkloadCaptureContext": {},
     *   //   "stopWorkloadReplayContext": {},
     *   //   "subOperationType": {},
     *   //   "targetId": "my_targetId",
     *   //   "targetLink": "my_targetLink",
     *   //   "targetProject": "my_targetProject",
     *   //   "user": "my_user"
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
    create(
      params: Params$Resource$Bluegreendeployments$Create,
      options: StreamMethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Readable>>;
    create(
      params?: Params$Resource$Bluegreendeployments$Create,
      options?: MethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Schema$Operation>>;
    create(
      params: Params$Resource$Bluegreendeployments$Create,
      options: StreamMethodOptions | BodyResponseCallback<Readable>,
      callback: BodyResponseCallback<Readable>
    ): void;
    create(
      params: Params$Resource$Bluegreendeployments$Create,
      options: MethodOptions | BodyResponseCallback<Schema$Operation>,
      callback: BodyResponseCallback<Schema$Operation>
    ): void;
    create(
      params: Params$Resource$Bluegreendeployments$Create,
      callback: BodyResponseCallback<Schema$Operation>
    ): void;
    create(callback: BodyResponseCallback<Schema$Operation>): void;
    create(
      paramsOrCallback?:
        | Params$Resource$Bluegreendeployments$Create
        | BodyResponseCallback<Schema$Operation>
        | BodyResponseCallback<Readable>,
      optionsOrCallback?:
        | MethodOptions
        | StreamMethodOptions
        | BodyResponseCallback<Schema$Operation>
        | BodyResponseCallback<Readable>,
      callback?:
        BodyResponseCallback<Schema$Operation> | BodyResponseCallback<Readable>
    ):
      | void
      | Promise<GaxiosResponseWithHTTP2<Schema$Operation>>
      | Promise<GaxiosResponseWithHTTP2<Readable>> {
      let params = (paramsOrCallback ||
        {}) as Params$Resource$Bluegreendeployments$Create;
      let options = (optionsOrCallback || {}) as MethodOptions;

      if (typeof paramsOrCallback === 'function') {
        callback = paramsOrCallback;
        params = {} as Params$Resource$Bluegreendeployments$Create;
        options = {};
      }

      if (typeof optionsOrCallback === 'function') {
        callback = optionsOrCallback;
        options = {};
      }

      const rootUrl = options.rootUrl || 'https://sqladmin.googleapis.com/';
      const parameters = {
        options: Object.assign(
          {
            url: (
              rootUrl + '/sql/v1beta4/{+parent}/blueGreenDeployments'
            ).replace(/([^:]\/)\/+/g, '$1'),
            method: 'POST',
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
        createAPIRequest<Schema$Operation>(
          parameters,
          callback as BodyResponseCallback<unknown>
        );
      } else {
        return createAPIRequest<Schema$Operation>(parameters);
      }
    }

    /**
     * Deletes a blue-green deployment, including metadata and underlying resources based on the deployment state. If issued before switchover, this deletes the green instance. If issued after switchover, this deletes the old blue instance (source instance) if the `delete_old_source` field in the request is set to true. All blue-green deployment metadata is permanently deleted. Resources deleted as a result of this operation are no longer accessible and can't be restored.
     * @example
     * ```js
     * // Before running the sample:
     * // - Enable the API at:
     * //   https://console.developers.google.com/apis/api/sqladmin.googleapis.com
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
     * const sqladmin = google.sqladmin('v1beta4');
     *
     * async function main() {
     *   const auth = new google.auth.GoogleAuth({
     *     // Scopes can be specified either as an array or as a single, space-delimited string.
     *     scopes: [
     *       'https://www.googleapis.com/auth/cloud-platform',
     *       'https://www.googleapis.com/auth/sqlservice.admin',
     *     ],
     *   });
     *
     *   // Acquire an auth client, and bind it to all future calls
     *   const authClient = await auth.getClient();
     *   google.options({auth: authClient});
     *
     *   // Do the magic
     *   const res = await sql.blueGreenDeployments.delete({
     *     // Optional. If set to true, and the switchover is complete, this deletes the old source instance along with the deployment.
     *     deleteOldSource: 'placeholder-value',
     *     // Required. The name of the blue-green deployment to delete. Format: projects/{project\}/locations/{location\}/blueGreenDeployments/{blue_green_deployment\}
     *     name: 'projects/my-project/locations/my-location/blueGreenDeployments/my-blueGreenDeployment',
     *   });
     *   console.log(res.data);
     *
     *   // Example response
     *   // {
     *   //   "acquireSsrsLeaseContext": {},
     *   //   "apiWarning": {},
     *   //   "backupContext": {},
     *   //   "endTime": "my_endTime",
     *   //   "error": {},
     *   //   "exportContext": {},
     *   //   "importContext": {},
     *   //   "insertTime": "my_insertTime",
     *   //   "kind": "my_kind",
     *   //   "name": "my_name",
     *   //   "operationType": "my_operationType",
     *   //   "preCheckMajorVersionUpgradeContext": {},
     *   //   "selfLink": "my_selfLink",
     *   //   "startTime": "my_startTime",
     *   //   "startWorkloadCaptureContext": {},
     *   //   "startWorkloadReplayContext": {},
     *   //   "status": "my_status",
     *   //   "stopWorkloadCaptureContext": {},
     *   //   "stopWorkloadReplayContext": {},
     *   //   "subOperationType": {},
     *   //   "targetId": "my_targetId",
     *   //   "targetLink": "my_targetLink",
     *   //   "targetProject": "my_targetProject",
     *   //   "user": "my_user"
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
    delete(
      params: Params$Resource$Bluegreendeployments$Delete,
      options: StreamMethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Readable>>;
    delete(
      params?: Params$Resource$Bluegreendeployments$Delete,
      options?: MethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Schema$Operation>>;
    delete(
      params: Params$Resource$Bluegreendeployments$Delete,
      options: StreamMethodOptions | BodyResponseCallback<Readable>,
      callback: BodyResponseCallback<Readable>
    ): void;
    delete(
      params: Params$Resource$Bluegreendeployments$Delete,
      options: MethodOptions | BodyResponseCallback<Schema$Operation>,
      callback: BodyResponseCallback<Schema$Operation>
    ): void;
    delete(
      params: Params$Resource$Bluegreendeployments$Delete,
      callback: BodyResponseCallback<Schema$Operation>
    ): void;
    delete(callback: BodyResponseCallback<Schema$Operation>): void;
    delete(
      paramsOrCallback?:
        | Params$Resource$Bluegreendeployments$Delete
        | BodyResponseCallback<Schema$Operation>
        | BodyResponseCallback<Readable>,
      optionsOrCallback?:
        | MethodOptions
        | StreamMethodOptions
        | BodyResponseCallback<Schema$Operation>
        | BodyResponseCallback<Readable>,
      callback?:
        BodyResponseCallback<Schema$Operation> | BodyResponseCallback<Readable>
    ):
      | void
      | Promise<GaxiosResponseWithHTTP2<Schema$Operation>>
      | Promise<GaxiosResponseWithHTTP2<Readable>> {
      let params = (paramsOrCallback ||
        {}) as Params$Resource$Bluegreendeployments$Delete;
      let options = (optionsOrCallback || {}) as MethodOptions;

      if (typeof paramsOrCallback === 'function') {
        callback = paramsOrCallback;
        params = {} as Params$Resource$Bluegreendeployments$Delete;
        options = {};
      }

      if (typeof optionsOrCallback === 'function') {
        callback = optionsOrCallback;
        options = {};
      }

      const rootUrl = options.rootUrl || 'https://sqladmin.googleapis.com/';
      const parameters = {
        options: Object.assign(
          {
            url: (rootUrl + '/sql/v1beta4/{+name}').replace(
              /([^:]\/)\/+/g,
              '$1'
            ),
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
        createAPIRequest<Schema$Operation>(
          parameters,
          callback as BodyResponseCallback<unknown>
        );
      } else {
        return createAPIRequest<Schema$Operation>(parameters);
      }
    }

    /**
     * Retrieves a blue-green deployment resource under a given project and location.
     * @example
     * ```js
     * // Before running the sample:
     * // - Enable the API at:
     * //   https://console.developers.google.com/apis/api/sqladmin.googleapis.com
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
     * const sqladmin = google.sqladmin('v1beta4');
     *
     * async function main() {
     *   const auth = new google.auth.GoogleAuth({
     *     // Scopes can be specified either as an array or as a single, space-delimited string.
     *     scopes: [
     *       'https://www.googleapis.com/auth/cloud-platform',
     *       'https://www.googleapis.com/auth/sqlservice.admin',
     *     ],
     *   });
     *
     *   // Acquire an auth client, and bind it to all future calls
     *   const authClient = await auth.getClient();
     *   google.options({auth: authClient});
     *
     *   // Do the magic
     *   const res = await sql.blueGreenDeployments.get({
     *     // Required. The name of the blue-green deployment to retrieve. Format: projects/{project\}/locations/{location\}/blueGreenDeployments/{blue_green_deployment\}
     *     name: 'projects/my-project/locations/my-location/blueGreenDeployments/my-blueGreenDeployment',
     *     // Optional. Specifies whether to return the basic or detailed view of the resource in the response.
     *     view: 'placeholder-value',
     *   });
     *   console.log(res.data);
     *
     *   // Example response
     *   // {
     *   //   "createTime": "my_createTime",
     *   //   "deploymentMappings": [],
     *   //   "deploymentTasks": {},
     *   //   "description": "my_description",
     *   //   "errorDetail": "my_errorDetail",
     *   //   "name": "my_name",
     *   //   "pairedNodes": [],
     *   //   "requestedConfig": {},
     *   //   "sourceInstance": "my_sourceInstance",
     *   //   "state": "my_state",
     *   //   "switchoverTargetInstance": "my_switchoverTargetInstance",
     *   //   "targetConfig": {}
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
      params: Params$Resource$Bluegreendeployments$Get,
      options: StreamMethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Readable>>;
    get(
      params?: Params$Resource$Bluegreendeployments$Get,
      options?: MethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Schema$BlueGreenDeployment>>;
    get(
      params: Params$Resource$Bluegreendeployments$Get,
      options: StreamMethodOptions | BodyResponseCallback<Readable>,
      callback: BodyResponseCallback<Readable>
    ): void;
    get(
      params: Params$Resource$Bluegreendeployments$Get,
      options: MethodOptions | BodyResponseCallback<Schema$BlueGreenDeployment>,
      callback: BodyResponseCallback<Schema$BlueGreenDeployment>
    ): void;
    get(
      params: Params$Resource$Bluegreendeployments$Get,
      callback: BodyResponseCallback<Schema$BlueGreenDeployment>
    ): void;
    get(callback: BodyResponseCallback<Schema$BlueGreenDeployment>): void;
    get(
      paramsOrCallback?:
        | Params$Resource$Bluegreendeployments$Get
        | BodyResponseCallback<Schema$BlueGreenDeployment>
        | BodyResponseCallback<Readable>,
      optionsOrCallback?:
        | MethodOptions
        | StreamMethodOptions
        | BodyResponseCallback<Schema$BlueGreenDeployment>
        | BodyResponseCallback<Readable>,
      callback?:
        | BodyResponseCallback<Schema$BlueGreenDeployment>
        | BodyResponseCallback<Readable>
    ):
      | void
      | Promise<GaxiosResponseWithHTTP2<Schema$BlueGreenDeployment>>
      | Promise<GaxiosResponseWithHTTP2<Readable>> {
      let params = (paramsOrCallback ||
        {}) as Params$Resource$Bluegreendeployments$Get;
      let options = (optionsOrCallback || {}) as MethodOptions;

      if (typeof paramsOrCallback === 'function') {
        callback = paramsOrCallback;
        params = {} as Params$Resource$Bluegreendeployments$Get;
        options = {};
      }

      if (typeof optionsOrCallback === 'function') {
        callback = optionsOrCallback;
        options = {};
      }

      const rootUrl = options.rootUrl || 'https://sqladmin.googleapis.com/';
      const parameters = {
        options: Object.assign(
          {
            url: (rootUrl + '/sql/v1beta4/{+name}').replace(
              /([^:]\/)\/+/g,
              '$1'
            ),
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
        createAPIRequest<Schema$BlueGreenDeployment>(
          parameters,
          callback as BodyResponseCallback<unknown>
        );
      } else {
        return createAPIRequest<Schema$BlueGreenDeployment>(parameters);
      }
    }

    /**
     * Lists blue-green deployments under a given project.
     * @example
     * ```js
     * // Before running the sample:
     * // - Enable the API at:
     * //   https://console.developers.google.com/apis/api/sqladmin.googleapis.com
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
     * const sqladmin = google.sqladmin('v1beta4');
     *
     * async function main() {
     *   const auth = new google.auth.GoogleAuth({
     *     // Scopes can be specified either as an array or as a single, space-delimited string.
     *     scopes: [
     *       'https://www.googleapis.com/auth/cloud-platform',
     *       'https://www.googleapis.com/auth/sqlservice.admin',
     *     ],
     *   });
     *
     *   // Acquire an auth client, and bind it to all future calls
     *   const authClient = await auth.getClient();
     *   google.options({auth: authClient});
     *
     *   // Do the magic
     *   const res = await sql.blueGreenDeployments.list({
     *     // Optional. A filter expression that filters the results.
     *     filter: 'placeholder-value',
     *     // Optional. A comma-separated list of fields to order the results by.
     *     orderBy: 'placeholder-value',
     *     // Optional. The maximum number of deployments to return.
     *     pageSize: 'placeholder-value',
     *     // Optional. A page token, received from a previous `ListBlueGreenDeployments` call. Provide this to retrieve the subsequent page.
     *     pageToken: 'placeholder-value',
     *     // Required. The parent resource whose blue-green deployments are to be listed. Format: projects/{project\}/locations/{location\}
     *     parent: 'projects/my-project/locations/my-location',
     *   });
     *   console.log(res.data);
     *
     *   // Example response
     *   // {
     *   //   "blueGreenDeployments": [],
     *   //   "nextPageToken": "my_nextPageToken"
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
      params: Params$Resource$Bluegreendeployments$List,
      options: StreamMethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Readable>>;
    list(
      params?: Params$Resource$Bluegreendeployments$List,
      options?: MethodOptions
    ): Promise<
      GaxiosResponseWithHTTP2<Schema$ListBlueGreenDeploymentsResponse>
    >;
    list(
      params: Params$Resource$Bluegreendeployments$List,
      options: StreamMethodOptions | BodyResponseCallback<Readable>,
      callback: BodyResponseCallback<Readable>
    ): void;
    list(
      params: Params$Resource$Bluegreendeployments$List,
      options:
        | MethodOptions
        | BodyResponseCallback<Schema$ListBlueGreenDeploymentsResponse>,
      callback: BodyResponseCallback<Schema$ListBlueGreenDeploymentsResponse>
    ): void;
    list(
      params: Params$Resource$Bluegreendeployments$List,
      callback: BodyResponseCallback<Schema$ListBlueGreenDeploymentsResponse>
    ): void;
    list(
      callback: BodyResponseCallback<Schema$ListBlueGreenDeploymentsResponse>
    ): void;
    list(
      paramsOrCallback?:
        | Params$Resource$Bluegreendeployments$List
        | BodyResponseCallback<Schema$ListBlueGreenDeploymentsResponse>
        | BodyResponseCallback<Readable>,
      optionsOrCallback?:
        | MethodOptions
        | StreamMethodOptions
        | BodyResponseCallback<Schema$ListBlueGreenDeploymentsResponse>
        | BodyResponseCallback<Readable>,
      callback?:
        | BodyResponseCallback<Schema$ListBlueGreenDeploymentsResponse>
        | BodyResponseCallback<Readable>
    ):
      | void
      | Promise<
          GaxiosResponseWithHTTP2<Schema$ListBlueGreenDeploymentsResponse>
        >
      | Promise<GaxiosResponseWithHTTP2<Readable>> {
      let params = (paramsOrCallback ||
        {}) as Params$Resource$Bluegreendeployments$List;
      let options = (optionsOrCallback || {}) as MethodOptions;

      if (typeof paramsOrCallback === 'function') {
        callback = paramsOrCallback;
        params = {} as Params$Resource$Bluegreendeployments$List;
        options = {};
      }

      if (typeof optionsOrCallback === 'function') {
        callback = optionsOrCallback;
        options = {};
      }

      const rootUrl = options.rootUrl || 'https://sqladmin.googleapis.com/';
      const parameters = {
        options: Object.assign(
          {
            url: (
              rootUrl + '/sql/v1beta4/{+parent}/blueGreenDeployments'
            ).replace(/([^:]\/)\/+/g, '$1'),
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
        createAPIRequest<Schema$ListBlueGreenDeploymentsResponse>(
          parameters,
          callback as BodyResponseCallback<unknown>
        );
      } else {
        return createAPIRequest<Schema$ListBlueGreenDeploymentsResponse>(
          parameters
        );
      }
    }

    /**
     * Switches over to green instance for a blue-green deployment.
     * @example
     * ```js
     * // Before running the sample:
     * // - Enable the API at:
     * //   https://console.developers.google.com/apis/api/sqladmin.googleapis.com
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
     * const sqladmin = google.sqladmin('v1beta4');
     *
     * async function main() {
     *   const auth = new google.auth.GoogleAuth({
     *     // Scopes can be specified either as an array or as a single, space-delimited string.
     *     scopes: [
     *       'https://www.googleapis.com/auth/cloud-platform',
     *       'https://www.googleapis.com/auth/sqlservice.admin',
     *     ],
     *   });
     *
     *   // Acquire an auth client, and bind it to all future calls
     *   const authClient = await auth.getClient();
     *   google.options({auth: authClient});
     *
     *   // Do the magic
     *   const res = await sql.blueGreenDeployments.switchover({
     *     // Required. The name of the blue-green deployment to switch over. Format: projects/{project\}/locations/{location\}/blueGreenDeployments/{blue_green_deployment\}
     *     name: 'projects/my-project/locations/my-location/blueGreenDeployments/my-blueGreenDeployment',
     *
     *     // Request body metadata
     *     requestBody: {
     *       // request body parameters
     *       // {}
     *     },
     *   });
     *   console.log(res.data);
     *
     *   // Example response
     *   // {
     *   //   "acquireSsrsLeaseContext": {},
     *   //   "apiWarning": {},
     *   //   "backupContext": {},
     *   //   "endTime": "my_endTime",
     *   //   "error": {},
     *   //   "exportContext": {},
     *   //   "importContext": {},
     *   //   "insertTime": "my_insertTime",
     *   //   "kind": "my_kind",
     *   //   "name": "my_name",
     *   //   "operationType": "my_operationType",
     *   //   "preCheckMajorVersionUpgradeContext": {},
     *   //   "selfLink": "my_selfLink",
     *   //   "startTime": "my_startTime",
     *   //   "startWorkloadCaptureContext": {},
     *   //   "startWorkloadReplayContext": {},
     *   //   "status": "my_status",
     *   //   "stopWorkloadCaptureContext": {},
     *   //   "stopWorkloadReplayContext": {},
     *   //   "subOperationType": {},
     *   //   "targetId": "my_targetId",
     *   //   "targetLink": "my_targetLink",
     *   //   "targetProject": "my_targetProject",
     *   //   "user": "my_user"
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
    switchover(
      params: Params$Resource$Bluegreendeployments$Switchover,
      options: StreamMethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Readable>>;
    switchover(
      params?: Params$Resource$Bluegreendeployments$Switchover,
      options?: MethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Schema$Operation>>;
    switchover(
      params: Params$Resource$Bluegreendeployments$Switchover,
      options: StreamMethodOptions | BodyResponseCallback<Readable>,
      callback: BodyResponseCallback<Readable>
    ): void;
    switchover(
      params: Params$Resource$Bluegreendeployments$Switchover,
      options: MethodOptions | BodyResponseCallback<Schema$Operation>,
      callback: BodyResponseCallback<Schema$Operation>
    ): void;
    switchover(
      params: Params$Resource$Bluegreendeployments$Switchover,
      callback: BodyResponseCallback<Schema$Operation>
    ): void;
    switchover(callback: BodyResponseCallback<Schema$Operation>): void;
    switchover(
      paramsOrCallback?:
        | Params$Resource$Bluegreendeployments$Switchover
        | BodyResponseCallback<Schema$Operation>
        | BodyResponseCallback<Readable>,
      optionsOrCallback?:
        | MethodOptions
        | StreamMethodOptions
        | BodyResponseCallback<Schema$Operation>
        | BodyResponseCallback<Readable>,
      callback?:
        BodyResponseCallback<Schema$Operation> | BodyResponseCallback<Readable>
    ):
      | void
      | Promise<GaxiosResponseWithHTTP2<Schema$Operation>>
      | Promise<GaxiosResponseWithHTTP2<Readable>> {
      let params = (paramsOrCallback ||
        {}) as Params$Resource$Bluegreendeployments$Switchover;
      let options = (optionsOrCallback || {}) as MethodOptions;

      if (typeof paramsOrCallback === 'function') {
        callback = paramsOrCallback;
        params = {} as Params$Resource$Bluegreendeployments$Switchover;
        options = {};
      }

      if (typeof optionsOrCallback === 'function') {
        callback = optionsOrCallback;
        options = {};
      }

      const rootUrl = options.rootUrl || 'https://sqladmin.googleapis.com/';
      const parameters = {
        options: Object.assign(
          {
            url: (rootUrl + '/sql/v1beta4/{+name}:switchover').replace(
              /([^:]\/)\/+/g,
              '$1'
            ),
            method: 'POST',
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
        createAPIRequest<Schema$Operation>(
          parameters,
          callback as BodyResponseCallback<unknown>
        );
      } else {
        return createAPIRequest<Schema$Operation>(parameters);
      }
    }
  }

  export interface Params$Resource$Bluegreendeployments$Create extends StandardParameters {
    /**
     * Required. The ID to use for the blue-green deployment, which will become the final component of the deployment's resource name.
     */
    blueGreenDeploymentId?: string;
    /**
     * Required. The parent resource where this blue-green deployment will be created. Format: projects/{project\}/locations/{location\}
     */
    parent?: string;

    /**
     * Request body metadata
     */
    requestBody?: Schema$BlueGreenDeployment;
  }
  export interface Params$Resource$Bluegreendeployments$Delete extends StandardParameters {
    /**
     * Optional. If set to true, and the switchover is complete, this deletes the old source instance along with the deployment.
     */
    deleteOldSource?: boolean;
    /**
     * Required. The name of the blue-green deployment to delete. Format: projects/{project\}/locations/{location\}/blueGreenDeployments/{blue_green_deployment\}
     */
    name?: string;
  }
  export interface Params$Resource$Bluegreendeployments$Get extends StandardParameters {
    /**
     * Required. The name of the blue-green deployment to retrieve. Format: projects/{project\}/locations/{location\}/blueGreenDeployments/{blue_green_deployment\}
     */
    name?: string;
    /**
     * Optional. Specifies whether to return the basic or detailed view of the resource in the response.
     */
    view?: string;
  }
  export interface Params$Resource$Bluegreendeployments$List extends StandardParameters {
    /**
     * Optional. A filter expression that filters the results.
     */
    filter?: string;
    /**
     * Optional. A comma-separated list of fields to order the results by.
     */
    orderBy?: string;
    /**
     * Optional. The maximum number of deployments to return.
     */
    pageSize?: number;
    /**
     * Optional. A page token, received from a previous `ListBlueGreenDeployments` call. Provide this to retrieve the subsequent page.
     */
    pageToken?: string;
    /**
     * Required. The parent resource whose blue-green deployments are to be listed. Format: projects/{project\}/locations/{location\}
     */
    parent?: string;
  }
  export interface Params$Resource$Bluegreendeployments$Switchover extends StandardParameters {
    /**
     * Required. The name of the blue-green deployment to switch over. Format: projects/{project\}/locations/{location\}/blueGreenDeployments/{blue_green_deployment\}
     */
    name?: string;

    /**
     * Request body metadata
     */
    requestBody?: Schema$SwitchoverBlueGreenDeploymentRequest;
  }

  export class Resource$Connect {
    context: APIRequestContext;
    constructor(context: APIRequestContext) {
      this.context = context;
    }

    /**
     * Generates a short-lived X509 certificate containing the provided public key and signed by a private key specific to the target instance. Users may use the certificate to authenticate as themselves when connecting to the database.
     * @example
     * ```js
     * // Before running the sample:
     * // - Enable the API at:
     * //   https://console.developers.google.com/apis/api/sqladmin.googleapis.com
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
     * const sqladmin = google.sqladmin('v1beta4');
     *
     * async function main() {
     *   const auth = new google.auth.GoogleAuth({
     *     // Scopes can be specified either as an array or as a single, space-delimited string.
     *     scopes: [
     *       'https://www.googleapis.com/auth/cloud-platform',
     *       'https://www.googleapis.com/auth/sqlservice.admin',
     *     ],
     *   });
     *
     *   // Acquire an auth client, and bind it to all future calls
     *   const authClient = await auth.getClient();
     *   google.options({auth: authClient});
     *
     *   // Do the magic
     *   const res = await sql.connect.generateEphemeral({
     *     // Cloud SQL instance ID. This does not include the project ID.
     *     instance: 'placeholder-value',
     *     // Project ID of the project that contains the instance.
     *     project: 'placeholder-value',
     *
     *     // Request body metadata
     *     requestBody: {
     *       // request body parameters
     *       // {
     *       //   "access_token": "my_access_token",
     *       //   "public_key": "my_public_key",
     *       //   "readTime": "my_readTime",
     *       //   "validDuration": "my_validDuration"
     *       // }
     *     },
     *   });
     *   console.log(res.data);
     *
     *   // Example response
     *   // {
     *   //   "ephemeralCert": {}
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
    generateEphemeralCert(
      params: Params$Resource$Connect$Generateephemeralcert,
      options: StreamMethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Readable>>;
    generateEphemeralCert(
      params?: Params$Resource$Connect$Generateephemeralcert,
      options?: MethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Schema$GenerateEphemeralCertResponse>>;
    generateEphemeralCert(
      params: Params$Resource$Connect$Generateephemeralcert,
      options: StreamMethodOptions | BodyResponseCallback<Readable>,
      callback: BodyResponseCallback<Readable>
    ): void;
    generateEphemeralCert(
      params: Params$Resource$Connect$Generateephemeralcert,
      options:
        | MethodOptions
        | BodyResponseCallback<Schema$GenerateEphemeralCertResponse>,
      callback: BodyResponseCallback<Schema$GenerateEphemeralCertResponse>
    ): void;
    generateEphemeralCert(
      params: Params$Resource$Connect$Generateephemeralcert,
      callback: BodyResponseCallback<Schema$GenerateEphemeralCertResponse>
    ): void;
    generateEphemeralCert(
      callback: BodyResponseCallback<Schema$GenerateEphemeralCertResponse>
    ): void;
    generateEphemeralCert(
      paramsOrCallback?:
        | Params$Resource$Connect$Generateephemeralcert
        | BodyResponseCallback<Schema$GenerateEphemeralCertResponse>
        | BodyResponseCallback<Readable>,
      optionsOrCallback?:
        | MethodOptions
        | StreamMethodOptions
        | BodyResponseCallback<Schema$GenerateEphemeralCertResponse>
        | BodyResponseCallback<Readable>,
      callback?:
        | BodyResponseCallback<Schema$GenerateEphemeralCertResponse>
        | BodyResponseCallback<Readable>
    ):
      | void
      | Promise<GaxiosResponseWithHTTP2<Schema$GenerateEphemeralCertResponse>>
      | Promise<GaxiosResponseWithHTTP2<Readable>> {
      let params = (paramsOrCallback ||
        {}) as Params$Resource$Connect$Generateephemeralcert;
      let options = (optionsOrCallback || {}) as MethodOptions;

      if (typeof paramsOrCallback === 'function') {
        callback = paramsOrCallback;
        params = {} as Params$Resource$Connect$Generateephemeralcert;
        options = {};
      }

      if (typeof optionsOrCallback === 'function') {
        callback = optionsOrCallback;
        options = {};
      }

      const rootUrl = options.rootUrl || 'https://sqladmin.googleapis.com/';
      const parameters = {
        options: Object.assign(
          {
            url: (
              rootUrl +
              '/sql/v1beta4/projects/{project}/instances/{instance}:generateEphemeralCert'
            ).replace(/([^:]\/)\/+/g, '$1'),
            method: 'POST',
            apiVersion: '',
          },
          options
        ),
        params,
        requiredParams: ['project', 'instance'],
        pathParams: ['instance', 'project'],
        context: this.context,
      };
      if (callback) {
        createAPIRequest<Schema$GenerateEphemeralCertResponse>(
          parameters,
          callback as BodyResponseCallback<unknown>
        );
      } else {
        return createAPIRequest<Schema$GenerateEphemeralCertResponse>(
          parameters
        );
      }
    }

    /**
     * Retrieves connect settings about a Cloud SQL instance.
     * @example
     * ```js
     * // Before running the sample:
     * // - Enable the API at:
     * //   https://console.developers.google.com/apis/api/sqladmin.googleapis.com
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
     * const sqladmin = google.sqladmin('v1beta4');
     *
     * async function main() {
     *   const auth = new google.auth.GoogleAuth({
     *     // Scopes can be specified either as an array or as a single, space-delimited string.
     *     scopes: [
     *       'https://www.googleapis.com/auth/cloud-platform',
     *       'https://www.googleapis.com/auth/sqlservice.admin',
     *     ],
     *   });
     *
     *   // Acquire an auth client, and bind it to all future calls
     *   const authClient = await auth.getClient();
     *   google.options({auth: authClient});
     *
     *   // Do the magic
     *   const res = await sql.connect.get({
     *     // Cloud SQL instance ID. This does not include the project ID.
     *     instance: 'placeholder-value',
     *     // Project ID of the project that contains the instance.
     *     project: 'placeholder-value',
     *     // Optional. Optional snapshot read timestamp to trade freshness for performance.
     *     readTime: 'placeholder-value',
     *   });
     *   console.log(res.data);
     *
     *   // Example response
     *   // {
     *   //   "backendType": "my_backendType",
     *   //   "connectionName": "my_connectionName",
     *   //   "customSubjectAlternativeNames": [],
     *   //   "databaseVersion": "my_databaseVersion",
     *   //   "dnsName": "my_dnsName",
     *   //   "dnsNames": [],
     *   //   "ipAddresses": [],
     *   //   "kind": "my_kind",
     *   //   "mdxProtocolSupport": [],
     *   //   "nodeCount": 0,
     *   //   "nodes": [],
     *   //   "pscEnabled": false,
     *   //   "region": "my_region",
     *   //   "serverCaCert": {},
     *   //   "serverCaMode": "my_serverCaMode"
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
      params: Params$Resource$Connect$Get,
      options: StreamMethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Readable>>;
    get(
      params?: Params$Resource$Connect$Get,
      options?: MethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Schema$ConnectSettings>>;
    get(
      params: Params$Resource$Connect$Get,
      options: StreamMethodOptions | BodyResponseCallback<Readable>,
      callback: BodyResponseCallback<Readable>
    ): void;
    get(
      params: Params$Resource$Connect$Get,
      options: MethodOptions | BodyResponseCallback<Schema$ConnectSettings>,
      callback: BodyResponseCallback<Schema$ConnectSettings>
    ): void;
    get(
      params: Params$Resource$Connect$Get,
      callback: BodyResponseCallback<Schema$ConnectSettings>
    ): void;
    get(callback: BodyResponseCallback<Schema$ConnectSettings>): void;
    get(
      paramsOrCallback?:
        | Params$Resource$Connect$Get
        | BodyResponseCallback<Schema$ConnectSettings>
        | BodyResponseCallback<Readable>,
      optionsOrCallback?:
        | MethodOptions
        | StreamMethodOptions
        | BodyResponseCallback<Schema$ConnectSettings>
        | BodyResponseCallback<Readable>,
      callback?:
        | BodyResponseCallback<Schema$ConnectSettings>
        | BodyResponseCallback<Readable>
    ):
      | void
      | Promise<GaxiosResponseWithHTTP2<Schema$ConnectSettings>>
      | Promise<GaxiosResponseWithHTTP2<Readable>> {
      let params = (paramsOrCallback || {}) as Params$Resource$Connect$Get;
      let options = (optionsOrCallback || {}) as MethodOptions;

      if (typeof paramsOrCallback === 'function') {
        callback = paramsOrCallback;
        params = {} as Params$Resource$Connect$Get;
        options = {};
      }

      if (typeof optionsOrCallback === 'function') {
        callback = optionsOrCallback;
        options = {};
      }

      const rootUrl = options.rootUrl || 'https://sqladmin.googleapis.com/';
      const parameters = {
        options: Object.assign(
          {
            url: (
              rootUrl +
              '/sql/v1beta4/projects/{project}/instances/{instance}/connectSettings'
            ).replace(/([^:]\/)\/+/g, '$1'),
            method: 'GET',
            apiVersion: '',
          },
          options
        ),
        params,
        requiredParams: ['project', 'instance'],
        pathParams: ['instance', 'project'],
        context: this.context,
      };
      if (callback) {
        createAPIRequest<Schema$ConnectSettings>(
          parameters,
          callback as BodyResponseCallback<unknown>
        );
      } else {
        return createAPIRequest<Schema$ConnectSettings>(parameters);
      }
    }

    /**
     * Retrieves connect settings about a Cloud SQL instance using the instance DNS name.
     * @example
     * ```js
     * // Before running the sample:
     * // - Enable the API at:
     * //   https://console.developers.google.com/apis/api/sqladmin.googleapis.com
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
     * const sqladmin = google.sqladmin('v1beta4');
     *
     * async function main() {
     *   const auth = new google.auth.GoogleAuth({
     *     // Scopes can be specified either as an array or as a single, space-delimited string.
     *     scopes: [
     *       'https://www.googleapis.com/auth/cloud-platform',
     *       'https://www.googleapis.com/auth/sqlservice.admin',
     *     ],
     *   });
     *
     *   // Acquire an auth client, and bind it to all future calls
     *   const authClient = await auth.getClient();
     *   google.options({auth: authClient});
     *
     *   // Do the magic
     *   const res = await sql.connect.resolve({
     *     // Required. Cloud SQL instance ID. This does not include the project ID.
     *     dnsName: 'placeholder-value',
     *     // Required. The region of the instance.
     *     location: 'placeholder-value',
     *   });
     *   console.log(res.data);
     *
     *   // Example response
     *   // {
     *   //   "backendType": "my_backendType",
     *   //   "connectionName": "my_connectionName",
     *   //   "customSubjectAlternativeNames": [],
     *   //   "databaseVersion": "my_databaseVersion",
     *   //   "dnsName": "my_dnsName",
     *   //   "dnsNames": [],
     *   //   "ipAddresses": [],
     *   //   "kind": "my_kind",
     *   //   "mdxProtocolSupport": [],
     *   //   "nodeCount": 0,
     *   //   "nodes": [],
     *   //   "pscEnabled": false,
     *   //   "region": "my_region",
     *   //   "serverCaCert": {},
     *   //   "serverCaMode": "my_serverCaMode"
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
    resolve(
      params: Params$Resource$Connect$Resolve,
      options: StreamMethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Readable>>;
    resolve(
      params?: Params$Resource$Connect$Resolve,
      options?: MethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Schema$ConnectSettings>>;
    resolve(
      params: Params$Resource$Connect$Resolve,
      options: StreamMethodOptions | BodyResponseCallback<Readable>,
      callback: BodyResponseCallback<Readable>
    ): void;
    resolve(
      params: Params$Resource$Connect$Resolve,
      options: MethodOptions | BodyResponseCallback<Schema$ConnectSettings>,
      callback: BodyResponseCallback<Schema$ConnectSettings>
    ): void;
    resolve(
      params: Params$Resource$Connect$Resolve,
      callback: BodyResponseCallback<Schema$ConnectSettings>
    ): void;
    resolve(callback: BodyResponseCallback<Schema$ConnectSettings>): void;
    resolve(
      paramsOrCallback?:
        | Params$Resource$Connect$Resolve
        | BodyResponseCallback<Schema$ConnectSettings>
        | BodyResponseCallback<Readable>,
      optionsOrCallback?:
        | MethodOptions
        | StreamMethodOptions
        | BodyResponseCallback<Schema$ConnectSettings>
        | BodyResponseCallback<Readable>,
      callback?:
        | BodyResponseCallback<Schema$ConnectSettings>
        | BodyResponseCallback<Readable>
    ):
      | void
      | Promise<GaxiosResponseWithHTTP2<Schema$ConnectSettings>>
      | Promise<GaxiosResponseWithHTTP2<Readable>> {
      let params = (paramsOrCallback || {}) as Params$Resource$Connect$Resolve;
      let options = (optionsOrCallback || {}) as MethodOptions;

      if (typeof paramsOrCallback === 'function') {
        callback = paramsOrCallback;
        params = {} as Params$Resource$Connect$Resolve;
        options = {};
      }

      if (typeof optionsOrCallback === 'function') {
        callback = optionsOrCallback;
        options = {};
      }

      const rootUrl = options.rootUrl || 'https://sqladmin.googleapis.com/';
      const parameters = {
        options: Object.assign(
          {
            url: (
              rootUrl +
              '/sql/v1beta4/locations/{location}/dns/{dnsName}:resolveConnectSettings'
            ).replace(/([^:]\/)\/+/g, '$1'),
            method: 'GET',
            apiVersion: '',
          },
          options
        ),
        params,
        requiredParams: ['location', 'dnsName'],
        pathParams: ['dnsName', 'location'],
        context: this.context,
      };
      if (callback) {
        createAPIRequest<Schema$ConnectSettings>(
          parameters,
          callback as BodyResponseCallback<unknown>
        );
      } else {
        return createAPIRequest<Schema$ConnectSettings>(parameters);
      }
    }
  }

  export interface Params$Resource$Connect$Generateephemeralcert extends StandardParameters {
    /**
     * Cloud SQL instance ID. This does not include the project ID.
     */
    instance?: string;
    /**
     * Project ID of the project that contains the instance.
     */
    project?: string;

    /**
     * Request body metadata
     */
    requestBody?: Schema$GenerateEphemeralCertRequest;
  }
  export interface Params$Resource$Connect$Get extends StandardParameters {
    /**
     * Cloud SQL instance ID. This does not include the project ID.
     */
    instance?: string;
    /**
     * Project ID of the project that contains the instance.
     */
    project?: string;
    /**
     * Optional. Optional snapshot read timestamp to trade freshness for performance.
     */
    readTime?: string;
  }
  export interface Params$Resource$Connect$Resolve extends StandardParameters {
    /**
     * Required. Cloud SQL instance ID. This does not include the project ID.
     */
    dnsName?: string;
    /**
     * Required. The region of the instance.
     */
    location?: string;
  }

  export class Resource$Customermanagedcertificates {
    context: APIRequestContext;
    constructor(context: APIRequestContext) {
      this.context = context;
    }

    /**
     * Delete customer managed certificate bundle for an existing Cloud SQL instance.
     * @example
     * ```js
     * // Before running the sample:
     * // - Enable the API at:
     * //   https://console.developers.google.com/apis/api/sqladmin.googleapis.com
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
     * const sqladmin = google.sqladmin('v1beta4');
     *
     * async function main() {
     *   const auth = new google.auth.GoogleAuth({
     *     // Scopes can be specified either as an array or as a single, space-delimited string.
     *     scopes: [
     *       'https://www.googleapis.com/auth/cloud-platform',
     *       'https://www.googleapis.com/auth/sqlservice.admin',
     *     ],
     *   });
     *
     *   // Acquire an auth client, and bind it to all future calls
     *   const authClient = await auth.getClient();
     *   google.options({auth: authClient});
     *
     *   // Do the magic
     *   const res = await sql.customerManagedCertificates.delete({
     *     // Required. Name tag of the customer managed certificate bundle to delete. It must be alphanumeric and have a maximum length of 10 characters.
     *     certificateBundle: 'placeholder-value',
     *     // Required. Cloud SQL instance ID. This does not include the project ID.
     *     instance: 'placeholder-value',
     *     // Required. Project ID of the project that contains the instance.
     *     project: 'placeholder-value',
     *   });
     *   console.log(res.data);
     *
     *   // Example response
     *   // {
     *   //   "acquireSsrsLeaseContext": {},
     *   //   "apiWarning": {},
     *   //   "backupContext": {},
     *   //   "endTime": "my_endTime",
     *   //   "error": {},
     *   //   "exportContext": {},
     *   //   "importContext": {},
     *   //   "insertTime": "my_insertTime",
     *   //   "kind": "my_kind",
     *   //   "name": "my_name",
     *   //   "operationType": "my_operationType",
     *   //   "preCheckMajorVersionUpgradeContext": {},
     *   //   "selfLink": "my_selfLink",
     *   //   "startTime": "my_startTime",
     *   //   "startWorkloadCaptureContext": {},
     *   //   "startWorkloadReplayContext": {},
     *   //   "status": "my_status",
     *   //   "stopWorkloadCaptureContext": {},
     *   //   "stopWorkloadReplayContext": {},
     *   //   "subOperationType": {},
     *   //   "targetId": "my_targetId",
     *   //   "targetLink": "my_targetLink",
     *   //   "targetProject": "my_targetProject",
     *   //   "user": "my_user"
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
    delete(
      params: Params$Resource$Customermanagedcertificates$Delete,
      options: StreamMethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Readable>>;
    delete(
      params?: Params$Resource$Customermanagedcertificates$Delete,
      options?: MethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Schema$Operation>>;
    delete(
      params: Params$Resource$Customermanagedcertificates$Delete,
      options: StreamMethodOptions | BodyResponseCallback<Readable>,
      callback: BodyResponseCallback<Readable>
    ): void;
    delete(
      params: Params$Resource$Customermanagedcertificates$Delete,
      options: MethodOptions | BodyResponseCallback<Schema$Operation>,
      callback: BodyResponseCallback<Schema$Operation>
    ): void;
    delete(
      params: Params$Resource$Customermanagedcertificates$Delete,
      callback: BodyResponseCallback<Schema$Operation>
    ): void;
    delete(callback: BodyResponseCallback<Schema$Operation>): void;
    delete(
      paramsOrCallback?:
        | Params$Resource$Customermanagedcertificates$Delete
        | BodyResponseCallback<Schema$Operation>
        | BodyResponseCallback<Readable>,
      optionsOrCallback?:
        | MethodOptions
        | StreamMethodOptions
        | BodyResponseCallback<Schema$Operation>
        | BodyResponseCallback<Readable>,
      callback?:
        BodyResponseCallback<Schema$Operation> | BodyResponseCallback<Readable>
    ):
      | void
      | Promise<GaxiosResponseWithHTTP2<Schema$Operation>>
      | Promise<GaxiosResponseWithHTTP2<Readable>> {
      let params = (paramsOrCallback ||
        {}) as Params$Resource$Customermanagedcertificates$Delete;
      let options = (optionsOrCallback || {}) as MethodOptions;

      if (typeof paramsOrCallback === 'function') {
        callback = paramsOrCallback;
        params = {} as Params$Resource$Customermanagedcertificates$Delete;
        options = {};
      }

      if (typeof optionsOrCallback === 'function') {
        callback = optionsOrCallback;
        options = {};
      }

      const rootUrl = options.rootUrl || 'https://sqladmin.googleapis.com/';
      const parameters = {
        options: Object.assign(
          {
            url: (
              rootUrl +
              '/sql/v1beta4/projects/{project}/instances/{instance}/customerManagedCertificates/{certificateBundle}'
            ).replace(/([^:]\/)\/+/g, '$1'),
            method: 'DELETE',
            apiVersion: '',
          },
          options
        ),
        params,
        requiredParams: ['project', 'instance', 'certificateBundle'],
        pathParams: ['certificateBundle', 'instance', 'project'],
        context: this.context,
      };
      if (callback) {
        createAPIRequest<Schema$Operation>(
          parameters,
          callback as BodyResponseCallback<unknown>
        );
      } else {
        return createAPIRequest<Schema$Operation>(parameters);
      }
    }

    /**
     * List all customer managed certificate bundles for an existing Cloud SQL instance.
     * @example
     * ```js
     * // Before running the sample:
     * // - Enable the API at:
     * //   https://console.developers.google.com/apis/api/sqladmin.googleapis.com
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
     * const sqladmin = google.sqladmin('v1beta4');
     *
     * async function main() {
     *   const auth = new google.auth.GoogleAuth({
     *     // Scopes can be specified either as an array or as a single, space-delimited string.
     *     scopes: [
     *       'https://www.googleapis.com/auth/cloud-platform',
     *       'https://www.googleapis.com/auth/sqlservice.admin',
     *     ],
     *   });
     *
     *   // Acquire an auth client, and bind it to all future calls
     *   const authClient = await auth.getClient();
     *   google.options({auth: authClient});
     *
     *   // Do the magic
     *   const res = await sql.customerManagedCertificates.list({
     *     // Required. Cloud SQL instance ID. This does not include the project ID.
     *     instance: 'placeholder-value',
     *     // Required. Project ID of the project that contains the instance.
     *     project: 'placeholder-value',
     *   });
     *   console.log(res.data);
     *
     *   // Example response
     *   // {
     *   //   "customerManagedCertificates": []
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
      params: Params$Resource$Customermanagedcertificates$List,
      options: StreamMethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Readable>>;
    list(
      params?: Params$Resource$Customermanagedcertificates$List,
      options?: MethodOptions
    ): Promise<
      GaxiosResponseWithHTTP2<Schema$ListCustomerManagedCertificatesResponse>
    >;
    list(
      params: Params$Resource$Customermanagedcertificates$List,
      options: StreamMethodOptions | BodyResponseCallback<Readable>,
      callback: BodyResponseCallback<Readable>
    ): void;
    list(
      params: Params$Resource$Customermanagedcertificates$List,
      options:
        | MethodOptions
        | BodyResponseCallback<Schema$ListCustomerManagedCertificatesResponse>,
      callback: BodyResponseCallback<Schema$ListCustomerManagedCertificatesResponse>
    ): void;
    list(
      params: Params$Resource$Customermanagedcertificates$List,
      callback: BodyResponseCallback<Schema$ListCustomerManagedCertificatesResponse>
    ): void;
    list(
      callback: BodyResponseCallback<Schema$ListCustomerManagedCertificatesResponse>
    ): void;
    list(
      paramsOrCallback?:
        | Params$Resource$Customermanagedcertificates$List
        | BodyResponseCallback<Schema$ListCustomerManagedCertificatesResponse>
        | BodyResponseCallback<Readable>,
      optionsOrCallback?:
        | MethodOptions
        | StreamMethodOptions
        | BodyResponseCallback<Schema$ListCustomerManagedCertificatesResponse>
        | BodyResponseCallback<Readable>,
      callback?:
        | BodyResponseCallback<Schema$ListCustomerManagedCertificatesResponse>
        | BodyResponseCallback<Readable>
    ):
      | void
      | Promise<
          GaxiosResponseWithHTTP2<Schema$ListCustomerManagedCertificatesResponse>
        >
      | Promise<GaxiosResponseWithHTTP2<Readable>> {
      let params = (paramsOrCallback ||
        {}) as Params$Resource$Customermanagedcertificates$List;
      let options = (optionsOrCallback || {}) as MethodOptions;

      if (typeof paramsOrCallback === 'function') {
        callback = paramsOrCallback;
        params = {} as Params$Resource$Customermanagedcertificates$List;
        options = {};
      }

      if (typeof optionsOrCallback === 'function') {
        callback = optionsOrCallback;
        options = {};
      }

      const rootUrl = options.rootUrl || 'https://sqladmin.googleapis.com/';
      const parameters = {
        options: Object.assign(
          {
            url: (
              rootUrl +
              '/sql/v1beta4/projects/{project}/instances/{instance}/customerManagedCertificates'
            ).replace(/([^:]\/)\/+/g, '$1'),
            method: 'GET',
            apiVersion: '',
          },
          options
        ),
        params,
        requiredParams: ['project', 'instance'],
        pathParams: ['instance', 'project'],
        context: this.context,
      };
      if (callback) {
        createAPIRequest<Schema$ListCustomerManagedCertificatesResponse>(
          parameters,
          callback as BodyResponseCallback<unknown>
        );
      } else {
        return createAPIRequest<Schema$ListCustomerManagedCertificatesResponse>(
          parameters
        );
      }
    }

    /**
     * Upload and update customer managed certificate bundle for an existing Cloud SQL instance.
     * @example
     * ```js
     * // Before running the sample:
     * // - Enable the API at:
     * //   https://console.developers.google.com/apis/api/sqladmin.googleapis.com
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
     * const sqladmin = google.sqladmin('v1beta4');
     *
     * async function main() {
     *   const auth = new google.auth.GoogleAuth({
     *     // Scopes can be specified either as an array or as a single, space-delimited string.
     *     scopes: [
     *       'https://www.googleapis.com/auth/cloud-platform',
     *       'https://www.googleapis.com/auth/sqlservice.admin',
     *     ],
     *   });
     *
     *   // Acquire an auth client, and bind it to all future calls
     *   const authClient = await auth.getClient();
     *   google.options({auth: authClient});
     *
     *   // Do the magic
     *   const res = await sql.customerManagedCertificates.update({
     *     // Required. Name tag of the customer managed certificate bundle to update. It must be alphanumeric and have a maximum length of 10 characters.
     *     certificateBundle: 'placeholder-value',
     *     // Required. Cloud SQL instance ID. This does not include the project ID.
     *     instance: 'placeholder-value',
     *     // Required. Project ID of the project that contains the instance.
     *     project: 'placeholder-value',
     *
     *     // Request body metadata
     *     requestBody: {
     *       // request body parameters
     *       // {
     *       //   "allowMissing": false,
     *       //   "customerManagedCertificateConfig": {},
     *       //   "updateMask": "my_updateMask"
     *       // }
     *     },
     *   });
     *   console.log(res.data);
     *
     *   // Example response
     *   // {
     *   //   "acquireSsrsLeaseContext": {},
     *   //   "apiWarning": {},
     *   //   "backupContext": {},
     *   //   "endTime": "my_endTime",
     *   //   "error": {},
     *   //   "exportContext": {},
     *   //   "importContext": {},
     *   //   "insertTime": "my_insertTime",
     *   //   "kind": "my_kind",
     *   //   "name": "my_name",
     *   //   "operationType": "my_operationType",
     *   //   "preCheckMajorVersionUpgradeContext": {},
     *   //   "selfLink": "my_selfLink",
     *   //   "startTime": "my_startTime",
     *   //   "startWorkloadCaptureContext": {},
     *   //   "startWorkloadReplayContext": {},
     *   //   "status": "my_status",
     *   //   "stopWorkloadCaptureContext": {},
     *   //   "stopWorkloadReplayContext": {},
     *   //   "subOperationType": {},
     *   //   "targetId": "my_targetId",
     *   //   "targetLink": "my_targetLink",
     *   //   "targetProject": "my_targetProject",
     *   //   "user": "my_user"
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
      params: Params$Resource$Customermanagedcertificates$Update,
      options: StreamMethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Readable>>;
    update(
      params?: Params$Resource$Customermanagedcertificates$Update,
      options?: MethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Schema$Operation>>;
    update(
      params: Params$Resource$Customermanagedcertificates$Update,
      options: StreamMethodOptions | BodyResponseCallback<Readable>,
      callback: BodyResponseCallback<Readable>
    ): void;
    update(
      params: Params$Resource$Customermanagedcertificates$Update,
      options: MethodOptions | BodyResponseCallback<Schema$Operation>,
      callback: BodyResponseCallback<Schema$Operation>
    ): void;
    update(
      params: Params$Resource$Customermanagedcertificates$Update,
      callback: BodyResponseCallback<Schema$Operation>
    ): void;
    update(callback: BodyResponseCallback<Schema$Operation>): void;
    update(
      paramsOrCallback?:
        | Params$Resource$Customermanagedcertificates$Update
        | BodyResponseCallback<Schema$Operation>
        | BodyResponseCallback<Readable>,
      optionsOrCallback?:
        | MethodOptions
        | StreamMethodOptions
        | BodyResponseCallback<Schema$Operation>
        | BodyResponseCallback<Readable>,
      callback?:
        BodyResponseCallback<Schema$Operation> | BodyResponseCallback<Readable>
    ):
      | void
      | Promise<GaxiosResponseWithHTTP2<Schema$Operation>>
      | Promise<GaxiosResponseWithHTTP2<Readable>> {
      let params = (paramsOrCallback ||
        {}) as Params$Resource$Customermanagedcertificates$Update;
      let options = (optionsOrCallback || {}) as MethodOptions;

      if (typeof paramsOrCallback === 'function') {
        callback = paramsOrCallback;
        params = {} as Params$Resource$Customermanagedcertificates$Update;
        options = {};
      }

      if (typeof optionsOrCallback === 'function') {
        callback = optionsOrCallback;
        options = {};
      }

      const rootUrl = options.rootUrl || 'https://sqladmin.googleapis.com/';
      const parameters = {
        options: Object.assign(
          {
            url: (
              rootUrl +
              '/sql/v1beta4/projects/{project}/instances/{instance}/customerManagedCertificates/{certificateBundle}'
            ).replace(/([^:]\/)\/+/g, '$1'),
            method: 'PATCH',
            apiVersion: '',
          },
          options
        ),
        params,
        requiredParams: ['project', 'instance', 'certificateBundle'],
        pathParams: ['certificateBundle', 'instance', 'project'],
        context: this.context,
      };
      if (callback) {
        createAPIRequest<Schema$Operation>(
          parameters,
          callback as BodyResponseCallback<unknown>
        );
      } else {
        return createAPIRequest<Schema$Operation>(parameters);
      }
    }
  }

  export interface Params$Resource$Customermanagedcertificates$Delete extends StandardParameters {
    /**
     * Required. Name tag of the customer managed certificate bundle to delete. It must be alphanumeric and have a maximum length of 10 characters.
     */
    certificateBundle?: string;
    /**
     * Required. Cloud SQL instance ID. This does not include the project ID.
     */
    instance?: string;
    /**
     * Required. Project ID of the project that contains the instance.
     */
    project?: string;
  }
  export interface Params$Resource$Customermanagedcertificates$List extends StandardParameters {
    /**
     * Required. Cloud SQL instance ID. This does not include the project ID.
     */
    instance?: string;
    /**
     * Required. Project ID of the project that contains the instance.
     */
    project?: string;
  }
  export interface Params$Resource$Customermanagedcertificates$Update extends StandardParameters {
    /**
     * Required. Name tag of the customer managed certificate bundle to update. It must be alphanumeric and have a maximum length of 10 characters.
     */
    certificateBundle?: string;
    /**
     * Required. Cloud SQL instance ID. This does not include the project ID.
     */
    instance?: string;
    /**
     * Required. Project ID of the project that contains the instance.
     */
    project?: string;

    /**
     * Request body metadata
     */
    requestBody?: Schema$UpdateCustomerManagedCertificateRequest;
  }

  export class Resource$Databases {
    context: APIRequestContext;
    constructor(context: APIRequestContext) {
      this.context = context;
    }

    /**
     * Deletes a database from a Cloud SQL instance.
     * @example
     * ```js
     * // Before running the sample:
     * // - Enable the API at:
     * //   https://console.developers.google.com/apis/api/sqladmin.googleapis.com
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
     * const sqladmin = google.sqladmin('v1beta4');
     *
     * async function main() {
     *   const auth = new google.auth.GoogleAuth({
     *     // Scopes can be specified either as an array or as a single, space-delimited string.
     *     scopes: [
     *       'https://www.googleapis.com/auth/cloud-platform',
     *       'https://www.googleapis.com/auth/sqlservice.admin',
     *     ],
     *   });
     *
     *   // Acquire an auth client, and bind it to all future calls
     *   const authClient = await auth.getClient();
     *   google.options({auth: authClient});
     *
     *   // Do the magic
     *   const res = await sql.databases.delete({
     *     // Name of the database to be deleted in the instance.
     *     database: 'placeholder-value',
     *     // Database instance ID. This does not include the project ID.
     *     instance: 'placeholder-value',
     *     // Optional. Region of the Cloud SQL instance.
     *     location: 'placeholder-value',
     *     // Project ID of the project that contains the instance.
     *     project: 'placeholder-value',
     *   });
     *   console.log(res.data);
     *
     *   // Example response
     *   // {
     *   //   "acquireSsrsLeaseContext": {},
     *   //   "apiWarning": {},
     *   //   "backupContext": {},
     *   //   "endTime": "my_endTime",
     *   //   "error": {},
     *   //   "exportContext": {},
     *   //   "importContext": {},
     *   //   "insertTime": "my_insertTime",
     *   //   "kind": "my_kind",
     *   //   "name": "my_name",
     *   //   "operationType": "my_operationType",
     *   //   "preCheckMajorVersionUpgradeContext": {},
     *   //   "selfLink": "my_selfLink",
     *   //   "startTime": "my_startTime",
     *   //   "startWorkloadCaptureContext": {},
     *   //   "startWorkloadReplayContext": {},
     *   //   "status": "my_status",
     *   //   "stopWorkloadCaptureContext": {},
     *   //   "stopWorkloadReplayContext": {},
     *   //   "subOperationType": {},
     *   //   "targetId": "my_targetId",
     *   //   "targetLink": "my_targetLink",
     *   //   "targetProject": "my_targetProject",
     *   //   "user": "my_user"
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
    delete(
      params: Params$Resource$Databases$Delete,
      options: StreamMethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Readable>>;
    delete(
      params?: Params$Resource$Databases$Delete,
      options?: MethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Schema$Operation>>;
    delete(
      params: Params$Resource$Databases$Delete,
      options: StreamMethodOptions | BodyResponseCallback<Readable>,
      callback: BodyResponseCallback<Readable>
    ): void;
    delete(
      params: Params$Resource$Databases$Delete,
      options: MethodOptions | BodyResponseCallback<Schema$Operation>,
      callback: BodyResponseCallback<Schema$Operation>
    ): void;
    delete(
      params: Params$Resource$Databases$Delete,
      callback: BodyResponseCallback<Schema$Operation>
    ): void;
    delete(callback: BodyResponseCallback<Schema$Operation>): void;
    delete(
      paramsOrCallback?:
        | Params$Resource$Databases$Delete
        | BodyResponseCallback<Schema$Operation>
        | BodyResponseCallback<Readable>,
      optionsOrCallback?:
        | MethodOptions
        | StreamMethodOptions
        | BodyResponseCallback<Schema$Operation>
        | BodyResponseCallback<Readable>,
      callback?:
        BodyResponseCallback<Schema$Operation> | BodyResponseCallback<Readable>
    ):
      | void
      | Promise<GaxiosResponseWithHTTP2<Schema$Operation>>
      | Promise<GaxiosResponseWithHTTP2<Readable>> {
      let params = (paramsOrCallback || {}) as Params$Resource$Databases$Delete;
      let options = (optionsOrCallback || {}) as MethodOptions;

      if (typeof paramsOrCallback === 'function') {
        callback = paramsOrCallback;
        params = {} as Params$Resource$Databases$Delete;
        options = {};
      }

      if (typeof optionsOrCallback === 'function') {
        callback = optionsOrCallback;
        options = {};
      }

      const rootUrl = options.rootUrl || 'https://sqladmin.googleapis.com/';
      const parameters = {
        options: Object.assign(
          {
            url: (
              rootUrl +
              '/sql/v1beta4/projects/{project}/instances/{instance}/databases/{database}'
            ).replace(/([^:]\/)\/+/g, '$1'),
            method: 'DELETE',
            apiVersion: '',
          },
          options
        ),
        params,
        requiredParams: ['project', 'instance', 'database'],
        pathParams: ['database', 'instance', 'project'],
        context: this.context,
      };
      if (callback) {
        createAPIRequest<Schema$Operation>(
          parameters,
          callback as BodyResponseCallback<unknown>
        );
      } else {
        return createAPIRequest<Schema$Operation>(parameters);
      }
    }

    /**
     * Retrieves a resource containing information about a database inside a Cloud SQL instance.
     * @example
     * ```js
     * // Before running the sample:
     * // - Enable the API at:
     * //   https://console.developers.google.com/apis/api/sqladmin.googleapis.com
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
     * const sqladmin = google.sqladmin('v1beta4');
     *
     * async function main() {
     *   const auth = new google.auth.GoogleAuth({
     *     // Scopes can be specified either as an array or as a single, space-delimited string.
     *     scopes: [
     *       'https://www.googleapis.com/auth/cloud-platform',
     *       'https://www.googleapis.com/auth/sqlservice.admin',
     *     ],
     *   });
     *
     *   // Acquire an auth client, and bind it to all future calls
     *   const authClient = await auth.getClient();
     *   google.options({auth: authClient});
     *
     *   // Do the magic
     *   const res = await sql.databases.get({
     *     // Name of the database in the instance.
     *     database: 'placeholder-value',
     *     // Database instance ID. This does not include the project ID.
     *     instance: 'placeholder-value',
     *     // Optional. Region of the Cloud SQL instance.
     *     location: 'placeholder-value',
     *     // Project ID of the project that contains the instance.
     *     project: 'placeholder-value',
     *   });
     *   console.log(res.data);
     *
     *   // Example response
     *   // {
     *   //   "charset": "my_charset",
     *   //   "collation": "my_collation",
     *   //   "etag": "my_etag",
     *   //   "instance": "my_instance",
     *   //   "kind": "my_kind",
     *   //   "name": "my_name",
     *   //   "project": "my_project",
     *   //   "selfLink": "my_selfLink",
     *   //   "sqlserverDatabaseDetails": {}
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
      params: Params$Resource$Databases$Get,
      options: StreamMethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Readable>>;
    get(
      params?: Params$Resource$Databases$Get,
      options?: MethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Schema$Database>>;
    get(
      params: Params$Resource$Databases$Get,
      options: StreamMethodOptions | BodyResponseCallback<Readable>,
      callback: BodyResponseCallback<Readable>
    ): void;
    get(
      params: Params$Resource$Databases$Get,
      options: MethodOptions | BodyResponseCallback<Schema$Database>,
      callback: BodyResponseCallback<Schema$Database>
    ): void;
    get(
      params: Params$Resource$Databases$Get,
      callback: BodyResponseCallback<Schema$Database>
    ): void;
    get(callback: BodyResponseCallback<Schema$Database>): void;
    get(
      paramsOrCallback?:
        | Params$Resource$Databases$Get
        | BodyResponseCallback<Schema$Database>
        | BodyResponseCallback<Readable>,
      optionsOrCallback?:
        | MethodOptions
        | StreamMethodOptions
        | BodyResponseCallback<Schema$Database>
        | BodyResponseCallback<Readable>,
      callback?:
        BodyResponseCallback<Schema$Database> | BodyResponseCallback<Readable>
    ):
      | void
      | Promise<GaxiosResponseWithHTTP2<Schema$Database>>
      | Promise<GaxiosResponseWithHTTP2<Readable>> {
      let params = (paramsOrCallback || {}) as Params$Resource$Databases$Get;
      let options = (optionsOrCallback || {}) as MethodOptions;

      if (typeof paramsOrCallback === 'function') {
        callback = paramsOrCallback;
        params = {} as Params$Resource$Databases$Get;
        options = {};
      }

      if (typeof optionsOrCallback === 'function') {
        callback = optionsOrCallback;
        options = {};
      }

      const rootUrl = options.rootUrl || 'https://sqladmin.googleapis.com/';
      const parameters = {
        options: Object.assign(
          {
            url: (
              rootUrl +
              '/sql/v1beta4/projects/{project}/instances/{instance}/databases/{database}'
            ).replace(/([^:]\/)\/+/g, '$1'),
            method: 'GET',
            apiVersion: '',
          },
          options
        ),
        params,
        requiredParams: ['project', 'instance', 'database'],
        pathParams: ['database', 'instance', 'project'],
        context: this.context,
      };
      if (callback) {
        createAPIRequest<Schema$Database>(
          parameters,
          callback as BodyResponseCallback<unknown>
        );
      } else {
        return createAPIRequest<Schema$Database>(parameters);
      }
    }

    /**
     * Inserts a resource containing information about a database inside a Cloud SQL instance. **Note:** You can't modify the default character set and collation.
     * @example
     * ```js
     * // Before running the sample:
     * // - Enable the API at:
     * //   https://console.developers.google.com/apis/api/sqladmin.googleapis.com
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
     * const sqladmin = google.sqladmin('v1beta4');
     *
     * async function main() {
     *   const auth = new google.auth.GoogleAuth({
     *     // Scopes can be specified either as an array or as a single, space-delimited string.
     *     scopes: [
     *       'https://www.googleapis.com/auth/cloud-platform',
     *       'https://www.googleapis.com/auth/sqlservice.admin',
     *     ],
     *   });
     *
     *   // Acquire an auth client, and bind it to all future calls
     *   const authClient = await auth.getClient();
     *   google.options({auth: authClient});
     *
     *   // Do the magic
     *   const res = await sql.databases.insert({
     *     // Database instance ID. This does not include the project ID.
     *     instance: 'placeholder-value',
     *     // Optional. Region of the Cloud SQL instance.
     *     location: 'placeholder-value',
     *     // Project ID of the project that contains the instance.
     *     project: 'placeholder-value',
     *
     *     // Request body metadata
     *     requestBody: {
     *       // request body parameters
     *       // {
     *       //   "charset": "my_charset",
     *       //   "collation": "my_collation",
     *       //   "etag": "my_etag",
     *       //   "instance": "my_instance",
     *       //   "kind": "my_kind",
     *       //   "name": "my_name",
     *       //   "project": "my_project",
     *       //   "selfLink": "my_selfLink",
     *       //   "sqlserverDatabaseDetails": {}
     *       // }
     *     },
     *   });
     *   console.log(res.data);
     *
     *   // Example response
     *   // {
     *   //   "acquireSsrsLeaseContext": {},
     *   //   "apiWarning": {},
     *   //   "backupContext": {},
     *   //   "endTime": "my_endTime",
     *   //   "error": {},
     *   //   "exportContext": {},
     *   //   "importContext": {},
     *   //   "insertTime": "my_insertTime",
     *   //   "kind": "my_kind",
     *   //   "name": "my_name",
     *   //   "operationType": "my_operationType",
     *   //   "preCheckMajorVersionUpgradeContext": {},
     *   //   "selfLink": "my_selfLink",
     *   //   "startTime": "my_startTime",
     *   //   "startWorkloadCaptureContext": {},
     *   //   "startWorkloadReplayContext": {},
     *   //   "status": "my_status",
     *   //   "stopWorkloadCaptureContext": {},
     *   //   "stopWorkloadReplayContext": {},
     *   //   "subOperationType": {},
     *   //   "targetId": "my_targetId",
     *   //   "targetLink": "my_targetLink",
     *   //   "targetProject": "my_targetProject",
     *   //   "user": "my_user"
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
      params: Params$Resource$Databases$Insert,
      options: StreamMethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Readable>>;
    insert(
      params?: Params$Resource$Databases$Insert,
      options?: MethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Schema$Operation>>;
    insert(
      params: Params$Resource$Databases$Insert,
      options: StreamMethodOptions | BodyResponseCallback<Readable>,
      callback: BodyResponseCallback<Readable>
    ): void;
    insert(
      params: Params$Resource$Databases$Insert,
      options: MethodOptions | BodyResponseCallback<Schema$Operation>,
      callback: BodyResponseCallback<Schema$Operation>
    ): void;
    insert(
      params: Params$Resource$Databases$Insert,
      callback: BodyResponseCallback<Schema$Operation>
    ): void;
    insert(callback: BodyResponseCallback<Schema$Operation>): void;
    insert(
      paramsOrCallback?:
        | Params$Resource$Databases$Insert
        | BodyResponseCallback<Schema$Operation>
        | BodyResponseCallback<Readable>,
      optionsOrCallback?:
        | MethodOptions
        | StreamMethodOptions
        | BodyResponseCallback<Schema$Operation>
        | BodyResponseCallback<Readable>,
      callback?:
        BodyResponseCallback<Schema$Operation> | BodyResponseCallback<Readable>
    ):
      | void
      | Promise<GaxiosResponseWithHTTP2<Schema$Operation>>
      | Promise<GaxiosResponseWithHTTP2<Readable>> {
      let params = (paramsOrCallback || {}) as Params$Resource$Databases$Insert;
      let options = (optionsOrCallback || {}) as MethodOptions;

      if (typeof paramsOrCallback === 'function') {
        callback = paramsOrCallback;
        params = {} as Params$Resource$Databases$Insert;
        options = {};
      }

      if (typeof optionsOrCallback === 'function') {
        callback = optionsOrCallback;
        options = {};
      }

      const rootUrl = options.rootUrl || 'https://sqladmin.googleapis.com/';
      const parameters = {
        options: Object.assign(
          {
            url: (
              rootUrl +
              '/sql/v1beta4/projects/{project}/instances/{instance}/databases'
            ).replace(/([^:]\/)\/+/g, '$1'),
            method: 'POST',
            apiVersion: '',
          },
          options
        ),
        params,
        requiredParams: ['project', 'instance'],
        pathParams: ['instance', 'project'],
        context: this.context,
      };
      if (callback) {
        createAPIRequest<Schema$Operation>(
          parameters,
          callback as BodyResponseCallback<unknown>
        );
      } else {
        return createAPIRequest<Schema$Operation>(parameters);
      }
    }

    /**
     * Lists databases in the specified Cloud SQL instance.
     * @example
     * ```js
     * // Before running the sample:
     * // - Enable the API at:
     * //   https://console.developers.google.com/apis/api/sqladmin.googleapis.com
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
     * const sqladmin = google.sqladmin('v1beta4');
     *
     * async function main() {
     *   const auth = new google.auth.GoogleAuth({
     *     // Scopes can be specified either as an array or as a single, space-delimited string.
     *     scopes: [
     *       'https://www.googleapis.com/auth/cloud-platform',
     *       'https://www.googleapis.com/auth/sqlservice.admin',
     *     ],
     *   });
     *
     *   // Acquire an auth client, and bind it to all future calls
     *   const authClient = await auth.getClient();
     *   google.options({auth: authClient});
     *
     *   // Do the magic
     *   const res = await sql.databases.list({
     *     // Cloud SQL instance ID. This does not include the project ID.
     *     instance: 'placeholder-value',
     *     // Optional. Region of the Cloud SQL instance.
     *     location: 'placeholder-value',
     *     // Project ID of the project that contains the instance.
     *     project: 'placeholder-value',
     *   });
     *   console.log(res.data);
     *
     *   // Example response
     *   // {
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
      params: Params$Resource$Databases$List,
      options: StreamMethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Readable>>;
    list(
      params?: Params$Resource$Databases$List,
      options?: MethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Schema$DatabasesListResponse>>;
    list(
      params: Params$Resource$Databases$List,
      options: StreamMethodOptions | BodyResponseCallback<Readable>,
      callback: BodyResponseCallback<Readable>
    ): void;
    list(
      params: Params$Resource$Databases$List,
      options:
        MethodOptions | BodyResponseCallback<Schema$DatabasesListResponse>,
      callback: BodyResponseCallback<Schema$DatabasesListResponse>
    ): void;
    list(
      params: Params$Resource$Databases$List,
      callback: BodyResponseCallback<Schema$DatabasesListResponse>
    ): void;
    list(callback: BodyResponseCallback<Schema$DatabasesListResponse>): void;
    list(
      paramsOrCallback?:
        | Params$Resource$Databases$List
        | BodyResponseCallback<Schema$DatabasesListResponse>
        | BodyResponseCallback<Readable>,
      optionsOrCallback?:
        | MethodOptions
        | StreamMethodOptions
        | BodyResponseCallback<Schema$DatabasesListResponse>
        | BodyResponseCallback<Readable>,
      callback?:
        | BodyResponseCallback<Schema$DatabasesListResponse>
        | BodyResponseCallback<Readable>
    ):
      | void
      | Promise<GaxiosResponseWithHTTP2<Schema$DatabasesListResponse>>
      | Promise<GaxiosResponseWithHTTP2<Readable>> {
      let params = (paramsOrCallback || {}) as Params$Resource$Databases$List;
      let options = (optionsOrCallback || {}) as MethodOptions;

      if (typeof paramsOrCallback === 'function') {
        callback = paramsOrCallback;
        params = {} as Params$Resource$Databases$List;
        options = {};
      }

      if (typeof optionsOrCallback === 'function') {
        callback = optionsOrCallback;
        options = {};
      }

      const rootUrl = options.rootUrl || 'https://sqladmin.googleapis.com/';
      const parameters = {
        options: Object.assign(
          {
            url: (
              rootUrl +
              '/sql/v1beta4/projects/{project}/instances/{instance}/databases'
            ).replace(/([^:]\/)\/+/g, '$1'),
            method: 'GET',
            apiVersion: '',
          },
          options
        ),
        params,
        requiredParams: ['project', 'instance'],
        pathParams: ['instance', 'project'],
        context: this.context,
      };
      if (callback) {
        createAPIRequest<Schema$DatabasesListResponse>(
          parameters,
          callback as BodyResponseCallback<unknown>
        );
      } else {
        return createAPIRequest<Schema$DatabasesListResponse>(parameters);
      }
    }

    /**
     * Partially updates a resource containing information about a database inside a Cloud SQL instance. This method supports patch semantics.
     * @example
     * ```js
     * // Before running the sample:
     * // - Enable the API at:
     * //   https://console.developers.google.com/apis/api/sqladmin.googleapis.com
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
     * const sqladmin = google.sqladmin('v1beta4');
     *
     * async function main() {
     *   const auth = new google.auth.GoogleAuth({
     *     // Scopes can be specified either as an array or as a single, space-delimited string.
     *     scopes: [
     *       'https://www.googleapis.com/auth/cloud-platform',
     *       'https://www.googleapis.com/auth/sqlservice.admin',
     *     ],
     *   });
     *
     *   // Acquire an auth client, and bind it to all future calls
     *   const authClient = await auth.getClient();
     *   google.options({auth: authClient});
     *
     *   // Do the magic
     *   const res = await sql.databases.patch({
     *     // Name of the database to be updated in the instance.
     *     database: 'placeholder-value',
     *     // Database instance ID. This does not include the project ID.
     *     instance: 'placeholder-value',
     *     // Optional. Region of the Cloud SQL instance.
     *     location: 'placeholder-value',
     *     // Project ID of the project that contains the instance.
     *     project: 'placeholder-value',
     *
     *     // Request body metadata
     *     requestBody: {
     *       // request body parameters
     *       // {
     *       //   "charset": "my_charset",
     *       //   "collation": "my_collation",
     *       //   "etag": "my_etag",
     *       //   "instance": "my_instance",
     *       //   "kind": "my_kind",
     *       //   "name": "my_name",
     *       //   "project": "my_project",
     *       //   "selfLink": "my_selfLink",
     *       //   "sqlserverDatabaseDetails": {}
     *       // }
     *     },
     *   });
     *   console.log(res.data);
     *
     *   // Example response
     *   // {
     *   //   "acquireSsrsLeaseContext": {},
     *   //   "apiWarning": {},
     *   //   "backupContext": {},
     *   //   "endTime": "my_endTime",
     *   //   "error": {},
     *   //   "exportContext": {},
     *   //   "importContext": {},
     *   //   "insertTime": "my_insertTime",
     *   //   "kind": "my_kind",
     *   //   "name": "my_name",
     *   //   "operationType": "my_operationType",
     *   //   "preCheckMajorVersionUpgradeContext": {},
     *   //   "selfLink": "my_selfLink",
     *   //   "startTime": "my_startTime",
     *   //   "startWorkloadCaptureContext": {},
     *   //   "startWorkloadReplayContext": {},
     *   //   "status": "my_status",
     *   //   "stopWorkloadCaptureContext": {},
     *   //   "stopWorkloadReplayContext": {},
     *   //   "subOperationType": {},
     *   //   "targetId": "my_targetId",
     *   //   "targetLink": "my_targetLink",
     *   //   "targetProject": "my_targetProject",
     *   //   "user": "my_user"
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
    patch(
      params: Params$Resource$Databases$Patch,
      options: StreamMethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Readable>>;
    patch(
      params?: Params$Resource$Databases$Patch,
      options?: MethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Schema$Operation>>;
    patch(
      params: Params$Resource$Databases$Patch,
      options: StreamMethodOptions | BodyResponseCallback<Readable>,
      callback: BodyResponseCallback<Readable>
    ): void;
    patch(
      params: Params$Resource$Databases$Patch,
      options: MethodOptions | BodyResponseCallback<Schema$Operation>,
      callback: BodyResponseCallback<Schema$Operation>
    ): void;
    patch(
      params: Params$Resource$Databases$Patch,
      callback: BodyResponseCallback<Schema$Operation>
    ): void;
    patch(callback: BodyResponseCallback<Schema$Operation>): void;
    patch(
      paramsOrCallback?:
        | Params$Resource$Databases$Patch
        | BodyResponseCallback<Schema$Operation>
        | BodyResponseCallback<Readable>,
      optionsOrCallback?:
        | MethodOptions
        | StreamMethodOptions
        | BodyResponseCallback<Schema$Operation>
        | BodyResponseCallback<Readable>,
      callback?:
        BodyResponseCallback<Schema$Operation> | BodyResponseCallback<Readable>
    ):
      | void
      | Promise<GaxiosResponseWithHTTP2<Schema$Operation>>
      | Promise<GaxiosResponseWithHTTP2<Readable>> {
      let params = (paramsOrCallback || {}) as Params$Resource$Databases$Patch;
      let options = (optionsOrCallback || {}) as MethodOptions;

      if (typeof paramsOrCallback === 'function') {
        callback = paramsOrCallback;
        params = {} as Params$Resource$Databases$Patch;
        options = {};
      }

      if (typeof optionsOrCallback === 'function') {
        callback = optionsOrCallback;
        options = {};
      }

      const rootUrl = options.rootUrl || 'https://sqladmin.googleapis.com/';
      const parameters = {
        options: Object.assign(
          {
            url: (
              rootUrl +
              '/sql/v1beta4/projects/{project}/instances/{instance}/databases/{database}'
            ).replace(/([^:]\/)\/+/g, '$1'),
            method: 'PATCH',
            apiVersion: '',
          },
          options
        ),
        params,
        requiredParams: ['project', 'instance', 'database'],
        pathParams: ['database', 'instance', 'project'],
        context: this.context,
      };
      if (callback) {
        createAPIRequest<Schema$Operation>(
          parameters,
          callback as BodyResponseCallback<unknown>
        );
      } else {
        return createAPIRequest<Schema$Operation>(parameters);
      }
    }

    /**
     * Updates a resource containing information about a database inside a Cloud SQL instance.
     * @example
     * ```js
     * // Before running the sample:
     * // - Enable the API at:
     * //   https://console.developers.google.com/apis/api/sqladmin.googleapis.com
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
     * const sqladmin = google.sqladmin('v1beta4');
     *
     * async function main() {
     *   const auth = new google.auth.GoogleAuth({
     *     // Scopes can be specified either as an array or as a single, space-delimited string.
     *     scopes: [
     *       'https://www.googleapis.com/auth/cloud-platform',
     *       'https://www.googleapis.com/auth/sqlservice.admin',
     *     ],
     *   });
     *
     *   // Acquire an auth client, and bind it to all future calls
     *   const authClient = await auth.getClient();
     *   google.options({auth: authClient});
     *
     *   // Do the magic
     *   const res = await sql.databases.update({
     *     // Name of the database to be updated in the instance.
     *     database: 'placeholder-value',
     *     // Database instance ID. This does not include the project ID.
     *     instance: 'placeholder-value',
     *     // Optional. Region of the Cloud SQL instance.
     *     location: 'placeholder-value',
     *     // Project ID of the project that contains the instance.
     *     project: 'placeholder-value',
     *
     *     // Request body metadata
     *     requestBody: {
     *       // request body parameters
     *       // {
     *       //   "charset": "my_charset",
     *       //   "collation": "my_collation",
     *       //   "etag": "my_etag",
     *       //   "instance": "my_instance",
     *       //   "kind": "my_kind",
     *       //   "name": "my_name",
     *       //   "project": "my_project",
     *       //   "selfLink": "my_selfLink",
     *       //   "sqlserverDatabaseDetails": {}
     *       // }
     *     },
     *   });
     *   console.log(res.data);
     *
     *   // Example response
     *   // {
     *   //   "acquireSsrsLeaseContext": {},
     *   //   "apiWarning": {},
     *   //   "backupContext": {},
     *   //   "endTime": "my_endTime",
     *   //   "error": {},
     *   //   "exportContext": {},
     *   //   "importContext": {},
     *   //   "insertTime": "my_insertTime",
     *   //   "kind": "my_kind",
     *   //   "name": "my_name",
     *   //   "operationType": "my_operationType",
     *   //   "preCheckMajorVersionUpgradeContext": {},
     *   //   "selfLink": "my_selfLink",
     *   //   "startTime": "my_startTime",
     *   //   "startWorkloadCaptureContext": {},
     *   //   "startWorkloadReplayContext": {},
     *   //   "status": "my_status",
     *   //   "stopWorkloadCaptureContext": {},
     *   //   "stopWorkloadReplayContext": {},
     *   //   "subOperationType": {},
     *   //   "targetId": "my_targetId",
     *   //   "targetLink": "my_targetLink",
     *   //   "targetProject": "my_targetProject",
     *   //   "user": "my_user"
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
      params: Params$Resource$Databases$Update,
      options: StreamMethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Readable>>;
    update(
      params?: Params$Resource$Databases$Update,
      options?: MethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Schema$Operation>>;
    update(
      params: Params$Resource$Databases$Update,
      options: StreamMethodOptions | BodyResponseCallback<Readable>,
      callback: BodyResponseCallback<Readable>
    ): void;
    update(
      params: Params$Resource$Databases$Update,
      options: MethodOptions | BodyResponseCallback<Schema$Operation>,
      callback: BodyResponseCallback<Schema$Operation>
    ): void;
    update(
      params: Params$Resource$Databases$Update,
      callback: BodyResponseCallback<Schema$Operation>
    ): void;
    update(callback: BodyResponseCallback<Schema$Operation>): void;
    update(
      paramsOrCallback?:
        | Params$Resource$Databases$Update
        | BodyResponseCallback<Schema$Operation>
        | BodyResponseCallback<Readable>,
      optionsOrCallback?:
        | MethodOptions
        | StreamMethodOptions
        | BodyResponseCallback<Schema$Operation>
        | BodyResponseCallback<Readable>,
      callback?:
        BodyResponseCallback<Schema$Operation> | BodyResponseCallback<Readable>
    ):
      | void
      | Promise<GaxiosResponseWithHTTP2<Schema$Operation>>
      | Promise<GaxiosResponseWithHTTP2<Readable>> {
      let params = (paramsOrCallback || {}) as Params$Resource$Databases$Update;
      let options = (optionsOrCallback || {}) as MethodOptions;

      if (typeof paramsOrCallback === 'function') {
        callback = paramsOrCallback;
        params = {} as Params$Resource$Databases$Update;
        options = {};
      }

      if (typeof optionsOrCallback === 'function') {
        callback = optionsOrCallback;
        options = {};
      }

      const rootUrl = options.rootUrl || 'https://sqladmin.googleapis.com/';
      const parameters = {
        options: Object.assign(
          {
            url: (
              rootUrl +
              '/sql/v1beta4/projects/{project}/instances/{instance}/databases/{database}'
            ).replace(/([^:]\/)\/+/g, '$1'),
            method: 'PUT',
            apiVersion: '',
          },
          options
        ),
        params,
        requiredParams: ['project', 'instance', 'database'],
        pathParams: ['database', 'instance', 'project'],
        context: this.context,
      };
      if (callback) {
        createAPIRequest<Schema$Operation>(
          parameters,
          callback as BodyResponseCallback<unknown>
        );
      } else {
        return createAPIRequest<Schema$Operation>(parameters);
      }
    }
  }

  export interface Params$Resource$Databases$Delete extends StandardParameters {
    /**
     * Name of the database to be deleted in the instance.
     */
    database?: string;
    /**
     * Database instance ID. This does not include the project ID.
     */
    instance?: string;
    /**
     * Optional. Region of the Cloud SQL instance.
     */
    location?: string;
    /**
     * Project ID of the project that contains the instance.
     */
    project?: string;
  }
  export interface Params$Resource$Databases$Get extends StandardParameters {
    /**
     * Name of the database in the instance.
     */
    database?: string;
    /**
     * Database instance ID. This does not include the project ID.
     */
    instance?: string;
    /**
     * Optional. Region of the Cloud SQL instance.
     */
    location?: string;
    /**
     * Project ID of the project that contains the instance.
     */
    project?: string;
  }
  export interface Params$Resource$Databases$Insert extends StandardParameters {
    /**
     * Database instance ID. This does not include the project ID.
     */
    instance?: string;
    /**
     * Optional. Region of the Cloud SQL instance.
     */
    location?: string;
    /**
     * Project ID of the project that contains the instance.
     */
    project?: string;

    /**
     * Request body metadata
     */
    requestBody?: Schema$Database;
  }
  export interface Params$Resource$Databases$List extends StandardParameters {
    /**
     * Cloud SQL instance ID. This does not include the project ID.
     */
    instance?: string;
    /**
     * Optional. Region of the Cloud SQL instance.
     */
    location?: string;
    /**
     * Project ID of the project that contains the instance.
     */
    project?: string;
  }
  export interface Params$Resource$Databases$Patch extends StandardParameters {
    /**
     * Name of the database to be updated in the instance.
     */
    database?: string;
    /**
     * Database instance ID. This does not include the project ID.
     */
    instance?: string;
    /**
     * Optional. Region of the Cloud SQL instance.
     */
    location?: string;
    /**
     * Project ID of the project that contains the instance.
     */
    project?: string;

    /**
     * Request body metadata
     */
    requestBody?: Schema$Database;
  }
  export interface Params$Resource$Databases$Update extends StandardParameters {
    /**
     * Name of the database to be updated in the instance.
     */
    database?: string;
    /**
     * Database instance ID. This does not include the project ID.
     */
    instance?: string;
    /**
     * Optional. Region of the Cloud SQL instance.
     */
    location?: string;
    /**
     * Project ID of the project that contains the instance.
     */
    project?: string;

    /**
     * Request body metadata
     */
    requestBody?: Schema$Database;
  }

  export class Resource$Flags {
    context: APIRequestContext;
    constructor(context: APIRequestContext) {
      this.context = context;
    }

    /**
     * Lists all available database flags for Cloud SQL instances.
     * @example
     * ```js
     * // Before running the sample:
     * // - Enable the API at:
     * //   https://console.developers.google.com/apis/api/sqladmin.googleapis.com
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
     * const sqladmin = google.sqladmin('v1beta4');
     *
     * async function main() {
     *   const auth = new google.auth.GoogleAuth({
     *     // Scopes can be specified either as an array or as a single, space-delimited string.
     *     scopes: [
     *       'https://www.googleapis.com/auth/cloud-platform',
     *       'https://www.googleapis.com/auth/sqlservice.admin',
     *     ],
     *   });
     *
     *   // Acquire an auth client, and bind it to all future calls
     *   const authClient = await auth.getClient();
     *   google.options({auth: authClient});
     *
     *   // Do the magic
     *   const res = await sql.flags.list({
     *     // Database type and version you want to retrieve flags for. By default, this method returns flags for all database types and versions.
     *     databaseVersion: 'placeholder-value',
     *     // Optional. Specify the scope of flags to be returned by SqlFlagsListService. Return list of database flags if unspecified.
     *     flagScope: 'placeholder-value',
     *   });
     *   console.log(res.data);
     *
     *   // Example response
     *   // {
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
      params: Params$Resource$Flags$List,
      options: StreamMethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Readable>>;
    list(
      params?: Params$Resource$Flags$List,
      options?: MethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Schema$FlagsListResponse>>;
    list(
      params: Params$Resource$Flags$List,
      options: StreamMethodOptions | BodyResponseCallback<Readable>,
      callback: BodyResponseCallback<Readable>
    ): void;
    list(
      params: Params$Resource$Flags$List,
      options: MethodOptions | BodyResponseCallback<Schema$FlagsListResponse>,
      callback: BodyResponseCallback<Schema$FlagsListResponse>
    ): void;
    list(
      params: Params$Resource$Flags$List,
      callback: BodyResponseCallback<Schema$FlagsListResponse>
    ): void;
    list(callback: BodyResponseCallback<Schema$FlagsListResponse>): void;
    list(
      paramsOrCallback?:
        | Params$Resource$Flags$List
        | BodyResponseCallback<Schema$FlagsListResponse>
        | BodyResponseCallback<Readable>,
      optionsOrCallback?:
        | MethodOptions
        | StreamMethodOptions
        | BodyResponseCallback<Schema$FlagsListResponse>
        | BodyResponseCallback<Readable>,
      callback?:
        | BodyResponseCallback<Schema$FlagsListResponse>
        | BodyResponseCallback<Readable>
    ):
      | void
      | Promise<GaxiosResponseWithHTTP2<Schema$FlagsListResponse>>
      | Promise<GaxiosResponseWithHTTP2<Readable>> {
      let params = (paramsOrCallback || {}) as Params$Resource$Flags$List;
      let options = (optionsOrCallback || {}) as MethodOptions;

      if (typeof paramsOrCallback === 'function') {
        callback = paramsOrCallback;
        params = {} as Params$Resource$Flags$List;
        options = {};
      }

      if (typeof optionsOrCallback === 'function') {
        callback = optionsOrCallback;
        options = {};
      }

      const rootUrl = options.rootUrl || 'https://sqladmin.googleapis.com/';
      const parameters = {
        options: Object.assign(
          {
            url: (rootUrl + '/sql/v1beta4/flags').replace(/([^:]\/)\/+/g, '$1'),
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
        createAPIRequest<Schema$FlagsListResponse>(
          parameters,
          callback as BodyResponseCallback<unknown>
        );
      } else {
        return createAPIRequest<Schema$FlagsListResponse>(parameters);
      }
    }
  }

  export interface Params$Resource$Flags$List extends StandardParameters {
    /**
     * Database type and version you want to retrieve flags for. By default, this method returns flags for all database types and versions.
     */
    databaseVersion?: string;
    /**
     * Optional. Specify the scope of flags to be returned by SqlFlagsListService. Return list of database flags if unspecified.
     */
    flagScope?: string;
  }

  export class Resource$Instances {
    context: APIRequestContext;
    constructor(context: APIRequestContext) {
      this.context = context;
    }

    /**
     * Acquire a lease for the setup of SQL Server Reporting Services (SSRS).
     * @example
     * ```js
     * // Before running the sample:
     * // - Enable the API at:
     * //   https://console.developers.google.com/apis/api/sqladmin.googleapis.com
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
     * const sqladmin = google.sqladmin('v1beta4');
     *
     * async function main() {
     *   const auth = new google.auth.GoogleAuth({
     *     // Scopes can be specified either as an array or as a single, space-delimited string.
     *     scopes: [
     *       'https://www.googleapis.com/auth/cloud-platform',
     *       'https://www.googleapis.com/auth/sqlservice.admin',
     *     ],
     *   });
     *
     *   // Acquire an auth client, and bind it to all future calls
     *   const authClient = await auth.getClient();
     *   google.options({auth: authClient});
     *
     *   // Do the magic
     *   const res = await sql.instances.acquireSsrsLease({
     *     // Required. Cloud SQL instance ID. This doesn't include the project ID. It's composed of lowercase letters, numbers, and hyphens, and it must start with a letter. The total length must be 98 characters or less (Example: instance-id).
     *     instance: 'placeholder-value',
     *     // Optional. Region of the Cloud SQL instance.
     *     location: 'placeholder-value',
     *     // Required. ID of the project that contains the instance (Example: project-id).
     *     project: 'placeholder-value',
     *
     *     // Request body metadata
     *     requestBody: {
     *       // request body parameters
     *       // {
     *       //   "acquireSsrsLeaseContext": {}
     *       // }
     *     },
     *   });
     *   console.log(res.data);
     *
     *   // Example response
     *   // {
     *   //   "operationId": "my_operationId"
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
    acquireSsrsLease(
      params: Params$Resource$Instances$Acquiressrslease,
      options: StreamMethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Readable>>;
    acquireSsrsLease(
      params?: Params$Resource$Instances$Acquiressrslease,
      options?: MethodOptions
    ): Promise<
      GaxiosResponseWithHTTP2<Schema$SqlInstancesAcquireSsrsLeaseResponse>
    >;
    acquireSsrsLease(
      params: Params$Resource$Instances$Acquiressrslease,
      options: StreamMethodOptions | BodyResponseCallback<Readable>,
      callback: BodyResponseCallback<Readable>
    ): void;
    acquireSsrsLease(
      params: Params$Resource$Instances$Acquiressrslease,
      options:
        | MethodOptions
        | BodyResponseCallback<Schema$SqlInstancesAcquireSsrsLeaseResponse>,
      callback: BodyResponseCallback<Schema$SqlInstancesAcquireSsrsLeaseResponse>
    ): void;
    acquireSsrsLease(
      params: Params$Resource$Instances$Acquiressrslease,
      callback: BodyResponseCallback<Schema$SqlInstancesAcquireSsrsLeaseResponse>
    ): void;
    acquireSsrsLease(
      callback: BodyResponseCallback<Schema$SqlInstancesAcquireSsrsLeaseResponse>
    ): void;
    acquireSsrsLease(
      paramsOrCallback?:
        | Params$Resource$Instances$Acquiressrslease
        | BodyResponseCallback<Schema$SqlInstancesAcquireSsrsLeaseResponse>
        | BodyResponseCallback<Readable>,
      optionsOrCallback?:
        | MethodOptions
        | StreamMethodOptions
        | BodyResponseCallback<Schema$SqlInstancesAcquireSsrsLeaseResponse>
        | BodyResponseCallback<Readable>,
      callback?:
        | BodyResponseCallback<Schema$SqlInstancesAcquireSsrsLeaseResponse>
        | BodyResponseCallback<Readable>
    ):
      | void
      | Promise<
          GaxiosResponseWithHTTP2<Schema$SqlInstancesAcquireSsrsLeaseResponse>
        >
      | Promise<GaxiosResponseWithHTTP2<Readable>> {
      let params = (paramsOrCallback ||
        {}) as Params$Resource$Instances$Acquiressrslease;
      let options = (optionsOrCallback || {}) as MethodOptions;

      if (typeof paramsOrCallback === 'function') {
        callback = paramsOrCallback;
        params = {} as Params$Resource$Instances$Acquiressrslease;
        options = {};
      }

      if (typeof optionsOrCallback === 'function') {
        callback = optionsOrCallback;
        options = {};
      }

      const rootUrl = options.rootUrl || 'https://sqladmin.googleapis.com/';
      const parameters = {
        options: Object.assign(
          {
            url: (
              rootUrl +
              '/sql/v1beta4/projects/{project}/instances/{instance}/acquireSsrsLease'
            ).replace(/([^:]\/)\/+/g, '$1'),
            method: 'POST',
            apiVersion: '',
          },
          options
        ),
        params,
        requiredParams: ['project', 'instance'],
        pathParams: ['instance', 'project'],
        context: this.context,
      };
      if (callback) {
        createAPIRequest<Schema$SqlInstancesAcquireSsrsLeaseResponse>(
          parameters,
          callback as BodyResponseCallback<unknown>
        );
      } else {
        return createAPIRequest<Schema$SqlInstancesAcquireSsrsLeaseResponse>(
          parameters
        );
      }
    }

    /**
     * Adds a new Entra ID certificate for the specified instance. If an Entra ID certificate was previously added but never used in a certificate rotation, this operation replaces that version.
     * @example
     * ```js
     * // Before running the sample:
     * // - Enable the API at:
     * //   https://console.developers.google.com/apis/api/sqladmin.googleapis.com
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
     * const sqladmin = google.sqladmin('v1beta4');
     *
     * async function main() {
     *   const auth = new google.auth.GoogleAuth({
     *     // Scopes can be specified either as an array or as a single, space-delimited string.
     *     scopes: [
     *       'https://www.googleapis.com/auth/cloud-platform',
     *       'https://www.googleapis.com/auth/sqlservice.admin',
     *     ],
     *   });
     *
     *   // Acquire an auth client, and bind it to all future calls
     *   const authClient = await auth.getClient();
     *   google.options({auth: authClient});
     *
     *   // Do the magic
     *   const res = await sql.instances.addEntraIdCertificate({
     *     // Required. Cloud SQL instance ID. This does not include the project ID.
     *     instance: 'placeholder-value',
     *     // Optional. Region of the Cloud SQL instance.
     *     location: 'placeholder-value',
     *     // Required. Project ID of the project that contains the instance.
     *     project: 'placeholder-value',
     *   });
     *   console.log(res.data);
     *
     *   // Example response
     *   // {
     *   //   "acquireSsrsLeaseContext": {},
     *   //   "apiWarning": {},
     *   //   "backupContext": {},
     *   //   "endTime": "my_endTime",
     *   //   "error": {},
     *   //   "exportContext": {},
     *   //   "importContext": {},
     *   //   "insertTime": "my_insertTime",
     *   //   "kind": "my_kind",
     *   //   "name": "my_name",
     *   //   "operationType": "my_operationType",
     *   //   "preCheckMajorVersionUpgradeContext": {},
     *   //   "selfLink": "my_selfLink",
     *   //   "startTime": "my_startTime",
     *   //   "startWorkloadCaptureContext": {},
     *   //   "startWorkloadReplayContext": {},
     *   //   "status": "my_status",
     *   //   "stopWorkloadCaptureContext": {},
     *   //   "stopWorkloadReplayContext": {},
     *   //   "subOperationType": {},
     *   //   "targetId": "my_targetId",
     *   //   "targetLink": "my_targetLink",
     *   //   "targetProject": "my_targetProject",
     *   //   "user": "my_user"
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
    addEntraIdCertificate(
      params: Params$Resource$Instances$Addentraidcertificate,
      options: StreamMethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Readable>>;
    addEntraIdCertificate(
      params?: Params$Resource$Instances$Addentraidcertificate,
      options?: MethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Schema$Operation>>;
    addEntraIdCertificate(
      params: Params$Resource$Instances$Addentraidcertificate,
      options: StreamMethodOptions | BodyResponseCallback<Readable>,
      callback: BodyResponseCallback<Readable>
    ): void;
    addEntraIdCertificate(
      params: Params$Resource$Instances$Addentraidcertificate,
      options: MethodOptions | BodyResponseCallback<Schema$Operation>,
      callback: BodyResponseCallback<Schema$Operation>
    ): void;
    addEntraIdCertificate(
      params: Params$Resource$Instances$Addentraidcertificate,
      callback: BodyResponseCallback<Schema$Operation>
    ): void;
    addEntraIdCertificate(
      callback: BodyResponseCallback<Schema$Operation>
    ): void;
    addEntraIdCertificate(
      paramsOrCallback?:
        | Params$Resource$Instances$Addentraidcertificate
        | BodyResponseCallback<Schema$Operation>
        | BodyResponseCallback<Readable>,
      optionsOrCallback?:
        | MethodOptions
        | StreamMethodOptions
        | BodyResponseCallback<Schema$Operation>
        | BodyResponseCallback<Readable>,
      callback?:
        BodyResponseCallback<Schema$Operation> | BodyResponseCallback<Readable>
    ):
      | void
      | Promise<GaxiosResponseWithHTTP2<Schema$Operation>>
      | Promise<GaxiosResponseWithHTTP2<Readable>> {
      let params = (paramsOrCallback ||
        {}) as Params$Resource$Instances$Addentraidcertificate;
      let options = (optionsOrCallback || {}) as MethodOptions;

      if (typeof paramsOrCallback === 'function') {
        callback = paramsOrCallback;
        params = {} as Params$Resource$Instances$Addentraidcertificate;
        options = {};
      }

      if (typeof optionsOrCallback === 'function') {
        callback = optionsOrCallback;
        options = {};
      }

      const rootUrl = options.rootUrl || 'https://sqladmin.googleapis.com/';
      const parameters = {
        options: Object.assign(
          {
            url: (
              rootUrl +
              '/sql/v1beta4/projects/{project}/instances/{instance}/addEntraIdCertificate'
            ).replace(/([^:]\/)\/+/g, '$1'),
            method: 'POST',
            apiVersion: '',
          },
          options
        ),
        params,
        requiredParams: ['project', 'instance'],
        pathParams: ['instance', 'project'],
        context: this.context,
      };
      if (callback) {
        createAPIRequest<Schema$Operation>(
          parameters,
          callback as BodyResponseCallback<unknown>
        );
      } else {
        return createAPIRequest<Schema$Operation>(parameters);
      }
    }

    /**
     * Add a new trusted Certificate Authority (CA) version for the specified instance. Required to prepare for a certificate rotation. If a CA version was previously added but never used in a certificate rotation, this operation replaces that version. There cannot be more than one CA version waiting to be rotated in. For instances that have enabled Certificate Authority Service (CAS) based server CA, use AddServerCertificate to add a new server certificate.
     * @example
     * ```js
     * // Before running the sample:
     * // - Enable the API at:
     * //   https://console.developers.google.com/apis/api/sqladmin.googleapis.com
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
     * const sqladmin = google.sqladmin('v1beta4');
     *
     * async function main() {
     *   const auth = new google.auth.GoogleAuth({
     *     // Scopes can be specified either as an array or as a single, space-delimited string.
     *     scopes: [
     *       'https://www.googleapis.com/auth/cloud-platform',
     *       'https://www.googleapis.com/auth/sqlservice.admin',
     *     ],
     *   });
     *
     *   // Acquire an auth client, and bind it to all future calls
     *   const authClient = await auth.getClient();
     *   google.options({auth: authClient});
     *
     *   // Do the magic
     *   const res = await sql.instances.addServerCa({
     *     // Cloud SQL instance ID. This does not include the project ID.
     *     instance: 'placeholder-value',
     *     // Optional. Region of the Cloud SQL instance.
     *     location: 'placeholder-value',
     *     // Project ID of the project that contains the instance.
     *     project: 'placeholder-value',
     *   });
     *   console.log(res.data);
     *
     *   // Example response
     *   // {
     *   //   "acquireSsrsLeaseContext": {},
     *   //   "apiWarning": {},
     *   //   "backupContext": {},
     *   //   "endTime": "my_endTime",
     *   //   "error": {},
     *   //   "exportContext": {},
     *   //   "importContext": {},
     *   //   "insertTime": "my_insertTime",
     *   //   "kind": "my_kind",
     *   //   "name": "my_name",
     *   //   "operationType": "my_operationType",
     *   //   "preCheckMajorVersionUpgradeContext": {},
     *   //   "selfLink": "my_selfLink",
     *   //   "startTime": "my_startTime",
     *   //   "startWorkloadCaptureContext": {},
     *   //   "startWorkloadReplayContext": {},
     *   //   "status": "my_status",
     *   //   "stopWorkloadCaptureContext": {},
     *   //   "stopWorkloadReplayContext": {},
     *   //   "subOperationType": {},
     *   //   "targetId": "my_targetId",
     *   //   "targetLink": "my_targetLink",
     *   //   "targetProject": "my_targetProject",
     *   //   "user": "my_user"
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
    addServerCa(
      params: Params$Resource$Instances$Addserverca,
      options: StreamMethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Readable>>;
    addServerCa(
      params?: Params$Resource$Instances$Addserverca,
      options?: MethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Schema$Operation>>;
    addServerCa(
      params: Params$Resource$Instances$Addserverca,
      options: StreamMethodOptions | BodyResponseCallback<Readable>,
      callback: BodyResponseCallback<Readable>
    ): void;
    addServerCa(
      params: Params$Resource$Instances$Addserverca,
      options: MethodOptions | BodyResponseCallback<Schema$Operation>,
      callback: BodyResponseCallback<Schema$Operation>
    ): void;
    addServerCa(
      params: Params$Resource$Instances$Addserverca,
      callback: BodyResponseCallback<Schema$Operation>
    ): void;
    addServerCa(callback: BodyResponseCallback<Schema$Operation>): void;
    addServerCa(
      paramsOrCallback?:
        | Params$Resource$Instances$Addserverca
        | BodyResponseCallback<Schema$Operation>
        | BodyResponseCallback<Readable>,
      optionsOrCallback?:
        | MethodOptions
        | StreamMethodOptions
        | BodyResponseCallback<Schema$Operation>
        | BodyResponseCallback<Readable>,
      callback?:
        BodyResponseCallback<Schema$Operation> | BodyResponseCallback<Readable>
    ):
      | void
      | Promise<GaxiosResponseWithHTTP2<Schema$Operation>>
      | Promise<GaxiosResponseWithHTTP2<Readable>> {
      let params = (paramsOrCallback ||
        {}) as Params$Resource$Instances$Addserverca;
      let options = (optionsOrCallback || {}) as MethodOptions;

      if (typeof paramsOrCallback === 'function') {
        callback = paramsOrCallback;
        params = {} as Params$Resource$Instances$Addserverca;
        options = {};
      }

      if (typeof optionsOrCallback === 'function') {
        callback = optionsOrCallback;
        options = {};
      }

      const rootUrl = options.rootUrl || 'https://sqladmin.googleapis.com/';
      const parameters = {
        options: Object.assign(
          {
            url: (
              rootUrl +
              '/sql/v1beta4/projects/{project}/instances/{instance}/addServerCa'
            ).replace(/([^:]\/)\/+/g, '$1'),
            method: 'POST',
            apiVersion: '',
          },
          options
        ),
        params,
        requiredParams: ['project', 'instance'],
        pathParams: ['instance', 'project'],
        context: this.context,
      };
      if (callback) {
        createAPIRequest<Schema$Operation>(
          parameters,
          callback as BodyResponseCallback<unknown>
        );
      } else {
        return createAPIRequest<Schema$Operation>(parameters);
      }
    }

    /**
     * Add a new trusted server certificate version for the specified instance using Certificate Authority Service (CAS) server CA. Required to prepare for a certificate rotation. If a server certificate version was previously added but never used in a certificate rotation, this operation replaces that version. There cannot be more than one certificate version waiting to be rotated in. For instances not using CAS server CA, use AddServerCa instead.
     * @example
     * ```js
     * // Before running the sample:
     * // - Enable the API at:
     * //   https://console.developers.google.com/apis/api/sqladmin.googleapis.com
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
     * const sqladmin = google.sqladmin('v1beta4');
     *
     * async function main() {
     *   const auth = new google.auth.GoogleAuth({
     *     // Scopes can be specified either as an array or as a single, space-delimited string.
     *     scopes: [
     *       'https://www.googleapis.com/auth/cloud-platform',
     *       'https://www.googleapis.com/auth/sqlservice.admin',
     *     ],
     *   });
     *
     *   // Acquire an auth client, and bind it to all future calls
     *   const authClient = await auth.getClient();
     *   google.options({auth: authClient});
     *
     *   // Do the magic
     *   const res = await sql.instances.addServerCertificate({
     *     // Required. Cloud SQL instance ID. This does not include the project ID.
     *     instance: 'placeholder-value',
     *     // Optional. Region of the Cloud SQL instance.
     *     location: 'placeholder-value',
     *     // Required. Project ID of the project that contains the instance.
     *     project: 'placeholder-value',
     *   });
     *   console.log(res.data);
     *
     *   // Example response
     *   // {
     *   //   "acquireSsrsLeaseContext": {},
     *   //   "apiWarning": {},
     *   //   "backupContext": {},
     *   //   "endTime": "my_endTime",
     *   //   "error": {},
     *   //   "exportContext": {},
     *   //   "importContext": {},
     *   //   "insertTime": "my_insertTime",
     *   //   "kind": "my_kind",
     *   //   "name": "my_name",
     *   //   "operationType": "my_operationType",
     *   //   "preCheckMajorVersionUpgradeContext": {},
     *   //   "selfLink": "my_selfLink",
     *   //   "startTime": "my_startTime",
     *   //   "startWorkloadCaptureContext": {},
     *   //   "startWorkloadReplayContext": {},
     *   //   "status": "my_status",
     *   //   "stopWorkloadCaptureContext": {},
     *   //   "stopWorkloadReplayContext": {},
     *   //   "subOperationType": {},
     *   //   "targetId": "my_targetId",
     *   //   "targetLink": "my_targetLink",
     *   //   "targetProject": "my_targetProject",
     *   //   "user": "my_user"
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
    addServerCertificate(
      params: Params$Resource$Instances$Addservercertificate,
      options: StreamMethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Readable>>;
    addServerCertificate(
      params?: Params$Resource$Instances$Addservercertificate,
      options?: MethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Schema$Operation>>;
    addServerCertificate(
      params: Params$Resource$Instances$Addservercertificate,
      options: StreamMethodOptions | BodyResponseCallback<Readable>,
      callback: BodyResponseCallback<Readable>
    ): void;
    addServerCertificate(
      params: Params$Resource$Instances$Addservercertificate,
      options: MethodOptions | BodyResponseCallback<Schema$Operation>,
      callback: BodyResponseCallback<Schema$Operation>
    ): void;
    addServerCertificate(
      params: Params$Resource$Instances$Addservercertificate,
      callback: BodyResponseCallback<Schema$Operation>
    ): void;
    addServerCertificate(
      callback: BodyResponseCallback<Schema$Operation>
    ): void;
    addServerCertificate(
      paramsOrCallback?:
        | Params$Resource$Instances$Addservercertificate
        | BodyResponseCallback<Schema$Operation>
        | BodyResponseCallback<Readable>,
      optionsOrCallback?:
        | MethodOptions
        | StreamMethodOptions
        | BodyResponseCallback<Schema$Operation>
        | BodyResponseCallback<Readable>,
      callback?:
        BodyResponseCallback<Schema$Operation> | BodyResponseCallback<Readable>
    ):
      | void
      | Promise<GaxiosResponseWithHTTP2<Schema$Operation>>
      | Promise<GaxiosResponseWithHTTP2<Readable>> {
      let params = (paramsOrCallback ||
        {}) as Params$Resource$Instances$Addservercertificate;
      let options = (optionsOrCallback || {}) as MethodOptions;

      if (typeof paramsOrCallback === 'function') {
        callback = paramsOrCallback;
        params = {} as Params$Resource$Instances$Addservercertificate;
        options = {};
      }

      if (typeof optionsOrCallback === 'function') {
        callback = optionsOrCallback;
        options = {};
      }

      const rootUrl = options.rootUrl || 'https://sqladmin.googleapis.com/';
      const parameters = {
        options: Object.assign(
          {
            url: (
              rootUrl +
              '/sql/v1beta4/projects/{project}/instances/{instance}/addServerCertificate'
            ).replace(/([^:]\/)\/+/g, '$1'),
            method: 'POST',
            apiVersion: '',
          },
          options
        ),
        params,
        requiredParams: ['project', 'instance'],
        pathParams: ['instance', 'project'],
        context: this.context,
      };
      if (callback) {
        createAPIRequest<Schema$Operation>(
          parameters,
          callback as BodyResponseCallback<unknown>
        );
      } else {
        return createAPIRequest<Schema$Operation>(parameters);
      }
    }

    /**
     * Creates a Cloud SQL instance as a clone of the source instance. Using this operation might cause your instance to restart.
     * @example
     * ```js
     * // Before running the sample:
     * // - Enable the API at:
     * //   https://console.developers.google.com/apis/api/sqladmin.googleapis.com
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
     * const sqladmin = google.sqladmin('v1beta4');
     *
     * async function main() {
     *   const auth = new google.auth.GoogleAuth({
     *     // Scopes can be specified either as an array or as a single, space-delimited string.
     *     scopes: [
     *       'https://www.googleapis.com/auth/cloud-platform',
     *       'https://www.googleapis.com/auth/sqlservice.admin',
     *     ],
     *   });
     *
     *   // Acquire an auth client, and bind it to all future calls
     *   const authClient = await auth.getClient();
     *   google.options({auth: authClient});
     *
     *   // Do the magic
     *   const res = await sql.instances.clone({
     *     // The ID of the Cloud SQL instance to be cloned (source). This does not include the project ID.
     *     instance: 'placeholder-value',
     *     // Optional. Region of the Cloud SQL instance.
     *     location: 'placeholder-value',
     *     // Project ID of the source Cloud SQL instance.
     *     project: 'placeholder-value',
     *
     *     // Request body metadata
     *     requestBody: {
     *       // request body parameters
     *       // {
     *       //   "cloneContext": {}
     *       // }
     *     },
     *   });
     *   console.log(res.data);
     *
     *   // Example response
     *   // {
     *   //   "acquireSsrsLeaseContext": {},
     *   //   "apiWarning": {},
     *   //   "backupContext": {},
     *   //   "endTime": "my_endTime",
     *   //   "error": {},
     *   //   "exportContext": {},
     *   //   "importContext": {},
     *   //   "insertTime": "my_insertTime",
     *   //   "kind": "my_kind",
     *   //   "name": "my_name",
     *   //   "operationType": "my_operationType",
     *   //   "preCheckMajorVersionUpgradeContext": {},
     *   //   "selfLink": "my_selfLink",
     *   //   "startTime": "my_startTime",
     *   //   "startWorkloadCaptureContext": {},
     *   //   "startWorkloadReplayContext": {},
     *   //   "status": "my_status",
     *   //   "stopWorkloadCaptureContext": {},
     *   //   "stopWorkloadReplayContext": {},
     *   //   "subOperationType": {},
     *   //   "targetId": "my_targetId",
     *   //   "targetLink": "my_targetLink",
     *   //   "targetProject": "my_targetProject",
     *   //   "user": "my_user"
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
    clone(
      params: Params$Resource$Instances$Clone,
      options: StreamMethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Readable>>;
    clone(
      params?: Params$Resource$Instances$Clone,
      options?: MethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Schema$Operation>>;
    clone(
      params: Params$Resource$Instances$Clone,
      options: StreamMethodOptions | BodyResponseCallback<Readable>,
      callback: BodyResponseCallback<Readable>
    ): void;
    clone(
      params: Params$Resource$Instances$Clone,
      options: MethodOptions | BodyResponseCallback<Schema$Operation>,
      callback: BodyResponseCallback<Schema$Operation>
    ): void;
    clone(
      params: Params$Resource$Instances$Clone,
      callback: BodyResponseCallback<Schema$Operation>
    ): void;
    clone(callback: BodyResponseCallback<Schema$Operation>): void;
    clone(
      paramsOrCallback?:
        | Params$Resource$Instances$Clone
        | BodyResponseCallback<Schema$Operation>
        | BodyResponseCallback<Readable>,
      optionsOrCallback?:
        | MethodOptions
        | StreamMethodOptions
        | BodyResponseCallback<Schema$Operation>
        | BodyResponseCallback<Readable>,
      callback?:
        BodyResponseCallback<Schema$Operation> | BodyResponseCallback<Readable>
    ):
      | void
      | Promise<GaxiosResponseWithHTTP2<Schema$Operation>>
      | Promise<GaxiosResponseWithHTTP2<Readable>> {
      let params = (paramsOrCallback || {}) as Params$Resource$Instances$Clone;
      let options = (optionsOrCallback || {}) as MethodOptions;

      if (typeof paramsOrCallback === 'function') {
        callback = paramsOrCallback;
        params = {} as Params$Resource$Instances$Clone;
        options = {};
      }

      if (typeof optionsOrCallback === 'function') {
        callback = optionsOrCallback;
        options = {};
      }

      const rootUrl = options.rootUrl || 'https://sqladmin.googleapis.com/';
      const parameters = {
        options: Object.assign(
          {
            url: (
              rootUrl +
              '/sql/v1beta4/projects/{project}/instances/{instance}/clone'
            ).replace(/([^:]\/)\/+/g, '$1'),
            method: 'POST',
            apiVersion: '',
          },
          options
        ),
        params,
        requiredParams: ['project', 'instance'],
        pathParams: ['instance', 'project'],
        context: this.context,
      };
      if (callback) {
        createAPIRequest<Schema$Operation>(
          parameters,
          callback as BodyResponseCallback<unknown>
        );
      } else {
        return createAPIRequest<Schema$Operation>(parameters);
      }
    }

    /**
     * Deletes a Cloud SQL instance.
     * @example
     * ```js
     * // Before running the sample:
     * // - Enable the API at:
     * //   https://console.developers.google.com/apis/api/sqladmin.googleapis.com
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
     * const sqladmin = google.sqladmin('v1beta4');
     *
     * async function main() {
     *   const auth = new google.auth.GoogleAuth({
     *     // Scopes can be specified either as an array or as a single, space-delimited string.
     *     scopes: [
     *       'https://www.googleapis.com/auth/cloud-platform',
     *       'https://www.googleapis.com/auth/sqlservice.admin',
     *     ],
     *   });
     *
     *   // Acquire an auth client, and bind it to all future calls
     *   const authClient = await auth.getClient();
     *   google.options({auth: authClient});
     *
     *   // Do the magic
     *   const res = await sql.instances.delete({
     *     // Flag to opt-in for final backup. By default, it is turned off.
     *     enableFinalBackup: 'placeholder-value',
     *     // Optional. The description of the final backup.
     *     finalBackupDescription: 'placeholder-value',
     *     // Optional. Final Backup expiration time. Timestamp in UTC of when this resource is considered expired.
     *     finalBackupExpiryTime: 'placeholder-value',
     *     // Optional. Retention period of the final backup.
     *     finalBackupTtlDays: 'placeholder-value',
     *     // Cloud SQL instance ID. This does not include the project ID.
     *     instance: 'placeholder-value',
     *     // Optional. Region of the Cloud SQL instance.
     *     location: 'placeholder-value',
     *     // Project ID of the project that contains the instance to be deleted.
     *     project: 'placeholder-value',
     *   });
     *   console.log(res.data);
     *
     *   // Example response
     *   // {
     *   //   "acquireSsrsLeaseContext": {},
     *   //   "apiWarning": {},
     *   //   "backupContext": {},
     *   //   "endTime": "my_endTime",
     *   //   "error": {},
     *   //   "exportContext": {},
     *   //   "importContext": {},
     *   //   "insertTime": "my_insertTime",
     *   //   "kind": "my_kind",
     *   //   "name": "my_name",
     *   //   "operationType": "my_operationType",
     *   //   "preCheckMajorVersionUpgradeContext": {},
     *   //   "selfLink": "my_selfLink",
     *   //   "startTime": "my_startTime",
     *   //   "startWorkloadCaptureContext": {},
     *   //   "startWorkloadReplayContext": {},
     *   //   "status": "my_status",
     *   //   "stopWorkloadCaptureContext": {},
     *   //   "stopWorkloadReplayContext": {},
     *   //   "subOperationType": {},
     *   //   "targetId": "my_targetId",
     *   //   "targetLink": "my_targetLink",
     *   //   "targetProject": "my_targetProject",
     *   //   "user": "my_user"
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
    delete(
      params: Params$Resource$Instances$Delete,
      options: StreamMethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Readable>>;
    delete(
      params?: Params$Resource$Instances$Delete,
      options?: MethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Schema$Operation>>;
    delete(
      params: Params$Resource$Instances$Delete,
      options: StreamMethodOptions | BodyResponseCallback<Readable>,
      callback: BodyResponseCallback<Readable>
    ): void;
    delete(
      params: Params$Resource$Instances$Delete,
      options: MethodOptions | BodyResponseCallback<Schema$Operation>,
      callback: BodyResponseCallback<Schema$Operation>
    ): void;
    delete(
      params: Params$Resource$Instances$Delete,
      callback: BodyResponseCallback<Schema$Operation>
    ): void;
    delete(callback: BodyResponseCallback<Schema$Operation>): void;
    delete(
      paramsOrCallback?:
        | Params$Resource$Instances$Delete
        | BodyResponseCallback<Schema$Operation>
        | BodyResponseCallback<Readable>,
      optionsOrCallback?:
        | MethodOptions
        | StreamMethodOptions
        | BodyResponseCallback<Schema$Operation>
        | BodyResponseCallback<Readable>,
      callback?:
        BodyResponseCallback<Schema$Operation> | BodyResponseCallback<Readable>
    ):
      | void
      | Promise<GaxiosResponseWithHTTP2<Schema$Operation>>
      | Promise<GaxiosResponseWithHTTP2<Readable>> {
      let params = (paramsOrCallback || {}) as Params$Resource$Instances$Delete;
      let options = (optionsOrCallback || {}) as MethodOptions;

      if (typeof paramsOrCallback === 'function') {
        callback = paramsOrCallback;
        params = {} as Params$Resource$Instances$Delete;
        options = {};
      }

      if (typeof optionsOrCallback === 'function') {
        callback = optionsOrCallback;
        options = {};
      }

      const rootUrl = options.rootUrl || 'https://sqladmin.googleapis.com/';
      const parameters = {
        options: Object.assign(
          {
            url: (
              rootUrl + '/sql/v1beta4/projects/{project}/instances/{instance}'
            ).replace(/([^:]\/)\/+/g, '$1'),
            method: 'DELETE',
            apiVersion: '',
          },
          options
        ),
        params,
        requiredParams: ['project', 'instance'],
        pathParams: ['instance', 'project'],
        context: this.context,
      };
      if (callback) {
        createAPIRequest<Schema$Operation>(
          parameters,
          callback as BodyResponseCallback<unknown>
        );
      } else {
        return createAPIRequest<Schema$Operation>(parameters);
      }
    }

    /**
     * Demotes an existing standalone instance to be a Cloud SQL read replica for an external database server.
     * @example
     * ```js
     * // Before running the sample:
     * // - Enable the API at:
     * //   https://console.developers.google.com/apis/api/sqladmin.googleapis.com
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
     * const sqladmin = google.sqladmin('v1beta4');
     *
     * async function main() {
     *   const auth = new google.auth.GoogleAuth({
     *     // Scopes can be specified either as an array or as a single, space-delimited string.
     *     scopes: [
     *       'https://www.googleapis.com/auth/cloud-platform',
     *       'https://www.googleapis.com/auth/sqlservice.admin',
     *     ],
     *   });
     *
     *   // Acquire an auth client, and bind it to all future calls
     *   const authClient = await auth.getClient();
     *   google.options({auth: authClient});
     *
     *   // Do the magic
     *   const res = await sql.instances.demote({
     *     // Required. The name of the Cloud SQL instance.
     *     instance: 'placeholder-value',
     *     // Optional. Region of the Cloud SQL instance.
     *     location: 'placeholder-value',
     *     // Required. The project ID of the project that contains the instance.
     *     project: 'placeholder-value',
     *
     *     // Request body metadata
     *     requestBody: {
     *       // request body parameters
     *       // {
     *       //   "demoteContext": {}
     *       // }
     *     },
     *   });
     *   console.log(res.data);
     *
     *   // Example response
     *   // {
     *   //   "acquireSsrsLeaseContext": {},
     *   //   "apiWarning": {},
     *   //   "backupContext": {},
     *   //   "endTime": "my_endTime",
     *   //   "error": {},
     *   //   "exportContext": {},
     *   //   "importContext": {},
     *   //   "insertTime": "my_insertTime",
     *   //   "kind": "my_kind",
     *   //   "name": "my_name",
     *   //   "operationType": "my_operationType",
     *   //   "preCheckMajorVersionUpgradeContext": {},
     *   //   "selfLink": "my_selfLink",
     *   //   "startTime": "my_startTime",
     *   //   "startWorkloadCaptureContext": {},
     *   //   "startWorkloadReplayContext": {},
     *   //   "status": "my_status",
     *   //   "stopWorkloadCaptureContext": {},
     *   //   "stopWorkloadReplayContext": {},
     *   //   "subOperationType": {},
     *   //   "targetId": "my_targetId",
     *   //   "targetLink": "my_targetLink",
     *   //   "targetProject": "my_targetProject",
     *   //   "user": "my_user"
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
    demote(
      params: Params$Resource$Instances$Demote,
      options: StreamMethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Readable>>;
    demote(
      params?: Params$Resource$Instances$Demote,
      options?: MethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Schema$Operation>>;
    demote(
      params: Params$Resource$Instances$Demote,
      options: StreamMethodOptions | BodyResponseCallback<Readable>,
      callback: BodyResponseCallback<Readable>
    ): void;
    demote(
      params: Params$Resource$Instances$Demote,
      options: MethodOptions | BodyResponseCallback<Schema$Operation>,
      callback: BodyResponseCallback<Schema$Operation>
    ): void;
    demote(
      params: Params$Resource$Instances$Demote,
      callback: BodyResponseCallback<Schema$Operation>
    ): void;
    demote(callback: BodyResponseCallback<Schema$Operation>): void;
    demote(
      paramsOrCallback?:
        | Params$Resource$Instances$Demote
        | BodyResponseCallback<Schema$Operation>
        | BodyResponseCallback<Readable>,
      optionsOrCallback?:
        | MethodOptions
        | StreamMethodOptions
        | BodyResponseCallback<Schema$Operation>
        | BodyResponseCallback<Readable>,
      callback?:
        BodyResponseCallback<Schema$Operation> | BodyResponseCallback<Readable>
    ):
      | void
      | Promise<GaxiosResponseWithHTTP2<Schema$Operation>>
      | Promise<GaxiosResponseWithHTTP2<Readable>> {
      let params = (paramsOrCallback || {}) as Params$Resource$Instances$Demote;
      let options = (optionsOrCallback || {}) as MethodOptions;

      if (typeof paramsOrCallback === 'function') {
        callback = paramsOrCallback;
        params = {} as Params$Resource$Instances$Demote;
        options = {};
      }

      if (typeof optionsOrCallback === 'function') {
        callback = optionsOrCallback;
        options = {};
      }

      const rootUrl = options.rootUrl || 'https://sqladmin.googleapis.com/';
      const parameters = {
        options: Object.assign(
          {
            url: (
              rootUrl +
              '/sql/v1beta4/projects/{project}/instances/{instance}/demote'
            ).replace(/([^:]\/)\/+/g, '$1'),
            method: 'POST',
            apiVersion: '',
          },
          options
        ),
        params,
        requiredParams: ['project', 'instance'],
        pathParams: ['instance', 'project'],
        context: this.context,
      };
      if (callback) {
        createAPIRequest<Schema$Operation>(
          parameters,
          callback as BodyResponseCallback<unknown>
        );
      } else {
        return createAPIRequest<Schema$Operation>(parameters);
      }
    }

    /**
     * Demotes the stand-alone instance to be a Cloud SQL read replica for an external database server.
     * @example
     * ```js
     * // Before running the sample:
     * // - Enable the API at:
     * //   https://console.developers.google.com/apis/api/sqladmin.googleapis.com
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
     * const sqladmin = google.sqladmin('v1beta4');
     *
     * async function main() {
     *   const auth = new google.auth.GoogleAuth({
     *     // Scopes can be specified either as an array or as a single, space-delimited string.
     *     scopes: [
     *       'https://www.googleapis.com/auth/cloud-platform',
     *       'https://www.googleapis.com/auth/sqlservice.admin',
     *     ],
     *   });
     *
     *   // Acquire an auth client, and bind it to all future calls
     *   const authClient = await auth.getClient();
     *   google.options({auth: authClient});
     *
     *   // Do the magic
     *   const res = await sql.instances.demoteMaster({
     *     // Cloud SQL instance name.
     *     instance: 'placeholder-value',
     *     // Optional. Region of the Cloud SQL instance.
     *     location: 'placeholder-value',
     *     // ID of the project that contains the instance.
     *     project: 'placeholder-value',
     *
     *     // Request body metadata
     *     requestBody: {
     *       // request body parameters
     *       // {
     *       //   "demoteMasterContext": {}
     *       // }
     *     },
     *   });
     *   console.log(res.data);
     *
     *   // Example response
     *   // {
     *   //   "acquireSsrsLeaseContext": {},
     *   //   "apiWarning": {},
     *   //   "backupContext": {},
     *   //   "endTime": "my_endTime",
     *   //   "error": {},
     *   //   "exportContext": {},
     *   //   "importContext": {},
     *   //   "insertTime": "my_insertTime",
     *   //   "kind": "my_kind",
     *   //   "name": "my_name",
     *   //   "operationType": "my_operationType",
     *   //   "preCheckMajorVersionUpgradeContext": {},
     *   //   "selfLink": "my_selfLink",
     *   //   "startTime": "my_startTime",
     *   //   "startWorkloadCaptureContext": {},
     *   //   "startWorkloadReplayContext": {},
     *   //   "status": "my_status",
     *   //   "stopWorkloadCaptureContext": {},
     *   //   "stopWorkloadReplayContext": {},
     *   //   "subOperationType": {},
     *   //   "targetId": "my_targetId",
     *   //   "targetLink": "my_targetLink",
     *   //   "targetProject": "my_targetProject",
     *   //   "user": "my_user"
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
    demoteMaster(
      params: Params$Resource$Instances$Demotemaster,
      options: StreamMethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Readable>>;
    demoteMaster(
      params?: Params$Resource$Instances$Demotemaster,
      options?: MethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Schema$Operation>>;
    demoteMaster(
      params: Params$Resource$Instances$Demotemaster,
      options: StreamMethodOptions | BodyResponseCallback<Readable>,
      callback: BodyResponseCallback<Readable>
    ): void;
    demoteMaster(
      params: Params$Resource$Instances$Demotemaster,
      options: MethodOptions | BodyResponseCallback<Schema$Operation>,
      callback: BodyResponseCallback<Schema$Operation>
    ): void;
    demoteMaster(
      params: Params$Resource$Instances$Demotemaster,
      callback: BodyResponseCallback<Schema$Operation>
    ): void;
    demoteMaster(callback: BodyResponseCallback<Schema$Operation>): void;
    demoteMaster(
      paramsOrCallback?:
        | Params$Resource$Instances$Demotemaster
        | BodyResponseCallback<Schema$Operation>
        | BodyResponseCallback<Readable>,
      optionsOrCallback?:
        | MethodOptions
        | StreamMethodOptions
        | BodyResponseCallback<Schema$Operation>
        | BodyResponseCallback<Readable>,
      callback?:
        BodyResponseCallback<Schema$Operation> | BodyResponseCallback<Readable>
    ):
      | void
      | Promise<GaxiosResponseWithHTTP2<Schema$Operation>>
      | Promise<GaxiosResponseWithHTTP2<Readable>> {
      let params = (paramsOrCallback ||
        {}) as Params$Resource$Instances$Demotemaster;
      let options = (optionsOrCallback || {}) as MethodOptions;

      if (typeof paramsOrCallback === 'function') {
        callback = paramsOrCallback;
        params = {} as Params$Resource$Instances$Demotemaster;
        options = {};
      }

      if (typeof optionsOrCallback === 'function') {
        callback = optionsOrCallback;
        options = {};
      }

      const rootUrl = options.rootUrl || 'https://sqladmin.googleapis.com/';
      const parameters = {
        options: Object.assign(
          {
            url: (
              rootUrl +
              '/sql/v1beta4/projects/{project}/instances/{instance}/demoteMaster'
            ).replace(/([^:]\/)\/+/g, '$1'),
            method: 'POST',
            apiVersion: '',
          },
          options
        ),
        params,
        requiredParams: ['project', 'instance'],
        pathParams: ['instance', 'project'],
        context: this.context,
      };
      if (callback) {
        createAPIRequest<Schema$Operation>(
          parameters,
          callback as BodyResponseCallback<unknown>
        );
      } else {
        return createAPIRequest<Schema$Operation>(parameters);
      }
    }

    /**
     * Execute SQL statements.
     * @example
     * ```js
     * // Before running the sample:
     * // - Enable the API at:
     * //   https://console.developers.google.com/apis/api/sqladmin.googleapis.com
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
     * const sqladmin = google.sqladmin('v1beta4');
     *
     * async function main() {
     *   const auth = new google.auth.GoogleAuth({
     *     // Scopes can be specified either as an array or as a single, space-delimited string.
     *     scopes: [
     *       'https://www.googleapis.com/auth/cloud-platform',
     *       'https://www.googleapis.com/auth/sqlservice.admin',
     *     ],
     *   });
     *
     *   // Acquire an auth client, and bind it to all future calls
     *   const authClient = await auth.getClient();
     *   google.options({auth: authClient});
     *
     *   // Do the magic
     *   const res = await sql.instances.executeSql({
     *     // Required. Database instance ID. This does not include the project ID.
     *     instance: 'placeholder-value',
     *     // Optional. Region of the Cloud SQL instance.
     *     location: 'placeholder-value',
     *     // Required. Project ID of the project that contains the instance.
     *     project: 'placeholder-value',
     *
     *     // Request body metadata
     *     requestBody: {
     *       // request body parameters
     *       // {
     *       //   "application": "my_application",
     *       //   "autoIamAuthn": false,
     *       //   "database": "my_database",
     *       //   "partialResultMode": "my_partialResultMode",
     *       //   "passwordSecretVersion": "my_passwordSecretVersion",
     *       //   "rowLimit": "my_rowLimit",
     *       //   "sqlStatement": "my_sqlStatement",
     *       //   "user": "my_user"
     *       // }
     *     },
     *   });
     *   console.log(res.data);
     *
     *   // Example response
     *   // {
     *   //   "messages": [],
     *   //   "metadata": {},
     *   //   "results": [],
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
    executeSql(
      params: Params$Resource$Instances$Executesql,
      options: StreamMethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Readable>>;
    executeSql(
      params?: Params$Resource$Instances$Executesql,
      options?: MethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Schema$SqlInstancesExecuteSqlResponse>>;
    executeSql(
      params: Params$Resource$Instances$Executesql,
      options: StreamMethodOptions | BodyResponseCallback<Readable>,
      callback: BodyResponseCallback<Readable>
    ): void;
    executeSql(
      params: Params$Resource$Instances$Executesql,
      options:
        | MethodOptions
        | BodyResponseCallback<Schema$SqlInstancesExecuteSqlResponse>,
      callback: BodyResponseCallback<Schema$SqlInstancesExecuteSqlResponse>
    ): void;
    executeSql(
      params: Params$Resource$Instances$Executesql,
      callback: BodyResponseCallback<Schema$SqlInstancesExecuteSqlResponse>
    ): void;
    executeSql(
      callback: BodyResponseCallback<Schema$SqlInstancesExecuteSqlResponse>
    ): void;
    executeSql(
      paramsOrCallback?:
        | Params$Resource$Instances$Executesql
        | BodyResponseCallback<Schema$SqlInstancesExecuteSqlResponse>
        | BodyResponseCallback<Readable>,
      optionsOrCallback?:
        | MethodOptions
        | StreamMethodOptions
        | BodyResponseCallback<Schema$SqlInstancesExecuteSqlResponse>
        | BodyResponseCallback<Readable>,
      callback?:
        | BodyResponseCallback<Schema$SqlInstancesExecuteSqlResponse>
        | BodyResponseCallback<Readable>
    ):
      | void
      | Promise<GaxiosResponseWithHTTP2<Schema$SqlInstancesExecuteSqlResponse>>
      | Promise<GaxiosResponseWithHTTP2<Readable>> {
      let params = (paramsOrCallback ||
        {}) as Params$Resource$Instances$Executesql;
      let options = (optionsOrCallback || {}) as MethodOptions;

      if (typeof paramsOrCallback === 'function') {
        callback = paramsOrCallback;
        params = {} as Params$Resource$Instances$Executesql;
        options = {};
      }

      if (typeof optionsOrCallback === 'function') {
        callback = optionsOrCallback;
        options = {};
      }

      const rootUrl = options.rootUrl || 'https://sqladmin.googleapis.com/';
      const parameters = {
        options: Object.assign(
          {
            url: (
              rootUrl +
              '/sql/v1beta4/projects/{project}/instances/{instance}/executeSql'
            ).replace(/([^:]\/)\/+/g, '$1'),
            method: 'POST',
            apiVersion: '',
          },
          options
        ),
        params,
        requiredParams: ['project', 'instance'],
        pathParams: ['instance', 'project'],
        context: this.context,
      };
      if (callback) {
        createAPIRequest<Schema$SqlInstancesExecuteSqlResponse>(
          parameters,
          callback as BodyResponseCallback<unknown>
        );
      } else {
        return createAPIRequest<Schema$SqlInstancesExecuteSqlResponse>(
          parameters
        );
      }
    }

    /**
     * Execute SQL statements in read-only mode.
     * @example
     * ```js
     * // Before running the sample:
     * // - Enable the API at:
     * //   https://console.developers.google.com/apis/api/sqladmin.googleapis.com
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
     * const sqladmin = google.sqladmin('v1beta4');
     *
     * async function main() {
     *   const auth = new google.auth.GoogleAuth({
     *     // Scopes can be specified either as an array or as a single, space-delimited string.
     *     scopes: [
     *       'https://www.googleapis.com/auth/cloud-platform',
     *       'https://www.googleapis.com/auth/sqlservice.admin',
     *     ],
     *   });
     *
     *   // Acquire an auth client, and bind it to all future calls
     *   const authClient = await auth.getClient();
     *   google.options({auth: authClient});
     *
     *   // Do the magic
     *   const res = await sql.instances.executeSqlReadOnly({
     *     // Required. Database instance ID. This does not include the project ID.
     *     instance: 'placeholder-value',
     *     // Optional. Region of the Cloud SQL instance.
     *     location: 'placeholder-value',
     *     // Required. Project ID of the project that contains the instance.
     *     project: 'placeholder-value',
     *
     *     // Request body metadata
     *     requestBody: {
     *       // request body parameters
     *       // {
     *       //   "autoIamAuthn": false,
     *       //   "database": "my_database",
     *       //   "passwordSecretVersion": "my_passwordSecretVersion",
     *       //   "rowLimit": "my_rowLimit",
     *       //   "sqlStatement": "my_sqlStatement",
     *       //   "user": "my_user"
     *       // }
     *     },
     *   });
     *   console.log(res.data);
     *
     *   // Example response
     *   // {
     *   //   "messages": [],
     *   //   "metadata": {},
     *   //   "results": [],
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
    executeSqlReadOnly(
      params: Params$Resource$Instances$Executesqlreadonly,
      options: StreamMethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Readable>>;
    executeSqlReadOnly(
      params?: Params$Resource$Instances$Executesqlreadonly,
      options?: MethodOptions
    ): Promise<
      GaxiosResponseWithHTTP2<Schema$SqlInstancesExecuteSqlReadOnlyResponse>
    >;
    executeSqlReadOnly(
      params: Params$Resource$Instances$Executesqlreadonly,
      options: StreamMethodOptions | BodyResponseCallback<Readable>,
      callback: BodyResponseCallback<Readable>
    ): void;
    executeSqlReadOnly(
      params: Params$Resource$Instances$Executesqlreadonly,
      options:
        | MethodOptions
        | BodyResponseCallback<Schema$SqlInstancesExecuteSqlReadOnlyResponse>,
      callback: BodyResponseCallback<Schema$SqlInstancesExecuteSqlReadOnlyResponse>
    ): void;
    executeSqlReadOnly(
      params: Params$Resource$Instances$Executesqlreadonly,
      callback: BodyResponseCallback<Schema$SqlInstancesExecuteSqlReadOnlyResponse>
    ): void;
    executeSqlReadOnly(
      callback: BodyResponseCallback<Schema$SqlInstancesExecuteSqlReadOnlyResponse>
    ): void;
    executeSqlReadOnly(
      paramsOrCallback?:
        | Params$Resource$Instances$Executesqlreadonly
        | BodyResponseCallback<Schema$SqlInstancesExecuteSqlReadOnlyResponse>
        | BodyResponseCallback<Readable>,
      optionsOrCallback?:
        | MethodOptions
        | StreamMethodOptions
        | BodyResponseCallback<Schema$SqlInstancesExecuteSqlReadOnlyResponse>
        | BodyResponseCallback<Readable>,
      callback?:
        | BodyResponseCallback<Schema$SqlInstancesExecuteSqlReadOnlyResponse>
        | BodyResponseCallback<Readable>
    ):
      | void
      | Promise<
          GaxiosResponseWithHTTP2<Schema$SqlInstancesExecuteSqlReadOnlyResponse>
        >
      | Promise<GaxiosResponseWithHTTP2<Readable>> {
      let params = (paramsOrCallback ||
        {}) as Params$Resource$Instances$Executesqlreadonly;
      let options = (optionsOrCallback || {}) as MethodOptions;

      if (typeof paramsOrCallback === 'function') {
        callback = paramsOrCallback;
        params = {} as Params$Resource$Instances$Executesqlreadonly;
        options = {};
      }

      if (typeof optionsOrCallback === 'function') {
        callback = optionsOrCallback;
        options = {};
      }

      const rootUrl = options.rootUrl || 'https://sqladmin.googleapis.com/';
      const parameters = {
        options: Object.assign(
          {
            url: (
              rootUrl +
              '/sql/v1beta4/projects/{project}/instances/{instance}/executeSqlReadOnly'
            ).replace(/([^:]\/)\/+/g, '$1'),
            method: 'POST',
            apiVersion: '',
          },
          options
        ),
        params,
        requiredParams: ['project', 'instance'],
        pathParams: ['instance', 'project'],
        context: this.context,
      };
      if (callback) {
        createAPIRequest<Schema$SqlInstancesExecuteSqlReadOnlyResponse>(
          parameters,
          callback as BodyResponseCallback<unknown>
        );
      } else {
        return createAPIRequest<Schema$SqlInstancesExecuteSqlReadOnlyResponse>(
          parameters
        );
      }
    }

    /**
     * Exports data from a Cloud SQL instance to a Cloud Storage bucket as a SQL dump or CSV file.
     * @example
     * ```js
     * // Before running the sample:
     * // - Enable the API at:
     * //   https://console.developers.google.com/apis/api/sqladmin.googleapis.com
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
     * const sqladmin = google.sqladmin('v1beta4');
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
     *   const res = await sql.instances.export({
     *     // The Cloud SQL instance ID. This doesn't include the project ID.
     *     instance: 'placeholder-value',
     *     // Optional. Region of the Cloud SQL instance.
     *     location: 'placeholder-value',
     *     // Project ID of the project that contains the instance to be exported.
     *     project: 'placeholder-value',
     *
     *     // Request body metadata
     *     requestBody: {
     *       // request body parameters
     *       // {
     *       //   "exportContext": {}
     *       // }
     *     },
     *   });
     *   console.log(res.data);
     *
     *   // Example response
     *   // {
     *   //   "acquireSsrsLeaseContext": {},
     *   //   "apiWarning": {},
     *   //   "backupContext": {},
     *   //   "endTime": "my_endTime",
     *   //   "error": {},
     *   //   "exportContext": {},
     *   //   "importContext": {},
     *   //   "insertTime": "my_insertTime",
     *   //   "kind": "my_kind",
     *   //   "name": "my_name",
     *   //   "operationType": "my_operationType",
     *   //   "preCheckMajorVersionUpgradeContext": {},
     *   //   "selfLink": "my_selfLink",
     *   //   "startTime": "my_startTime",
     *   //   "startWorkloadCaptureContext": {},
     *   //   "startWorkloadReplayContext": {},
     *   //   "status": "my_status",
     *   //   "stopWorkloadCaptureContext": {},
     *   //   "stopWorkloadReplayContext": {},
     *   //   "subOperationType": {},
     *   //   "targetId": "my_targetId",
     *   //   "targetLink": "my_targetLink",
     *   //   "targetProject": "my_targetProject",
     *   //   "user": "my_user"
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
    export(
      params: Params$Resource$Instances$Export,
      options: StreamMethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Readable>>;
    export(
      params?: Params$Resource$Instances$Export,
      options?: MethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Schema$Operation>>;
    export(
      params: Params$Resource$Instances$Export,
      options: StreamMethodOptions | BodyResponseCallback<Readable>,
      callback: BodyResponseCallback<Readable>
    ): void;
    export(
      params: Params$Resource$Instances$Export,
      options: MethodOptions | BodyResponseCallback<Schema$Operation>,
      callback: BodyResponseCallback<Schema$Operation>
    ): void;
    export(
      params: Params$Resource$Instances$Export,
      callback: BodyResponseCallback<Schema$Operation>
    ): void;
    export(callback: BodyResponseCallback<Schema$Operation>): void;
    export(
      paramsOrCallback?:
        | Params$Resource$Instances$Export
        | BodyResponseCallback<Schema$Operation>
        | BodyResponseCallback<Readable>,
      optionsOrCallback?:
        | MethodOptions
        | StreamMethodOptions
        | BodyResponseCallback<Schema$Operation>
        | BodyResponseCallback<Readable>,
      callback?:
        BodyResponseCallback<Schema$Operation> | BodyResponseCallback<Readable>
    ):
      | void
      | Promise<GaxiosResponseWithHTTP2<Schema$Operation>>
      | Promise<GaxiosResponseWithHTTP2<Readable>> {
      let params = (paramsOrCallback || {}) as Params$Resource$Instances$Export;
      let options = (optionsOrCallback || {}) as MethodOptions;

      if (typeof paramsOrCallback === 'function') {
        callback = paramsOrCallback;
        params = {} as Params$Resource$Instances$Export;
        options = {};
      }

      if (typeof optionsOrCallback === 'function') {
        callback = optionsOrCallback;
        options = {};
      }

      const rootUrl = options.rootUrl || 'https://sqladmin.googleapis.com/';
      const parameters = {
        options: Object.assign(
          {
            url: (
              rootUrl +
              '/sql/v1beta4/projects/{project}/instances/{instance}/export'
            ).replace(/([^:]\/)\/+/g, '$1'),
            method: 'POST',
            apiVersion: '',
          },
          options
        ),
        params,
        requiredParams: ['project', 'instance'],
        pathParams: ['instance', 'project'],
        context: this.context,
      };
      if (callback) {
        createAPIRequest<Schema$Operation>(
          parameters,
          callback as BodyResponseCallback<unknown>
        );
      } else {
        return createAPIRequest<Schema$Operation>(parameters);
      }
    }

    /**
     * Initiates a manual failover of a high availability (HA) primary instance to a standby instance, which becomes the primary instance. Users are then rerouted to the new primary. For more information, see the [Overview of high availability](https://cloud.google.com/sql/docs/mysql/high-availability) page in the Cloud SQL documentation. If using Legacy HA (MySQL only), this causes the instance to failover to its failover replica instance.
     * @example
     * ```js
     * // Before running the sample:
     * // - Enable the API at:
     * //   https://console.developers.google.com/apis/api/sqladmin.googleapis.com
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
     * const sqladmin = google.sqladmin('v1beta4');
     *
     * async function main() {
     *   const auth = new google.auth.GoogleAuth({
     *     // Scopes can be specified either as an array or as a single, space-delimited string.
     *     scopes: [
     *       'https://www.googleapis.com/auth/cloud-platform',
     *       'https://www.googleapis.com/auth/sqlservice.admin',
     *     ],
     *   });
     *
     *   // Acquire an auth client, and bind it to all future calls
     *   const authClient = await auth.getClient();
     *   google.options({auth: authClient});
     *
     *   // Do the magic
     *   const res = await sql.instances.failover({
     *     // Cloud SQL instance ID. This does not include the project ID.
     *     instance: 'placeholder-value',
     *     // Optional. Region of the Cloud SQL instance.
     *     location: 'placeholder-value',
     *     // ID of the project that contains the read replica.
     *     project: 'placeholder-value',
     *
     *     // Request body metadata
     *     requestBody: {
     *       // request body parameters
     *       // {
     *       //   "failoverContext": {}
     *       // }
     *     },
     *   });
     *   console.log(res.data);
     *
     *   // Example response
     *   // {
     *   //   "acquireSsrsLeaseContext": {},
     *   //   "apiWarning": {},
     *   //   "backupContext": {},
     *   //   "endTime": "my_endTime",
     *   //   "error": {},
     *   //   "exportContext": {},
     *   //   "importContext": {},
     *   //   "insertTime": "my_insertTime",
     *   //   "kind": "my_kind",
     *   //   "name": "my_name",
     *   //   "operationType": "my_operationType",
     *   //   "preCheckMajorVersionUpgradeContext": {},
     *   //   "selfLink": "my_selfLink",
     *   //   "startTime": "my_startTime",
     *   //   "startWorkloadCaptureContext": {},
     *   //   "startWorkloadReplayContext": {},
     *   //   "status": "my_status",
     *   //   "stopWorkloadCaptureContext": {},
     *   //   "stopWorkloadReplayContext": {},
     *   //   "subOperationType": {},
     *   //   "targetId": "my_targetId",
     *   //   "targetLink": "my_targetLink",
     *   //   "targetProject": "my_targetProject",
     *   //   "user": "my_user"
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
    failover(
      params: Params$Resource$Instances$Failover,
      options: StreamMethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Readable>>;
    failover(
      params?: Params$Resource$Instances$Failover,
      options?: MethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Schema$Operation>>;
    failover(
      params: Params$Resource$Instances$Failover,
      options: StreamMethodOptions | BodyResponseCallback<Readable>,
      callback: BodyResponseCallback<Readable>
    ): void;
    failover(
      params: Params$Resource$Instances$Failover,
      options: MethodOptions | BodyResponseCallback<Schema$Operation>,
      callback: BodyResponseCallback<Schema$Operation>
    ): void;
    failover(
      params: Params$Resource$Instances$Failover,
      callback: BodyResponseCallback<Schema$Operation>
    ): void;
    failover(callback: BodyResponseCallback<Schema$Operation>): void;
    failover(
      paramsOrCallback?:
        | Params$Resource$Instances$Failover
        | BodyResponseCallback<Schema$Operation>
        | BodyResponseCallback<Readable>,
      optionsOrCallback?:
        | MethodOptions
        | StreamMethodOptions
        | BodyResponseCallback<Schema$Operation>
        | BodyResponseCallback<Readable>,
      callback?:
        BodyResponseCallback<Schema$Operation> | BodyResponseCallback<Readable>
    ):
      | void
      | Promise<GaxiosResponseWithHTTP2<Schema$Operation>>
      | Promise<GaxiosResponseWithHTTP2<Readable>> {
      let params = (paramsOrCallback ||
        {}) as Params$Resource$Instances$Failover;
      let options = (optionsOrCallback || {}) as MethodOptions;

      if (typeof paramsOrCallback === 'function') {
        callback = paramsOrCallback;
        params = {} as Params$Resource$Instances$Failover;
        options = {};
      }

      if (typeof optionsOrCallback === 'function') {
        callback = optionsOrCallback;
        options = {};
      }

      const rootUrl = options.rootUrl || 'https://sqladmin.googleapis.com/';
      const parameters = {
        options: Object.assign(
          {
            url: (
              rootUrl +
              '/sql/v1beta4/projects/{project}/instances/{instance}/failover'
            ).replace(/([^:]\/)\/+/g, '$1'),
            method: 'POST',
            apiVersion: '',
          },
          options
        ),
        params,
        requiredParams: ['project', 'instance'],
        pathParams: ['instance', 'project'],
        context: this.context,
      };
      if (callback) {
        createAPIRequest<Schema$Operation>(
          parameters,
          callback as BodyResponseCallback<unknown>
        );
      } else {
        return createAPIRequest<Schema$Operation>(parameters);
      }
    }

    /**
     * Retrieves a resource containing information about a Cloud SQL instance.
     * @example
     * ```js
     * // Before running the sample:
     * // - Enable the API at:
     * //   https://console.developers.google.com/apis/api/sqladmin.googleapis.com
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
     * const sqladmin = google.sqladmin('v1beta4');
     *
     * async function main() {
     *   const auth = new google.auth.GoogleAuth({
     *     // Scopes can be specified either as an array or as a single, space-delimited string.
     *     scopes: [
     *       'https://www.googleapis.com/auth/cloud-platform',
     *       'https://www.googleapis.com/auth/sqlservice.admin',
     *     ],
     *   });
     *
     *   // Acquire an auth client, and bind it to all future calls
     *   const authClient = await auth.getClient();
     *   google.options({auth: authClient});
     *
     *   // Do the magic
     *   const res = await sql.instances.get({
     *     // Database instance ID. This does not include the project ID.
     *     instance: 'placeholder-value',
     *     // Optional. Region of the Cloud SQL instance.
     *     location: 'placeholder-value',
     *     // Project ID of the project that contains the instance.
     *     project: 'placeholder-value',
     *   });
     *   console.log(res.data);
     *
     *   // Example response
     *   // {
     *   //   "availableMaintenanceVersions": [],
     *   //   "backendType": "my_backendType",
     *   //   "connectionName": "my_connectionName",
     *   //   "createTime": "my_createTime",
     *   //   "currentDiskSize": "my_currentDiskSize",
     *   //   "databaseCenterIntegration": "my_databaseCenterIntegration",
     *   //   "databaseCenterIntegrationEnabled": false,
     *   //   "databaseInstalledVersion": "my_databaseInstalledVersion",
     *   //   "databaseVersion": "my_databaseVersion",
     *   //   "deploymentInfo": {},
     *   //   "diskEncryptionConfiguration": {},
     *   //   "diskEncryptionStatus": {},
     *   //   "dnsName": "my_dnsName",
     *   //   "dnsNames": [],
     *   //   "etag": "my_etag",
     *   //   "failoverReplica": {},
     *   //   "gceZone": "my_gceZone",
     *   //   "geminiConfig": {},
     *   //   "includeReplicasForMajorVersionUpgrade": false,
     *   //   "instanceType": "my_instanceType",
     *   //   "ipAddresses": [],
     *   //   "ipv6Address": "my_ipv6Address",
     *   //   "kind": "my_kind",
     *   //   "maintenanceVersion": "my_maintenanceVersion",
     *   //   "masterInstanceName": "my_masterInstanceName",
     *   //   "maxDiskSize": "my_maxDiskSize",
     *   //   "name": "my_name",
     *   //   "nodeCount": 0,
     *   //   "nodes": [],
     *   //   "onPremisesConfiguration": {},
     *   //   "outOfDiskReport": {},
     *   //   "primaryDnsName": "my_primaryDnsName",
     *   //   "project": "my_project",
     *   //   "pscServiceAttachmentLink": "my_pscServiceAttachmentLink",
     *   //   "region": "my_region",
     *   //   "replicaConfiguration": {},
     *   //   "replicaNames": [],
     *   //   "replicationCluster": {},
     *   //   "rootPassword": "my_rootPassword",
     *   //   "satisfiesPzi": false,
     *   //   "satisfiesPzs": false,
     *   //   "scheduledMaintenance": {},
     *   //   "secondaryGceZone": "my_secondaryGceZone",
     *   //   "selfLink": "my_selfLink",
     *   //   "serverCaCert": {},
     *   //   "serviceAccountEmailAddress": "my_serviceAccountEmailAddress",
     *   //   "settings": {},
     *   //   "skipPrecheck": false,
     *   //   "sqlNetworkArchitecture": "my_sqlNetworkArchitecture",
     *   //   "state": "my_state",
     *   //   "suspensionReason": [],
     *   //   "switchTransactionLogsToCloudStorageEnabled": false,
     *   //   "tags": {},
     *   //   "upgradableDatabaseVersions": [],
     *   //   "workloadCaptureConfig": {},
     *   //   "workloadReplayConfig": {},
     *   //   "writeEndpoint": "my_writeEndpoint"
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
      params: Params$Resource$Instances$Get,
      options: StreamMethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Readable>>;
    get(
      params?: Params$Resource$Instances$Get,
      options?: MethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Schema$DatabaseInstance>>;
    get(
      params: Params$Resource$Instances$Get,
      options: StreamMethodOptions | BodyResponseCallback<Readable>,
      callback: BodyResponseCallback<Readable>
    ): void;
    get(
      params: Params$Resource$Instances$Get,
      options: MethodOptions | BodyResponseCallback<Schema$DatabaseInstance>,
      callback: BodyResponseCallback<Schema$DatabaseInstance>
    ): void;
    get(
      params: Params$Resource$Instances$Get,
      callback: BodyResponseCallback<Schema$DatabaseInstance>
    ): void;
    get(callback: BodyResponseCallback<Schema$DatabaseInstance>): void;
    get(
      paramsOrCallback?:
        | Params$Resource$Instances$Get
        | BodyResponseCallback<Schema$DatabaseInstance>
        | BodyResponseCallback<Readable>,
      optionsOrCallback?:
        | MethodOptions
        | StreamMethodOptions
        | BodyResponseCallback<Schema$DatabaseInstance>
        | BodyResponseCallback<Readable>,
      callback?:
        | BodyResponseCallback<Schema$DatabaseInstance>
        | BodyResponseCallback<Readable>
    ):
      | void
      | Promise<GaxiosResponseWithHTTP2<Schema$DatabaseInstance>>
      | Promise<GaxiosResponseWithHTTP2<Readable>> {
      let params = (paramsOrCallback || {}) as Params$Resource$Instances$Get;
      let options = (optionsOrCallback || {}) as MethodOptions;

      if (typeof paramsOrCallback === 'function') {
        callback = paramsOrCallback;
        params = {} as Params$Resource$Instances$Get;
        options = {};
      }

      if (typeof optionsOrCallback === 'function') {
        callback = optionsOrCallback;
        options = {};
      }

      const rootUrl = options.rootUrl || 'https://sqladmin.googleapis.com/';
      const parameters = {
        options: Object.assign(
          {
            url: (
              rootUrl + '/sql/v1beta4/projects/{project}/instances/{instance}'
            ).replace(/([^:]\/)\/+/g, '$1'),
            method: 'GET',
            apiVersion: '',
          },
          options
        ),
        params,
        requiredParams: ['project', 'instance'],
        pathParams: ['instance', 'project'],
        context: this.context,
      };
      if (callback) {
        createAPIRequest<Schema$DatabaseInstance>(
          parameters,
          callback as BodyResponseCallback<unknown>
        );
      } else {
        return createAPIRequest<Schema$DatabaseInstance>(parameters);
      }
    }

    /**
     * Imports data into a Cloud SQL instance from a SQL dump or CSV file in Cloud Storage.
     * @example
     * ```js
     * // Before running the sample:
     * // - Enable the API at:
     * //   https://console.developers.google.com/apis/api/sqladmin.googleapis.com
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
     * const sqladmin = google.sqladmin('v1beta4');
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
     *   const res = await sql.instances.import({
     *     // Cloud SQL instance ID. This does not include the project ID.
     *     instance: 'placeholder-value',
     *     // Optional. Region of the Cloud SQL instance.
     *     location: 'placeholder-value',
     *     // Project ID of the project that contains the instance.
     *     project: 'placeholder-value',
     *
     *     // Request body metadata
     *     requestBody: {
     *       // request body parameters
     *       // {
     *       //   "importContext": {}
     *       // }
     *     },
     *   });
     *   console.log(res.data);
     *
     *   // Example response
     *   // {
     *   //   "acquireSsrsLeaseContext": {},
     *   //   "apiWarning": {},
     *   //   "backupContext": {},
     *   //   "endTime": "my_endTime",
     *   //   "error": {},
     *   //   "exportContext": {},
     *   //   "importContext": {},
     *   //   "insertTime": "my_insertTime",
     *   //   "kind": "my_kind",
     *   //   "name": "my_name",
     *   //   "operationType": "my_operationType",
     *   //   "preCheckMajorVersionUpgradeContext": {},
     *   //   "selfLink": "my_selfLink",
     *   //   "startTime": "my_startTime",
     *   //   "startWorkloadCaptureContext": {},
     *   //   "startWorkloadReplayContext": {},
     *   //   "status": "my_status",
     *   //   "stopWorkloadCaptureContext": {},
     *   //   "stopWorkloadReplayContext": {},
     *   //   "subOperationType": {},
     *   //   "targetId": "my_targetId",
     *   //   "targetLink": "my_targetLink",
     *   //   "targetProject": "my_targetProject",
     *   //   "user": "my_user"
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
    import(
      params: Params$Resource$Instances$Import,
      options: StreamMethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Readable>>;
    import(
      params?: Params$Resource$Instances$Import,
      options?: MethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Schema$Operation>>;
    import(
      params: Params$Resource$Instances$Import,
      options: StreamMethodOptions | BodyResponseCallback<Readable>,
      callback: BodyResponseCallback<Readable>
    ): void;
    import(
      params: Params$Resource$Instances$Import,
      options: MethodOptions | BodyResponseCallback<Schema$Operation>,
      callback: BodyResponseCallback<Schema$Operation>
    ): void;
    import(
      params: Params$Resource$Instances$Import,
      callback: BodyResponseCallback<Schema$Operation>
    ): void;
    import(callback: BodyResponseCallback<Schema$Operation>): void;
    import(
      paramsOrCallback?:
        | Params$Resource$Instances$Import
        | BodyResponseCallback<Schema$Operation>
        | BodyResponseCallback<Readable>,
      optionsOrCallback?:
        | MethodOptions
        | StreamMethodOptions
        | BodyResponseCallback<Schema$Operation>
        | BodyResponseCallback<Readable>,
      callback?:
        BodyResponseCallback<Schema$Operation> | BodyResponseCallback<Readable>
    ):
      | void
      | Promise<GaxiosResponseWithHTTP2<Schema$Operation>>
      | Promise<GaxiosResponseWithHTTP2<Readable>> {
      let params = (paramsOrCallback || {}) as Params$Resource$Instances$Import;
      let options = (optionsOrCallback || {}) as MethodOptions;

      if (typeof paramsOrCallback === 'function') {
        callback = paramsOrCallback;
        params = {} as Params$Resource$Instances$Import;
        options = {};
      }

      if (typeof optionsOrCallback === 'function') {
        callback = optionsOrCallback;
        options = {};
      }

      const rootUrl = options.rootUrl || 'https://sqladmin.googleapis.com/';
      const parameters = {
        options: Object.assign(
          {
            url: (
              rootUrl +
              '/sql/v1beta4/projects/{project}/instances/{instance}/import'
            ).replace(/([^:]\/)\/+/g, '$1'),
            method: 'POST',
            apiVersion: '',
          },
          options
        ),
        params,
        requiredParams: ['project', 'instance'],
        pathParams: ['instance', 'project'],
        context: this.context,
      };
      if (callback) {
        createAPIRequest<Schema$Operation>(
          parameters,
          callback as BodyResponseCallback<unknown>
        );
      } else {
        return createAPIRequest<Schema$Operation>(parameters);
      }
    }

    /**
     * Creates a new Cloud SQL instance.
     * @example
     * ```js
     * // Before running the sample:
     * // - Enable the API at:
     * //   https://console.developers.google.com/apis/api/sqladmin.googleapis.com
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
     * const sqladmin = google.sqladmin('v1beta4');
     *
     * async function main() {
     *   const auth = new google.auth.GoogleAuth({
     *     // Scopes can be specified either as an array or as a single, space-delimited string.
     *     scopes: [
     *       'https://www.googleapis.com/auth/cloud-platform',
     *       'https://www.googleapis.com/auth/sqlservice.admin',
     *     ],
     *   });
     *
     *   // Acquire an auth client, and bind it to all future calls
     *   const authClient = await auth.getClient();
     *   google.options({auth: authClient});
     *
     *   // Do the magic
     *   const res = await sql.instances.insert({
     *     // Optional. Region of the Cloud SQL instance.
     *     location: 'placeholder-value',
     *     // Project ID of the project to which the newly created Cloud SQL instances should belong.
     *     project: 'placeholder-value',
     *
     *     // Request body metadata
     *     requestBody: {
     *       // request body parameters
     *       // {
     *       //   "availableMaintenanceVersions": [],
     *       //   "backendType": "my_backendType",
     *       //   "connectionName": "my_connectionName",
     *       //   "createTime": "my_createTime",
     *       //   "currentDiskSize": "my_currentDiskSize",
     *       //   "databaseCenterIntegration": "my_databaseCenterIntegration",
     *       //   "databaseCenterIntegrationEnabled": false,
     *       //   "databaseInstalledVersion": "my_databaseInstalledVersion",
     *       //   "databaseVersion": "my_databaseVersion",
     *       //   "deploymentInfo": {},
     *       //   "diskEncryptionConfiguration": {},
     *       //   "diskEncryptionStatus": {},
     *       //   "dnsName": "my_dnsName",
     *       //   "dnsNames": [],
     *       //   "etag": "my_etag",
     *       //   "failoverReplica": {},
     *       //   "gceZone": "my_gceZone",
     *       //   "geminiConfig": {},
     *       //   "includeReplicasForMajorVersionUpgrade": false,
     *       //   "instanceType": "my_instanceType",
     *       //   "ipAddresses": [],
     *       //   "ipv6Address": "my_ipv6Address",
     *       //   "kind": "my_kind",
     *       //   "maintenanceVersion": "my_maintenanceVersion",
     *       //   "masterInstanceName": "my_masterInstanceName",
     *       //   "maxDiskSize": "my_maxDiskSize",
     *       //   "name": "my_name",
     *       //   "nodeCount": 0,
     *       //   "nodes": [],
     *       //   "onPremisesConfiguration": {},
     *       //   "outOfDiskReport": {},
     *       //   "primaryDnsName": "my_primaryDnsName",
     *       //   "project": "my_project",
     *       //   "pscServiceAttachmentLink": "my_pscServiceAttachmentLink",
     *       //   "region": "my_region",
     *       //   "replicaConfiguration": {},
     *       //   "replicaNames": [],
     *       //   "replicationCluster": {},
     *       //   "rootPassword": "my_rootPassword",
     *       //   "satisfiesPzi": false,
     *       //   "satisfiesPzs": false,
     *       //   "scheduledMaintenance": {},
     *       //   "secondaryGceZone": "my_secondaryGceZone",
     *       //   "selfLink": "my_selfLink",
     *       //   "serverCaCert": {},
     *       //   "serviceAccountEmailAddress": "my_serviceAccountEmailAddress",
     *       //   "settings": {},
     *       //   "skipPrecheck": false,
     *       //   "sqlNetworkArchitecture": "my_sqlNetworkArchitecture",
     *       //   "state": "my_state",
     *       //   "suspensionReason": [],
     *       //   "switchTransactionLogsToCloudStorageEnabled": false,
     *       //   "tags": {},
     *       //   "upgradableDatabaseVersions": [],
     *       //   "workloadCaptureConfig": {},
     *       //   "workloadReplayConfig": {},
     *       //   "writeEndpoint": "my_writeEndpoint"
     *       // }
     *     },
     *   });
     *   console.log(res.data);
     *
     *   // Example response
     *   // {
     *   //   "acquireSsrsLeaseContext": {},
     *   //   "apiWarning": {},
     *   //   "backupContext": {},
     *   //   "endTime": "my_endTime",
     *   //   "error": {},
     *   //   "exportContext": {},
     *   //   "importContext": {},
     *   //   "insertTime": "my_insertTime",
     *   //   "kind": "my_kind",
     *   //   "name": "my_name",
     *   //   "operationType": "my_operationType",
     *   //   "preCheckMajorVersionUpgradeContext": {},
     *   //   "selfLink": "my_selfLink",
     *   //   "startTime": "my_startTime",
     *   //   "startWorkloadCaptureContext": {},
     *   //   "startWorkloadReplayContext": {},
     *   //   "status": "my_status",
     *   //   "stopWorkloadCaptureContext": {},
     *   //   "stopWorkloadReplayContext": {},
     *   //   "subOperationType": {},
     *   //   "targetId": "my_targetId",
     *   //   "targetLink": "my_targetLink",
     *   //   "targetProject": "my_targetProject",
     *   //   "user": "my_user"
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
      params: Params$Resource$Instances$Insert,
      options: StreamMethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Readable>>;
    insert(
      params?: Params$Resource$Instances$Insert,
      options?: MethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Schema$Operation>>;
    insert(
      params: Params$Resource$Instances$Insert,
      options: StreamMethodOptions | BodyResponseCallback<Readable>,
      callback: BodyResponseCallback<Readable>
    ): void;
    insert(
      params: Params$Resource$Instances$Insert,
      options: MethodOptions | BodyResponseCallback<Schema$Operation>,
      callback: BodyResponseCallback<Schema$Operation>
    ): void;
    insert(
      params: Params$Resource$Instances$Insert,
      callback: BodyResponseCallback<Schema$Operation>
    ): void;
    insert(callback: BodyResponseCallback<Schema$Operation>): void;
    insert(
      paramsOrCallback?:
        | Params$Resource$Instances$Insert
        | BodyResponseCallback<Schema$Operation>
        | BodyResponseCallback<Readable>,
      optionsOrCallback?:
        | MethodOptions
        | StreamMethodOptions
        | BodyResponseCallback<Schema$Operation>
        | BodyResponseCallback<Readable>,
      callback?:
        BodyResponseCallback<Schema$Operation> | BodyResponseCallback<Readable>
    ):
      | void
      | Promise<GaxiosResponseWithHTTP2<Schema$Operation>>
      | Promise<GaxiosResponseWithHTTP2<Readable>> {
      let params = (paramsOrCallback || {}) as Params$Resource$Instances$Insert;
      let options = (optionsOrCallback || {}) as MethodOptions;

      if (typeof paramsOrCallback === 'function') {
        callback = paramsOrCallback;
        params = {} as Params$Resource$Instances$Insert;
        options = {};
      }

      if (typeof optionsOrCallback === 'function') {
        callback = optionsOrCallback;
        options = {};
      }

      const rootUrl = options.rootUrl || 'https://sqladmin.googleapis.com/';
      const parameters = {
        options: Object.assign(
          {
            url: (
              rootUrl + '/sql/v1beta4/projects/{project}/instances'
            ).replace(/([^:]\/)\/+/g, '$1'),
            method: 'POST',
            apiVersion: '',
          },
          options
        ),
        params,
        requiredParams: ['project'],
        pathParams: ['project'],
        context: this.context,
      };
      if (callback) {
        createAPIRequest<Schema$Operation>(
          parameters,
          callback as BodyResponseCallback<unknown>
        );
      } else {
        return createAPIRequest<Schema$Operation>(parameters);
      }
    }

    /**
     * Lists instances under a given project.
     * @example
     * ```js
     * // Before running the sample:
     * // - Enable the API at:
     * //   https://console.developers.google.com/apis/api/sqladmin.googleapis.com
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
     * const sqladmin = google.sqladmin('v1beta4');
     *
     * async function main() {
     *   const auth = new google.auth.GoogleAuth({
     *     // Scopes can be specified either as an array or as a single, space-delimited string.
     *     scopes: [
     *       'https://www.googleapis.com/auth/cloud-platform',
     *       'https://www.googleapis.com/auth/sqlservice.admin',
     *     ],
     *   });
     *
     *   // Acquire an auth client, and bind it to all future calls
     *   const authClient = await auth.getClient();
     *   google.options({auth: authClient});
     *
     *   // Do the magic
     *   const res = await sql.instances.list({
     *     // A filter expression that filters resources listed in the response. The expression is in the form of field:value. For example, 'instanceType:CLOUD_SQL_INSTANCE'. Fields can be nested as needed as per their JSON representation, such as 'settings.userLabels.auto_start:true'. Multiple filter queries are space-separated. For example. 'state:RUNNABLE instanceType:CLOUD_SQL_INSTANCE'. By default, each expression is an AND expression. However, you can include AND and OR expressions explicitly.
     *     filter: 'placeholder-value',
     *     // Optional. Region of the Cloud SQL instance.
     *     location: 'placeholder-value',
     *     // The maximum number of instances to return. The service may return fewer than this value. If unspecified, at most 500 instances are returned. The maximum value is 1000; values above 1000 are coerced to 1000.
     *     maxResults: 'placeholder-value',
     *     // A previously-returned page token representing part of the larger set of results to view.
     *     pageToken: 'placeholder-value',
     *     // Project ID of the project for which to list Cloud SQL instances.
     *     project: 'placeholder-value',
     *   });
     *   console.log(res.data);
     *
     *   // Example response
     *   // {
     *   //   "items": [],
     *   //   "kind": "my_kind",
     *   //   "nextPageToken": "my_nextPageToken",
     *   //   "warnings": []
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
      params: Params$Resource$Instances$List,
      options: StreamMethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Readable>>;
    list(
      params?: Params$Resource$Instances$List,
      options?: MethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Schema$InstancesListResponse>>;
    list(
      params: Params$Resource$Instances$List,
      options: StreamMethodOptions | BodyResponseCallback<Readable>,
      callback: BodyResponseCallback<Readable>
    ): void;
    list(
      params: Params$Resource$Instances$List,
      options:
        MethodOptions | BodyResponseCallback<Schema$InstancesListResponse>,
      callback: BodyResponseCallback<Schema$InstancesListResponse>
    ): void;
    list(
      params: Params$Resource$Instances$List,
      callback: BodyResponseCallback<Schema$InstancesListResponse>
    ): void;
    list(callback: BodyResponseCallback<Schema$InstancesListResponse>): void;
    list(
      paramsOrCallback?:
        | Params$Resource$Instances$List
        | BodyResponseCallback<Schema$InstancesListResponse>
        | BodyResponseCallback<Readable>,
      optionsOrCallback?:
        | MethodOptions
        | StreamMethodOptions
        | BodyResponseCallback<Schema$InstancesListResponse>
        | BodyResponseCallback<Readable>,
      callback?:
        | BodyResponseCallback<Schema$InstancesListResponse>
        | BodyResponseCallback<Readable>
    ):
      | void
      | Promise<GaxiosResponseWithHTTP2<Schema$InstancesListResponse>>
      | Promise<GaxiosResponseWithHTTP2<Readable>> {
      let params = (paramsOrCallback || {}) as Params$Resource$Instances$List;
      let options = (optionsOrCallback || {}) as MethodOptions;

      if (typeof paramsOrCallback === 'function') {
        callback = paramsOrCallback;
        params = {} as Params$Resource$Instances$List;
        options = {};
      }

      if (typeof optionsOrCallback === 'function') {
        callback = optionsOrCallback;
        options = {};
      }

      const rootUrl = options.rootUrl || 'https://sqladmin.googleapis.com/';
      const parameters = {
        options: Object.assign(
          {
            url: (
              rootUrl + '/sql/v1beta4/projects/{project}/instances'
            ).replace(/([^:]\/)\/+/g, '$1'),
            method: 'GET',
            apiVersion: '',
          },
          options
        ),
        params,
        requiredParams: ['project'],
        pathParams: ['project'],
        context: this.context,
      };
      if (callback) {
        createAPIRequest<Schema$InstancesListResponse>(
          parameters,
          callback as BodyResponseCallback<unknown>
        );
      } else {
        return createAPIRequest<Schema$InstancesListResponse>(parameters);
      }
    }

    /**
     * Lists all versions of EntraID certificates for the specified instance. There can be up to three sets of certificates listed: the certificate that is currently in use, a future that has been added but not yet used to sign a certificate, and a certificate that has been rotated out.
     * @example
     * ```js
     * // Before running the sample:
     * // - Enable the API at:
     * //   https://console.developers.google.com/apis/api/sqladmin.googleapis.com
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
     * const sqladmin = google.sqladmin('v1beta4');
     *
     * async function main() {
     *   const auth = new google.auth.GoogleAuth({
     *     // Scopes can be specified either as an array or as a single, space-delimited string.
     *     scopes: [
     *       'https://www.googleapis.com/auth/cloud-platform',
     *       'https://www.googleapis.com/auth/sqlservice.admin',
     *     ],
     *   });
     *
     *   // Acquire an auth client, and bind it to all future calls
     *   const authClient = await auth.getClient();
     *   google.options({auth: authClient});
     *
     *   // Do the magic
     *   const res = await sql.instances.ListEntraIdCertificates({
     *     // Required. Cloud SQL instance ID. This does not include the project ID.
     *     instance: 'placeholder-value',
     *     // Optional. Region of the Cloud SQL instance.
     *     location: 'placeholder-value',
     *     // Required. Project ID of the project that contains the instance.
     *     project: 'placeholder-value',
     *   });
     *   console.log(res.data);
     *
     *   // Example response
     *   // {
     *   //   "activeVersion": "my_activeVersion",
     *   //   "certs": [],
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
    ListEntraIdCertificates(
      params: Params$Resource$Instances$Listentraidcertificates,
      options: StreamMethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Readable>>;
    ListEntraIdCertificates(
      params?: Params$Resource$Instances$Listentraidcertificates,
      options?: MethodOptions
    ): Promise<
      GaxiosResponseWithHTTP2<Schema$InstancesListEntraIdCertificatesResponse>
    >;
    ListEntraIdCertificates(
      params: Params$Resource$Instances$Listentraidcertificates,
      options: StreamMethodOptions | BodyResponseCallback<Readable>,
      callback: BodyResponseCallback<Readable>
    ): void;
    ListEntraIdCertificates(
      params: Params$Resource$Instances$Listentraidcertificates,
      options:
        | MethodOptions
        | BodyResponseCallback<Schema$InstancesListEntraIdCertificatesResponse>,
      callback: BodyResponseCallback<Schema$InstancesListEntraIdCertificatesResponse>
    ): void;
    ListEntraIdCertificates(
      params: Params$Resource$Instances$Listentraidcertificates,
      callback: BodyResponseCallback<Schema$InstancesListEntraIdCertificatesResponse>
    ): void;
    ListEntraIdCertificates(
      callback: BodyResponseCallback<Schema$InstancesListEntraIdCertificatesResponse>
    ): void;
    ListEntraIdCertificates(
      paramsOrCallback?:
        | Params$Resource$Instances$Listentraidcertificates
        | BodyResponseCallback<Schema$InstancesListEntraIdCertificatesResponse>
        | BodyResponseCallback<Readable>,
      optionsOrCallback?:
        | MethodOptions
        | StreamMethodOptions
        | BodyResponseCallback<Schema$InstancesListEntraIdCertificatesResponse>
        | BodyResponseCallback<Readable>,
      callback?:
        | BodyResponseCallback<Schema$InstancesListEntraIdCertificatesResponse>
        | BodyResponseCallback<Readable>
    ):
      | void
      | Promise<
          GaxiosResponseWithHTTP2<Schema$InstancesListEntraIdCertificatesResponse>
        >
      | Promise<GaxiosResponseWithHTTP2<Readable>> {
      let params = (paramsOrCallback ||
        {}) as Params$Resource$Instances$Listentraidcertificates;
      let options = (optionsOrCallback || {}) as MethodOptions;

      if (typeof paramsOrCallback === 'function') {
        callback = paramsOrCallback;
        params = {} as Params$Resource$Instances$Listentraidcertificates;
        options = {};
      }

      if (typeof optionsOrCallback === 'function') {
        callback = optionsOrCallback;
        options = {};
      }

      const rootUrl = options.rootUrl || 'https://sqladmin.googleapis.com/';
      const parameters = {
        options: Object.assign(
          {
            url: (
              rootUrl +
              '/sql/v1beta4/projects/{project}/instances/{instance}/listEntraIdCertificates'
            ).replace(/([^:]\/)\/+/g, '$1'),
            method: 'GET',
            apiVersion: '',
          },
          options
        ),
        params,
        requiredParams: ['project', 'instance'],
        pathParams: ['instance', 'project'],
        context: this.context,
      };
      if (callback) {
        createAPIRequest<Schema$InstancesListEntraIdCertificatesResponse>(
          parameters,
          callback as BodyResponseCallback<unknown>
        );
      } else {
        return createAPIRequest<Schema$InstancesListEntraIdCertificatesResponse>(
          parameters
        );
      }
    }

    /**
     * Lists all of the trusted Certificate Authorities (CAs) for the specified instance. There can be up to three CAs listed: the CA that was used to sign the certificate that is currently in use, a CA that has been added but not yet used to sign a certificate, and a CA used to sign a certificate that has previously rotated out.
     * @example
     * ```js
     * // Before running the sample:
     * // - Enable the API at:
     * //   https://console.developers.google.com/apis/api/sqladmin.googleapis.com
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
     * const sqladmin = google.sqladmin('v1beta4');
     *
     * async function main() {
     *   const auth = new google.auth.GoogleAuth({
     *     // Scopes can be specified either as an array or as a single, space-delimited string.
     *     scopes: [
     *       'https://www.googleapis.com/auth/cloud-platform',
     *       'https://www.googleapis.com/auth/sqlservice.admin',
     *     ],
     *   });
     *
     *   // Acquire an auth client, and bind it to all future calls
     *   const authClient = await auth.getClient();
     *   google.options({auth: authClient});
     *
     *   // Do the magic
     *   const res = await sql.instances.listServerCas({
     *     // Cloud SQL instance ID. This does not include the project ID.
     *     instance: 'placeholder-value',
     *     // Optional. Region of the Cloud SQL instance.
     *     location: 'placeholder-value',
     *     // Project ID of the project that contains the instance.
     *     project: 'placeholder-value',
     *   });
     *   console.log(res.data);
     *
     *   // Example response
     *   // {
     *   //   "activeVersion": "my_activeVersion",
     *   //   "certs": [],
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
    listServerCas(
      params: Params$Resource$Instances$Listservercas,
      options: StreamMethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Readable>>;
    listServerCas(
      params?: Params$Resource$Instances$Listservercas,
      options?: MethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Schema$InstancesListServerCasResponse>>;
    listServerCas(
      params: Params$Resource$Instances$Listservercas,
      options: StreamMethodOptions | BodyResponseCallback<Readable>,
      callback: BodyResponseCallback<Readable>
    ): void;
    listServerCas(
      params: Params$Resource$Instances$Listservercas,
      options:
        | MethodOptions
        | BodyResponseCallback<Schema$InstancesListServerCasResponse>,
      callback: BodyResponseCallback<Schema$InstancesListServerCasResponse>
    ): void;
    listServerCas(
      params: Params$Resource$Instances$Listservercas,
      callback: BodyResponseCallback<Schema$InstancesListServerCasResponse>
    ): void;
    listServerCas(
      callback: BodyResponseCallback<Schema$InstancesListServerCasResponse>
    ): void;
    listServerCas(
      paramsOrCallback?:
        | Params$Resource$Instances$Listservercas
        | BodyResponseCallback<Schema$InstancesListServerCasResponse>
        | BodyResponseCallback<Readable>,
      optionsOrCallback?:
        | MethodOptions
        | StreamMethodOptions
        | BodyResponseCallback<Schema$InstancesListServerCasResponse>
        | BodyResponseCallback<Readable>,
      callback?:
        | BodyResponseCallback<Schema$InstancesListServerCasResponse>
        | BodyResponseCallback<Readable>
    ):
      | void
      | Promise<GaxiosResponseWithHTTP2<Schema$InstancesListServerCasResponse>>
      | Promise<GaxiosResponseWithHTTP2<Readable>> {
      let params = (paramsOrCallback ||
        {}) as Params$Resource$Instances$Listservercas;
      let options = (optionsOrCallback || {}) as MethodOptions;

      if (typeof paramsOrCallback === 'function') {
        callback = paramsOrCallback;
        params = {} as Params$Resource$Instances$Listservercas;
        options = {};
      }

      if (typeof optionsOrCallback === 'function') {
        callback = optionsOrCallback;
        options = {};
      }

      const rootUrl = options.rootUrl || 'https://sqladmin.googleapis.com/';
      const parameters = {
        options: Object.assign(
          {
            url: (
              rootUrl +
              '/sql/v1beta4/projects/{project}/instances/{instance}/listServerCas'
            ).replace(/([^:]\/)\/+/g, '$1'),
            method: 'GET',
            apiVersion: '',
          },
          options
        ),
        params,
        requiredParams: ['project', 'instance'],
        pathParams: ['instance', 'project'],
        context: this.context,
      };
      if (callback) {
        createAPIRequest<Schema$InstancesListServerCasResponse>(
          parameters,
          callback as BodyResponseCallback<unknown>
        );
      } else {
        return createAPIRequest<Schema$InstancesListServerCasResponse>(
          parameters
        );
      }
    }

    /**
     * Lists all versions of server certificates and certificate authorities (CAs) for the specified instance. There can be up to three sets of certs listed: the certificate that is currently in use, a future that has been added but not yet used to sign a certificate, and a certificate that has been rotated out. For instances not using Certificate Authority Service (CAS) server CA, use ListServerCas instead.
     * @example
     * ```js
     * // Before running the sample:
     * // - Enable the API at:
     * //   https://console.developers.google.com/apis/api/sqladmin.googleapis.com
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
     * const sqladmin = google.sqladmin('v1beta4');
     *
     * async function main() {
     *   const auth = new google.auth.GoogleAuth({
     *     // Scopes can be specified either as an array or as a single, space-delimited string.
     *     scopes: [
     *       'https://www.googleapis.com/auth/cloud-platform',
     *       'https://www.googleapis.com/auth/sqlservice.admin',
     *     ],
     *   });
     *
     *   // Acquire an auth client, and bind it to all future calls
     *   const authClient = await auth.getClient();
     *   google.options({auth: authClient});
     *
     *   // Do the magic
     *   const res = await sql.instances.ListServerCertificates({
     *     // Required. Cloud SQL instance ID. This does not include the project ID.
     *     instance: 'placeholder-value',
     *     // Optional. Region of the Cloud SQL instance.
     *     location: 'placeholder-value',
     *     // Required. Project ID of the project that contains the instance.
     *     project: 'placeholder-value',
     *   });
     *   console.log(res.data);
     *
     *   // Example response
     *   // {
     *   //   "activeVersion": "my_activeVersion",
     *   //   "caCerts": [],
     *   //   "kind": "my_kind",
     *   //   "serverCerts": []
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
    ListServerCertificates(
      params: Params$Resource$Instances$Listservercertificates,
      options: StreamMethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Readable>>;
    ListServerCertificates(
      params?: Params$Resource$Instances$Listservercertificates,
      options?: MethodOptions
    ): Promise<
      GaxiosResponseWithHTTP2<Schema$InstancesListServerCertificatesResponse>
    >;
    ListServerCertificates(
      params: Params$Resource$Instances$Listservercertificates,
      options: StreamMethodOptions | BodyResponseCallback<Readable>,
      callback: BodyResponseCallback<Readable>
    ): void;
    ListServerCertificates(
      params: Params$Resource$Instances$Listservercertificates,
      options:
        | MethodOptions
        | BodyResponseCallback<Schema$InstancesListServerCertificatesResponse>,
      callback: BodyResponseCallback<Schema$InstancesListServerCertificatesResponse>
    ): void;
    ListServerCertificates(
      params: Params$Resource$Instances$Listservercertificates,
      callback: BodyResponseCallback<Schema$InstancesListServerCertificatesResponse>
    ): void;
    ListServerCertificates(
      callback: BodyResponseCallback<Schema$InstancesListServerCertificatesResponse>
    ): void;
    ListServerCertificates(
      paramsOrCallback?:
        | Params$Resource$Instances$Listservercertificates
        | BodyResponseCallback<Schema$InstancesListServerCertificatesResponse>
        | BodyResponseCallback<Readable>,
      optionsOrCallback?:
        | MethodOptions
        | StreamMethodOptions
        | BodyResponseCallback<Schema$InstancesListServerCertificatesResponse>
        | BodyResponseCallback<Readable>,
      callback?:
        | BodyResponseCallback<Schema$InstancesListServerCertificatesResponse>
        | BodyResponseCallback<Readable>
    ):
      | void
      | Promise<
          GaxiosResponseWithHTTP2<Schema$InstancesListServerCertificatesResponse>
        >
      | Promise<GaxiosResponseWithHTTP2<Readable>> {
      let params = (paramsOrCallback ||
        {}) as Params$Resource$Instances$Listservercertificates;
      let options = (optionsOrCallback || {}) as MethodOptions;

      if (typeof paramsOrCallback === 'function') {
        callback = paramsOrCallback;
        params = {} as Params$Resource$Instances$Listservercertificates;
        options = {};
      }

      if (typeof optionsOrCallback === 'function') {
        callback = optionsOrCallback;
        options = {};
      }

      const rootUrl = options.rootUrl || 'https://sqladmin.googleapis.com/';
      const parameters = {
        options: Object.assign(
          {
            url: (
              rootUrl +
              '/sql/v1beta4/projects/{project}/instances/{instance}/listServerCertificates'
            ).replace(/([^:]\/)\/+/g, '$1'),
            method: 'GET',
            apiVersion: '',
          },
          options
        ),
        params,
        requiredParams: ['project', 'instance'],
        pathParams: ['instance', 'project'],
        context: this.context,
      };
      if (callback) {
        createAPIRequest<Schema$InstancesListServerCertificatesResponse>(
          parameters,
          callback as BodyResponseCallback<unknown>
        );
      } else {
        return createAPIRequest<Schema$InstancesListServerCertificatesResponse>(
          parameters
        );
      }
    }

    /**
     * Partially updates settings of a Cloud SQL instance by merging the request with the current configuration. This method supports patch semantics.
     * @example
     * ```js
     * // Before running the sample:
     * // - Enable the API at:
     * //   https://console.developers.google.com/apis/api/sqladmin.googleapis.com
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
     * const sqladmin = google.sqladmin('v1beta4');
     *
     * async function main() {
     *   const auth = new google.auth.GoogleAuth({
     *     // Scopes can be specified either as an array or as a single, space-delimited string.
     *     scopes: [
     *       'https://www.googleapis.com/auth/cloud-platform',
     *       'https://www.googleapis.com/auth/sqlservice.admin',
     *     ],
     *   });
     *
     *   // Acquire an auth client, and bind it to all future calls
     *   const authClient = await auth.getClient();
     *   google.options({auth: authClient});
     *
     *   // Do the magic
     *   const res = await sql.instances.patch({
     *     // Cloud SQL instance ID. This does not include the project ID.
     *     instance: 'placeholder-value',
     *     // Optional. Region of the Cloud SQL instance.
     *     location: 'placeholder-value',
     *     // Project ID of the project that contains the instance.
     *     project: 'placeholder-value',
     *     // Optional. Set PSC config to the same value as the existing config to reconcile the PSC networking.
     *     reconcilePscNetworking: 'placeholder-value',
     *     // Optional. Set PSC config to the same value as the existing config and force reconcile the PSC networking.
     *     reconcilePscNetworkingForce: 'placeholder-value',
     *
     *     // Request body metadata
     *     requestBody: {
     *       // request body parameters
     *       // {
     *       //   "availableMaintenanceVersions": [],
     *       //   "backendType": "my_backendType",
     *       //   "connectionName": "my_connectionName",
     *       //   "createTime": "my_createTime",
     *       //   "currentDiskSize": "my_currentDiskSize",
     *       //   "databaseCenterIntegration": "my_databaseCenterIntegration",
     *       //   "databaseCenterIntegrationEnabled": false,
     *       //   "databaseInstalledVersion": "my_databaseInstalledVersion",
     *       //   "databaseVersion": "my_databaseVersion",
     *       //   "deploymentInfo": {},
     *       //   "diskEncryptionConfiguration": {},
     *       //   "diskEncryptionStatus": {},
     *       //   "dnsName": "my_dnsName",
     *       //   "dnsNames": [],
     *       //   "etag": "my_etag",
     *       //   "failoverReplica": {},
     *       //   "gceZone": "my_gceZone",
     *       //   "geminiConfig": {},
     *       //   "includeReplicasForMajorVersionUpgrade": false,
     *       //   "instanceType": "my_instanceType",
     *       //   "ipAddresses": [],
     *       //   "ipv6Address": "my_ipv6Address",
     *       //   "kind": "my_kind",
     *       //   "maintenanceVersion": "my_maintenanceVersion",
     *       //   "masterInstanceName": "my_masterInstanceName",
     *       //   "maxDiskSize": "my_maxDiskSize",
     *       //   "name": "my_name",
     *       //   "nodeCount": 0,
     *       //   "nodes": [],
     *       //   "onPremisesConfiguration": {},
     *       //   "outOfDiskReport": {},
     *       //   "primaryDnsName": "my_primaryDnsName",
     *       //   "project": "my_project",
     *       //   "pscServiceAttachmentLink": "my_pscServiceAttachmentLink",
     *       //   "region": "my_region",
     *       //   "replicaConfiguration": {},
     *       //   "replicaNames": [],
     *       //   "replicationCluster": {},
     *       //   "rootPassword": "my_rootPassword",
     *       //   "satisfiesPzi": false,
     *       //   "satisfiesPzs": false,
     *       //   "scheduledMaintenance": {},
     *       //   "secondaryGceZone": "my_secondaryGceZone",
     *       //   "selfLink": "my_selfLink",
     *       //   "serverCaCert": {},
     *       //   "serviceAccountEmailAddress": "my_serviceAccountEmailAddress",
     *       //   "settings": {},
     *       //   "skipPrecheck": false,
     *       //   "sqlNetworkArchitecture": "my_sqlNetworkArchitecture",
     *       //   "state": "my_state",
     *       //   "suspensionReason": [],
     *       //   "switchTransactionLogsToCloudStorageEnabled": false,
     *       //   "tags": {},
     *       //   "upgradableDatabaseVersions": [],
     *       //   "workloadCaptureConfig": {},
     *       //   "workloadReplayConfig": {},
     *       //   "writeEndpoint": "my_writeEndpoint"
     *       // }
     *     },
     *   });
     *   console.log(res.data);
     *
     *   // Example response
     *   // {
     *   //   "acquireSsrsLeaseContext": {},
     *   //   "apiWarning": {},
     *   //   "backupContext": {},
     *   //   "endTime": "my_endTime",
     *   //   "error": {},
     *   //   "exportContext": {},
     *   //   "importContext": {},
     *   //   "insertTime": "my_insertTime",
     *   //   "kind": "my_kind",
     *   //   "name": "my_name",
     *   //   "operationType": "my_operationType",
     *   //   "preCheckMajorVersionUpgradeContext": {},
     *   //   "selfLink": "my_selfLink",
     *   //   "startTime": "my_startTime",
     *   //   "startWorkloadCaptureContext": {},
     *   //   "startWorkloadReplayContext": {},
     *   //   "status": "my_status",
     *   //   "stopWorkloadCaptureContext": {},
     *   //   "stopWorkloadReplayContext": {},
     *   //   "subOperationType": {},
     *   //   "targetId": "my_targetId",
     *   //   "targetLink": "my_targetLink",
     *   //   "targetProject": "my_targetProject",
     *   //   "user": "my_user"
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
    patch(
      params: Params$Resource$Instances$Patch,
      options: StreamMethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Readable>>;
    patch(
      params?: Params$Resource$Instances$Patch,
      options?: MethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Schema$Operation>>;
    patch(
      params: Params$Resource$Instances$Patch,
      options: StreamMethodOptions | BodyResponseCallback<Readable>,
      callback: BodyResponseCallback<Readable>
    ): void;
    patch(
      params: Params$Resource$Instances$Patch,
      options: MethodOptions | BodyResponseCallback<Schema$Operation>,
      callback: BodyResponseCallback<Schema$Operation>
    ): void;
    patch(
      params: Params$Resource$Instances$Patch,
      callback: BodyResponseCallback<Schema$Operation>
    ): void;
    patch(callback: BodyResponseCallback<Schema$Operation>): void;
    patch(
      paramsOrCallback?:
        | Params$Resource$Instances$Patch
        | BodyResponseCallback<Schema$Operation>
        | BodyResponseCallback<Readable>,
      optionsOrCallback?:
        | MethodOptions
        | StreamMethodOptions
        | BodyResponseCallback<Schema$Operation>
        | BodyResponseCallback<Readable>,
      callback?:
        BodyResponseCallback<Schema$Operation> | BodyResponseCallback<Readable>
    ):
      | void
      | Promise<GaxiosResponseWithHTTP2<Schema$Operation>>
      | Promise<GaxiosResponseWithHTTP2<Readable>> {
      let params = (paramsOrCallback || {}) as Params$Resource$Instances$Patch;
      let options = (optionsOrCallback || {}) as MethodOptions;

      if (typeof paramsOrCallback === 'function') {
        callback = paramsOrCallback;
        params = {} as Params$Resource$Instances$Patch;
        options = {};
      }

      if (typeof optionsOrCallback === 'function') {
        callback = optionsOrCallback;
        options = {};
      }

      const rootUrl = options.rootUrl || 'https://sqladmin.googleapis.com/';
      const parameters = {
        options: Object.assign(
          {
            url: (
              rootUrl + '/sql/v1beta4/projects/{project}/instances/{instance}'
            ).replace(/([^:]\/)\/+/g, '$1'),
            method: 'PATCH',
            apiVersion: '',
          },
          options
        ),
        params,
        requiredParams: ['project', 'instance'],
        pathParams: ['instance', 'project'],
        context: this.context,
      };
      if (callback) {
        createAPIRequest<Schema$Operation>(
          parameters,
          callback as BodyResponseCallback<unknown>
        );
      } else {
        return createAPIRequest<Schema$Operation>(parameters);
      }
    }

    /**
     * Point in time restore for an instance managed by Google Cloud Backup and Disaster Recovery.
     * @example
     * ```js
     * // Before running the sample:
     * // - Enable the API at:
     * //   https://console.developers.google.com/apis/api/sqladmin.googleapis.com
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
     * const sqladmin = google.sqladmin('v1beta4');
     *
     * async function main() {
     *   const auth = new google.auth.GoogleAuth({
     *     // Scopes can be specified either as an array or as a single, space-delimited string.
     *     scopes: [
     *       'https://www.googleapis.com/auth/cloud-platform',
     *       'https://www.googleapis.com/auth/sqlservice.admin',
     *     ],
     *   });
     *
     *   // Acquire an auth client, and bind it to all future calls
     *   const authClient = await auth.getClient();
     *   google.options({auth: authClient});
     *
     *   // Do the magic
     *   const res = await sql.instances.pointInTimeRestore({
     *     // Required. The parent resource where you created this instance. Format: projects/{project\}
     *     parent: 'projects/my-project',
     *
     *     // Request body metadata
     *     requestBody: {
     *       // request body parameters
     *       // {
     *       //   "allocatedIpRange": "my_allocatedIpRange",
     *       //   "datasource": "my_datasource",
     *       //   "pointInTime": "my_pointInTime",
     *       //   "preferredSecondaryZone": "my_preferredSecondaryZone",
     *       //   "preferredZone": "my_preferredZone",
     *       //   "privateNetwork": "my_privateNetwork",
     *       //   "region": "my_region",
     *       //   "targetInstance": "my_targetInstance",
     *       //   "targetInstanceClearSettingsFieldNames": [],
     *       //   "targetInstanceSettings": {}
     *       // }
     *     },
     *   });
     *   console.log(res.data);
     *
     *   // Example response
     *   // {
     *   //   "acquireSsrsLeaseContext": {},
     *   //   "apiWarning": {},
     *   //   "backupContext": {},
     *   //   "endTime": "my_endTime",
     *   //   "error": {},
     *   //   "exportContext": {},
     *   //   "importContext": {},
     *   //   "insertTime": "my_insertTime",
     *   //   "kind": "my_kind",
     *   //   "name": "my_name",
     *   //   "operationType": "my_operationType",
     *   //   "preCheckMajorVersionUpgradeContext": {},
     *   //   "selfLink": "my_selfLink",
     *   //   "startTime": "my_startTime",
     *   //   "startWorkloadCaptureContext": {},
     *   //   "startWorkloadReplayContext": {},
     *   //   "status": "my_status",
     *   //   "stopWorkloadCaptureContext": {},
     *   //   "stopWorkloadReplayContext": {},
     *   //   "subOperationType": {},
     *   //   "targetId": "my_targetId",
     *   //   "targetLink": "my_targetLink",
     *   //   "targetProject": "my_targetProject",
     *   //   "user": "my_user"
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
    pointInTimeRestore(
      params: Params$Resource$Instances$Pointintimerestore,
      options: StreamMethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Readable>>;
    pointInTimeRestore(
      params?: Params$Resource$Instances$Pointintimerestore,
      options?: MethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Schema$Operation>>;
    pointInTimeRestore(
      params: Params$Resource$Instances$Pointintimerestore,
      options: StreamMethodOptions | BodyResponseCallback<Readable>,
      callback: BodyResponseCallback<Readable>
    ): void;
    pointInTimeRestore(
      params: Params$Resource$Instances$Pointintimerestore,
      options: MethodOptions | BodyResponseCallback<Schema$Operation>,
      callback: BodyResponseCallback<Schema$Operation>
    ): void;
    pointInTimeRestore(
      params: Params$Resource$Instances$Pointintimerestore,
      callback: BodyResponseCallback<Schema$Operation>
    ): void;
    pointInTimeRestore(callback: BodyResponseCallback<Schema$Operation>): void;
    pointInTimeRestore(
      paramsOrCallback?:
        | Params$Resource$Instances$Pointintimerestore
        | BodyResponseCallback<Schema$Operation>
        | BodyResponseCallback<Readable>,
      optionsOrCallback?:
        | MethodOptions
        | StreamMethodOptions
        | BodyResponseCallback<Schema$Operation>
        | BodyResponseCallback<Readable>,
      callback?:
        BodyResponseCallback<Schema$Operation> | BodyResponseCallback<Readable>
    ):
      | void
      | Promise<GaxiosResponseWithHTTP2<Schema$Operation>>
      | Promise<GaxiosResponseWithHTTP2<Readable>> {
      let params = (paramsOrCallback ||
        {}) as Params$Resource$Instances$Pointintimerestore;
      let options = (optionsOrCallback || {}) as MethodOptions;

      if (typeof paramsOrCallback === 'function') {
        callback = paramsOrCallback;
        params = {} as Params$Resource$Instances$Pointintimerestore;
        options = {};
      }

      if (typeof optionsOrCallback === 'function') {
        callback = optionsOrCallback;
        options = {};
      }

      const rootUrl = options.rootUrl || 'https://sqladmin.googleapis.com/';
      const parameters = {
        options: Object.assign(
          {
            url: (
              rootUrl + '/sql/v1beta4/{+parent}:pointInTimeRestore'
            ).replace(/([^:]\/)\/+/g, '$1'),
            method: 'POST',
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
        createAPIRequest<Schema$Operation>(
          parameters,
          callback as BodyResponseCallback<unknown>
        );
      } else {
        return createAPIRequest<Schema$Operation>(parameters);
      }
    }

    /**
     * Execute MVU Pre-checks
     * @example
     * ```js
     * // Before running the sample:
     * // - Enable the API at:
     * //   https://console.developers.google.com/apis/api/sqladmin.googleapis.com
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
     * const sqladmin = google.sqladmin('v1beta4');
     *
     * async function main() {
     *   const auth = new google.auth.GoogleAuth({
     *     // Scopes can be specified either as an array or as a single, space-delimited string.
     *     scopes: [
     *       'https://www.googleapis.com/auth/cloud-platform',
     *       'https://www.googleapis.com/auth/sqlservice.admin',
     *     ],
     *   });
     *
     *   // Acquire an auth client, and bind it to all future calls
     *   const authClient = await auth.getClient();
     *   google.options({auth: authClient});
     *
     *   // Do the magic
     *   const res = await sql.instances.preCheckMajorVersionUpgrade({
     *     // Required. Cloud SQL instance ID. This does not include the project ID.
     *     instance: 'placeholder-value',
     *     // Optional. Region of the Cloud SQL instance.
     *     location: 'placeholder-value',
     *     // Required. Project ID of the project that contains the instance.
     *     project: 'placeholder-value',
     *
     *     // Request body metadata
     *     requestBody: {
     *       // request body parameters
     *       // {
     *       //   "preCheckMajorVersionUpgradeContext": {}
     *       // }
     *     },
     *   });
     *   console.log(res.data);
     *
     *   // Example response
     *   // {
     *   //   "acquireSsrsLeaseContext": {},
     *   //   "apiWarning": {},
     *   //   "backupContext": {},
     *   //   "endTime": "my_endTime",
     *   //   "error": {},
     *   //   "exportContext": {},
     *   //   "importContext": {},
     *   //   "insertTime": "my_insertTime",
     *   //   "kind": "my_kind",
     *   //   "name": "my_name",
     *   //   "operationType": "my_operationType",
     *   //   "preCheckMajorVersionUpgradeContext": {},
     *   //   "selfLink": "my_selfLink",
     *   //   "startTime": "my_startTime",
     *   //   "startWorkloadCaptureContext": {},
     *   //   "startWorkloadReplayContext": {},
     *   //   "status": "my_status",
     *   //   "stopWorkloadCaptureContext": {},
     *   //   "stopWorkloadReplayContext": {},
     *   //   "subOperationType": {},
     *   //   "targetId": "my_targetId",
     *   //   "targetLink": "my_targetLink",
     *   //   "targetProject": "my_targetProject",
     *   //   "user": "my_user"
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
    preCheckMajorVersionUpgrade(
      params: Params$Resource$Instances$Precheckmajorversionupgrade,
      options: StreamMethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Readable>>;
    preCheckMajorVersionUpgrade(
      params?: Params$Resource$Instances$Precheckmajorversionupgrade,
      options?: MethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Schema$Operation>>;
    preCheckMajorVersionUpgrade(
      params: Params$Resource$Instances$Precheckmajorversionupgrade,
      options: StreamMethodOptions | BodyResponseCallback<Readable>,
      callback: BodyResponseCallback<Readable>
    ): void;
    preCheckMajorVersionUpgrade(
      params: Params$Resource$Instances$Precheckmajorversionupgrade,
      options: MethodOptions | BodyResponseCallback<Schema$Operation>,
      callback: BodyResponseCallback<Schema$Operation>
    ): void;
    preCheckMajorVersionUpgrade(
      params: Params$Resource$Instances$Precheckmajorversionupgrade,
      callback: BodyResponseCallback<Schema$Operation>
    ): void;
    preCheckMajorVersionUpgrade(
      callback: BodyResponseCallback<Schema$Operation>
    ): void;
    preCheckMajorVersionUpgrade(
      paramsOrCallback?:
        | Params$Resource$Instances$Precheckmajorversionupgrade
        | BodyResponseCallback<Schema$Operation>
        | BodyResponseCallback<Readable>,
      optionsOrCallback?:
        | MethodOptions
        | StreamMethodOptions
        | BodyResponseCallback<Schema$Operation>
        | BodyResponseCallback<Readable>,
      callback?:
        BodyResponseCallback<Schema$Operation> | BodyResponseCallback<Readable>
    ):
      | void
      | Promise<GaxiosResponseWithHTTP2<Schema$Operation>>
      | Promise<GaxiosResponseWithHTTP2<Readable>> {
      let params = (paramsOrCallback ||
        {}) as Params$Resource$Instances$Precheckmajorversionupgrade;
      let options = (optionsOrCallback || {}) as MethodOptions;

      if (typeof paramsOrCallback === 'function') {
        callback = paramsOrCallback;
        params = {} as Params$Resource$Instances$Precheckmajorversionupgrade;
        options = {};
      }

      if (typeof optionsOrCallback === 'function') {
        callback = optionsOrCallback;
        options = {};
      }

      const rootUrl = options.rootUrl || 'https://sqladmin.googleapis.com/';
      const parameters = {
        options: Object.assign(
          {
            url: (
              rootUrl +
              '/sql/v1beta4/projects/{project}/instances/{instance}/preCheckMajorVersionUpgrade'
            ).replace(/([^:]\/)\/+/g, '$1'),
            method: 'POST',
            apiVersion: '',
          },
          options
        ),
        params,
        requiredParams: ['project', 'instance'],
        pathParams: ['instance', 'project'],
        context: this.context,
      };
      if (callback) {
        createAPIRequest<Schema$Operation>(
          parameters,
          callback as BodyResponseCallback<unknown>
        );
      } else {
        return createAPIRequest<Schema$Operation>(parameters);
      }
    }

    /**
     * Promotes the read replica instance to be an independent Cloud SQL primary instance. Using this operation might cause your instance to restart.
     * @example
     * ```js
     * // Before running the sample:
     * // - Enable the API at:
     * //   https://console.developers.google.com/apis/api/sqladmin.googleapis.com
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
     * const sqladmin = google.sqladmin('v1beta4');
     *
     * async function main() {
     *   const auth = new google.auth.GoogleAuth({
     *     // Scopes can be specified either as an array or as a single, space-delimited string.
     *     scopes: [
     *       'https://www.googleapis.com/auth/cloud-platform',
     *       'https://www.googleapis.com/auth/sqlservice.admin',
     *     ],
     *   });
     *
     *   // Acquire an auth client, and bind it to all future calls
     *   const authClient = await auth.getClient();
     *   google.options({auth: authClient});
     *
     *   // Do the magic
     *   const res = await sql.instances.promoteReplica({
     *     // Set to true to invoke a replica failover to the DR replica. As part of replica failover, the promote operation attempts to add the original primary instance as a replica of the promoted DR replica when the original primary instance comes back online. If set to false or not specified, then the original primary instance becomes an independent Cloud SQL primary instance.
     *     failover: 'placeholder-value',
     *     // Cloud SQL read replica instance name.
     *     instance: 'placeholder-value',
     *     // Optional. Region of the Cloud SQL instance.
     *     location: 'placeholder-value',
     *     // ID of the project that contains the read replica.
     *     project: 'placeholder-value',
     *   });
     *   console.log(res.data);
     *
     *   // Example response
     *   // {
     *   //   "acquireSsrsLeaseContext": {},
     *   //   "apiWarning": {},
     *   //   "backupContext": {},
     *   //   "endTime": "my_endTime",
     *   //   "error": {},
     *   //   "exportContext": {},
     *   //   "importContext": {},
     *   //   "insertTime": "my_insertTime",
     *   //   "kind": "my_kind",
     *   //   "name": "my_name",
     *   //   "operationType": "my_operationType",
     *   //   "preCheckMajorVersionUpgradeContext": {},
     *   //   "selfLink": "my_selfLink",
     *   //   "startTime": "my_startTime",
     *   //   "startWorkloadCaptureContext": {},
     *   //   "startWorkloadReplayContext": {},
     *   //   "status": "my_status",
     *   //   "stopWorkloadCaptureContext": {},
     *   //   "stopWorkloadReplayContext": {},
     *   //   "subOperationType": {},
     *   //   "targetId": "my_targetId",
     *   //   "targetLink": "my_targetLink",
     *   //   "targetProject": "my_targetProject",
     *   //   "user": "my_user"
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
    promoteReplica(
      params: Params$Resource$Instances$Promotereplica,
      options: StreamMethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Readable>>;
    promoteReplica(
      params?: Params$Resource$Instances$Promotereplica,
      options?: MethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Schema$Operation>>;
    promoteReplica(
      params: Params$Resource$Instances$Promotereplica,
      options: StreamMethodOptions | BodyResponseCallback<Readable>,
      callback: BodyResponseCallback<Readable>
    ): void;
    promoteReplica(
      params: Params$Resource$Instances$Promotereplica,
      options: MethodOptions | BodyResponseCallback<Schema$Operation>,
      callback: BodyResponseCallback<Schema$Operation>
    ): void;
    promoteReplica(
      params: Params$Resource$Instances$Promotereplica,
      callback: BodyResponseCallback<Schema$Operation>
    ): void;
    promoteReplica(callback: BodyResponseCallback<Schema$Operation>): void;
    promoteReplica(
      paramsOrCallback?:
        | Params$Resource$Instances$Promotereplica
        | BodyResponseCallback<Schema$Operation>
        | BodyResponseCallback<Readable>,
      optionsOrCallback?:
        | MethodOptions
        | StreamMethodOptions
        | BodyResponseCallback<Schema$Operation>
        | BodyResponseCallback<Readable>,
      callback?:
        BodyResponseCallback<Schema$Operation> | BodyResponseCallback<Readable>
    ):
      | void
      | Promise<GaxiosResponseWithHTTP2<Schema$Operation>>
      | Promise<GaxiosResponseWithHTTP2<Readable>> {
      let params = (paramsOrCallback ||
        {}) as Params$Resource$Instances$Promotereplica;
      let options = (optionsOrCallback || {}) as MethodOptions;

      if (typeof paramsOrCallback === 'function') {
        callback = paramsOrCallback;
        params = {} as Params$Resource$Instances$Promotereplica;
        options = {};
      }

      if (typeof optionsOrCallback === 'function') {
        callback = optionsOrCallback;
        options = {};
      }

      const rootUrl = options.rootUrl || 'https://sqladmin.googleapis.com/';
      const parameters = {
        options: Object.assign(
          {
            url: (
              rootUrl +
              '/sql/v1beta4/projects/{project}/instances/{instance}/promoteReplica'
            ).replace(/([^:]\/)\/+/g, '$1'),
            method: 'POST',
            apiVersion: '',
          },
          options
        ),
        params,
        requiredParams: ['project', 'instance'],
        pathParams: ['instance', 'project'],
        context: this.context,
      };
      if (callback) {
        createAPIRequest<Schema$Operation>(
          parameters,
          callback as BodyResponseCallback<unknown>
        );
      } else {
        return createAPIRequest<Schema$Operation>(parameters);
      }
    }

    /**
     * Reencrypt CMEK instance with latest key version.
     * @example
     * ```js
     * // Before running the sample:
     * // - Enable the API at:
     * //   https://console.developers.google.com/apis/api/sqladmin.googleapis.com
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
     * const sqladmin = google.sqladmin('v1beta4');
     *
     * async function main() {
     *   const auth = new google.auth.GoogleAuth({
     *     // Scopes can be specified either as an array or as a single, space-delimited string.
     *     scopes: [
     *       'https://www.googleapis.com/auth/cloud-platform',
     *       'https://www.googleapis.com/auth/sqlservice.admin',
     *     ],
     *   });
     *
     *   // Acquire an auth client, and bind it to all future calls
     *   const authClient = await auth.getClient();
     *   google.options({auth: authClient});
     *
     *   // Do the magic
     *   const res = await sql.instances.reencrypt({
     *     // Cloud SQL instance ID. This does not include the project ID.
     *     instance: 'placeholder-value',
     *     // Optional. Region of the Cloud SQL instance.
     *     location: 'placeholder-value',
     *     // ID of the project that contains the instance.
     *     project: 'placeholder-value',
     *
     *     // Request body metadata
     *     requestBody: {
     *       // request body parameters
     *       // {
     *       //   "backupReencryptionConfig": {}
     *       // }
     *     },
     *   });
     *   console.log(res.data);
     *
     *   // Example response
     *   // {
     *   //   "acquireSsrsLeaseContext": {},
     *   //   "apiWarning": {},
     *   //   "backupContext": {},
     *   //   "endTime": "my_endTime",
     *   //   "error": {},
     *   //   "exportContext": {},
     *   //   "importContext": {},
     *   //   "insertTime": "my_insertTime",
     *   //   "kind": "my_kind",
     *   //   "name": "my_name",
     *   //   "operationType": "my_operationType",
     *   //   "preCheckMajorVersionUpgradeContext": {},
     *   //   "selfLink": "my_selfLink",
     *   //   "startTime": "my_startTime",
     *   //   "startWorkloadCaptureContext": {},
     *   //   "startWorkloadReplayContext": {},
     *   //   "status": "my_status",
     *   //   "stopWorkloadCaptureContext": {},
     *   //   "stopWorkloadReplayContext": {},
     *   //   "subOperationType": {},
     *   //   "targetId": "my_targetId",
     *   //   "targetLink": "my_targetLink",
     *   //   "targetProject": "my_targetProject",
     *   //   "user": "my_user"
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
    reencrypt(
      params: Params$Resource$Instances$Reencrypt,
      options: StreamMethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Readable>>;
    reencrypt(
      params?: Params$Resource$Instances$Reencrypt,
      options?: MethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Schema$Operation>>;
    reencrypt(
      params: Params$Resource$Instances$Reencrypt,
      options: StreamMethodOptions | BodyResponseCallback<Readable>,
      callback: BodyResponseCallback<Readable>
    ): void;
    reencrypt(
      params: Params$Resource$Instances$Reencrypt,
      options: MethodOptions | BodyResponseCallback<Schema$Operation>,
      callback: BodyResponseCallback<Schema$Operation>
    ): void;
    reencrypt(
      params: Params$Resource$Instances$Reencrypt,
      callback: BodyResponseCallback<Schema$Operation>
    ): void;
    reencrypt(callback: BodyResponseCallback<Schema$Operation>): void;
    reencrypt(
      paramsOrCallback?:
        | Params$Resource$Instances$Reencrypt
        | BodyResponseCallback<Schema$Operation>
        | BodyResponseCallback<Readable>,
      optionsOrCallback?:
        | MethodOptions
        | StreamMethodOptions
        | BodyResponseCallback<Schema$Operation>
        | BodyResponseCallback<Readable>,
      callback?:
        BodyResponseCallback<Schema$Operation> | BodyResponseCallback<Readable>
    ):
      | void
      | Promise<GaxiosResponseWithHTTP2<Schema$Operation>>
      | Promise<GaxiosResponseWithHTTP2<Readable>> {
      let params = (paramsOrCallback ||
        {}) as Params$Resource$Instances$Reencrypt;
      let options = (optionsOrCallback || {}) as MethodOptions;

      if (typeof paramsOrCallback === 'function') {
        callback = paramsOrCallback;
        params = {} as Params$Resource$Instances$Reencrypt;
        options = {};
      }

      if (typeof optionsOrCallback === 'function') {
        callback = optionsOrCallback;
        options = {};
      }

      const rootUrl = options.rootUrl || 'https://sqladmin.googleapis.com/';
      const parameters = {
        options: Object.assign(
          {
            url: (
              rootUrl +
              '/sql/v1beta4/projects/{project}/instances/{instance}/reencrypt'
            ).replace(/([^:]\/)\/+/g, '$1'),
            method: 'POST',
            apiVersion: '',
          },
          options
        ),
        params,
        requiredParams: ['project', 'instance'],
        pathParams: ['instance', 'project'],
        context: this.context,
      };
      if (callback) {
        createAPIRequest<Schema$Operation>(
          parameters,
          callback as BodyResponseCallback<unknown>
        );
      } else {
        return createAPIRequest<Schema$Operation>(parameters);
      }
    }

    /**
     * Release a lease for the setup of SQL Server Reporting Services (SSRS).
     * @example
     * ```js
     * // Before running the sample:
     * // - Enable the API at:
     * //   https://console.developers.google.com/apis/api/sqladmin.googleapis.com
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
     * const sqladmin = google.sqladmin('v1beta4');
     *
     * async function main() {
     *   const auth = new google.auth.GoogleAuth({
     *     // Scopes can be specified either as an array or as a single, space-delimited string.
     *     scopes: [
     *       'https://www.googleapis.com/auth/cloud-platform',
     *       'https://www.googleapis.com/auth/sqlservice.admin',
     *     ],
     *   });
     *
     *   // Acquire an auth client, and bind it to all future calls
     *   const authClient = await auth.getClient();
     *   google.options({auth: authClient});
     *
     *   // Do the magic
     *   const res = await sql.instances.releaseSsrsLease({
     *     // Required. The Cloud SQL instance ID. This doesn't include the project ID. It's composed of lowercase letters, numbers, and hyphens, and it must start with a letter. The total length must be 98 characters or less (Example: instance-id).
     *     instance: 'placeholder-value',
     *     // Optional. Region of the Cloud SQL instance.
     *     location: 'placeholder-value',
     *     // Required. The ID of the project that contains the instance (Example: project-id).
     *     project: 'placeholder-value',
     *   });
     *   console.log(res.data);
     *
     *   // Example response
     *   // {
     *   //   "operationId": "my_operationId"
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
    releaseSsrsLease(
      params: Params$Resource$Instances$Releasessrslease,
      options: StreamMethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Readable>>;
    releaseSsrsLease(
      params?: Params$Resource$Instances$Releasessrslease,
      options?: MethodOptions
    ): Promise<
      GaxiosResponseWithHTTP2<Schema$SqlInstancesReleaseSsrsLeaseResponse>
    >;
    releaseSsrsLease(
      params: Params$Resource$Instances$Releasessrslease,
      options: StreamMethodOptions | BodyResponseCallback<Readable>,
      callback: BodyResponseCallback<Readable>
    ): void;
    releaseSsrsLease(
      params: Params$Resource$Instances$Releasessrslease,
      options:
        | MethodOptions
        | BodyResponseCallback<Schema$SqlInstancesReleaseSsrsLeaseResponse>,
      callback: BodyResponseCallback<Schema$SqlInstancesReleaseSsrsLeaseResponse>
    ): void;
    releaseSsrsLease(
      params: Params$Resource$Instances$Releasessrslease,
      callback: BodyResponseCallback<Schema$SqlInstancesReleaseSsrsLeaseResponse>
    ): void;
    releaseSsrsLease(
      callback: BodyResponseCallback<Schema$SqlInstancesReleaseSsrsLeaseResponse>
    ): void;
    releaseSsrsLease(
      paramsOrCallback?:
        | Params$Resource$Instances$Releasessrslease
        | BodyResponseCallback<Schema$SqlInstancesReleaseSsrsLeaseResponse>
        | BodyResponseCallback<Readable>,
      optionsOrCallback?:
        | MethodOptions
        | StreamMethodOptions
        | BodyResponseCallback<Schema$SqlInstancesReleaseSsrsLeaseResponse>
        | BodyResponseCallback<Readable>,
      callback?:
        | BodyResponseCallback<Schema$SqlInstancesReleaseSsrsLeaseResponse>
        | BodyResponseCallback<Readable>
    ):
      | void
      | Promise<
          GaxiosResponseWithHTTP2<Schema$SqlInstancesReleaseSsrsLeaseResponse>
        >
      | Promise<GaxiosResponseWithHTTP2<Readable>> {
      let params = (paramsOrCallback ||
        {}) as Params$Resource$Instances$Releasessrslease;
      let options = (optionsOrCallback || {}) as MethodOptions;

      if (typeof paramsOrCallback === 'function') {
        callback = paramsOrCallback;
        params = {} as Params$Resource$Instances$Releasessrslease;
        options = {};
      }

      if (typeof optionsOrCallback === 'function') {
        callback = optionsOrCallback;
        options = {};
      }

      const rootUrl = options.rootUrl || 'https://sqladmin.googleapis.com/';
      const parameters = {
        options: Object.assign(
          {
            url: (
              rootUrl +
              '/sql/v1beta4/projects/{project}/instances/{instance}/releaseSsrsLease'
            ).replace(/([^:]\/)\/+/g, '$1'),
            method: 'POST',
            apiVersion: '',
          },
          options
        ),
        params,
        requiredParams: ['project', 'instance'],
        pathParams: ['instance', 'project'],
        context: this.context,
      };
      if (callback) {
        createAPIRequest<Schema$SqlInstancesReleaseSsrsLeaseResponse>(
          parameters,
          callback as BodyResponseCallback<unknown>
        );
      } else {
        return createAPIRequest<Schema$SqlInstancesReleaseSsrsLeaseResponse>(
          parameters
        );
      }
    }

    /**
     * Deletes all client certificates and generates a new server SSL certificate for the instance.
     * @example
     * ```js
     * // Before running the sample:
     * // - Enable the API at:
     * //   https://console.developers.google.com/apis/api/sqladmin.googleapis.com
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
     * const sqladmin = google.sqladmin('v1beta4');
     *
     * async function main() {
     *   const auth = new google.auth.GoogleAuth({
     *     // Scopes can be specified either as an array or as a single, space-delimited string.
     *     scopes: [
     *       'https://www.googleapis.com/auth/cloud-platform',
     *       'https://www.googleapis.com/auth/sqlservice.admin',
     *     ],
     *   });
     *
     *   // Acquire an auth client, and bind it to all future calls
     *   const authClient = await auth.getClient();
     *   google.options({auth: authClient});
     *
     *   // Do the magic
     *   const res = await sql.instances.resetSslConfig({
     *     // Cloud SQL instance ID. This does not include the project ID.
     *     instance: 'placeholder-value',
     *     // Optional. Region of the Cloud SQL instance.
     *     location: 'placeholder-value',
     *     // Optional. Reset SSL mode to use.
     *     mode: 'placeholder-value',
     *     // Project ID of the project that contains the instance.
     *     project: 'placeholder-value',
     *   });
     *   console.log(res.data);
     *
     *   // Example response
     *   // {
     *   //   "acquireSsrsLeaseContext": {},
     *   //   "apiWarning": {},
     *   //   "backupContext": {},
     *   //   "endTime": "my_endTime",
     *   //   "error": {},
     *   //   "exportContext": {},
     *   //   "importContext": {},
     *   //   "insertTime": "my_insertTime",
     *   //   "kind": "my_kind",
     *   //   "name": "my_name",
     *   //   "operationType": "my_operationType",
     *   //   "preCheckMajorVersionUpgradeContext": {},
     *   //   "selfLink": "my_selfLink",
     *   //   "startTime": "my_startTime",
     *   //   "startWorkloadCaptureContext": {},
     *   //   "startWorkloadReplayContext": {},
     *   //   "status": "my_status",
     *   //   "stopWorkloadCaptureContext": {},
     *   //   "stopWorkloadReplayContext": {},
     *   //   "subOperationType": {},
     *   //   "targetId": "my_targetId",
     *   //   "targetLink": "my_targetLink",
     *   //   "targetProject": "my_targetProject",
     *   //   "user": "my_user"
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
    resetSslConfig(
      params: Params$Resource$Instances$Resetsslconfig,
      options: StreamMethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Readable>>;
    resetSslConfig(
      params?: Params$Resource$Instances$Resetsslconfig,
      options?: MethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Schema$Operation>>;
    resetSslConfig(
      params: Params$Resource$Instances$Resetsslconfig,
      options: StreamMethodOptions | BodyResponseCallback<Readable>,
      callback: BodyResponseCallback<Readable>
    ): void;
    resetSslConfig(
      params: Params$Resource$Instances$Resetsslconfig,
      options: MethodOptions | BodyResponseCallback<Schema$Operation>,
      callback: BodyResponseCallback<Schema$Operation>
    ): void;
    resetSslConfig(
      params: Params$Resource$Instances$Resetsslconfig,
      callback: BodyResponseCallback<Schema$Operation>
    ): void;
    resetSslConfig(callback: BodyResponseCallback<Schema$Operation>): void;
    resetSslConfig(
      paramsOrCallback?:
        | Params$Resource$Instances$Resetsslconfig
        | BodyResponseCallback<Schema$Operation>
        | BodyResponseCallback<Readable>,
      optionsOrCallback?:
        | MethodOptions
        | StreamMethodOptions
        | BodyResponseCallback<Schema$Operation>
        | BodyResponseCallback<Readable>,
      callback?:
        BodyResponseCallback<Schema$Operation> | BodyResponseCallback<Readable>
    ):
      | void
      | Promise<GaxiosResponseWithHTTP2<Schema$Operation>>
      | Promise<GaxiosResponseWithHTTP2<Readable>> {
      let params = (paramsOrCallback ||
        {}) as Params$Resource$Instances$Resetsslconfig;
      let options = (optionsOrCallback || {}) as MethodOptions;

      if (typeof paramsOrCallback === 'function') {
        callback = paramsOrCallback;
        params = {} as Params$Resource$Instances$Resetsslconfig;
        options = {};
      }

      if (typeof optionsOrCallback === 'function') {
        callback = optionsOrCallback;
        options = {};
      }

      const rootUrl = options.rootUrl || 'https://sqladmin.googleapis.com/';
      const parameters = {
        options: Object.assign(
          {
            url: (
              rootUrl +
              '/sql/v1beta4/projects/{project}/instances/{instance}/resetSslConfig'
            ).replace(/([^:]\/)\/+/g, '$1'),
            method: 'POST',
            apiVersion: '',
          },
          options
        ),
        params,
        requiredParams: ['project', 'instance'],
        pathParams: ['instance', 'project'],
        context: this.context,
      };
      if (callback) {
        createAPIRequest<Schema$Operation>(
          parameters,
          callback as BodyResponseCallback<unknown>
        );
      } else {
        return createAPIRequest<Schema$Operation>(parameters);
      }
    }

    /**
     * Restarts a Cloud SQL instance.
     * @example
     * ```js
     * // Before running the sample:
     * // - Enable the API at:
     * //   https://console.developers.google.com/apis/api/sqladmin.googleapis.com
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
     * const sqladmin = google.sqladmin('v1beta4');
     *
     * async function main() {
     *   const auth = new google.auth.GoogleAuth({
     *     // Scopes can be specified either as an array or as a single, space-delimited string.
     *     scopes: [
     *       'https://www.googleapis.com/auth/cloud-platform',
     *       'https://www.googleapis.com/auth/sqlservice.admin',
     *     ],
     *   });
     *
     *   // Acquire an auth client, and bind it to all future calls
     *   const authClient = await auth.getClient();
     *   google.options({auth: authClient});
     *
     *   // Do the magic
     *   const res = await sql.instances.restart({
     *     // Cloud SQL instance ID. This does not include the project ID.
     *     instance: 'placeholder-value',
     *     // Optional. Region of the Cloud SQL instance.
     *     location: 'placeholder-value',
     *     // Project ID of the project that contains the instance to be restarted.
     *     project: 'placeholder-value',
     *   });
     *   console.log(res.data);
     *
     *   // Example response
     *   // {
     *   //   "acquireSsrsLeaseContext": {},
     *   //   "apiWarning": {},
     *   //   "backupContext": {},
     *   //   "endTime": "my_endTime",
     *   //   "error": {},
     *   //   "exportContext": {},
     *   //   "importContext": {},
     *   //   "insertTime": "my_insertTime",
     *   //   "kind": "my_kind",
     *   //   "name": "my_name",
     *   //   "operationType": "my_operationType",
     *   //   "preCheckMajorVersionUpgradeContext": {},
     *   //   "selfLink": "my_selfLink",
     *   //   "startTime": "my_startTime",
     *   //   "startWorkloadCaptureContext": {},
     *   //   "startWorkloadReplayContext": {},
     *   //   "status": "my_status",
     *   //   "stopWorkloadCaptureContext": {},
     *   //   "stopWorkloadReplayContext": {},
     *   //   "subOperationType": {},
     *   //   "targetId": "my_targetId",
     *   //   "targetLink": "my_targetLink",
     *   //   "targetProject": "my_targetProject",
     *   //   "user": "my_user"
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
    restart(
      params: Params$Resource$Instances$Restart,
      options: StreamMethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Readable>>;
    restart(
      params?: Params$Resource$Instances$Restart,
      options?: MethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Schema$Operation>>;
    restart(
      params: Params$Resource$Instances$Restart,
      options: StreamMethodOptions | BodyResponseCallback<Readable>,
      callback: BodyResponseCallback<Readable>
    ): void;
    restart(
      params: Params$Resource$Instances$Restart,
      options: MethodOptions | BodyResponseCallback<Schema$Operation>,
      callback: BodyResponseCallback<Schema$Operation>
    ): void;
    restart(
      params: Params$Resource$Instances$Restart,
      callback: BodyResponseCallback<Schema$Operation>
    ): void;
    restart(callback: BodyResponseCallback<Schema$Operation>): void;
    restart(
      paramsOrCallback?:
        | Params$Resource$Instances$Restart
        | BodyResponseCallback<Schema$Operation>
        | BodyResponseCallback<Readable>,
      optionsOrCallback?:
        | MethodOptions
        | StreamMethodOptions
        | BodyResponseCallback<Schema$Operation>
        | BodyResponseCallback<Readable>,
      callback?:
        BodyResponseCallback<Schema$Operation> | BodyResponseCallback<Readable>
    ):
      | void
      | Promise<GaxiosResponseWithHTTP2<Schema$Operation>>
      | Promise<GaxiosResponseWithHTTP2<Readable>> {
      let params = (paramsOrCallback ||
        {}) as Params$Resource$Instances$Restart;
      let options = (optionsOrCallback || {}) as MethodOptions;

      if (typeof paramsOrCallback === 'function') {
        callback = paramsOrCallback;
        params = {} as Params$Resource$Instances$Restart;
        options = {};
      }

      if (typeof optionsOrCallback === 'function') {
        callback = optionsOrCallback;
        options = {};
      }

      const rootUrl = options.rootUrl || 'https://sqladmin.googleapis.com/';
      const parameters = {
        options: Object.assign(
          {
            url: (
              rootUrl +
              '/sql/v1beta4/projects/{project}/instances/{instance}/restart'
            ).replace(/([^:]\/)\/+/g, '$1'),
            method: 'POST',
            apiVersion: '',
          },
          options
        ),
        params,
        requiredParams: ['project', 'instance'],
        pathParams: ['instance', 'project'],
        context: this.context,
      };
      if (callback) {
        createAPIRequest<Schema$Operation>(
          parameters,
          callback as BodyResponseCallback<unknown>
        );
      } else {
        return createAPIRequest<Schema$Operation>(parameters);
      }
    }

    /**
     * Restores a backup of a Cloud SQL instance. Using this operation might cause your instance to restart.
     * @example
     * ```js
     * // Before running the sample:
     * // - Enable the API at:
     * //   https://console.developers.google.com/apis/api/sqladmin.googleapis.com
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
     * const sqladmin = google.sqladmin('v1beta4');
     *
     * async function main() {
     *   const auth = new google.auth.GoogleAuth({
     *     // Scopes can be specified either as an array or as a single, space-delimited string.
     *     scopes: [
     *       'https://www.googleapis.com/auth/cloud-platform',
     *       'https://www.googleapis.com/auth/sqlservice.admin',
     *     ],
     *   });
     *
     *   // Acquire an auth client, and bind it to all future calls
     *   const authClient = await auth.getClient();
     *   google.options({auth: authClient});
     *
     *   // Do the magic
     *   const res = await sql.instances.restoreBackup({
     *     // Cloud SQL instance ID. This does not include the project ID.
     *     instance: 'placeholder-value',
     *     // Optional. Region of the Cloud SQL instance.
     *     location: 'placeholder-value',
     *     // Project ID of the project that contains the instance.
     *     project: 'placeholder-value',
     *
     *     // Request body metadata
     *     requestBody: {
     *       // request body parameters
     *       // {
     *       //   "backup": "my_backup",
     *       //   "backupdrBackup": "my_backupdrBackup",
     *       //   "ignoreMaintenanceVersion": false,
     *       //   "restoreBackupContext": {},
     *       //   "restoreInstanceClearOverridesFieldNames": [],
     *       //   "restoreInstanceSettings": {}
     *       // }
     *     },
     *   });
     *   console.log(res.data);
     *
     *   // Example response
     *   // {
     *   //   "acquireSsrsLeaseContext": {},
     *   //   "apiWarning": {},
     *   //   "backupContext": {},
     *   //   "endTime": "my_endTime",
     *   //   "error": {},
     *   //   "exportContext": {},
     *   //   "importContext": {},
     *   //   "insertTime": "my_insertTime",
     *   //   "kind": "my_kind",
     *   //   "name": "my_name",
     *   //   "operationType": "my_operationType",
     *   //   "preCheckMajorVersionUpgradeContext": {},
     *   //   "selfLink": "my_selfLink",
     *   //   "startTime": "my_startTime",
     *   //   "startWorkloadCaptureContext": {},
     *   //   "startWorkloadReplayContext": {},
     *   //   "status": "my_status",
     *   //   "stopWorkloadCaptureContext": {},
     *   //   "stopWorkloadReplayContext": {},
     *   //   "subOperationType": {},
     *   //   "targetId": "my_targetId",
     *   //   "targetLink": "my_targetLink",
     *   //   "targetProject": "my_targetProject",
     *   //   "user": "my_user"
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
    restoreBackup(
      params: Params$Resource$Instances$Restorebackup,
      options: StreamMethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Readable>>;
    restoreBackup(
      params?: Params$Resource$Instances$Restorebackup,
      options?: MethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Schema$Operation>>;
    restoreBackup(
      params: Params$Resource$Instances$Restorebackup,
      options: StreamMethodOptions | BodyResponseCallback<Readable>,
      callback: BodyResponseCallback<Readable>
    ): void;
    restoreBackup(
      params: Params$Resource$Instances$Restorebackup,
      options: MethodOptions | BodyResponseCallback<Schema$Operation>,
      callback: BodyResponseCallback<Schema$Operation>
    ): void;
    restoreBackup(
      params: Params$Resource$Instances$Restorebackup,
      callback: BodyResponseCallback<Schema$Operation>
    ): void;
    restoreBackup(callback: BodyResponseCallback<Schema$Operation>): void;
    restoreBackup(
      paramsOrCallback?:
        | Params$Resource$Instances$Restorebackup
        | BodyResponseCallback<Schema$Operation>
        | BodyResponseCallback<Readable>,
      optionsOrCallback?:
        | MethodOptions
        | StreamMethodOptions
        | BodyResponseCallback<Schema$Operation>
        | BodyResponseCallback<Readable>,
      callback?:
        BodyResponseCallback<Schema$Operation> | BodyResponseCallback<Readable>
    ):
      | void
      | Promise<GaxiosResponseWithHTTP2<Schema$Operation>>
      | Promise<GaxiosResponseWithHTTP2<Readable>> {
      let params = (paramsOrCallback ||
        {}) as Params$Resource$Instances$Restorebackup;
      let options = (optionsOrCallback || {}) as MethodOptions;

      if (typeof paramsOrCallback === 'function') {
        callback = paramsOrCallback;
        params = {} as Params$Resource$Instances$Restorebackup;
        options = {};
      }

      if (typeof optionsOrCallback === 'function') {
        callback = optionsOrCallback;
        options = {};
      }

      const rootUrl = options.rootUrl || 'https://sqladmin.googleapis.com/';
      const parameters = {
        options: Object.assign(
          {
            url: (
              rootUrl +
              '/sql/v1beta4/projects/{project}/instances/{instance}/restoreBackup'
            ).replace(/([^:]\/)\/+/g, '$1'),
            method: 'POST',
            apiVersion: '',
          },
          options
        ),
        params,
        requiredParams: ['project', 'instance'],
        pathParams: ['instance', 'project'],
        context: this.context,
      };
      if (callback) {
        createAPIRequest<Schema$Operation>(
          parameters,
          callback as BodyResponseCallback<unknown>
        );
      } else {
        return createAPIRequest<Schema$Operation>(parameters);
      }
    }

    /**
     * Rotates the Entra Id certificate version to one previously added with the addEntraIdCertificate method.
     * @example
     * ```js
     * // Before running the sample:
     * // - Enable the API at:
     * //   https://console.developers.google.com/apis/api/sqladmin.googleapis.com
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
     * const sqladmin = google.sqladmin('v1beta4');
     *
     * async function main() {
     *   const auth = new google.auth.GoogleAuth({
     *     // Scopes can be specified either as an array or as a single, space-delimited string.
     *     scopes: [
     *       'https://www.googleapis.com/auth/cloud-platform',
     *       'https://www.googleapis.com/auth/sqlservice.admin',
     *     ],
     *   });
     *
     *   // Acquire an auth client, and bind it to all future calls
     *   const authClient = await auth.getClient();
     *   google.options({auth: authClient});
     *
     *   // Do the magic
     *   const res = await sql.instances.RotateEntraIdCertificate({
     *     // Required. Cloud SQL instance ID. This does not include the project ID.
     *     instance: 'placeholder-value',
     *     // Optional. Region of the Cloud SQL instance.
     *     location: 'placeholder-value',
     *     // Required. Project ID of the project that contains the instance.
     *     project: 'placeholder-value',
     *
     *     // Request body metadata
     *     requestBody: {
     *       // request body parameters
     *       // {
     *       //   "rotateEntraIdCertificateContext": {}
     *       // }
     *     },
     *   });
     *   console.log(res.data);
     *
     *   // Example response
     *   // {
     *   //   "acquireSsrsLeaseContext": {},
     *   //   "apiWarning": {},
     *   //   "backupContext": {},
     *   //   "endTime": "my_endTime",
     *   //   "error": {},
     *   //   "exportContext": {},
     *   //   "importContext": {},
     *   //   "insertTime": "my_insertTime",
     *   //   "kind": "my_kind",
     *   //   "name": "my_name",
     *   //   "operationType": "my_operationType",
     *   //   "preCheckMajorVersionUpgradeContext": {},
     *   //   "selfLink": "my_selfLink",
     *   //   "startTime": "my_startTime",
     *   //   "startWorkloadCaptureContext": {},
     *   //   "startWorkloadReplayContext": {},
     *   //   "status": "my_status",
     *   //   "stopWorkloadCaptureContext": {},
     *   //   "stopWorkloadReplayContext": {},
     *   //   "subOperationType": {},
     *   //   "targetId": "my_targetId",
     *   //   "targetLink": "my_targetLink",
     *   //   "targetProject": "my_targetProject",
     *   //   "user": "my_user"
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
    RotateEntraIdCertificate(
      params: Params$Resource$Instances$Rotateentraidcertificate,
      options: StreamMethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Readable>>;
    RotateEntraIdCertificate(
      params?: Params$Resource$Instances$Rotateentraidcertificate,
      options?: MethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Schema$Operation>>;
    RotateEntraIdCertificate(
      params: Params$Resource$Instances$Rotateentraidcertificate,
      options: StreamMethodOptions | BodyResponseCallback<Readable>,
      callback: BodyResponseCallback<Readable>
    ): void;
    RotateEntraIdCertificate(
      params: Params$Resource$Instances$Rotateentraidcertificate,
      options: MethodOptions | BodyResponseCallback<Schema$Operation>,
      callback: BodyResponseCallback<Schema$Operation>
    ): void;
    RotateEntraIdCertificate(
      params: Params$Resource$Instances$Rotateentraidcertificate,
      callback: BodyResponseCallback<Schema$Operation>
    ): void;
    RotateEntraIdCertificate(
      callback: BodyResponseCallback<Schema$Operation>
    ): void;
    RotateEntraIdCertificate(
      paramsOrCallback?:
        | Params$Resource$Instances$Rotateentraidcertificate
        | BodyResponseCallback<Schema$Operation>
        | BodyResponseCallback<Readable>,
      optionsOrCallback?:
        | MethodOptions
        | StreamMethodOptions
        | BodyResponseCallback<Schema$Operation>
        | BodyResponseCallback<Readable>,
      callback?:
        BodyResponseCallback<Schema$Operation> | BodyResponseCallback<Readable>
    ):
      | void
      | Promise<GaxiosResponseWithHTTP2<Schema$Operation>>
      | Promise<GaxiosResponseWithHTTP2<Readable>> {
      let params = (paramsOrCallback ||
        {}) as Params$Resource$Instances$Rotateentraidcertificate;
      let options = (optionsOrCallback || {}) as MethodOptions;

      if (typeof paramsOrCallback === 'function') {
        callback = paramsOrCallback;
        params = {} as Params$Resource$Instances$Rotateentraidcertificate;
        options = {};
      }

      if (typeof optionsOrCallback === 'function') {
        callback = optionsOrCallback;
        options = {};
      }

      const rootUrl = options.rootUrl || 'https://sqladmin.googleapis.com/';
      const parameters = {
        options: Object.assign(
          {
            url: (
              rootUrl +
              '/sql/v1beta4/projects/{project}/instances/{instance}/rotateEntraIdCertificate'
            ).replace(/([^:]\/)\/+/g, '$1'),
            method: 'POST',
            apiVersion: '',
          },
          options
        ),
        params,
        requiredParams: ['project', 'instance'],
        pathParams: ['instance', 'project'],
        context: this.context,
      };
      if (callback) {
        createAPIRequest<Schema$Operation>(
          parameters,
          callback as BodyResponseCallback<unknown>
        );
      } else {
        return createAPIRequest<Schema$Operation>(parameters);
      }
    }

    /**
     * Rotates the server certificate to one signed by the Certificate Authority (CA) version previously added with the addServerCA method. For instances that have enabled Certificate Authority Service (CAS) based server CA, use RotateServerCertificate to rotate the server certificate.
     * @example
     * ```js
     * // Before running the sample:
     * // - Enable the API at:
     * //   https://console.developers.google.com/apis/api/sqladmin.googleapis.com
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
     * const sqladmin = google.sqladmin('v1beta4');
     *
     * async function main() {
     *   const auth = new google.auth.GoogleAuth({
     *     // Scopes can be specified either as an array or as a single, space-delimited string.
     *     scopes: [
     *       'https://www.googleapis.com/auth/cloud-platform',
     *       'https://www.googleapis.com/auth/sqlservice.admin',
     *     ],
     *   });
     *
     *   // Acquire an auth client, and bind it to all future calls
     *   const authClient = await auth.getClient();
     *   google.options({auth: authClient});
     *
     *   // Do the magic
     *   const res = await sql.instances.rotateServerCa({
     *     // Cloud SQL instance ID. This does not include the project ID.
     *     instance: 'placeholder-value',
     *     // Optional. Region of the Cloud SQL instance.
     *     location: 'placeholder-value',
     *     // Project ID of the project that contains the instance.
     *     project: 'placeholder-value',
     *
     *     // Request body metadata
     *     requestBody: {
     *       // request body parameters
     *       // {
     *       //   "rotateServerCaContext": {}
     *       // }
     *     },
     *   });
     *   console.log(res.data);
     *
     *   // Example response
     *   // {
     *   //   "acquireSsrsLeaseContext": {},
     *   //   "apiWarning": {},
     *   //   "backupContext": {},
     *   //   "endTime": "my_endTime",
     *   //   "error": {},
     *   //   "exportContext": {},
     *   //   "importContext": {},
     *   //   "insertTime": "my_insertTime",
     *   //   "kind": "my_kind",
     *   //   "name": "my_name",
     *   //   "operationType": "my_operationType",
     *   //   "preCheckMajorVersionUpgradeContext": {},
     *   //   "selfLink": "my_selfLink",
     *   //   "startTime": "my_startTime",
     *   //   "startWorkloadCaptureContext": {},
     *   //   "startWorkloadReplayContext": {},
     *   //   "status": "my_status",
     *   //   "stopWorkloadCaptureContext": {},
     *   //   "stopWorkloadReplayContext": {},
     *   //   "subOperationType": {},
     *   //   "targetId": "my_targetId",
     *   //   "targetLink": "my_targetLink",
     *   //   "targetProject": "my_targetProject",
     *   //   "user": "my_user"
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
    rotateServerCa(
      params: Params$Resource$Instances$Rotateserverca,
      options: StreamMethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Readable>>;
    rotateServerCa(
      params?: Params$Resource$Instances$Rotateserverca,
      options?: MethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Schema$Operation>>;
    rotateServerCa(
      params: Params$Resource$Instances$Rotateserverca,
      options: StreamMethodOptions | BodyResponseCallback<Readable>,
      callback: BodyResponseCallback<Readable>
    ): void;
    rotateServerCa(
      params: Params$Resource$Instances$Rotateserverca,
      options: MethodOptions | BodyResponseCallback<Schema$Operation>,
      callback: BodyResponseCallback<Schema$Operation>
    ): void;
    rotateServerCa(
      params: Params$Resource$Instances$Rotateserverca,
      callback: BodyResponseCallback<Schema$Operation>
    ): void;
    rotateServerCa(callback: BodyResponseCallback<Schema$Operation>): void;
    rotateServerCa(
      paramsOrCallback?:
        | Params$Resource$Instances$Rotateserverca
        | BodyResponseCallback<Schema$Operation>
        | BodyResponseCallback<Readable>,
      optionsOrCallback?:
        | MethodOptions
        | StreamMethodOptions
        | BodyResponseCallback<Schema$Operation>
        | BodyResponseCallback<Readable>,
      callback?:
        BodyResponseCallback<Schema$Operation> | BodyResponseCallback<Readable>
    ):
      | void
      | Promise<GaxiosResponseWithHTTP2<Schema$Operation>>
      | Promise<GaxiosResponseWithHTTP2<Readable>> {
      let params = (paramsOrCallback ||
        {}) as Params$Resource$Instances$Rotateserverca;
      let options = (optionsOrCallback || {}) as MethodOptions;

      if (typeof paramsOrCallback === 'function') {
        callback = paramsOrCallback;
        params = {} as Params$Resource$Instances$Rotateserverca;
        options = {};
      }

      if (typeof optionsOrCallback === 'function') {
        callback = optionsOrCallback;
        options = {};
      }

      const rootUrl = options.rootUrl || 'https://sqladmin.googleapis.com/';
      const parameters = {
        options: Object.assign(
          {
            url: (
              rootUrl +
              '/sql/v1beta4/projects/{project}/instances/{instance}/rotateServerCa'
            ).replace(/([^:]\/)\/+/g, '$1'),
            method: 'POST',
            apiVersion: '',
          },
          options
        ),
        params,
        requiredParams: ['project', 'instance'],
        pathParams: ['instance', 'project'],
        context: this.context,
      };
      if (callback) {
        createAPIRequest<Schema$Operation>(
          parameters,
          callback as BodyResponseCallback<unknown>
        );
      } else {
        return createAPIRequest<Schema$Operation>(parameters);
      }
    }

    /**
     * Rotates the server certificate version to one previously added with the addServerCertificate method. For instances not using Certificate Authority Service (CAS) server CA, use RotateServerCa instead.
     * @example
     * ```js
     * // Before running the sample:
     * // - Enable the API at:
     * //   https://console.developers.google.com/apis/api/sqladmin.googleapis.com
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
     * const sqladmin = google.sqladmin('v1beta4');
     *
     * async function main() {
     *   const auth = new google.auth.GoogleAuth({
     *     // Scopes can be specified either as an array or as a single, space-delimited string.
     *     scopes: [
     *       'https://www.googleapis.com/auth/cloud-platform',
     *       'https://www.googleapis.com/auth/sqlservice.admin',
     *     ],
     *   });
     *
     *   // Acquire an auth client, and bind it to all future calls
     *   const authClient = await auth.getClient();
     *   google.options({auth: authClient});
     *
     *   // Do the magic
     *   const res = await sql.instances.RotateServerCertificate({
     *     // Required. Cloud SQL instance ID. This does not include the project ID.
     *     instance: 'placeholder-value',
     *     // Optional. Region of the Cloud SQL instance.
     *     location: 'placeholder-value',
     *     // Required. Project ID of the project that contains the instance.
     *     project: 'placeholder-value',
     *
     *     // Request body metadata
     *     requestBody: {
     *       // request body parameters
     *       // {
     *       //   "rotateServerCertificateContext": {}
     *       // }
     *     },
     *   });
     *   console.log(res.data);
     *
     *   // Example response
     *   // {
     *   //   "acquireSsrsLeaseContext": {},
     *   //   "apiWarning": {},
     *   //   "backupContext": {},
     *   //   "endTime": "my_endTime",
     *   //   "error": {},
     *   //   "exportContext": {},
     *   //   "importContext": {},
     *   //   "insertTime": "my_insertTime",
     *   //   "kind": "my_kind",
     *   //   "name": "my_name",
     *   //   "operationType": "my_operationType",
     *   //   "preCheckMajorVersionUpgradeContext": {},
     *   //   "selfLink": "my_selfLink",
     *   //   "startTime": "my_startTime",
     *   //   "startWorkloadCaptureContext": {},
     *   //   "startWorkloadReplayContext": {},
     *   //   "status": "my_status",
     *   //   "stopWorkloadCaptureContext": {},
     *   //   "stopWorkloadReplayContext": {},
     *   //   "subOperationType": {},
     *   //   "targetId": "my_targetId",
     *   //   "targetLink": "my_targetLink",
     *   //   "targetProject": "my_targetProject",
     *   //   "user": "my_user"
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
    RotateServerCertificate(
      params: Params$Resource$Instances$Rotateservercertificate,
      options: StreamMethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Readable>>;
    RotateServerCertificate(
      params?: Params$Resource$Instances$Rotateservercertificate,
      options?: MethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Schema$Operation>>;
    RotateServerCertificate(
      params: Params$Resource$Instances$Rotateservercertificate,
      options: StreamMethodOptions | BodyResponseCallback<Readable>,
      callback: BodyResponseCallback<Readable>
    ): void;
    RotateServerCertificate(
      params: Params$Resource$Instances$Rotateservercertificate,
      options: MethodOptions | BodyResponseCallback<Schema$Operation>,
      callback: BodyResponseCallback<Schema$Operation>
    ): void;
    RotateServerCertificate(
      params: Params$Resource$Instances$Rotateservercertificate,
      callback: BodyResponseCallback<Schema$Operation>
    ): void;
    RotateServerCertificate(
      callback: BodyResponseCallback<Schema$Operation>
    ): void;
    RotateServerCertificate(
      paramsOrCallback?:
        | Params$Resource$Instances$Rotateservercertificate
        | BodyResponseCallback<Schema$Operation>
        | BodyResponseCallback<Readable>,
      optionsOrCallback?:
        | MethodOptions
        | StreamMethodOptions
        | BodyResponseCallback<Schema$Operation>
        | BodyResponseCallback<Readable>,
      callback?:
        BodyResponseCallback<Schema$Operation> | BodyResponseCallback<Readable>
    ):
      | void
      | Promise<GaxiosResponseWithHTTP2<Schema$Operation>>
      | Promise<GaxiosResponseWithHTTP2<Readable>> {
      let params = (paramsOrCallback ||
        {}) as Params$Resource$Instances$Rotateservercertificate;
      let options = (optionsOrCallback || {}) as MethodOptions;

      if (typeof paramsOrCallback === 'function') {
        callback = paramsOrCallback;
        params = {} as Params$Resource$Instances$Rotateservercertificate;
        options = {};
      }

      if (typeof optionsOrCallback === 'function') {
        callback = optionsOrCallback;
        options = {};
      }

      const rootUrl = options.rootUrl || 'https://sqladmin.googleapis.com/';
      const parameters = {
        options: Object.assign(
          {
            url: (
              rootUrl +
              '/sql/v1beta4/projects/{project}/instances/{instance}/rotateServerCertificate'
            ).replace(/([^:]\/)\/+/g, '$1'),
            method: 'POST',
            apiVersion: '',
          },
          options
        ),
        params,
        requiredParams: ['project', 'instance'],
        pathParams: ['instance', 'project'],
        context: this.context,
      };
      if (callback) {
        createAPIRequest<Schema$Operation>(
          parameters,
          callback as BodyResponseCallback<unknown>
        );
      } else {
        return createAPIRequest<Schema$Operation>(parameters);
      }
    }

    /**
     * Starts a Cloud SQL instance.
     * @example
     * ```js
     * // Before running the sample:
     * // - Enable the API at:
     * //   https://console.developers.google.com/apis/api/sqladmin.googleapis.com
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
     * const sqladmin = google.sqladmin('v1beta4');
     *
     * async function main() {
     *   const auth = new google.auth.GoogleAuth({
     *     // Scopes can be specified either as an array or as a single, space-delimited string.
     *     scopes: [
     *       'https://www.googleapis.com/auth/cloud-platform',
     *       'https://www.googleapis.com/auth/sqlservice.admin',
     *     ],
     *   });
     *
     *   // Acquire an auth client, and bind it to all future calls
     *   const authClient = await auth.getClient();
     *   google.options({auth: authClient});
     *
     *   // Do the magic
     *   const res = await sql.instances.start({
     *     // Required. Cloud SQL instance ID. This does not include the project ID.
     *     instance: 'placeholder-value',
     *     // Optional. The region of the Cloud SQL instance, for example `us-central1`. If omitted, the region is determined from the instance.
     *     location: 'placeholder-value',
     *     // Required. Project ID of the project that contains the instance to be started.
     *     project: 'placeholder-value',
     *   });
     *   console.log(res.data);
     *
     *   // Example response
     *   // {
     *   //   "acquireSsrsLeaseContext": {},
     *   //   "apiWarning": {},
     *   //   "backupContext": {},
     *   //   "endTime": "my_endTime",
     *   //   "error": {},
     *   //   "exportContext": {},
     *   //   "importContext": {},
     *   //   "insertTime": "my_insertTime",
     *   //   "kind": "my_kind",
     *   //   "name": "my_name",
     *   //   "operationType": "my_operationType",
     *   //   "preCheckMajorVersionUpgradeContext": {},
     *   //   "selfLink": "my_selfLink",
     *   //   "startTime": "my_startTime",
     *   //   "startWorkloadCaptureContext": {},
     *   //   "startWorkloadReplayContext": {},
     *   //   "status": "my_status",
     *   //   "stopWorkloadCaptureContext": {},
     *   //   "stopWorkloadReplayContext": {},
     *   //   "subOperationType": {},
     *   //   "targetId": "my_targetId",
     *   //   "targetLink": "my_targetLink",
     *   //   "targetProject": "my_targetProject",
     *   //   "user": "my_user"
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
    start(
      params: Params$Resource$Instances$Start,
      options: StreamMethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Readable>>;
    start(
      params?: Params$Resource$Instances$Start,
      options?: MethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Schema$Operation>>;
    start(
      params: Params$Resource$Instances$Start,
      options: StreamMethodOptions | BodyResponseCallback<Readable>,
      callback: BodyResponseCallback<Readable>
    ): void;
    start(
      params: Params$Resource$Instances$Start,
      options: MethodOptions | BodyResponseCallback<Schema$Operation>,
      callback: BodyResponseCallback<Schema$Operation>
    ): void;
    start(
      params: Params$Resource$Instances$Start,
      callback: BodyResponseCallback<Schema$Operation>
    ): void;
    start(callback: BodyResponseCallback<Schema$Operation>): void;
    start(
      paramsOrCallback?:
        | Params$Resource$Instances$Start
        | BodyResponseCallback<Schema$Operation>
        | BodyResponseCallback<Readable>,
      optionsOrCallback?:
        | MethodOptions
        | StreamMethodOptions
        | BodyResponseCallback<Schema$Operation>
        | BodyResponseCallback<Readable>,
      callback?:
        BodyResponseCallback<Schema$Operation> | BodyResponseCallback<Readable>
    ):
      | void
      | Promise<GaxiosResponseWithHTTP2<Schema$Operation>>
      | Promise<GaxiosResponseWithHTTP2<Readable>> {
      let params = (paramsOrCallback || {}) as Params$Resource$Instances$Start;
      let options = (optionsOrCallback || {}) as MethodOptions;

      if (typeof paramsOrCallback === 'function') {
        callback = paramsOrCallback;
        params = {} as Params$Resource$Instances$Start;
        options = {};
      }

      if (typeof optionsOrCallback === 'function') {
        callback = optionsOrCallback;
        options = {};
      }

      const rootUrl = options.rootUrl || 'https://sqladmin.googleapis.com/';
      const parameters = {
        options: Object.assign(
          {
            url: (
              rootUrl +
              '/sql/v1beta4/projects/{project}/instances/{instance}:start'
            ).replace(/([^:]\/)\/+/g, '$1'),
            method: 'POST',
            apiVersion: '',
          },
          options
        ),
        params,
        requiredParams: ['project', 'instance'],
        pathParams: ['instance', 'project'],
        context: this.context,
      };
      if (callback) {
        createAPIRequest<Schema$Operation>(
          parameters,
          callback as BodyResponseCallback<unknown>
        );
      } else {
        return createAPIRequest<Schema$Operation>(parameters);
      }
    }

    /**
     * Starts the replication in the read replica instance.
     * @example
     * ```js
     * // Before running the sample:
     * // - Enable the API at:
     * //   https://console.developers.google.com/apis/api/sqladmin.googleapis.com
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
     * const sqladmin = google.sqladmin('v1beta4');
     *
     * async function main() {
     *   const auth = new google.auth.GoogleAuth({
     *     // Scopes can be specified either as an array or as a single, space-delimited string.
     *     scopes: [
     *       'https://www.googleapis.com/auth/cloud-platform',
     *       'https://www.googleapis.com/auth/sqlservice.admin',
     *     ],
     *   });
     *
     *   // Acquire an auth client, and bind it to all future calls
     *   const authClient = await auth.getClient();
     *   google.options({auth: authClient});
     *
     *   // Do the magic
     *   const res = await sql.instances.startReplica({
     *     // Cloud SQL read replica instance name.
     *     instance: 'placeholder-value',
     *     // Optional. Region of the Cloud SQL instance.
     *     location: 'placeholder-value',
     *     // ID of the project that contains the read replica.
     *     project: 'placeholder-value',
     *   });
     *   console.log(res.data);
     *
     *   // Example response
     *   // {
     *   //   "acquireSsrsLeaseContext": {},
     *   //   "apiWarning": {},
     *   //   "backupContext": {},
     *   //   "endTime": "my_endTime",
     *   //   "error": {},
     *   //   "exportContext": {},
     *   //   "importContext": {},
     *   //   "insertTime": "my_insertTime",
     *   //   "kind": "my_kind",
     *   //   "name": "my_name",
     *   //   "operationType": "my_operationType",
     *   //   "preCheckMajorVersionUpgradeContext": {},
     *   //   "selfLink": "my_selfLink",
     *   //   "startTime": "my_startTime",
     *   //   "startWorkloadCaptureContext": {},
     *   //   "startWorkloadReplayContext": {},
     *   //   "status": "my_status",
     *   //   "stopWorkloadCaptureContext": {},
     *   //   "stopWorkloadReplayContext": {},
     *   //   "subOperationType": {},
     *   //   "targetId": "my_targetId",
     *   //   "targetLink": "my_targetLink",
     *   //   "targetProject": "my_targetProject",
     *   //   "user": "my_user"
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
    startReplica(
      params: Params$Resource$Instances$Startreplica,
      options: StreamMethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Readable>>;
    startReplica(
      params?: Params$Resource$Instances$Startreplica,
      options?: MethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Schema$Operation>>;
    startReplica(
      params: Params$Resource$Instances$Startreplica,
      options: StreamMethodOptions | BodyResponseCallback<Readable>,
      callback: BodyResponseCallback<Readable>
    ): void;
    startReplica(
      params: Params$Resource$Instances$Startreplica,
      options: MethodOptions | BodyResponseCallback<Schema$Operation>,
      callback: BodyResponseCallback<Schema$Operation>
    ): void;
    startReplica(
      params: Params$Resource$Instances$Startreplica,
      callback: BodyResponseCallback<Schema$Operation>
    ): void;
    startReplica(callback: BodyResponseCallback<Schema$Operation>): void;
    startReplica(
      paramsOrCallback?:
        | Params$Resource$Instances$Startreplica
        | BodyResponseCallback<Schema$Operation>
        | BodyResponseCallback<Readable>,
      optionsOrCallback?:
        | MethodOptions
        | StreamMethodOptions
        | BodyResponseCallback<Schema$Operation>
        | BodyResponseCallback<Readable>,
      callback?:
        BodyResponseCallback<Schema$Operation> | BodyResponseCallback<Readable>
    ):
      | void
      | Promise<GaxiosResponseWithHTTP2<Schema$Operation>>
      | Promise<GaxiosResponseWithHTTP2<Readable>> {
      let params = (paramsOrCallback ||
        {}) as Params$Resource$Instances$Startreplica;
      let options = (optionsOrCallback || {}) as MethodOptions;

      if (typeof paramsOrCallback === 'function') {
        callback = paramsOrCallback;
        params = {} as Params$Resource$Instances$Startreplica;
        options = {};
      }

      if (typeof optionsOrCallback === 'function') {
        callback = optionsOrCallback;
        options = {};
      }

      const rootUrl = options.rootUrl || 'https://sqladmin.googleapis.com/';
      const parameters = {
        options: Object.assign(
          {
            url: (
              rootUrl +
              '/sql/v1beta4/projects/{project}/instances/{instance}/startReplica'
            ).replace(/([^:]\/)\/+/g, '$1'),
            method: 'POST',
            apiVersion: '',
          },
          options
        ),
        params,
        requiredParams: ['project', 'instance'],
        pathParams: ['instance', 'project'],
        context: this.context,
      };
      if (callback) {
        createAPIRequest<Schema$Operation>(
          parameters,
          callback as BodyResponseCallback<unknown>
        );
      } else {
        return createAPIRequest<Schema$Operation>(parameters);
      }
    }

    /**
     * Stops a Cloud SQL instance.
     * @example
     * ```js
     * // Before running the sample:
     * // - Enable the API at:
     * //   https://console.developers.google.com/apis/api/sqladmin.googleapis.com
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
     * const sqladmin = google.sqladmin('v1beta4');
     *
     * async function main() {
     *   const auth = new google.auth.GoogleAuth({
     *     // Scopes can be specified either as an array or as a single, space-delimited string.
     *     scopes: [
     *       'https://www.googleapis.com/auth/cloud-platform',
     *       'https://www.googleapis.com/auth/sqlservice.admin',
     *     ],
     *   });
     *
     *   // Acquire an auth client, and bind it to all future calls
     *   const authClient = await auth.getClient();
     *   google.options({auth: authClient});
     *
     *   // Do the magic
     *   const res = await sql.instances.stop({
     *     // Required. Cloud SQL instance ID. This does not include the project ID.
     *     instance: 'placeholder-value',
     *     // Optional. The region of the Cloud SQL instance, for example `us-central1`. If omitted, the region is determined from the instance.
     *     location: 'placeholder-value',
     *     // Required. Project ID of the project that contains the instance to be stopped.
     *     project: 'placeholder-value',
     *   });
     *   console.log(res.data);
     *
     *   // Example response
     *   // {
     *   //   "acquireSsrsLeaseContext": {},
     *   //   "apiWarning": {},
     *   //   "backupContext": {},
     *   //   "endTime": "my_endTime",
     *   //   "error": {},
     *   //   "exportContext": {},
     *   //   "importContext": {},
     *   //   "insertTime": "my_insertTime",
     *   //   "kind": "my_kind",
     *   //   "name": "my_name",
     *   //   "operationType": "my_operationType",
     *   //   "preCheckMajorVersionUpgradeContext": {},
     *   //   "selfLink": "my_selfLink",
     *   //   "startTime": "my_startTime",
     *   //   "startWorkloadCaptureContext": {},
     *   //   "startWorkloadReplayContext": {},
     *   //   "status": "my_status",
     *   //   "stopWorkloadCaptureContext": {},
     *   //   "stopWorkloadReplayContext": {},
     *   //   "subOperationType": {},
     *   //   "targetId": "my_targetId",
     *   //   "targetLink": "my_targetLink",
     *   //   "targetProject": "my_targetProject",
     *   //   "user": "my_user"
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
    stop(
      params: Params$Resource$Instances$Stop,
      options: StreamMethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Readable>>;
    stop(
      params?: Params$Resource$Instances$Stop,
      options?: MethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Schema$Operation>>;
    stop(
      params: Params$Resource$Instances$Stop,
      options: StreamMethodOptions | BodyResponseCallback<Readable>,
      callback: BodyResponseCallback<Readable>
    ): void;
    stop(
      params: Params$Resource$Instances$Stop,
      options: MethodOptions | BodyResponseCallback<Schema$Operation>,
      callback: BodyResponseCallback<Schema$Operation>
    ): void;
    stop(
      params: Params$Resource$Instances$Stop,
      callback: BodyResponseCallback<Schema$Operation>
    ): void;
    stop(callback: BodyResponseCallback<Schema$Operation>): void;
    stop(
      paramsOrCallback?:
        | Params$Resource$Instances$Stop
        | BodyResponseCallback<Schema$Operation>
        | BodyResponseCallback<Readable>,
      optionsOrCallback?:
        | MethodOptions
        | StreamMethodOptions
        | BodyResponseCallback<Schema$Operation>
        | BodyResponseCallback<Readable>,
      callback?:
        BodyResponseCallback<Schema$Operation> | BodyResponseCallback<Readable>
    ):
      | void
      | Promise<GaxiosResponseWithHTTP2<Schema$Operation>>
      | Promise<GaxiosResponseWithHTTP2<Readable>> {
      let params = (paramsOrCallback || {}) as Params$Resource$Instances$Stop;
      let options = (optionsOrCallback || {}) as MethodOptions;

      if (typeof paramsOrCallback === 'function') {
        callback = paramsOrCallback;
        params = {} as Params$Resource$Instances$Stop;
        options = {};
      }

      if (typeof optionsOrCallback === 'function') {
        callback = optionsOrCallback;
        options = {};
      }

      const rootUrl = options.rootUrl || 'https://sqladmin.googleapis.com/';
      const parameters = {
        options: Object.assign(
          {
            url: (
              rootUrl +
              '/sql/v1beta4/projects/{project}/instances/{instance}:stop'
            ).replace(/([^:]\/)\/+/g, '$1'),
            method: 'POST',
            apiVersion: '',
          },
          options
        ),
        params,
        requiredParams: ['project', 'instance'],
        pathParams: ['instance', 'project'],
        context: this.context,
      };
      if (callback) {
        createAPIRequest<Schema$Operation>(
          parameters,
          callback as BodyResponseCallback<unknown>
        );
      } else {
        return createAPIRequest<Schema$Operation>(parameters);
      }
    }

    /**
     * Stops the replication in the read replica instance.
     * @example
     * ```js
     * // Before running the sample:
     * // - Enable the API at:
     * //   https://console.developers.google.com/apis/api/sqladmin.googleapis.com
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
     * const sqladmin = google.sqladmin('v1beta4');
     *
     * async function main() {
     *   const auth = new google.auth.GoogleAuth({
     *     // Scopes can be specified either as an array or as a single, space-delimited string.
     *     scopes: [
     *       'https://www.googleapis.com/auth/cloud-platform',
     *       'https://www.googleapis.com/auth/sqlservice.admin',
     *     ],
     *   });
     *
     *   // Acquire an auth client, and bind it to all future calls
     *   const authClient = await auth.getClient();
     *   google.options({auth: authClient});
     *
     *   // Do the magic
     *   const res = await sql.instances.stopReplica({
     *     // Cloud SQL read replica instance name.
     *     instance: 'placeholder-value',
     *     // Optional. Region of the Cloud SQL instance.
     *     location: 'placeholder-value',
     *     // ID of the project that contains the read replica.
     *     project: 'placeholder-value',
     *   });
     *   console.log(res.data);
     *
     *   // Example response
     *   // {
     *   //   "acquireSsrsLeaseContext": {},
     *   //   "apiWarning": {},
     *   //   "backupContext": {},
     *   //   "endTime": "my_endTime",
     *   //   "error": {},
     *   //   "exportContext": {},
     *   //   "importContext": {},
     *   //   "insertTime": "my_insertTime",
     *   //   "kind": "my_kind",
     *   //   "name": "my_name",
     *   //   "operationType": "my_operationType",
     *   //   "preCheckMajorVersionUpgradeContext": {},
     *   //   "selfLink": "my_selfLink",
     *   //   "startTime": "my_startTime",
     *   //   "startWorkloadCaptureContext": {},
     *   //   "startWorkloadReplayContext": {},
     *   //   "status": "my_status",
     *   //   "stopWorkloadCaptureContext": {},
     *   //   "stopWorkloadReplayContext": {},
     *   //   "subOperationType": {},
     *   //   "targetId": "my_targetId",
     *   //   "targetLink": "my_targetLink",
     *   //   "targetProject": "my_targetProject",
     *   //   "user": "my_user"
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
    stopReplica(
      params: Params$Resource$Instances$Stopreplica,
      options: StreamMethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Readable>>;
    stopReplica(
      params?: Params$Resource$Instances$Stopreplica,
      options?: MethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Schema$Operation>>;
    stopReplica(
      params: Params$Resource$Instances$Stopreplica,
      options: StreamMethodOptions | BodyResponseCallback<Readable>,
      callback: BodyResponseCallback<Readable>
    ): void;
    stopReplica(
      params: Params$Resource$Instances$Stopreplica,
      options: MethodOptions | BodyResponseCallback<Schema$Operation>,
      callback: BodyResponseCallback<Schema$Operation>
    ): void;
    stopReplica(
      params: Params$Resource$Instances$Stopreplica,
      callback: BodyResponseCallback<Schema$Operation>
    ): void;
    stopReplica(callback: BodyResponseCallback<Schema$Operation>): void;
    stopReplica(
      paramsOrCallback?:
        | Params$Resource$Instances$Stopreplica
        | BodyResponseCallback<Schema$Operation>
        | BodyResponseCallback<Readable>,
      optionsOrCallback?:
        | MethodOptions
        | StreamMethodOptions
        | BodyResponseCallback<Schema$Operation>
        | BodyResponseCallback<Readable>,
      callback?:
        BodyResponseCallback<Schema$Operation> | BodyResponseCallback<Readable>
    ):
      | void
      | Promise<GaxiosResponseWithHTTP2<Schema$Operation>>
      | Promise<GaxiosResponseWithHTTP2<Readable>> {
      let params = (paramsOrCallback ||
        {}) as Params$Resource$Instances$Stopreplica;
      let options = (optionsOrCallback || {}) as MethodOptions;

      if (typeof paramsOrCallback === 'function') {
        callback = paramsOrCallback;
        params = {} as Params$Resource$Instances$Stopreplica;
        options = {};
      }

      if (typeof optionsOrCallback === 'function') {
        callback = optionsOrCallback;
        options = {};
      }

      const rootUrl = options.rootUrl || 'https://sqladmin.googleapis.com/';
      const parameters = {
        options: Object.assign(
          {
            url: (
              rootUrl +
              '/sql/v1beta4/projects/{project}/instances/{instance}/stopReplica'
            ).replace(/([^:]\/)\/+/g, '$1'),
            method: 'POST',
            apiVersion: '',
          },
          options
        ),
        params,
        requiredParams: ['project', 'instance'],
        pathParams: ['instance', 'project'],
        context: this.context,
      };
      if (callback) {
        createAPIRequest<Schema$Operation>(
          parameters,
          callback as BodyResponseCallback<unknown>
        );
      } else {
        return createAPIRequest<Schema$Operation>(parameters);
      }
    }

    /**
     * Switches over from the primary instance to the DR replica instance.
     * @example
     * ```js
     * // Before running the sample:
     * // - Enable the API at:
     * //   https://console.developers.google.com/apis/api/sqladmin.googleapis.com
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
     * const sqladmin = google.sqladmin('v1beta4');
     *
     * async function main() {
     *   const auth = new google.auth.GoogleAuth({
     *     // Scopes can be specified either as an array or as a single, space-delimited string.
     *     scopes: [
     *       'https://www.googleapis.com/auth/cloud-platform',
     *       'https://www.googleapis.com/auth/sqlservice.admin',
     *     ],
     *   });
     *
     *   // Acquire an auth client, and bind it to all future calls
     *   const authClient = await auth.getClient();
     *   google.options({auth: authClient});
     *
     *   // Do the magic
     *   const res = await sql.instances.switchover({
     *     // Optional. (MySQL and PostgreSQL only) Cloud SQL instance operations timeout, which is a sum of all database operations. Default value is 10 minutes and can be modified to a maximum value of 24 hours.
     *     dbTimeout: 'placeholder-value',
     *     // Cloud SQL read replica instance name.
     *     instance: 'placeholder-value',
     *     // Optional. Region of the Cloud SQL instance.
     *     location: 'placeholder-value',
     *     // ID of the project that contains the replica.
     *     project: 'placeholder-value',
     *   });
     *   console.log(res.data);
     *
     *   // Example response
     *   // {
     *   //   "acquireSsrsLeaseContext": {},
     *   //   "apiWarning": {},
     *   //   "backupContext": {},
     *   //   "endTime": "my_endTime",
     *   //   "error": {},
     *   //   "exportContext": {},
     *   //   "importContext": {},
     *   //   "insertTime": "my_insertTime",
     *   //   "kind": "my_kind",
     *   //   "name": "my_name",
     *   //   "operationType": "my_operationType",
     *   //   "preCheckMajorVersionUpgradeContext": {},
     *   //   "selfLink": "my_selfLink",
     *   //   "startTime": "my_startTime",
     *   //   "startWorkloadCaptureContext": {},
     *   //   "startWorkloadReplayContext": {},
     *   //   "status": "my_status",
     *   //   "stopWorkloadCaptureContext": {},
     *   //   "stopWorkloadReplayContext": {},
     *   //   "subOperationType": {},
     *   //   "targetId": "my_targetId",
     *   //   "targetLink": "my_targetLink",
     *   //   "targetProject": "my_targetProject",
     *   //   "user": "my_user"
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
    switchover(
      params: Params$Resource$Instances$Switchover,
      options: StreamMethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Readable>>;
    switchover(
      params?: Params$Resource$Instances$Switchover,
      options?: MethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Schema$Operation>>;
    switchover(
      params: Params$Resource$Instances$Switchover,
      options: StreamMethodOptions | BodyResponseCallback<Readable>,
      callback: BodyResponseCallback<Readable>
    ): void;
    switchover(
      params: Params$Resource$Instances$Switchover,
      options: MethodOptions | BodyResponseCallback<Schema$Operation>,
      callback: BodyResponseCallback<Schema$Operation>
    ): void;
    switchover(
      params: Params$Resource$Instances$Switchover,
      callback: BodyResponseCallback<Schema$Operation>
    ): void;
    switchover(callback: BodyResponseCallback<Schema$Operation>): void;
    switchover(
      paramsOrCallback?:
        | Params$Resource$Instances$Switchover
        | BodyResponseCallback<Schema$Operation>
        | BodyResponseCallback<Readable>,
      optionsOrCallback?:
        | MethodOptions
        | StreamMethodOptions
        | BodyResponseCallback<Schema$Operation>
        | BodyResponseCallback<Readable>,
      callback?:
        BodyResponseCallback<Schema$Operation> | BodyResponseCallback<Readable>
    ):
      | void
      | Promise<GaxiosResponseWithHTTP2<Schema$Operation>>
      | Promise<GaxiosResponseWithHTTP2<Readable>> {
      let params = (paramsOrCallback ||
        {}) as Params$Resource$Instances$Switchover;
      let options = (optionsOrCallback || {}) as MethodOptions;

      if (typeof paramsOrCallback === 'function') {
        callback = paramsOrCallback;
        params = {} as Params$Resource$Instances$Switchover;
        options = {};
      }

      if (typeof optionsOrCallback === 'function') {
        callback = optionsOrCallback;
        options = {};
      }

      const rootUrl = options.rootUrl || 'https://sqladmin.googleapis.com/';
      const parameters = {
        options: Object.assign(
          {
            url: (
              rootUrl +
              '/sql/v1beta4/projects/{project}/instances/{instance}/switchover'
            ).replace(/([^:]\/)\/+/g, '$1'),
            method: 'POST',
            apiVersion: '',
          },
          options
        ),
        params,
        requiredParams: ['project', 'instance'],
        pathParams: ['instance', 'project'],
        context: this.context,
      };
      if (callback) {
        createAPIRequest<Schema$Operation>(
          parameters,
          callback as BodyResponseCallback<unknown>
        );
      } else {
        return createAPIRequest<Schema$Operation>(parameters);
      }
    }

    /**
     * Truncate MySQL general and slow query log tables MySQL only.
     * @example
     * ```js
     * // Before running the sample:
     * // - Enable the API at:
     * //   https://console.developers.google.com/apis/api/sqladmin.googleapis.com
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
     * const sqladmin = google.sqladmin('v1beta4');
     *
     * async function main() {
     *   const auth = new google.auth.GoogleAuth({
     *     // Scopes can be specified either as an array or as a single, space-delimited string.
     *     scopes: [
     *       'https://www.googleapis.com/auth/cloud-platform',
     *       'https://www.googleapis.com/auth/sqlservice.admin',
     *     ],
     *   });
     *
     *   // Acquire an auth client, and bind it to all future calls
     *   const authClient = await auth.getClient();
     *   google.options({auth: authClient});
     *
     *   // Do the magic
     *   const res = await sql.instances.truncateLog({
     *     // Cloud SQL instance ID. This does not include the project ID.
     *     instance: 'placeholder-value',
     *     // Optional. Region of the Cloud SQL instance.
     *     location: 'placeholder-value',
     *     // Project ID of the Cloud SQL project.
     *     project: 'placeholder-value',
     *
     *     // Request body metadata
     *     requestBody: {
     *       // request body parameters
     *       // {
     *       //   "truncateLogContext": {}
     *       // }
     *     },
     *   });
     *   console.log(res.data);
     *
     *   // Example response
     *   // {
     *   //   "acquireSsrsLeaseContext": {},
     *   //   "apiWarning": {},
     *   //   "backupContext": {},
     *   //   "endTime": "my_endTime",
     *   //   "error": {},
     *   //   "exportContext": {},
     *   //   "importContext": {},
     *   //   "insertTime": "my_insertTime",
     *   //   "kind": "my_kind",
     *   //   "name": "my_name",
     *   //   "operationType": "my_operationType",
     *   //   "preCheckMajorVersionUpgradeContext": {},
     *   //   "selfLink": "my_selfLink",
     *   //   "startTime": "my_startTime",
     *   //   "startWorkloadCaptureContext": {},
     *   //   "startWorkloadReplayContext": {},
     *   //   "status": "my_status",
     *   //   "stopWorkloadCaptureContext": {},
     *   //   "stopWorkloadReplayContext": {},
     *   //   "subOperationType": {},
     *   //   "targetId": "my_targetId",
     *   //   "targetLink": "my_targetLink",
     *   //   "targetProject": "my_targetProject",
     *   //   "user": "my_user"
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
    truncateLog(
      params: Params$Resource$Instances$Truncatelog,
      options: StreamMethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Readable>>;
    truncateLog(
      params?: Params$Resource$Instances$Truncatelog,
      options?: MethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Schema$Operation>>;
    truncateLog(
      params: Params$Resource$Instances$Truncatelog,
      options: StreamMethodOptions | BodyResponseCallback<Readable>,
      callback: BodyResponseCallback<Readable>
    ): void;
    truncateLog(
      params: Params$Resource$Instances$Truncatelog,
      options: MethodOptions | BodyResponseCallback<Schema$Operation>,
      callback: BodyResponseCallback<Schema$Operation>
    ): void;
    truncateLog(
      params: Params$Resource$Instances$Truncatelog,
      callback: BodyResponseCallback<Schema$Operation>
    ): void;
    truncateLog(callback: BodyResponseCallback<Schema$Operation>): void;
    truncateLog(
      paramsOrCallback?:
        | Params$Resource$Instances$Truncatelog
        | BodyResponseCallback<Schema$Operation>
        | BodyResponseCallback<Readable>,
      optionsOrCallback?:
        | MethodOptions
        | StreamMethodOptions
        | BodyResponseCallback<Schema$Operation>
        | BodyResponseCallback<Readable>,
      callback?:
        BodyResponseCallback<Schema$Operation> | BodyResponseCallback<Readable>
    ):
      | void
      | Promise<GaxiosResponseWithHTTP2<Schema$Operation>>
      | Promise<GaxiosResponseWithHTTP2<Readable>> {
      let params = (paramsOrCallback ||
        {}) as Params$Resource$Instances$Truncatelog;
      let options = (optionsOrCallback || {}) as MethodOptions;

      if (typeof paramsOrCallback === 'function') {
        callback = paramsOrCallback;
        params = {} as Params$Resource$Instances$Truncatelog;
        options = {};
      }

      if (typeof optionsOrCallback === 'function') {
        callback = optionsOrCallback;
        options = {};
      }

      const rootUrl = options.rootUrl || 'https://sqladmin.googleapis.com/';
      const parameters = {
        options: Object.assign(
          {
            url: (
              rootUrl +
              '/sql/v1beta4/projects/{project}/instances/{instance}/truncateLog'
            ).replace(/([^:]\/)\/+/g, '$1'),
            method: 'POST',
            apiVersion: '',
          },
          options
        ),
        params,
        requiredParams: ['project', 'instance'],
        pathParams: ['instance', 'project'],
        context: this.context,
      };
      if (callback) {
        createAPIRequest<Schema$Operation>(
          parameters,
          callback as BodyResponseCallback<unknown>
        );
      } else {
        return createAPIRequest<Schema$Operation>(parameters);
      }
    }

    /**
     * Updates settings of a Cloud SQL instance. Using this operation might cause your instance to restart.
     * @example
     * ```js
     * // Before running the sample:
     * // - Enable the API at:
     * //   https://console.developers.google.com/apis/api/sqladmin.googleapis.com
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
     * const sqladmin = google.sqladmin('v1beta4');
     *
     * async function main() {
     *   const auth = new google.auth.GoogleAuth({
     *     // Scopes can be specified either as an array or as a single, space-delimited string.
     *     scopes: [
     *       'https://www.googleapis.com/auth/cloud-platform',
     *       'https://www.googleapis.com/auth/sqlservice.admin',
     *     ],
     *   });
     *
     *   // Acquire an auth client, and bind it to all future calls
     *   const authClient = await auth.getClient();
     *   google.options({auth: authClient});
     *
     *   // Do the magic
     *   const res = await sql.instances.update({
     *     // Cloud SQL instance ID. This does not include the project ID.
     *     instance: 'placeholder-value',
     *     // Optional. Region of the Cloud SQL instance.
     *     location: 'placeholder-value',
     *     // Project ID of the project that contains the instance.
     *     project: 'placeholder-value',
     *
     *     // Request body metadata
     *     requestBody: {
     *       // request body parameters
     *       // {
     *       //   "availableMaintenanceVersions": [],
     *       //   "backendType": "my_backendType",
     *       //   "connectionName": "my_connectionName",
     *       //   "createTime": "my_createTime",
     *       //   "currentDiskSize": "my_currentDiskSize",
     *       //   "databaseCenterIntegration": "my_databaseCenterIntegration",
     *       //   "databaseCenterIntegrationEnabled": false,
     *       //   "databaseInstalledVersion": "my_databaseInstalledVersion",
     *       //   "databaseVersion": "my_databaseVersion",
     *       //   "deploymentInfo": {},
     *       //   "diskEncryptionConfiguration": {},
     *       //   "diskEncryptionStatus": {},
     *       //   "dnsName": "my_dnsName",
     *       //   "dnsNames": [],
     *       //   "etag": "my_etag",
     *       //   "failoverReplica": {},
     *       //   "gceZone": "my_gceZone",
     *       //   "geminiConfig": {},
     *       //   "includeReplicasForMajorVersionUpgrade": false,
     *       //   "instanceType": "my_instanceType",
     *       //   "ipAddresses": [],
     *       //   "ipv6Address": "my_ipv6Address",
     *       //   "kind": "my_kind",
     *       //   "maintenanceVersion": "my_maintenanceVersion",
     *       //   "masterInstanceName": "my_masterInstanceName",
     *       //   "maxDiskSize": "my_maxDiskSize",
     *       //   "name": "my_name",
     *       //   "nodeCount": 0,
     *       //   "nodes": [],
     *       //   "onPremisesConfiguration": {},
     *       //   "outOfDiskReport": {},
     *       //   "primaryDnsName": "my_primaryDnsName",
     *       //   "project": "my_project",
     *       //   "pscServiceAttachmentLink": "my_pscServiceAttachmentLink",
     *       //   "region": "my_region",
     *       //   "replicaConfiguration": {},
     *       //   "replicaNames": [],
     *       //   "replicationCluster": {},
     *       //   "rootPassword": "my_rootPassword",
     *       //   "satisfiesPzi": false,
     *       //   "satisfiesPzs": false,
     *       //   "scheduledMaintenance": {},
     *       //   "secondaryGceZone": "my_secondaryGceZone",
     *       //   "selfLink": "my_selfLink",
     *       //   "serverCaCert": {},
     *       //   "serviceAccountEmailAddress": "my_serviceAccountEmailAddress",
     *       //   "settings": {},
     *       //   "skipPrecheck": false,
     *       //   "sqlNetworkArchitecture": "my_sqlNetworkArchitecture",
     *       //   "state": "my_state",
     *       //   "suspensionReason": [],
     *       //   "switchTransactionLogsToCloudStorageEnabled": false,
     *       //   "tags": {},
     *       //   "upgradableDatabaseVersions": [],
     *       //   "workloadCaptureConfig": {},
     *       //   "workloadReplayConfig": {},
     *       //   "writeEndpoint": "my_writeEndpoint"
     *       // }
     *     },
     *   });
     *   console.log(res.data);
     *
     *   // Example response
     *   // {
     *   //   "acquireSsrsLeaseContext": {},
     *   //   "apiWarning": {},
     *   //   "backupContext": {},
     *   //   "endTime": "my_endTime",
     *   //   "error": {},
     *   //   "exportContext": {},
     *   //   "importContext": {},
     *   //   "insertTime": "my_insertTime",
     *   //   "kind": "my_kind",
     *   //   "name": "my_name",
     *   //   "operationType": "my_operationType",
     *   //   "preCheckMajorVersionUpgradeContext": {},
     *   //   "selfLink": "my_selfLink",
     *   //   "startTime": "my_startTime",
     *   //   "startWorkloadCaptureContext": {},
     *   //   "startWorkloadReplayContext": {},
     *   //   "status": "my_status",
     *   //   "stopWorkloadCaptureContext": {},
     *   //   "stopWorkloadReplayContext": {},
     *   //   "subOperationType": {},
     *   //   "targetId": "my_targetId",
     *   //   "targetLink": "my_targetLink",
     *   //   "targetProject": "my_targetProject",
     *   //   "user": "my_user"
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
      params: Params$Resource$Instances$Update,
      options: StreamMethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Readable>>;
    update(
      params?: Params$Resource$Instances$Update,
      options?: MethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Schema$Operation>>;
    update(
      params: Params$Resource$Instances$Update,
      options: StreamMethodOptions | BodyResponseCallback<Readable>,
      callback: BodyResponseCallback<Readable>
    ): void;
    update(
      params: Params$Resource$Instances$Update,
      options: MethodOptions | BodyResponseCallback<Schema$Operation>,
      callback: BodyResponseCallback<Schema$Operation>
    ): void;
    update(
      params: Params$Resource$Instances$Update,
      callback: BodyResponseCallback<Schema$Operation>
    ): void;
    update(callback: BodyResponseCallback<Schema$Operation>): void;
    update(
      paramsOrCallback?:
        | Params$Resource$Instances$Update
        | BodyResponseCallback<Schema$Operation>
        | BodyResponseCallback<Readable>,
      optionsOrCallback?:
        | MethodOptions
        | StreamMethodOptions
        | BodyResponseCallback<Schema$Operation>
        | BodyResponseCallback<Readable>,
      callback?:
        BodyResponseCallback<Schema$Operation> | BodyResponseCallback<Readable>
    ):
      | void
      | Promise<GaxiosResponseWithHTTP2<Schema$Operation>>
      | Promise<GaxiosResponseWithHTTP2<Readable>> {
      let params = (paramsOrCallback || {}) as Params$Resource$Instances$Update;
      let options = (optionsOrCallback || {}) as MethodOptions;

      if (typeof paramsOrCallback === 'function') {
        callback = paramsOrCallback;
        params = {} as Params$Resource$Instances$Update;
        options = {};
      }

      if (typeof optionsOrCallback === 'function') {
        callback = optionsOrCallback;
        options = {};
      }

      const rootUrl = options.rootUrl || 'https://sqladmin.googleapis.com/';
      const parameters = {
        options: Object.assign(
          {
            url: (
              rootUrl + '/sql/v1beta4/projects/{project}/instances/{instance}'
            ).replace(/([^:]\/)\/+/g, '$1'),
            method: 'PUT',
            apiVersion: '',
          },
          options
        ),
        params,
        requiredParams: ['project', 'instance'],
        pathParams: ['instance', 'project'],
        context: this.context,
      };
      if (callback) {
        createAPIRequest<Schema$Operation>(
          parameters,
          callback as BodyResponseCallback<unknown>
        );
      } else {
        return createAPIRequest<Schema$Operation>(parameters);
      }
    }
  }

  export interface Params$Resource$Instances$Acquiressrslease extends StandardParameters {
    /**
     * Required. Cloud SQL instance ID. This doesn't include the project ID. It's composed of lowercase letters, numbers, and hyphens, and it must start with a letter. The total length must be 98 characters or less (Example: instance-id).
     */
    instance?: string;
    /**
     * Optional. Region of the Cloud SQL instance.
     */
    location?: string;
    /**
     * Required. ID of the project that contains the instance (Example: project-id).
     */
    project?: string;

    /**
     * Request body metadata
     */
    requestBody?: Schema$InstancesAcquireSsrsLeaseRequest;
  }
  export interface Params$Resource$Instances$Addentraidcertificate extends StandardParameters {
    /**
     * Required. Cloud SQL instance ID. This does not include the project ID.
     */
    instance?: string;
    /**
     * Optional. Region of the Cloud SQL instance.
     */
    location?: string;
    /**
     * Required. Project ID of the project that contains the instance.
     */
    project?: string;
  }
  export interface Params$Resource$Instances$Addserverca extends StandardParameters {
    /**
     * Cloud SQL instance ID. This does not include the project ID.
     */
    instance?: string;
    /**
     * Optional. Region of the Cloud SQL instance.
     */
    location?: string;
    /**
     * Project ID of the project that contains the instance.
     */
    project?: string;
  }
  export interface Params$Resource$Instances$Addservercertificate extends StandardParameters {
    /**
     * Required. Cloud SQL instance ID. This does not include the project ID.
     */
    instance?: string;
    /**
     * Optional. Region of the Cloud SQL instance.
     */
    location?: string;
    /**
     * Required. Project ID of the project that contains the instance.
     */
    project?: string;
  }
  export interface Params$Resource$Instances$Clone extends StandardParameters {
    /**
     * The ID of the Cloud SQL instance to be cloned (source). This does not include the project ID.
     */
    instance?: string;
    /**
     * Optional. Region of the Cloud SQL instance.
     */
    location?: string;
    /**
     * Project ID of the source Cloud SQL instance.
     */
    project?: string;

    /**
     * Request body metadata
     */
    requestBody?: Schema$InstancesCloneRequest;
  }
  export interface Params$Resource$Instances$Delete extends StandardParameters {
    /**
     * Flag to opt-in for final backup. By default, it is turned off.
     */
    enableFinalBackup?: boolean;
    /**
     * Optional. The description of the final backup.
     */
    finalBackupDescription?: string;
    /**
     * Optional. Final Backup expiration time. Timestamp in UTC of when this resource is considered expired.
     */
    finalBackupExpiryTime?: string;
    /**
     * Optional. Retention period of the final backup.
     */
    finalBackupTtlDays?: string;
    /**
     * Cloud SQL instance ID. This does not include the project ID.
     */
    instance?: string;
    /**
     * Optional. Region of the Cloud SQL instance.
     */
    location?: string;
    /**
     * Project ID of the project that contains the instance to be deleted.
     */
    project?: string;
  }
  export interface Params$Resource$Instances$Demote extends StandardParameters {
    /**
     * Required. The name of the Cloud SQL instance.
     */
    instance?: string;
    /**
     * Optional. Region of the Cloud SQL instance.
     */
    location?: string;
    /**
     * Required. The project ID of the project that contains the instance.
     */
    project?: string;

    /**
     * Request body metadata
     */
    requestBody?: Schema$InstancesDemoteRequest;
  }
  export interface Params$Resource$Instances$Demotemaster extends StandardParameters {
    /**
     * Cloud SQL instance name.
     */
    instance?: string;
    /**
     * Optional. Region of the Cloud SQL instance.
     */
    location?: string;
    /**
     * ID of the project that contains the instance.
     */
    project?: string;

    /**
     * Request body metadata
     */
    requestBody?: Schema$InstancesDemoteMasterRequest;
  }
  export interface Params$Resource$Instances$Executesql extends StandardParameters {
    /**
     * Required. Database instance ID. This does not include the project ID.
     */
    instance?: string;
    /**
     * Optional. Region of the Cloud SQL instance.
     */
    location?: string;
    /**
     * Required. Project ID of the project that contains the instance.
     */
    project?: string;

    /**
     * Request body metadata
     */
    requestBody?: Schema$ExecuteSqlPayload;
  }
  export interface Params$Resource$Instances$Executesqlreadonly extends StandardParameters {
    /**
     * Required. Database instance ID. This does not include the project ID.
     */
    instance?: string;
    /**
     * Optional. Region of the Cloud SQL instance.
     */
    location?: string;
    /**
     * Required. Project ID of the project that contains the instance.
     */
    project?: string;

    /**
     * Request body metadata
     */
    requestBody?: Schema$ExecuteSqlReadOnlyPayload;
  }
  export interface Params$Resource$Instances$Export extends StandardParameters {
    /**
     * The Cloud SQL instance ID. This doesn't include the project ID.
     */
    instance?: string;
    /**
     * Optional. Region of the Cloud SQL instance.
     */
    location?: string;
    /**
     * Project ID of the project that contains the instance to be exported.
     */
    project?: string;

    /**
     * Request body metadata
     */
    requestBody?: Schema$InstancesExportRequest;
  }
  export interface Params$Resource$Instances$Failover extends StandardParameters {
    /**
     * Cloud SQL instance ID. This does not include the project ID.
     */
    instance?: string;
    /**
     * Optional. Region of the Cloud SQL instance.
     */
    location?: string;
    /**
     * ID of the project that contains the read replica.
     */
    project?: string;

    /**
     * Request body metadata
     */
    requestBody?: Schema$InstancesFailoverRequest;
  }
  export interface Params$Resource$Instances$Get extends StandardParameters {
    /**
     * Database instance ID. This does not include the project ID.
     */
    instance?: string;
    /**
     * Optional. Region of the Cloud SQL instance.
     */
    location?: string;
    /**
     * Project ID of the project that contains the instance.
     */
    project?: string;
  }
  export interface Params$Resource$Instances$Import extends StandardParameters {
    /**
     * Cloud SQL instance ID. This does not include the project ID.
     */
    instance?: string;
    /**
     * Optional. Region of the Cloud SQL instance.
     */
    location?: string;
    /**
     * Project ID of the project that contains the instance.
     */
    project?: string;

    /**
     * Request body metadata
     */
    requestBody?: Schema$InstancesImportRequest;
  }
  export interface Params$Resource$Instances$Insert extends StandardParameters {
    /**
     * Optional. Region of the Cloud SQL instance.
     */
    location?: string;
    /**
     * Project ID of the project to which the newly created Cloud SQL instances should belong.
     */
    project?: string;

    /**
     * Request body metadata
     */
    requestBody?: Schema$DatabaseInstance;
  }
  export interface Params$Resource$Instances$List extends StandardParameters {
    /**
     * A filter expression that filters resources listed in the response. The expression is in the form of field:value. For example, 'instanceType:CLOUD_SQL_INSTANCE'. Fields can be nested as needed as per their JSON representation, such as 'settings.userLabels.auto_start:true'. Multiple filter queries are space-separated. For example. 'state:RUNNABLE instanceType:CLOUD_SQL_INSTANCE'. By default, each expression is an AND expression. However, you can include AND and OR expressions explicitly.
     */
    filter?: string;
    /**
     * Optional. Region of the Cloud SQL instance.
     */
    location?: string;
    /**
     * The maximum number of instances to return. The service may return fewer than this value. If unspecified, at most 500 instances are returned. The maximum value is 1000; values above 1000 are coerced to 1000.
     */
    maxResults?: number;
    /**
     * A previously-returned page token representing part of the larger set of results to view.
     */
    pageToken?: string;
    /**
     * Project ID of the project for which to list Cloud SQL instances.
     */
    project?: string;
  }
  export interface Params$Resource$Instances$Listentraidcertificates extends StandardParameters {
    /**
     * Required. Cloud SQL instance ID. This does not include the project ID.
     */
    instance?: string;
    /**
     * Optional. Region of the Cloud SQL instance.
     */
    location?: string;
    /**
     * Required. Project ID of the project that contains the instance.
     */
    project?: string;
  }
  export interface Params$Resource$Instances$Listservercas extends StandardParameters {
    /**
     * Cloud SQL instance ID. This does not include the project ID.
     */
    instance?: string;
    /**
     * Optional. Region of the Cloud SQL instance.
     */
    location?: string;
    /**
     * Project ID of the project that contains the instance.
     */
    project?: string;
  }
  export interface Params$Resource$Instances$Listservercertificates extends StandardParameters {
    /**
     * Required. Cloud SQL instance ID. This does not include the project ID.
     */
    instance?: string;
    /**
     * Optional. Region of the Cloud SQL instance.
     */
    location?: string;
    /**
     * Required. Project ID of the project that contains the instance.
     */
    project?: string;
  }
  export interface Params$Resource$Instances$Patch extends StandardParameters {
    /**
     * Cloud SQL instance ID. This does not include the project ID.
     */
    instance?: string;
    /**
     * Optional. Region of the Cloud SQL instance.
     */
    location?: string;
    /**
     * Project ID of the project that contains the instance.
     */
    project?: string;
    /**
     * Optional. Set PSC config to the same value as the existing config to reconcile the PSC networking.
     */
    reconcilePscNetworking?: boolean;
    /**
     * Optional. Set PSC config to the same value as the existing config and force reconcile the PSC networking.
     */
    reconcilePscNetworkingForce?: boolean;

    /**
     * Request body metadata
     */
    requestBody?: Schema$DatabaseInstance;
  }
  export interface Params$Resource$Instances$Pointintimerestore extends StandardParameters {
    /**
     * Required. The parent resource where you created this instance. Format: projects/{project\}
     */
    parent?: string;

    /**
     * Request body metadata
     */
    requestBody?: Schema$PointInTimeRestoreContext;
  }
  export interface Params$Resource$Instances$Precheckmajorversionupgrade extends StandardParameters {
    /**
     * Required. Cloud SQL instance ID. This does not include the project ID.
     */
    instance?: string;
    /**
     * Optional. Region of the Cloud SQL instance.
     */
    location?: string;
    /**
     * Required. Project ID of the project that contains the instance.
     */
    project?: string;

    /**
     * Request body metadata
     */
    requestBody?: Schema$InstancesPreCheckMajorVersionUpgradeRequest;
  }
  export interface Params$Resource$Instances$Promotereplica extends StandardParameters {
    /**
     * Set to true to invoke a replica failover to the DR replica. As part of replica failover, the promote operation attempts to add the original primary instance as a replica of the promoted DR replica when the original primary instance comes back online. If set to false or not specified, then the original primary instance becomes an independent Cloud SQL primary instance.
     */
    failover?: boolean;
    /**
     * Cloud SQL read replica instance name.
     */
    instance?: string;
    /**
     * Optional. Region of the Cloud SQL instance.
     */
    location?: string;
    /**
     * ID of the project that contains the read replica.
     */
    project?: string;
  }
  export interface Params$Resource$Instances$Reencrypt extends StandardParameters {
    /**
     * Cloud SQL instance ID. This does not include the project ID.
     */
    instance?: string;
    /**
     * Optional. Region of the Cloud SQL instance.
     */
    location?: string;
    /**
     * ID of the project that contains the instance.
     */
    project?: string;

    /**
     * Request body metadata
     */
    requestBody?: Schema$InstancesReencryptRequest;
  }
  export interface Params$Resource$Instances$Releasessrslease extends StandardParameters {
    /**
     * Required. The Cloud SQL instance ID. This doesn't include the project ID. It's composed of lowercase letters, numbers, and hyphens, and it must start with a letter. The total length must be 98 characters or less (Example: instance-id).
     */
    instance?: string;
    /**
     * Optional. Region of the Cloud SQL instance.
     */
    location?: string;
    /**
     * Required. The ID of the project that contains the instance (Example: project-id).
     */
    project?: string;
  }
  export interface Params$Resource$Instances$Resetsslconfig extends StandardParameters {
    /**
     * Cloud SQL instance ID. This does not include the project ID.
     */
    instance?: string;
    /**
     * Optional. Region of the Cloud SQL instance.
     */
    location?: string;
    /**
     * Optional. Reset SSL mode to use.
     */
    mode?: string;
    /**
     * Project ID of the project that contains the instance.
     */
    project?: string;
  }
  export interface Params$Resource$Instances$Restart extends StandardParameters {
    /**
     * Cloud SQL instance ID. This does not include the project ID.
     */
    instance?: string;
    /**
     * Optional. Region of the Cloud SQL instance.
     */
    location?: string;
    /**
     * Project ID of the project that contains the instance to be restarted.
     */
    project?: string;
  }
  export interface Params$Resource$Instances$Restorebackup extends StandardParameters {
    /**
     * Cloud SQL instance ID. This does not include the project ID.
     */
    instance?: string;
    /**
     * Optional. Region of the Cloud SQL instance.
     */
    location?: string;
    /**
     * Project ID of the project that contains the instance.
     */
    project?: string;

    /**
     * Request body metadata
     */
    requestBody?: Schema$InstancesRestoreBackupRequest;
  }
  export interface Params$Resource$Instances$Rotateentraidcertificate extends StandardParameters {
    /**
     * Required. Cloud SQL instance ID. This does not include the project ID.
     */
    instance?: string;
    /**
     * Optional. Region of the Cloud SQL instance.
     */
    location?: string;
    /**
     * Required. Project ID of the project that contains the instance.
     */
    project?: string;

    /**
     * Request body metadata
     */
    requestBody?: Schema$InstancesRotateEntraIdCertificateRequest;
  }
  export interface Params$Resource$Instances$Rotateserverca extends StandardParameters {
    /**
     * Cloud SQL instance ID. This does not include the project ID.
     */
    instance?: string;
    /**
     * Optional. Region of the Cloud SQL instance.
     */
    location?: string;
    /**
     * Project ID of the project that contains the instance.
     */
    project?: string;

    /**
     * Request body metadata
     */
    requestBody?: Schema$InstancesRotateServerCaRequest;
  }
  export interface Params$Resource$Instances$Rotateservercertificate extends StandardParameters {
    /**
     * Required. Cloud SQL instance ID. This does not include the project ID.
     */
    instance?: string;
    /**
     * Optional. Region of the Cloud SQL instance.
     */
    location?: string;
    /**
     * Required. Project ID of the project that contains the instance.
     */
    project?: string;

    /**
     * Request body metadata
     */
    requestBody?: Schema$InstancesRotateServerCertificateRequest;
  }
  export interface Params$Resource$Instances$Start extends StandardParameters {
    /**
     * Required. Cloud SQL instance ID. This does not include the project ID.
     */
    instance?: string;
    /**
     * Optional. The region of the Cloud SQL instance, for example `us-central1`. If omitted, the region is determined from the instance.
     */
    location?: string;
    /**
     * Required. Project ID of the project that contains the instance to be started.
     */
    project?: string;
  }
  export interface Params$Resource$Instances$Startreplica extends StandardParameters {
    /**
     * Cloud SQL read replica instance name.
     */
    instance?: string;
    /**
     * Optional. Region of the Cloud SQL instance.
     */
    location?: string;
    /**
     * ID of the project that contains the read replica.
     */
    project?: string;
  }
  export interface Params$Resource$Instances$Stop extends StandardParameters {
    /**
     * Required. Cloud SQL instance ID. This does not include the project ID.
     */
    instance?: string;
    /**
     * Optional. The region of the Cloud SQL instance, for example `us-central1`. If omitted, the region is determined from the instance.
     */
    location?: string;
    /**
     * Required. Project ID of the project that contains the instance to be stopped.
     */
    project?: string;
  }
  export interface Params$Resource$Instances$Stopreplica extends StandardParameters {
    /**
     * Cloud SQL read replica instance name.
     */
    instance?: string;
    /**
     * Optional. Region of the Cloud SQL instance.
     */
    location?: string;
    /**
     * ID of the project that contains the read replica.
     */
    project?: string;
  }
  export interface Params$Resource$Instances$Switchover extends StandardParameters {
    /**
     * Optional. (MySQL and PostgreSQL only) Cloud SQL instance operations timeout, which is a sum of all database operations. Default value is 10 minutes and can be modified to a maximum value of 24 hours.
     */
    dbTimeout?: string;
    /**
     * Cloud SQL read replica instance name.
     */
    instance?: string;
    /**
     * Optional. Region of the Cloud SQL instance.
     */
    location?: string;
    /**
     * ID of the project that contains the replica.
     */
    project?: string;
  }
  export interface Params$Resource$Instances$Truncatelog extends StandardParameters {
    /**
     * Cloud SQL instance ID. This does not include the project ID.
     */
    instance?: string;
    /**
     * Optional. Region of the Cloud SQL instance.
     */
    location?: string;
    /**
     * Project ID of the Cloud SQL project.
     */
    project?: string;

    /**
     * Request body metadata
     */
    requestBody?: Schema$InstancesTruncateLogRequest;
  }
  export interface Params$Resource$Instances$Update extends StandardParameters {
    /**
     * Cloud SQL instance ID. This does not include the project ID.
     */
    instance?: string;
    /**
     * Optional. Region of the Cloud SQL instance.
     */
    location?: string;
    /**
     * Project ID of the project that contains the instance.
     */
    project?: string;

    /**
     * Request body metadata
     */
    requestBody?: Schema$DatabaseInstance;
  }

  export class Resource$Operations {
    context: APIRequestContext;
    constructor(context: APIRequestContext) {
      this.context = context;
    }

    /**
     * Cancels an instance operation that has been performed on an instance. Ordinarily, this method name should be `CancelSqlOperation`.
     * @example
     * ```js
     * // Before running the sample:
     * // - Enable the API at:
     * //   https://console.developers.google.com/apis/api/sqladmin.googleapis.com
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
     * const sqladmin = google.sqladmin('v1beta4');
     *
     * async function main() {
     *   const auth = new google.auth.GoogleAuth({
     *     // Scopes can be specified either as an array or as a single, space-delimited string.
     *     scopes: [
     *       'https://www.googleapis.com/auth/cloud-platform',
     *       'https://www.googleapis.com/auth/sqlservice.admin',
     *     ],
     *   });
     *
     *   // Acquire an auth client, and bind it to all future calls
     *   const authClient = await auth.getClient();
     *   google.options({auth: authClient});
     *
     *   // Do the magic
     *   const res = await sql.operations.cancel({
     *     // Optional. Region of the Cloud SQL instance.
     *     location: 'placeholder-value',
     *     // Instance operation ID.
     *     operation: 'placeholder-value',
     *     // Project ID of the project that contains the instance.
     *     project: 'placeholder-value',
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
    cancel(
      params: Params$Resource$Operations$Cancel,
      options: StreamMethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Readable>>;
    cancel(
      params?: Params$Resource$Operations$Cancel,
      options?: MethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Schema$Empty>>;
    cancel(
      params: Params$Resource$Operations$Cancel,
      options: StreamMethodOptions | BodyResponseCallback<Readable>,
      callback: BodyResponseCallback<Readable>
    ): void;
    cancel(
      params: Params$Resource$Operations$Cancel,
      options: MethodOptions | BodyResponseCallback<Schema$Empty>,
      callback: BodyResponseCallback<Schema$Empty>
    ): void;
    cancel(
      params: Params$Resource$Operations$Cancel,
      callback: BodyResponseCallback<Schema$Empty>
    ): void;
    cancel(callback: BodyResponseCallback<Schema$Empty>): void;
    cancel(
      paramsOrCallback?:
        | Params$Resource$Operations$Cancel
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
        {}) as Params$Resource$Operations$Cancel;
      let options = (optionsOrCallback || {}) as MethodOptions;

      if (typeof paramsOrCallback === 'function') {
        callback = paramsOrCallback;
        params = {} as Params$Resource$Operations$Cancel;
        options = {};
      }

      if (typeof optionsOrCallback === 'function') {
        callback = optionsOrCallback;
        options = {};
      }

      const rootUrl = options.rootUrl || 'https://sqladmin.googleapis.com/';
      const parameters = {
        options: Object.assign(
          {
            url: (
              rootUrl +
              '/sql/v1beta4/projects/{project}/operations/{operation}/cancel'
            ).replace(/([^:]\/)\/+/g, '$1'),
            method: 'POST',
            apiVersion: '',
          },
          options
        ),
        params,
        requiredParams: ['project', 'operation'],
        pathParams: ['operation', 'project'],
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
     * Retrieves an instance operation that has been performed on an instance.
     * @example
     * ```js
     * // Before running the sample:
     * // - Enable the API at:
     * //   https://console.developers.google.com/apis/api/sqladmin.googleapis.com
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
     * const sqladmin = google.sqladmin('v1beta4');
     *
     * async function main() {
     *   const auth = new google.auth.GoogleAuth({
     *     // Scopes can be specified either as an array or as a single, space-delimited string.
     *     scopes: [
     *       'https://www.googleapis.com/auth/cloud-platform',
     *       'https://www.googleapis.com/auth/sqlservice.admin',
     *     ],
     *   });
     *
     *   // Acquire an auth client, and bind it to all future calls
     *   const authClient = await auth.getClient();
     *   google.options({auth: authClient});
     *
     *   // Do the magic
     *   const res = await sql.operations.get({
     *     // Optional. Region of the Cloud SQL instance.
     *     location: 'placeholder-value',
     *     // Instance operation ID.
     *     operation: 'placeholder-value',
     *     // Project ID of the project that contains the instance.
     *     project: 'placeholder-value',
     *   });
     *   console.log(res.data);
     *
     *   // Example response
     *   // {
     *   //   "acquireSsrsLeaseContext": {},
     *   //   "apiWarning": {},
     *   //   "backupContext": {},
     *   //   "endTime": "my_endTime",
     *   //   "error": {},
     *   //   "exportContext": {},
     *   //   "importContext": {},
     *   //   "insertTime": "my_insertTime",
     *   //   "kind": "my_kind",
     *   //   "name": "my_name",
     *   //   "operationType": "my_operationType",
     *   //   "preCheckMajorVersionUpgradeContext": {},
     *   //   "selfLink": "my_selfLink",
     *   //   "startTime": "my_startTime",
     *   //   "startWorkloadCaptureContext": {},
     *   //   "startWorkloadReplayContext": {},
     *   //   "status": "my_status",
     *   //   "stopWorkloadCaptureContext": {},
     *   //   "stopWorkloadReplayContext": {},
     *   //   "subOperationType": {},
     *   //   "targetId": "my_targetId",
     *   //   "targetLink": "my_targetLink",
     *   //   "targetProject": "my_targetProject",
     *   //   "user": "my_user"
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
      params: Params$Resource$Operations$Get,
      options: StreamMethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Readable>>;
    get(
      params?: Params$Resource$Operations$Get,
      options?: MethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Schema$Operation>>;
    get(
      params: Params$Resource$Operations$Get,
      options: StreamMethodOptions | BodyResponseCallback<Readable>,
      callback: BodyResponseCallback<Readable>
    ): void;
    get(
      params: Params$Resource$Operations$Get,
      options: MethodOptions | BodyResponseCallback<Schema$Operation>,
      callback: BodyResponseCallback<Schema$Operation>
    ): void;
    get(
      params: Params$Resource$Operations$Get,
      callback: BodyResponseCallback<Schema$Operation>
    ): void;
    get(callback: BodyResponseCallback<Schema$Operation>): void;
    get(
      paramsOrCallback?:
        | Params$Resource$Operations$Get
        | BodyResponseCallback<Schema$Operation>
        | BodyResponseCallback<Readable>,
      optionsOrCallback?:
        | MethodOptions
        | StreamMethodOptions
        | BodyResponseCallback<Schema$Operation>
        | BodyResponseCallback<Readable>,
      callback?:
        BodyResponseCallback<Schema$Operation> | BodyResponseCallback<Readable>
    ):
      | void
      | Promise<GaxiosResponseWithHTTP2<Schema$Operation>>
      | Promise<GaxiosResponseWithHTTP2<Readable>> {
      let params = (paramsOrCallback || {}) as Params$Resource$Operations$Get;
      let options = (optionsOrCallback || {}) as MethodOptions;

      if (typeof paramsOrCallback === 'function') {
        callback = paramsOrCallback;
        params = {} as Params$Resource$Operations$Get;
        options = {};
      }

      if (typeof optionsOrCallback === 'function') {
        callback = optionsOrCallback;
        options = {};
      }

      const rootUrl = options.rootUrl || 'https://sqladmin.googleapis.com/';
      const parameters = {
        options: Object.assign(
          {
            url: (
              rootUrl + '/sql/v1beta4/projects/{project}/operations/{operation}'
            ).replace(/([^:]\/)\/+/g, '$1'),
            method: 'GET',
            apiVersion: '',
          },
          options
        ),
        params,
        requiredParams: ['project', 'operation'],
        pathParams: ['operation', 'project'],
        context: this.context,
      };
      if (callback) {
        createAPIRequest<Schema$Operation>(
          parameters,
          callback as BodyResponseCallback<unknown>
        );
      } else {
        return createAPIRequest<Schema$Operation>(parameters);
      }
    }

    /**
     * Lists all instance operations that have been performed on the given Cloud SQL instance in the reverse chronological order of the start time.
     * @example
     * ```js
     * // Before running the sample:
     * // - Enable the API at:
     * //   https://console.developers.google.com/apis/api/sqladmin.googleapis.com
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
     * const sqladmin = google.sqladmin('v1beta4');
     *
     * async function main() {
     *   const auth = new google.auth.GoogleAuth({
     *     // Scopes can be specified either as an array or as a single, space-delimited string.
     *     scopes: [
     *       'https://www.googleapis.com/auth/cloud-platform',
     *       'https://www.googleapis.com/auth/sqlservice.admin',
     *     ],
     *   });
     *
     *   // Acquire an auth client, and bind it to all future calls
     *   const authClient = await auth.getClient();
     *   google.options({auth: authClient});
     *
     *   // Do the magic
     *   const res = await sql.operations.list({
     *     // Cloud SQL instance ID. This does not include the project ID.
     *     instance: 'placeholder-value',
     *     // Optional. Region of the Cloud SQL instance.
     *     location: 'placeholder-value',
     *     // Maximum number of operations per response.
     *     maxResults: 'placeholder-value',
     *     // A previously-returned page token representing part of the larger set of results to view.
     *     pageToken: 'placeholder-value',
     *     // Project ID of the project that contains the instance.
     *     project: 'placeholder-value',
     *   });
     *   console.log(res.data);
     *
     *   // Example response
     *   // {
     *   //   "items": [],
     *   //   "kind": "my_kind",
     *   //   "nextPageToken": "my_nextPageToken"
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
      params: Params$Resource$Operations$List,
      options: StreamMethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Readable>>;
    list(
      params?: Params$Resource$Operations$List,
      options?: MethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Schema$OperationsListResponse>>;
    list(
      params: Params$Resource$Operations$List,
      options: StreamMethodOptions | BodyResponseCallback<Readable>,
      callback: BodyResponseCallback<Readable>
    ): void;
    list(
      params: Params$Resource$Operations$List,
      options:
        MethodOptions | BodyResponseCallback<Schema$OperationsListResponse>,
      callback: BodyResponseCallback<Schema$OperationsListResponse>
    ): void;
    list(
      params: Params$Resource$Operations$List,
      callback: BodyResponseCallback<Schema$OperationsListResponse>
    ): void;
    list(callback: BodyResponseCallback<Schema$OperationsListResponse>): void;
    list(
      paramsOrCallback?:
        | Params$Resource$Operations$List
        | BodyResponseCallback<Schema$OperationsListResponse>
        | BodyResponseCallback<Readable>,
      optionsOrCallback?:
        | MethodOptions
        | StreamMethodOptions
        | BodyResponseCallback<Schema$OperationsListResponse>
        | BodyResponseCallback<Readable>,
      callback?:
        | BodyResponseCallback<Schema$OperationsListResponse>
        | BodyResponseCallback<Readable>
    ):
      | void
      | Promise<GaxiosResponseWithHTTP2<Schema$OperationsListResponse>>
      | Promise<GaxiosResponseWithHTTP2<Readable>> {
      let params = (paramsOrCallback || {}) as Params$Resource$Operations$List;
      let options = (optionsOrCallback || {}) as MethodOptions;

      if (typeof paramsOrCallback === 'function') {
        callback = paramsOrCallback;
        params = {} as Params$Resource$Operations$List;
        options = {};
      }

      if (typeof optionsOrCallback === 'function') {
        callback = optionsOrCallback;
        options = {};
      }

      const rootUrl = options.rootUrl || 'https://sqladmin.googleapis.com/';
      const parameters = {
        options: Object.assign(
          {
            url: (
              rootUrl + '/sql/v1beta4/projects/{project}/operations'
            ).replace(/([^:]\/)\/+/g, '$1'),
            method: 'GET',
            apiVersion: '',
          },
          options
        ),
        params,
        requiredParams: ['project'],
        pathParams: ['project'],
        context: this.context,
      };
      if (callback) {
        createAPIRequest<Schema$OperationsListResponse>(
          parameters,
          callback as BodyResponseCallback<unknown>
        );
      } else {
        return createAPIRequest<Schema$OperationsListResponse>(parameters);
      }
    }
  }

  export interface Params$Resource$Operations$Cancel extends StandardParameters {
    /**
     * Optional. Region of the Cloud SQL instance.
     */
    location?: string;
    /**
     * Instance operation ID.
     */
    operation?: string;
    /**
     * Project ID of the project that contains the instance.
     */
    project?: string;
  }
  export interface Params$Resource$Operations$Get extends StandardParameters {
    /**
     * Optional. Region of the Cloud SQL instance.
     */
    location?: string;
    /**
     * Instance operation ID.
     */
    operation?: string;
    /**
     * Project ID of the project that contains the instance.
     */
    project?: string;
  }
  export interface Params$Resource$Operations$List extends StandardParameters {
    /**
     * Cloud SQL instance ID. This does not include the project ID.
     */
    instance?: string;
    /**
     * Optional. Region of the Cloud SQL instance.
     */
    location?: string;
    /**
     * Maximum number of operations per response.
     */
    maxResults?: number;
    /**
     * A previously-returned page token representing part of the larger set of results to view.
     */
    pageToken?: string;
    /**
     * Project ID of the project that contains the instance.
     */
    project?: string;
  }

  export class Resource$Projects {
    context: APIRequestContext;
    instances: Resource$Projects$Instances;
    constructor(context: APIRequestContext) {
      this.context = context;
      this.instances = new Resource$Projects$Instances(this.context);
    }
  }

  export class Resource$Projects$Instances {
    context: APIRequestContext;
    constructor(context: APIRequestContext) {
      this.context = context;
    }

    /**
     * Get Disk Shrink Config for a given instance.
     * @example
     * ```js
     * // Before running the sample:
     * // - Enable the API at:
     * //   https://console.developers.google.com/apis/api/sqladmin.googleapis.com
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
     * const sqladmin = google.sqladmin('v1beta4');
     *
     * async function main() {
     *   const auth = new google.auth.GoogleAuth({
     *     // Scopes can be specified either as an array or as a single, space-delimited string.
     *     scopes: [
     *       'https://www.googleapis.com/auth/cloud-platform',
     *       'https://www.googleapis.com/auth/sqlservice.admin',
     *     ],
     *   });
     *
     *   // Acquire an auth client, and bind it to all future calls
     *   const authClient = await auth.getClient();
     *   google.options({auth: authClient});
     *
     *   // Do the magic
     *   const res = await sql.projects.instances.getDiskShrinkConfig({
     *     // Cloud SQL instance ID. This does not include the project ID.
     *     instance: 'placeholder-value',
     *     // Optional. Region of the Cloud SQL instance.
     *     location: 'placeholder-value',
     *     // Project ID of the project that contains the instance.
     *     project: 'placeholder-value',
     *   });
     *   console.log(res.data);
     *
     *   // Example response
     *   // {
     *   //   "kind": "my_kind",
     *   //   "message": "my_message",
     *   //   "minimalTargetSizeGb": "my_minimalTargetSizeGb"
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
    getDiskShrinkConfig(
      params: Params$Resource$Projects$Instances$Getdiskshrinkconfig,
      options: StreamMethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Readable>>;
    getDiskShrinkConfig(
      params?: Params$Resource$Projects$Instances$Getdiskshrinkconfig,
      options?: MethodOptions
    ): Promise<
      GaxiosResponseWithHTTP2<Schema$SqlInstancesGetDiskShrinkConfigResponse>
    >;
    getDiskShrinkConfig(
      params: Params$Resource$Projects$Instances$Getdiskshrinkconfig,
      options: StreamMethodOptions | BodyResponseCallback<Readable>,
      callback: BodyResponseCallback<Readable>
    ): void;
    getDiskShrinkConfig(
      params: Params$Resource$Projects$Instances$Getdiskshrinkconfig,
      options:
        | MethodOptions
        | BodyResponseCallback<Schema$SqlInstancesGetDiskShrinkConfigResponse>,
      callback: BodyResponseCallback<Schema$SqlInstancesGetDiskShrinkConfigResponse>
    ): void;
    getDiskShrinkConfig(
      params: Params$Resource$Projects$Instances$Getdiskshrinkconfig,
      callback: BodyResponseCallback<Schema$SqlInstancesGetDiskShrinkConfigResponse>
    ): void;
    getDiskShrinkConfig(
      callback: BodyResponseCallback<Schema$SqlInstancesGetDiskShrinkConfigResponse>
    ): void;
    getDiskShrinkConfig(
      paramsOrCallback?:
        | Params$Resource$Projects$Instances$Getdiskshrinkconfig
        | BodyResponseCallback<Schema$SqlInstancesGetDiskShrinkConfigResponse>
        | BodyResponseCallback<Readable>,
      optionsOrCallback?:
        | MethodOptions
        | StreamMethodOptions
        | BodyResponseCallback<Schema$SqlInstancesGetDiskShrinkConfigResponse>
        | BodyResponseCallback<Readable>,
      callback?:
        | BodyResponseCallback<Schema$SqlInstancesGetDiskShrinkConfigResponse>
        | BodyResponseCallback<Readable>
    ):
      | void
      | Promise<
          GaxiosResponseWithHTTP2<Schema$SqlInstancesGetDiskShrinkConfigResponse>
        >
      | Promise<GaxiosResponseWithHTTP2<Readable>> {
      let params = (paramsOrCallback ||
        {}) as Params$Resource$Projects$Instances$Getdiskshrinkconfig;
      let options = (optionsOrCallback || {}) as MethodOptions;

      if (typeof paramsOrCallback === 'function') {
        callback = paramsOrCallback;
        params = {} as Params$Resource$Projects$Instances$Getdiskshrinkconfig;
        options = {};
      }

      if (typeof optionsOrCallback === 'function') {
        callback = optionsOrCallback;
        options = {};
      }

      const rootUrl = options.rootUrl || 'https://sqladmin.googleapis.com/';
      const parameters = {
        options: Object.assign(
          {
            url: (
              rootUrl +
              '/sql/v1beta4/projects/{project}/instances/{instance}/getDiskShrinkConfig'
            ).replace(/([^:]\/)\/+/g, '$1'),
            method: 'GET',
            apiVersion: '',
          },
          options
        ),
        params,
        requiredParams: ['project', 'instance'],
        pathParams: ['instance', 'project'],
        context: this.context,
      };
      if (callback) {
        createAPIRequest<Schema$SqlInstancesGetDiskShrinkConfigResponse>(
          parameters,
          callback as BodyResponseCallback<unknown>
        );
      } else {
        return createAPIRequest<Schema$SqlInstancesGetDiskShrinkConfigResponse>(
          parameters
        );
      }
    }

    /**
     * Get Latest Recovery Time for a given instance.
     * @example
     * ```js
     * // Before running the sample:
     * // - Enable the API at:
     * //   https://console.developers.google.com/apis/api/sqladmin.googleapis.com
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
     * const sqladmin = google.sqladmin('v1beta4');
     *
     * async function main() {
     *   const auth = new google.auth.GoogleAuth({
     *     // Scopes can be specified either as an array or as a single, space-delimited string.
     *     scopes: [
     *       'https://www.googleapis.com/auth/cloud-platform',
     *       'https://www.googleapis.com/auth/sqlservice.admin',
     *     ],
     *   });
     *
     *   // Acquire an auth client, and bind it to all future calls
     *   const authClient = await auth.getClient();
     *   google.options({auth: authClient});
     *
     *   // Do the magic
     *   const res = await sql.projects.instances.getLatestRecoveryTime({
     *     // Cloud SQL instance ID. This does not include the project ID.
     *     instance: 'placeholder-value',
     *     // Optional. Region of the Cloud SQL instance.
     *     location: 'placeholder-value',
     *     // Project ID of the project that contains the instance.
     *     project: 'placeholder-value',
     *     // The timestamp used to identify the time when the source instance is deleted. If this instance is deleted, then you must set the timestamp.
     *     sourceInstanceDeletionTime: 'placeholder-value',
     *   });
     *   console.log(res.data);
     *
     *   // Example response
     *   // {
     *   //   "earliestRecoveryTime": "my_earliestRecoveryTime",
     *   //   "kind": "my_kind",
     *   //   "latestRecoveryTime": "my_latestRecoveryTime"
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
    getLatestRecoveryTime(
      params: Params$Resource$Projects$Instances$Getlatestrecoverytime,
      options: StreamMethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Readable>>;
    getLatestRecoveryTime(
      params?: Params$Resource$Projects$Instances$Getlatestrecoverytime,
      options?: MethodOptions
    ): Promise<
      GaxiosResponseWithHTTP2<Schema$SqlInstancesGetLatestRecoveryTimeResponse>
    >;
    getLatestRecoveryTime(
      params: Params$Resource$Projects$Instances$Getlatestrecoverytime,
      options: StreamMethodOptions | BodyResponseCallback<Readable>,
      callback: BodyResponseCallback<Readable>
    ): void;
    getLatestRecoveryTime(
      params: Params$Resource$Projects$Instances$Getlatestrecoverytime,
      options:
        | MethodOptions
        | BodyResponseCallback<Schema$SqlInstancesGetLatestRecoveryTimeResponse>,
      callback: BodyResponseCallback<Schema$SqlInstancesGetLatestRecoveryTimeResponse>
    ): void;
    getLatestRecoveryTime(
      params: Params$Resource$Projects$Instances$Getlatestrecoverytime,
      callback: BodyResponseCallback<Schema$SqlInstancesGetLatestRecoveryTimeResponse>
    ): void;
    getLatestRecoveryTime(
      callback: BodyResponseCallback<Schema$SqlInstancesGetLatestRecoveryTimeResponse>
    ): void;
    getLatestRecoveryTime(
      paramsOrCallback?:
        | Params$Resource$Projects$Instances$Getlatestrecoverytime
        | BodyResponseCallback<Schema$SqlInstancesGetLatestRecoveryTimeResponse>
        | BodyResponseCallback<Readable>,
      optionsOrCallback?:
        | MethodOptions
        | StreamMethodOptions
        | BodyResponseCallback<Schema$SqlInstancesGetLatestRecoveryTimeResponse>
        | BodyResponseCallback<Readable>,
      callback?:
        | BodyResponseCallback<Schema$SqlInstancesGetLatestRecoveryTimeResponse>
        | BodyResponseCallback<Readable>
    ):
      | void
      | Promise<
          GaxiosResponseWithHTTP2<Schema$SqlInstancesGetLatestRecoveryTimeResponse>
        >
      | Promise<GaxiosResponseWithHTTP2<Readable>> {
      let params = (paramsOrCallback ||
        {}) as Params$Resource$Projects$Instances$Getlatestrecoverytime;
      let options = (optionsOrCallback || {}) as MethodOptions;

      if (typeof paramsOrCallback === 'function') {
        callback = paramsOrCallback;
        params = {} as Params$Resource$Projects$Instances$Getlatestrecoverytime;
        options = {};
      }

      if (typeof optionsOrCallback === 'function') {
        callback = optionsOrCallback;
        options = {};
      }

      const rootUrl = options.rootUrl || 'https://sqladmin.googleapis.com/';
      const parameters = {
        options: Object.assign(
          {
            url: (
              rootUrl +
              '/sql/v1beta4/projects/{project}/instances/{instance}/getLatestRecoveryTime'
            ).replace(/([^:]\/)\/+/g, '$1'),
            method: 'GET',
            apiVersion: '',
          },
          options
        ),
        params,
        requiredParams: ['project', 'instance'],
        pathParams: ['instance', 'project'],
        context: this.context,
      };
      if (callback) {
        createAPIRequest<Schema$SqlInstancesGetLatestRecoveryTimeResponse>(
          parameters,
          callback as BodyResponseCallback<unknown>
        );
      } else {
        return createAPIRequest<Schema$SqlInstancesGetLatestRecoveryTimeResponse>(
          parameters
        );
      }
    }

    /**
     * Perform Disk Shrink on primary instance.
     * @example
     * ```js
     * // Before running the sample:
     * // - Enable the API at:
     * //   https://console.developers.google.com/apis/api/sqladmin.googleapis.com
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
     * const sqladmin = google.sqladmin('v1beta4');
     *
     * async function main() {
     *   const auth = new google.auth.GoogleAuth({
     *     // Scopes can be specified either as an array or as a single, space-delimited string.
     *     scopes: [
     *       'https://www.googleapis.com/auth/cloud-platform',
     *       'https://www.googleapis.com/auth/sqlservice.admin',
     *     ],
     *   });
     *
     *   // Acquire an auth client, and bind it to all future calls
     *   const authClient = await auth.getClient();
     *   google.options({auth: authClient});
     *
     *   // Do the magic
     *   const res = await sql.projects.instances.performDiskShrink({
     *     // Cloud SQL instance ID. This does not include the project ID.
     *     instance: 'placeholder-value',
     *     // Optional. Region of the Cloud SQL instance.
     *     location: 'placeholder-value',
     *     // Project ID of the project that contains the instance.
     *     project: 'placeholder-value',
     *
     *     // Request body metadata
     *     requestBody: {
     *       // request body parameters
     *       // {
     *       //   "targetSizeGb": "my_targetSizeGb"
     *       // }
     *     },
     *   });
     *   console.log(res.data);
     *
     *   // Example response
     *   // {
     *   //   "acquireSsrsLeaseContext": {},
     *   //   "apiWarning": {},
     *   //   "backupContext": {},
     *   //   "endTime": "my_endTime",
     *   //   "error": {},
     *   //   "exportContext": {},
     *   //   "importContext": {},
     *   //   "insertTime": "my_insertTime",
     *   //   "kind": "my_kind",
     *   //   "name": "my_name",
     *   //   "operationType": "my_operationType",
     *   //   "preCheckMajorVersionUpgradeContext": {},
     *   //   "selfLink": "my_selfLink",
     *   //   "startTime": "my_startTime",
     *   //   "startWorkloadCaptureContext": {},
     *   //   "startWorkloadReplayContext": {},
     *   //   "status": "my_status",
     *   //   "stopWorkloadCaptureContext": {},
     *   //   "stopWorkloadReplayContext": {},
     *   //   "subOperationType": {},
     *   //   "targetId": "my_targetId",
     *   //   "targetLink": "my_targetLink",
     *   //   "targetProject": "my_targetProject",
     *   //   "user": "my_user"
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
    performDiskShrink(
      params: Params$Resource$Projects$Instances$Performdiskshrink,
      options: StreamMethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Readable>>;
    performDiskShrink(
      params?: Params$Resource$Projects$Instances$Performdiskshrink,
      options?: MethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Schema$Operation>>;
    performDiskShrink(
      params: Params$Resource$Projects$Instances$Performdiskshrink,
      options: StreamMethodOptions | BodyResponseCallback<Readable>,
      callback: BodyResponseCallback<Readable>
    ): void;
    performDiskShrink(
      params: Params$Resource$Projects$Instances$Performdiskshrink,
      options: MethodOptions | BodyResponseCallback<Schema$Operation>,
      callback: BodyResponseCallback<Schema$Operation>
    ): void;
    performDiskShrink(
      params: Params$Resource$Projects$Instances$Performdiskshrink,
      callback: BodyResponseCallback<Schema$Operation>
    ): void;
    performDiskShrink(callback: BodyResponseCallback<Schema$Operation>): void;
    performDiskShrink(
      paramsOrCallback?:
        | Params$Resource$Projects$Instances$Performdiskshrink
        | BodyResponseCallback<Schema$Operation>
        | BodyResponseCallback<Readable>,
      optionsOrCallback?:
        | MethodOptions
        | StreamMethodOptions
        | BodyResponseCallback<Schema$Operation>
        | BodyResponseCallback<Readable>,
      callback?:
        BodyResponseCallback<Schema$Operation> | BodyResponseCallback<Readable>
    ):
      | void
      | Promise<GaxiosResponseWithHTTP2<Schema$Operation>>
      | Promise<GaxiosResponseWithHTTP2<Readable>> {
      let params = (paramsOrCallback ||
        {}) as Params$Resource$Projects$Instances$Performdiskshrink;
      let options = (optionsOrCallback || {}) as MethodOptions;

      if (typeof paramsOrCallback === 'function') {
        callback = paramsOrCallback;
        params = {} as Params$Resource$Projects$Instances$Performdiskshrink;
        options = {};
      }

      if (typeof optionsOrCallback === 'function') {
        callback = optionsOrCallback;
        options = {};
      }

      const rootUrl = options.rootUrl || 'https://sqladmin.googleapis.com/';
      const parameters = {
        options: Object.assign(
          {
            url: (
              rootUrl +
              '/sql/v1beta4/projects/{project}/instances/{instance}/performDiskShrink'
            ).replace(/([^:]\/)\/+/g, '$1'),
            method: 'POST',
            apiVersion: '',
          },
          options
        ),
        params,
        requiredParams: ['project', 'instance'],
        pathParams: ['instance', 'project'],
        context: this.context,
      };
      if (callback) {
        createAPIRequest<Schema$Operation>(
          parameters,
          callback as BodyResponseCallback<unknown>
        );
      } else {
        return createAPIRequest<Schema$Operation>(parameters);
      }
    }

    /**
     * Repairs and recreates networking resources for a Cloud SQL instance. For Private Service Connect (PSC), this operation recreates PSC DNS write endpoints on specified VPC networks and reconciles Private Service Connect connectivity infrastructure for the instance.
     * @example
     * ```js
     * // Before running the sample:
     * // - Enable the API at:
     * //   https://console.developers.google.com/apis/api/sqladmin.googleapis.com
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
     * const sqladmin = google.sqladmin('v1beta4');
     *
     * async function main() {
     *   const auth = new google.auth.GoogleAuth({
     *     // Scopes can be specified either as an array or as a single, space-delimited string.
     *     scopes: [
     *       'https://www.googleapis.com/auth/cloud-platform',
     *       'https://www.googleapis.com/auth/sqlservice.admin',
     *     ],
     *   });
     *
     *   // Acquire an auth client, and bind it to all future calls
     *   const authClient = await auth.getClient();
     *   google.options({auth: authClient});
     *
     *   // Do the magic
     *   const res = await sql.projects.instances.reconcileNetworking({
     *     // Required. Cloud SQL instance ID.
     *     instance: 'placeholder-value',
     *     // Required. Project ID of the project that contains the instance.
     *     project: 'placeholder-value',
     *
     *     // Request body metadata
     *     requestBody: {
     *       // request body parameters
     *       // {
     *       //   "location": "my_location",
     *       //   "pscDns": {}
     *       // }
     *     },
     *   });
     *   console.log(res.data);
     *
     *   // Example response
     *   // {
     *   //   "acquireSsrsLeaseContext": {},
     *   //   "apiWarning": {},
     *   //   "backupContext": {},
     *   //   "endTime": "my_endTime",
     *   //   "error": {},
     *   //   "exportContext": {},
     *   //   "importContext": {},
     *   //   "insertTime": "my_insertTime",
     *   //   "kind": "my_kind",
     *   //   "name": "my_name",
     *   //   "operationType": "my_operationType",
     *   //   "preCheckMajorVersionUpgradeContext": {},
     *   //   "selfLink": "my_selfLink",
     *   //   "startTime": "my_startTime",
     *   //   "startWorkloadCaptureContext": {},
     *   //   "startWorkloadReplayContext": {},
     *   //   "status": "my_status",
     *   //   "stopWorkloadCaptureContext": {},
     *   //   "stopWorkloadReplayContext": {},
     *   //   "subOperationType": {},
     *   //   "targetId": "my_targetId",
     *   //   "targetLink": "my_targetLink",
     *   //   "targetProject": "my_targetProject",
     *   //   "user": "my_user"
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
    reconcileNetworking(
      params: Params$Resource$Projects$Instances$Reconcilenetworking,
      options: StreamMethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Readable>>;
    reconcileNetworking(
      params?: Params$Resource$Projects$Instances$Reconcilenetworking,
      options?: MethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Schema$Operation>>;
    reconcileNetworking(
      params: Params$Resource$Projects$Instances$Reconcilenetworking,
      options: StreamMethodOptions | BodyResponseCallback<Readable>,
      callback: BodyResponseCallback<Readable>
    ): void;
    reconcileNetworking(
      params: Params$Resource$Projects$Instances$Reconcilenetworking,
      options: MethodOptions | BodyResponseCallback<Schema$Operation>,
      callback: BodyResponseCallback<Schema$Operation>
    ): void;
    reconcileNetworking(
      params: Params$Resource$Projects$Instances$Reconcilenetworking,
      callback: BodyResponseCallback<Schema$Operation>
    ): void;
    reconcileNetworking(callback: BodyResponseCallback<Schema$Operation>): void;
    reconcileNetworking(
      paramsOrCallback?:
        | Params$Resource$Projects$Instances$Reconcilenetworking
        | BodyResponseCallback<Schema$Operation>
        | BodyResponseCallback<Readable>,
      optionsOrCallback?:
        | MethodOptions
        | StreamMethodOptions
        | BodyResponseCallback<Schema$Operation>
        | BodyResponseCallback<Readable>,
      callback?:
        BodyResponseCallback<Schema$Operation> | BodyResponseCallback<Readable>
    ):
      | void
      | Promise<GaxiosResponseWithHTTP2<Schema$Operation>>
      | Promise<GaxiosResponseWithHTTP2<Readable>> {
      let params = (paramsOrCallback ||
        {}) as Params$Resource$Projects$Instances$Reconcilenetworking;
      let options = (optionsOrCallback || {}) as MethodOptions;

      if (typeof paramsOrCallback === 'function') {
        callback = paramsOrCallback;
        params = {} as Params$Resource$Projects$Instances$Reconcilenetworking;
        options = {};
      }

      if (typeof optionsOrCallback === 'function') {
        callback = optionsOrCallback;
        options = {};
      }

      const rootUrl = options.rootUrl || 'https://sqladmin.googleapis.com/';
      const parameters = {
        options: Object.assign(
          {
            url: (
              rootUrl +
              '/sql/v1beta4/projects/{project}/instances/{instance}:reconcileNetworking'
            ).replace(/([^:]\/)\/+/g, '$1'),
            method: 'POST',
            apiVersion: '',
          },
          options
        ),
        params,
        requiredParams: ['project', 'instance'],
        pathParams: ['instance', 'project'],
        context: this.context,
      };
      if (callback) {
        createAPIRequest<Schema$Operation>(
          parameters,
          callback as BodyResponseCallback<unknown>
        );
      } else {
        return createAPIRequest<Schema$Operation>(parameters);
      }
    }

    /**
     * Reschedules the maintenance on the given instance.
     * @example
     * ```js
     * // Before running the sample:
     * // - Enable the API at:
     * //   https://console.developers.google.com/apis/api/sqladmin.googleapis.com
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
     * const sqladmin = google.sqladmin('v1beta4');
     *
     * async function main() {
     *   const auth = new google.auth.GoogleAuth({
     *     // Scopes can be specified either as an array or as a single, space-delimited string.
     *     scopes: [
     *       'https://www.googleapis.com/auth/cloud-platform',
     *       'https://www.googleapis.com/auth/sqlservice.admin',
     *     ],
     *   });
     *
     *   // Acquire an auth client, and bind it to all future calls
     *   const authClient = await auth.getClient();
     *   google.options({auth: authClient});
     *
     *   // Do the magic
     *   const res = await sql.projects.instances.rescheduleMaintenance({
     *     // Cloud SQL instance ID. This does not include the project ID.
     *     instance: 'placeholder-value',
     *     // Optional. Region of the Cloud SQL instance.
     *     location: 'placeholder-value',
     *     // ID of the project that contains the instance.
     *     project: 'placeholder-value',
     *
     *     // Request body metadata
     *     requestBody: {
     *       // request body parameters
     *       // {
     *       //   "reschedule": {}
     *       // }
     *     },
     *   });
     *   console.log(res.data);
     *
     *   // Example response
     *   // {
     *   //   "acquireSsrsLeaseContext": {},
     *   //   "apiWarning": {},
     *   //   "backupContext": {},
     *   //   "endTime": "my_endTime",
     *   //   "error": {},
     *   //   "exportContext": {},
     *   //   "importContext": {},
     *   //   "insertTime": "my_insertTime",
     *   //   "kind": "my_kind",
     *   //   "name": "my_name",
     *   //   "operationType": "my_operationType",
     *   //   "preCheckMajorVersionUpgradeContext": {},
     *   //   "selfLink": "my_selfLink",
     *   //   "startTime": "my_startTime",
     *   //   "startWorkloadCaptureContext": {},
     *   //   "startWorkloadReplayContext": {},
     *   //   "status": "my_status",
     *   //   "stopWorkloadCaptureContext": {},
     *   //   "stopWorkloadReplayContext": {},
     *   //   "subOperationType": {},
     *   //   "targetId": "my_targetId",
     *   //   "targetLink": "my_targetLink",
     *   //   "targetProject": "my_targetProject",
     *   //   "user": "my_user"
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
    rescheduleMaintenance(
      params: Params$Resource$Projects$Instances$Reschedulemaintenance,
      options: StreamMethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Readable>>;
    rescheduleMaintenance(
      params?: Params$Resource$Projects$Instances$Reschedulemaintenance,
      options?: MethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Schema$Operation>>;
    rescheduleMaintenance(
      params: Params$Resource$Projects$Instances$Reschedulemaintenance,
      options: StreamMethodOptions | BodyResponseCallback<Readable>,
      callback: BodyResponseCallback<Readable>
    ): void;
    rescheduleMaintenance(
      params: Params$Resource$Projects$Instances$Reschedulemaintenance,
      options: MethodOptions | BodyResponseCallback<Schema$Operation>,
      callback: BodyResponseCallback<Schema$Operation>
    ): void;
    rescheduleMaintenance(
      params: Params$Resource$Projects$Instances$Reschedulemaintenance,
      callback: BodyResponseCallback<Schema$Operation>
    ): void;
    rescheduleMaintenance(
      callback: BodyResponseCallback<Schema$Operation>
    ): void;
    rescheduleMaintenance(
      paramsOrCallback?:
        | Params$Resource$Projects$Instances$Reschedulemaintenance
        | BodyResponseCallback<Schema$Operation>
        | BodyResponseCallback<Readable>,
      optionsOrCallback?:
        | MethodOptions
        | StreamMethodOptions
        | BodyResponseCallback<Schema$Operation>
        | BodyResponseCallback<Readable>,
      callback?:
        BodyResponseCallback<Schema$Operation> | BodyResponseCallback<Readable>
    ):
      | void
      | Promise<GaxiosResponseWithHTTP2<Schema$Operation>>
      | Promise<GaxiosResponseWithHTTP2<Readable>> {
      let params = (paramsOrCallback ||
        {}) as Params$Resource$Projects$Instances$Reschedulemaintenance;
      let options = (optionsOrCallback || {}) as MethodOptions;

      if (typeof paramsOrCallback === 'function') {
        callback = paramsOrCallback;
        params = {} as Params$Resource$Projects$Instances$Reschedulemaintenance;
        options = {};
      }

      if (typeof optionsOrCallback === 'function') {
        callback = optionsOrCallback;
        options = {};
      }

      const rootUrl = options.rootUrl || 'https://sqladmin.googleapis.com/';
      const parameters = {
        options: Object.assign(
          {
            url: (
              rootUrl +
              '/sql/v1beta4/projects/{project}/instances/{instance}/rescheduleMaintenance'
            ).replace(/([^:]\/)\/+/g, '$1'),
            method: 'POST',
            apiVersion: '',
          },
          options
        ),
        params,
        requiredParams: ['project', 'instance'],
        pathParams: ['instance', 'project'],
        context: this.context,
      };
      if (callback) {
        createAPIRequest<Schema$Operation>(
          parameters,
          callback as BodyResponseCallback<unknown>
        );
      } else {
        return createAPIRequest<Schema$Operation>(parameters);
      }
    }

    /**
     * Reset Replica Size to primary instance disk size.
     * @example
     * ```js
     * // Before running the sample:
     * // - Enable the API at:
     * //   https://console.developers.google.com/apis/api/sqladmin.googleapis.com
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
     * const sqladmin = google.sqladmin('v1beta4');
     *
     * async function main() {
     *   const auth = new google.auth.GoogleAuth({
     *     // Scopes can be specified either as an array or as a single, space-delimited string.
     *     scopes: [
     *       'https://www.googleapis.com/auth/cloud-platform',
     *       'https://www.googleapis.com/auth/sqlservice.admin',
     *     ],
     *   });
     *
     *   // Acquire an auth client, and bind it to all future calls
     *   const authClient = await auth.getClient();
     *   google.options({auth: authClient});
     *
     *   // Do the magic
     *   const res = await sql.projects.instances.resetReplicaSize({
     *     // Cloud SQL read replica instance name.
     *     instance: 'placeholder-value',
     *     // ID of the project that contains the read replica.
     *     project: 'placeholder-value',
     *
     *     // Request body metadata
     *     requestBody: {
     *       // request body parameters
     *       // {
     *       //   "location": "my_location"
     *       // }
     *     },
     *   });
     *   console.log(res.data);
     *
     *   // Example response
     *   // {
     *   //   "acquireSsrsLeaseContext": {},
     *   //   "apiWarning": {},
     *   //   "backupContext": {},
     *   //   "endTime": "my_endTime",
     *   //   "error": {},
     *   //   "exportContext": {},
     *   //   "importContext": {},
     *   //   "insertTime": "my_insertTime",
     *   //   "kind": "my_kind",
     *   //   "name": "my_name",
     *   //   "operationType": "my_operationType",
     *   //   "preCheckMajorVersionUpgradeContext": {},
     *   //   "selfLink": "my_selfLink",
     *   //   "startTime": "my_startTime",
     *   //   "startWorkloadCaptureContext": {},
     *   //   "startWorkloadReplayContext": {},
     *   //   "status": "my_status",
     *   //   "stopWorkloadCaptureContext": {},
     *   //   "stopWorkloadReplayContext": {},
     *   //   "subOperationType": {},
     *   //   "targetId": "my_targetId",
     *   //   "targetLink": "my_targetLink",
     *   //   "targetProject": "my_targetProject",
     *   //   "user": "my_user"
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
    resetReplicaSize(
      params: Params$Resource$Projects$Instances$Resetreplicasize,
      options: StreamMethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Readable>>;
    resetReplicaSize(
      params?: Params$Resource$Projects$Instances$Resetreplicasize,
      options?: MethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Schema$Operation>>;
    resetReplicaSize(
      params: Params$Resource$Projects$Instances$Resetreplicasize,
      options: StreamMethodOptions | BodyResponseCallback<Readable>,
      callback: BodyResponseCallback<Readable>
    ): void;
    resetReplicaSize(
      params: Params$Resource$Projects$Instances$Resetreplicasize,
      options: MethodOptions | BodyResponseCallback<Schema$Operation>,
      callback: BodyResponseCallback<Schema$Operation>
    ): void;
    resetReplicaSize(
      params: Params$Resource$Projects$Instances$Resetreplicasize,
      callback: BodyResponseCallback<Schema$Operation>
    ): void;
    resetReplicaSize(callback: BodyResponseCallback<Schema$Operation>): void;
    resetReplicaSize(
      paramsOrCallback?:
        | Params$Resource$Projects$Instances$Resetreplicasize
        | BodyResponseCallback<Schema$Operation>
        | BodyResponseCallback<Readable>,
      optionsOrCallback?:
        | MethodOptions
        | StreamMethodOptions
        | BodyResponseCallback<Schema$Operation>
        | BodyResponseCallback<Readable>,
      callback?:
        BodyResponseCallback<Schema$Operation> | BodyResponseCallback<Readable>
    ):
      | void
      | Promise<GaxiosResponseWithHTTP2<Schema$Operation>>
      | Promise<GaxiosResponseWithHTTP2<Readable>> {
      let params = (paramsOrCallback ||
        {}) as Params$Resource$Projects$Instances$Resetreplicasize;
      let options = (optionsOrCallback || {}) as MethodOptions;

      if (typeof paramsOrCallback === 'function') {
        callback = paramsOrCallback;
        params = {} as Params$Resource$Projects$Instances$Resetreplicasize;
        options = {};
      }

      if (typeof optionsOrCallback === 'function') {
        callback = optionsOrCallback;
        options = {};
      }

      const rootUrl = options.rootUrl || 'https://sqladmin.googleapis.com/';
      const parameters = {
        options: Object.assign(
          {
            url: (
              rootUrl +
              '/sql/v1beta4/projects/{project}/instances/{instance}/resetReplicaSize'
            ).replace(/([^:]\/)\/+/g, '$1'),
            method: 'POST',
            apiVersion: '',
          },
          options
        ),
        params,
        requiredParams: ['project', 'instance'],
        pathParams: ['instance', 'project'],
        context: this.context,
      };
      if (callback) {
        createAPIRequest<Schema$Operation>(
          parameters,
          callback as BodyResponseCallback<unknown>
        );
      } else {
        return createAPIRequest<Schema$Operation>(parameters);
      }
    }

    /**
     * Start External primary instance migration.
     * @example
     * ```js
     * // Before running the sample:
     * // - Enable the API at:
     * //   https://console.developers.google.com/apis/api/sqladmin.googleapis.com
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
     * const sqladmin = google.sqladmin('v1beta4');
     *
     * async function main() {
     *   const auth = new google.auth.GoogleAuth({
     *     // Scopes can be specified either as an array or as a single, space-delimited string.
     *     scopes: [
     *       'https://www.googleapis.com/auth/cloud-platform',
     *       'https://www.googleapis.com/auth/sqlservice.admin',
     *     ],
     *   });
     *
     *   // Acquire an auth client, and bind it to all future calls
     *   const authClient = await auth.getClient();
     *   google.options({auth: authClient});
     *
     *   // Do the magic
     *   const res = await sql.projects.instances.startExternalSync({
     *     // Cloud SQL instance ID. This does not include the project ID.
     *     instance: 'placeholder-value',
     *     // ID of the project that contains the instance.
     *     project: 'placeholder-value',
     *
     *     // Request body metadata
     *     requestBody: {
     *       // request body parameters
     *       // {
     *       //   "location": "my_location",
     *       //   "migrationType": "my_migrationType",
     *       //   "mysqlSyncConfig": {},
     *       //   "replicaOverwriteEnabled": false,
     *       //   "skipVerification": false,
     *       //   "syncMode": "my_syncMode",
     *       //   "syncParallelLevel": "my_syncParallelLevel"
     *       // }
     *     },
     *   });
     *   console.log(res.data);
     *
     *   // Example response
     *   // {
     *   //   "acquireSsrsLeaseContext": {},
     *   //   "apiWarning": {},
     *   //   "backupContext": {},
     *   //   "endTime": "my_endTime",
     *   //   "error": {},
     *   //   "exportContext": {},
     *   //   "importContext": {},
     *   //   "insertTime": "my_insertTime",
     *   //   "kind": "my_kind",
     *   //   "name": "my_name",
     *   //   "operationType": "my_operationType",
     *   //   "preCheckMajorVersionUpgradeContext": {},
     *   //   "selfLink": "my_selfLink",
     *   //   "startTime": "my_startTime",
     *   //   "startWorkloadCaptureContext": {},
     *   //   "startWorkloadReplayContext": {},
     *   //   "status": "my_status",
     *   //   "stopWorkloadCaptureContext": {},
     *   //   "stopWorkloadReplayContext": {},
     *   //   "subOperationType": {},
     *   //   "targetId": "my_targetId",
     *   //   "targetLink": "my_targetLink",
     *   //   "targetProject": "my_targetProject",
     *   //   "user": "my_user"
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
    startExternalSync(
      params: Params$Resource$Projects$Instances$Startexternalsync,
      options: StreamMethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Readable>>;
    startExternalSync(
      params?: Params$Resource$Projects$Instances$Startexternalsync,
      options?: MethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Schema$Operation>>;
    startExternalSync(
      params: Params$Resource$Projects$Instances$Startexternalsync,
      options: StreamMethodOptions | BodyResponseCallback<Readable>,
      callback: BodyResponseCallback<Readable>
    ): void;
    startExternalSync(
      params: Params$Resource$Projects$Instances$Startexternalsync,
      options: MethodOptions | BodyResponseCallback<Schema$Operation>,
      callback: BodyResponseCallback<Schema$Operation>
    ): void;
    startExternalSync(
      params: Params$Resource$Projects$Instances$Startexternalsync,
      callback: BodyResponseCallback<Schema$Operation>
    ): void;
    startExternalSync(callback: BodyResponseCallback<Schema$Operation>): void;
    startExternalSync(
      paramsOrCallback?:
        | Params$Resource$Projects$Instances$Startexternalsync
        | BodyResponseCallback<Schema$Operation>
        | BodyResponseCallback<Readable>,
      optionsOrCallback?:
        | MethodOptions
        | StreamMethodOptions
        | BodyResponseCallback<Schema$Operation>
        | BodyResponseCallback<Readable>,
      callback?:
        BodyResponseCallback<Schema$Operation> | BodyResponseCallback<Readable>
    ):
      | void
      | Promise<GaxiosResponseWithHTTP2<Schema$Operation>>
      | Promise<GaxiosResponseWithHTTP2<Readable>> {
      let params = (paramsOrCallback ||
        {}) as Params$Resource$Projects$Instances$Startexternalsync;
      let options = (optionsOrCallback || {}) as MethodOptions;

      if (typeof paramsOrCallback === 'function') {
        callback = paramsOrCallback;
        params = {} as Params$Resource$Projects$Instances$Startexternalsync;
        options = {};
      }

      if (typeof optionsOrCallback === 'function') {
        callback = optionsOrCallback;
        options = {};
      }

      const rootUrl = options.rootUrl || 'https://sqladmin.googleapis.com/';
      const parameters = {
        options: Object.assign(
          {
            url: (
              rootUrl +
              '/sql/v1beta4/projects/{project}/instances/{instance}/startExternalSync'
            ).replace(/([^:]\/)\/+/g, '$1'),
            method: 'POST',
            apiVersion: '',
          },
          options
        ),
        params,
        requiredParams: ['project', 'instance'],
        pathParams: ['instance', 'project'],
        context: this.context,
      };
      if (callback) {
        createAPIRequest<Schema$Operation>(
          parameters,
          callback as BodyResponseCallback<unknown>
        );
      } else {
        return createAPIRequest<Schema$Operation>(parameters);
      }
    }

    /**
     * Verify External primary instance external sync settings.
     * @example
     * ```js
     * // Before running the sample:
     * // - Enable the API at:
     * //   https://console.developers.google.com/apis/api/sqladmin.googleapis.com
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
     * const sqladmin = google.sqladmin('v1beta4');
     *
     * async function main() {
     *   const auth = new google.auth.GoogleAuth({
     *     // Scopes can be specified either as an array or as a single, space-delimited string.
     *     scopes: [
     *       'https://www.googleapis.com/auth/cloud-platform',
     *       'https://www.googleapis.com/auth/sqlservice.admin',
     *     ],
     *   });
     *
     *   // Acquire an auth client, and bind it to all future calls
     *   const authClient = await auth.getClient();
     *   google.options({auth: authClient});
     *
     *   // Do the magic
     *   const res = await sql.projects.instances.verifyExternalSyncSettings({
     *     // Cloud SQL instance ID. This does not include the project ID.
     *     instance: 'placeholder-value',
     *     // Project ID of the project that contains the instance.
     *     project: 'placeholder-value',
     *
     *     // Request body metadata
     *     requestBody: {
     *       // request body parameters
     *       // {
     *       //   "location": "my_location",
     *       //   "migrationType": "my_migrationType",
     *       //   "mysqlSyncConfig": {},
     *       //   "selectedObjects": [],
     *       //   "syncMode": "my_syncMode",
     *       //   "syncParallelLevel": "my_syncParallelLevel",
     *       //   "verifyConnectionOnly": false,
     *       //   "verifyReplicationOnly": false
     *       // }
     *     },
     *   });
     *   console.log(res.data);
     *
     *   // Example response
     *   // {
     *   //   "errors": [],
     *   //   "kind": "my_kind",
     *   //   "warnings": []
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
    verifyExternalSyncSettings(
      params: Params$Resource$Projects$Instances$Verifyexternalsyncsettings,
      options: StreamMethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Readable>>;
    verifyExternalSyncSettings(
      params?: Params$Resource$Projects$Instances$Verifyexternalsyncsettings,
      options?: MethodOptions
    ): Promise<
      GaxiosResponseWithHTTP2<Schema$SqlInstancesVerifyExternalSyncSettingsResponse>
    >;
    verifyExternalSyncSettings(
      params: Params$Resource$Projects$Instances$Verifyexternalsyncsettings,
      options: StreamMethodOptions | BodyResponseCallback<Readable>,
      callback: BodyResponseCallback<Readable>
    ): void;
    verifyExternalSyncSettings(
      params: Params$Resource$Projects$Instances$Verifyexternalsyncsettings,
      options:
        | MethodOptions
        | BodyResponseCallback<Schema$SqlInstancesVerifyExternalSyncSettingsResponse>,
      callback: BodyResponseCallback<Schema$SqlInstancesVerifyExternalSyncSettingsResponse>
    ): void;
    verifyExternalSyncSettings(
      params: Params$Resource$Projects$Instances$Verifyexternalsyncsettings,
      callback: BodyResponseCallback<Schema$SqlInstancesVerifyExternalSyncSettingsResponse>
    ): void;
    verifyExternalSyncSettings(
      callback: BodyResponseCallback<Schema$SqlInstancesVerifyExternalSyncSettingsResponse>
    ): void;
    verifyExternalSyncSettings(
      paramsOrCallback?:
        | Params$Resource$Projects$Instances$Verifyexternalsyncsettings
        | BodyResponseCallback<Schema$SqlInstancesVerifyExternalSyncSettingsResponse>
        | BodyResponseCallback<Readable>,
      optionsOrCallback?:
        | MethodOptions
        | StreamMethodOptions
        | BodyResponseCallback<Schema$SqlInstancesVerifyExternalSyncSettingsResponse>
        | BodyResponseCallback<Readable>,
      callback?:
        | BodyResponseCallback<Schema$SqlInstancesVerifyExternalSyncSettingsResponse>
        | BodyResponseCallback<Readable>
    ):
      | void
      | Promise<
          GaxiosResponseWithHTTP2<Schema$SqlInstancesVerifyExternalSyncSettingsResponse>
        >
      | Promise<GaxiosResponseWithHTTP2<Readable>> {
      let params = (paramsOrCallback ||
        {}) as Params$Resource$Projects$Instances$Verifyexternalsyncsettings;
      let options = (optionsOrCallback || {}) as MethodOptions;

      if (typeof paramsOrCallback === 'function') {
        callback = paramsOrCallback;
        params =
          {} as Params$Resource$Projects$Instances$Verifyexternalsyncsettings;
        options = {};
      }

      if (typeof optionsOrCallback === 'function') {
        callback = optionsOrCallback;
        options = {};
      }

      const rootUrl = options.rootUrl || 'https://sqladmin.googleapis.com/';
      const parameters = {
        options: Object.assign(
          {
            url: (
              rootUrl +
              '/sql/v1beta4/projects/{project}/instances/{instance}/verifyExternalSyncSettings'
            ).replace(/([^:]\/)\/+/g, '$1'),
            method: 'POST',
            apiVersion: '',
          },
          options
        ),
        params,
        requiredParams: ['project', 'instance'],
        pathParams: ['instance', 'project'],
        context: this.context,
      };
      if (callback) {
        createAPIRequest<Schema$SqlInstancesVerifyExternalSyncSettingsResponse>(
          parameters,
          callback as BodyResponseCallback<unknown>
        );
      } else {
        return createAPIRequest<Schema$SqlInstancesVerifyExternalSyncSettingsResponse>(
          parameters
        );
      }
    }
  }

  export interface Params$Resource$Projects$Instances$Getdiskshrinkconfig extends StandardParameters {
    /**
     * Cloud SQL instance ID. This does not include the project ID.
     */
    instance?: string;
    /**
     * Optional. Region of the Cloud SQL instance.
     */
    location?: string;
    /**
     * Project ID of the project that contains the instance.
     */
    project?: string;
  }
  export interface Params$Resource$Projects$Instances$Getlatestrecoverytime extends StandardParameters {
    /**
     * Cloud SQL instance ID. This does not include the project ID.
     */
    instance?: string;
    /**
     * Optional. Region of the Cloud SQL instance.
     */
    location?: string;
    /**
     * Project ID of the project that contains the instance.
     */
    project?: string;
    /**
     * The timestamp used to identify the time when the source instance is deleted. If this instance is deleted, then you must set the timestamp.
     */
    sourceInstanceDeletionTime?: string;
  }
  export interface Params$Resource$Projects$Instances$Performdiskshrink extends StandardParameters {
    /**
     * Cloud SQL instance ID. This does not include the project ID.
     */
    instance?: string;
    /**
     * Optional. Region of the Cloud SQL instance.
     */
    location?: string;
    /**
     * Project ID of the project that contains the instance.
     */
    project?: string;

    /**
     * Request body metadata
     */
    requestBody?: Schema$PerformDiskShrinkContext;
  }
  export interface Params$Resource$Projects$Instances$Reconcilenetworking extends StandardParameters {
    /**
     * Required. Cloud SQL instance ID.
     */
    instance?: string;
    /**
     * Required. Project ID of the project that contains the instance.
     */
    project?: string;

    /**
     * Request body metadata
     */
    requestBody?: Schema$SqlInstancesReconcileNetworkingRequest;
  }
  export interface Params$Resource$Projects$Instances$Reschedulemaintenance extends StandardParameters {
    /**
     * Cloud SQL instance ID. This does not include the project ID.
     */
    instance?: string;
    /**
     * Optional. Region of the Cloud SQL instance.
     */
    location?: string;
    /**
     * ID of the project that contains the instance.
     */
    project?: string;

    /**
     * Request body metadata
     */
    requestBody?: Schema$SqlInstancesRescheduleMaintenanceRequestBody;
  }
  export interface Params$Resource$Projects$Instances$Resetreplicasize extends StandardParameters {
    /**
     * Cloud SQL read replica instance name.
     */
    instance?: string;
    /**
     * ID of the project that contains the read replica.
     */
    project?: string;

    /**
     * Request body metadata
     */
    requestBody?: Schema$SqlInstancesResetReplicaSizeRequest;
  }
  export interface Params$Resource$Projects$Instances$Startexternalsync extends StandardParameters {
    /**
     * Cloud SQL instance ID. This does not include the project ID.
     */
    instance?: string;
    /**
     * ID of the project that contains the instance.
     */
    project?: string;

    /**
     * Request body metadata
     */
    requestBody?: Schema$SqlInstancesStartExternalSyncRequest;
  }
  export interface Params$Resource$Projects$Instances$Verifyexternalsyncsettings extends StandardParameters {
    /**
     * Cloud SQL instance ID. This does not include the project ID.
     */
    instance?: string;
    /**
     * Project ID of the project that contains the instance.
     */
    project?: string;

    /**
     * Request body metadata
     */
    requestBody?: Schema$SqlInstancesVerifyExternalSyncSettingsRequest;
  }

  export class Resource$Sslcerts {
    context: APIRequestContext;
    constructor(context: APIRequestContext) {
      this.context = context;
    }

    /**
     * Generates a short-lived X509 certificate containing the provided public key and signed by a private key specific to the target instance. Users may use the certificate to authenticate as themselves when connecting to the database.
     * @example
     * ```js
     * // Before running the sample:
     * // - Enable the API at:
     * //   https://console.developers.google.com/apis/api/sqladmin.googleapis.com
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
     * const sqladmin = google.sqladmin('v1beta4');
     *
     * async function main() {
     *   const auth = new google.auth.GoogleAuth({
     *     // Scopes can be specified either as an array or as a single, space-delimited string.
     *     scopes: [
     *       'https://www.googleapis.com/auth/cloud-platform',
     *       'https://www.googleapis.com/auth/sqlservice.admin',
     *     ],
     *   });
     *
     *   // Acquire an auth client, and bind it to all future calls
     *   const authClient = await auth.getClient();
     *   google.options({auth: authClient});
     *
     *   // Do the magic
     *   const res = await sql.sslCerts.createEphemeral({
     *     // Cloud SQL instance ID. This does not include the project ID.
     *     instance: 'placeholder-value',
     *     // Optional. Region of the Cloud SQL instance.
     *     location: 'placeholder-value',
     *     // Project ID of the Cloud SQL project.
     *     project: 'placeholder-value',
     *
     *     // Request body metadata
     *     requestBody: {
     *       // request body parameters
     *       // {
     *       //   "access_token": "my_access_token",
     *       //   "public_key": "my_public_key"
     *       // }
     *     },
     *   });
     *   console.log(res.data);
     *
     *   // Example response
     *   // {
     *   //   "cert": "my_cert",
     *   //   "certSerialNumber": "my_certSerialNumber",
     *   //   "commonName": "my_commonName",
     *   //   "createTime": "my_createTime",
     *   //   "expirationTime": "my_expirationTime",
     *   //   "instance": "my_instance",
     *   //   "kind": "my_kind",
     *   //   "selfLink": "my_selfLink",
     *   //   "sha1Fingerprint": "my_sha1Fingerprint"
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
    createEphemeral(
      params: Params$Resource$Sslcerts$Createephemeral,
      options: StreamMethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Readable>>;
    createEphemeral(
      params?: Params$Resource$Sslcerts$Createephemeral,
      options?: MethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Schema$SslCert>>;
    createEphemeral(
      params: Params$Resource$Sslcerts$Createephemeral,
      options: StreamMethodOptions | BodyResponseCallback<Readable>,
      callback: BodyResponseCallback<Readable>
    ): void;
    createEphemeral(
      params: Params$Resource$Sslcerts$Createephemeral,
      options: MethodOptions | BodyResponseCallback<Schema$SslCert>,
      callback: BodyResponseCallback<Schema$SslCert>
    ): void;
    createEphemeral(
      params: Params$Resource$Sslcerts$Createephemeral,
      callback: BodyResponseCallback<Schema$SslCert>
    ): void;
    createEphemeral(callback: BodyResponseCallback<Schema$SslCert>): void;
    createEphemeral(
      paramsOrCallback?:
        | Params$Resource$Sslcerts$Createephemeral
        | BodyResponseCallback<Schema$SslCert>
        | BodyResponseCallback<Readable>,
      optionsOrCallback?:
        | MethodOptions
        | StreamMethodOptions
        | BodyResponseCallback<Schema$SslCert>
        | BodyResponseCallback<Readable>,
      callback?:
        BodyResponseCallback<Schema$SslCert> | BodyResponseCallback<Readable>
    ):
      | void
      | Promise<GaxiosResponseWithHTTP2<Schema$SslCert>>
      | Promise<GaxiosResponseWithHTTP2<Readable>> {
      let params = (paramsOrCallback ||
        {}) as Params$Resource$Sslcerts$Createephemeral;
      let options = (optionsOrCallback || {}) as MethodOptions;

      if (typeof paramsOrCallback === 'function') {
        callback = paramsOrCallback;
        params = {} as Params$Resource$Sslcerts$Createephemeral;
        options = {};
      }

      if (typeof optionsOrCallback === 'function') {
        callback = optionsOrCallback;
        options = {};
      }

      const rootUrl = options.rootUrl || 'https://sqladmin.googleapis.com/';
      const parameters = {
        options: Object.assign(
          {
            url: (
              rootUrl +
              '/sql/v1beta4/projects/{project}/instances/{instance}/createEphemeral'
            ).replace(/([^:]\/)\/+/g, '$1'),
            method: 'POST',
            apiVersion: '',
          },
          options
        ),
        params,
        requiredParams: ['project', 'instance'],
        pathParams: ['instance', 'project'],
        context: this.context,
      };
      if (callback) {
        createAPIRequest<Schema$SslCert>(
          parameters,
          callback as BodyResponseCallback<unknown>
        );
      } else {
        return createAPIRequest<Schema$SslCert>(parameters);
      }
    }

    /**
     * Deletes the SSL certificate. For First Generation instances, the certificate remains valid until the instance is restarted.
     * @example
     * ```js
     * // Before running the sample:
     * // - Enable the API at:
     * //   https://console.developers.google.com/apis/api/sqladmin.googleapis.com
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
     * const sqladmin = google.sqladmin('v1beta4');
     *
     * async function main() {
     *   const auth = new google.auth.GoogleAuth({
     *     // Scopes can be specified either as an array or as a single, space-delimited string.
     *     scopes: [
     *       'https://www.googleapis.com/auth/cloud-platform',
     *       'https://www.googleapis.com/auth/sqlservice.admin',
     *     ],
     *   });
     *
     *   // Acquire an auth client, and bind it to all future calls
     *   const authClient = await auth.getClient();
     *   google.options({auth: authClient});
     *
     *   // Do the magic
     *   const res = await sql.sslCerts.delete({
     *     // Cloud SQL instance ID. This does not include the project ID.
     *     instance: 'placeholder-value',
     *     // Project ID of the project that contains the instance.
     *     project: 'placeholder-value',
     *     // Sha1 FingerPrint.
     *     sha1Fingerprint: 'placeholder-value',
     *   });
     *   console.log(res.data);
     *
     *   // Example response
     *   // {
     *   //   "acquireSsrsLeaseContext": {},
     *   //   "apiWarning": {},
     *   //   "backupContext": {},
     *   //   "endTime": "my_endTime",
     *   //   "error": {},
     *   //   "exportContext": {},
     *   //   "importContext": {},
     *   //   "insertTime": "my_insertTime",
     *   //   "kind": "my_kind",
     *   //   "name": "my_name",
     *   //   "operationType": "my_operationType",
     *   //   "preCheckMajorVersionUpgradeContext": {},
     *   //   "selfLink": "my_selfLink",
     *   //   "startTime": "my_startTime",
     *   //   "startWorkloadCaptureContext": {},
     *   //   "startWorkloadReplayContext": {},
     *   //   "status": "my_status",
     *   //   "stopWorkloadCaptureContext": {},
     *   //   "stopWorkloadReplayContext": {},
     *   //   "subOperationType": {},
     *   //   "targetId": "my_targetId",
     *   //   "targetLink": "my_targetLink",
     *   //   "targetProject": "my_targetProject",
     *   //   "user": "my_user"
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
    delete(
      params: Params$Resource$Sslcerts$Delete,
      options: StreamMethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Readable>>;
    delete(
      params?: Params$Resource$Sslcerts$Delete,
      options?: MethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Schema$Operation>>;
    delete(
      params: Params$Resource$Sslcerts$Delete,
      options: StreamMethodOptions | BodyResponseCallback<Readable>,
      callback: BodyResponseCallback<Readable>
    ): void;
    delete(
      params: Params$Resource$Sslcerts$Delete,
      options: MethodOptions | BodyResponseCallback<Schema$Operation>,
      callback: BodyResponseCallback<Schema$Operation>
    ): void;
    delete(
      params: Params$Resource$Sslcerts$Delete,
      callback: BodyResponseCallback<Schema$Operation>
    ): void;
    delete(callback: BodyResponseCallback<Schema$Operation>): void;
    delete(
      paramsOrCallback?:
        | Params$Resource$Sslcerts$Delete
        | BodyResponseCallback<Schema$Operation>
        | BodyResponseCallback<Readable>,
      optionsOrCallback?:
        | MethodOptions
        | StreamMethodOptions
        | BodyResponseCallback<Schema$Operation>
        | BodyResponseCallback<Readable>,
      callback?:
        BodyResponseCallback<Schema$Operation> | BodyResponseCallback<Readable>
    ):
      | void
      | Promise<GaxiosResponseWithHTTP2<Schema$Operation>>
      | Promise<GaxiosResponseWithHTTP2<Readable>> {
      let params = (paramsOrCallback || {}) as Params$Resource$Sslcerts$Delete;
      let options = (optionsOrCallback || {}) as MethodOptions;

      if (typeof paramsOrCallback === 'function') {
        callback = paramsOrCallback;
        params = {} as Params$Resource$Sslcerts$Delete;
        options = {};
      }

      if (typeof optionsOrCallback === 'function') {
        callback = optionsOrCallback;
        options = {};
      }

      const rootUrl = options.rootUrl || 'https://sqladmin.googleapis.com/';
      const parameters = {
        options: Object.assign(
          {
            url: (
              rootUrl +
              '/sql/v1beta4/projects/{project}/instances/{instance}/sslCerts/{sha1Fingerprint}'
            ).replace(/([^:]\/)\/+/g, '$1'),
            method: 'DELETE',
            apiVersion: '',
          },
          options
        ),
        params,
        requiredParams: ['project', 'instance', 'sha1Fingerprint'],
        pathParams: ['instance', 'project', 'sha1Fingerprint'],
        context: this.context,
      };
      if (callback) {
        createAPIRequest<Schema$Operation>(
          parameters,
          callback as BodyResponseCallback<unknown>
        );
      } else {
        return createAPIRequest<Schema$Operation>(parameters);
      }
    }

    /**
     * Retrieves a particular SSL certificate. Does not include the private key (required for usage). The private key must be saved from the response to initial creation.
     * @example
     * ```js
     * // Before running the sample:
     * // - Enable the API at:
     * //   https://console.developers.google.com/apis/api/sqladmin.googleapis.com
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
     * const sqladmin = google.sqladmin('v1beta4');
     *
     * async function main() {
     *   const auth = new google.auth.GoogleAuth({
     *     // Scopes can be specified either as an array or as a single, space-delimited string.
     *     scopes: [
     *       'https://www.googleapis.com/auth/cloud-platform',
     *       'https://www.googleapis.com/auth/sqlservice.admin',
     *     ],
     *   });
     *
     *   // Acquire an auth client, and bind it to all future calls
     *   const authClient = await auth.getClient();
     *   google.options({auth: authClient});
     *
     *   // Do the magic
     *   const res = await sql.sslCerts.get({
     *     // Cloud SQL instance ID. This does not include the project ID.
     *     instance: 'placeholder-value',
     *     // Project ID of the project that contains the instance.
     *     project: 'placeholder-value',
     *     // Sha1 FingerPrint.
     *     sha1Fingerprint: 'placeholder-value',
     *   });
     *   console.log(res.data);
     *
     *   // Example response
     *   // {
     *   //   "cert": "my_cert",
     *   //   "certSerialNumber": "my_certSerialNumber",
     *   //   "commonName": "my_commonName",
     *   //   "createTime": "my_createTime",
     *   //   "expirationTime": "my_expirationTime",
     *   //   "instance": "my_instance",
     *   //   "kind": "my_kind",
     *   //   "selfLink": "my_selfLink",
     *   //   "sha1Fingerprint": "my_sha1Fingerprint"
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
      params: Params$Resource$Sslcerts$Get,
      options: StreamMethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Readable>>;
    get(
      params?: Params$Resource$Sslcerts$Get,
      options?: MethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Schema$SslCert>>;
    get(
      params: Params$Resource$Sslcerts$Get,
      options: StreamMethodOptions | BodyResponseCallback<Readable>,
      callback: BodyResponseCallback<Readable>
    ): void;
    get(
      params: Params$Resource$Sslcerts$Get,
      options: MethodOptions | BodyResponseCallback<Schema$SslCert>,
      callback: BodyResponseCallback<Schema$SslCert>
    ): void;
    get(
      params: Params$Resource$Sslcerts$Get,
      callback: BodyResponseCallback<Schema$SslCert>
    ): void;
    get(callback: BodyResponseCallback<Schema$SslCert>): void;
    get(
      paramsOrCallback?:
        | Params$Resource$Sslcerts$Get
        | BodyResponseCallback<Schema$SslCert>
        | BodyResponseCallback<Readable>,
      optionsOrCallback?:
        | MethodOptions
        | StreamMethodOptions
        | BodyResponseCallback<Schema$SslCert>
        | BodyResponseCallback<Readable>,
      callback?:
        BodyResponseCallback<Schema$SslCert> | BodyResponseCallback<Readable>
    ):
      | void
      | Promise<GaxiosResponseWithHTTP2<Schema$SslCert>>
      | Promise<GaxiosResponseWithHTTP2<Readable>> {
      let params = (paramsOrCallback || {}) as Params$Resource$Sslcerts$Get;
      let options = (optionsOrCallback || {}) as MethodOptions;

      if (typeof paramsOrCallback === 'function') {
        callback = paramsOrCallback;
        params = {} as Params$Resource$Sslcerts$Get;
        options = {};
      }

      if (typeof optionsOrCallback === 'function') {
        callback = optionsOrCallback;
        options = {};
      }

      const rootUrl = options.rootUrl || 'https://sqladmin.googleapis.com/';
      const parameters = {
        options: Object.assign(
          {
            url: (
              rootUrl +
              '/sql/v1beta4/projects/{project}/instances/{instance}/sslCerts/{sha1Fingerprint}'
            ).replace(/([^:]\/)\/+/g, '$1'),
            method: 'GET',
            apiVersion: '',
          },
          options
        ),
        params,
        requiredParams: ['project', 'instance', 'sha1Fingerprint'],
        pathParams: ['instance', 'project', 'sha1Fingerprint'],
        context: this.context,
      };
      if (callback) {
        createAPIRequest<Schema$SslCert>(
          parameters,
          callback as BodyResponseCallback<unknown>
        );
      } else {
        return createAPIRequest<Schema$SslCert>(parameters);
      }
    }

    /**
     * Creates an SSL certificate and returns it along with the private key and server certificate authority. The new certificate will not be usable until the instance is restarted.
     * @example
     * ```js
     * // Before running the sample:
     * // - Enable the API at:
     * //   https://console.developers.google.com/apis/api/sqladmin.googleapis.com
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
     * const sqladmin = google.sqladmin('v1beta4');
     *
     * async function main() {
     *   const auth = new google.auth.GoogleAuth({
     *     // Scopes can be specified either as an array or as a single, space-delimited string.
     *     scopes: [
     *       'https://www.googleapis.com/auth/cloud-platform',
     *       'https://www.googleapis.com/auth/sqlservice.admin',
     *     ],
     *   });
     *
     *   // Acquire an auth client, and bind it to all future calls
     *   const authClient = await auth.getClient();
     *   google.options({auth: authClient});
     *
     *   // Do the magic
     *   const res = await sql.sslCerts.insert({
     *     // Cloud SQL instance ID. This does not include the project ID.
     *     instance: 'placeholder-value',
     *     // Project ID of the project that contains the instance.
     *     project: 'placeholder-value',
     *
     *     // Request body metadata
     *     requestBody: {
     *       // request body parameters
     *       // {
     *       //   "commonName": "my_commonName"
     *       // }
     *     },
     *   });
     *   console.log(res.data);
     *
     *   // Example response
     *   // {
     *   //   "clientCert": {},
     *   //   "kind": "my_kind",
     *   //   "operation": {},
     *   //   "serverCaCert": {}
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
      params: Params$Resource$Sslcerts$Insert,
      options: StreamMethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Readable>>;
    insert(
      params?: Params$Resource$Sslcerts$Insert,
      options?: MethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Schema$SslCertsInsertResponse>>;
    insert(
      params: Params$Resource$Sslcerts$Insert,
      options: StreamMethodOptions | BodyResponseCallback<Readable>,
      callback: BodyResponseCallback<Readable>
    ): void;
    insert(
      params: Params$Resource$Sslcerts$Insert,
      options:
        MethodOptions | BodyResponseCallback<Schema$SslCertsInsertResponse>,
      callback: BodyResponseCallback<Schema$SslCertsInsertResponse>
    ): void;
    insert(
      params: Params$Resource$Sslcerts$Insert,
      callback: BodyResponseCallback<Schema$SslCertsInsertResponse>
    ): void;
    insert(callback: BodyResponseCallback<Schema$SslCertsInsertResponse>): void;
    insert(
      paramsOrCallback?:
        | Params$Resource$Sslcerts$Insert
        | BodyResponseCallback<Schema$SslCertsInsertResponse>
        | BodyResponseCallback<Readable>,
      optionsOrCallback?:
        | MethodOptions
        | StreamMethodOptions
        | BodyResponseCallback<Schema$SslCertsInsertResponse>
        | BodyResponseCallback<Readable>,
      callback?:
        | BodyResponseCallback<Schema$SslCertsInsertResponse>
        | BodyResponseCallback<Readable>
    ):
      | void
      | Promise<GaxiosResponseWithHTTP2<Schema$SslCertsInsertResponse>>
      | Promise<GaxiosResponseWithHTTP2<Readable>> {
      let params = (paramsOrCallback || {}) as Params$Resource$Sslcerts$Insert;
      let options = (optionsOrCallback || {}) as MethodOptions;

      if (typeof paramsOrCallback === 'function') {
        callback = paramsOrCallback;
        params = {} as Params$Resource$Sslcerts$Insert;
        options = {};
      }

      if (typeof optionsOrCallback === 'function') {
        callback = optionsOrCallback;
        options = {};
      }

      const rootUrl = options.rootUrl || 'https://sqladmin.googleapis.com/';
      const parameters = {
        options: Object.assign(
          {
            url: (
              rootUrl +
              '/sql/v1beta4/projects/{project}/instances/{instance}/sslCerts'
            ).replace(/([^:]\/)\/+/g, '$1'),
            method: 'POST',
            apiVersion: '',
          },
          options
        ),
        params,
        requiredParams: ['project', 'instance'],
        pathParams: ['instance', 'project'],
        context: this.context,
      };
      if (callback) {
        createAPIRequest<Schema$SslCertsInsertResponse>(
          parameters,
          callback as BodyResponseCallback<unknown>
        );
      } else {
        return createAPIRequest<Schema$SslCertsInsertResponse>(parameters);
      }
    }

    /**
     * Lists all of the current SSL certificates for the instance.
     * @example
     * ```js
     * // Before running the sample:
     * // - Enable the API at:
     * //   https://console.developers.google.com/apis/api/sqladmin.googleapis.com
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
     * const sqladmin = google.sqladmin('v1beta4');
     *
     * async function main() {
     *   const auth = new google.auth.GoogleAuth({
     *     // Scopes can be specified either as an array or as a single, space-delimited string.
     *     scopes: [
     *       'https://www.googleapis.com/auth/cloud-platform',
     *       'https://www.googleapis.com/auth/sqlservice.admin',
     *     ],
     *   });
     *
     *   // Acquire an auth client, and bind it to all future calls
     *   const authClient = await auth.getClient();
     *   google.options({auth: authClient});
     *
     *   // Do the magic
     *   const res = await sql.sslCerts.list({
     *     // Cloud SQL instance ID. This does not include the project ID.
     *     instance: 'placeholder-value',
     *     // Project ID of the project that contains the instance.
     *     project: 'placeholder-value',
     *   });
     *   console.log(res.data);
     *
     *   // Example response
     *   // {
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
      params: Params$Resource$Sslcerts$List,
      options: StreamMethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Readable>>;
    list(
      params?: Params$Resource$Sslcerts$List,
      options?: MethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Schema$SslCertsListResponse>>;
    list(
      params: Params$Resource$Sslcerts$List,
      options: StreamMethodOptions | BodyResponseCallback<Readable>,
      callback: BodyResponseCallback<Readable>
    ): void;
    list(
      params: Params$Resource$Sslcerts$List,
      options:
        MethodOptions | BodyResponseCallback<Schema$SslCertsListResponse>,
      callback: BodyResponseCallback<Schema$SslCertsListResponse>
    ): void;
    list(
      params: Params$Resource$Sslcerts$List,
      callback: BodyResponseCallback<Schema$SslCertsListResponse>
    ): void;
    list(callback: BodyResponseCallback<Schema$SslCertsListResponse>): void;
    list(
      paramsOrCallback?:
        | Params$Resource$Sslcerts$List
        | BodyResponseCallback<Schema$SslCertsListResponse>
        | BodyResponseCallback<Readable>,
      optionsOrCallback?:
        | MethodOptions
        | StreamMethodOptions
        | BodyResponseCallback<Schema$SslCertsListResponse>
        | BodyResponseCallback<Readable>,
      callback?:
        | BodyResponseCallback<Schema$SslCertsListResponse>
        | BodyResponseCallback<Readable>
    ):
      | void
      | Promise<GaxiosResponseWithHTTP2<Schema$SslCertsListResponse>>
      | Promise<GaxiosResponseWithHTTP2<Readable>> {
      let params = (paramsOrCallback || {}) as Params$Resource$Sslcerts$List;
      let options = (optionsOrCallback || {}) as MethodOptions;

      if (typeof paramsOrCallback === 'function') {
        callback = paramsOrCallback;
        params = {} as Params$Resource$Sslcerts$List;
        options = {};
      }

      if (typeof optionsOrCallback === 'function') {
        callback = optionsOrCallback;
        options = {};
      }

      const rootUrl = options.rootUrl || 'https://sqladmin.googleapis.com/';
      const parameters = {
        options: Object.assign(
          {
            url: (
              rootUrl +
              '/sql/v1beta4/projects/{project}/instances/{instance}/sslCerts'
            ).replace(/([^:]\/)\/+/g, '$1'),
            method: 'GET',
            apiVersion: '',
          },
          options
        ),
        params,
        requiredParams: ['project', 'instance'],
        pathParams: ['instance', 'project'],
        context: this.context,
      };
      if (callback) {
        createAPIRequest<Schema$SslCertsListResponse>(
          parameters,
          callback as BodyResponseCallback<unknown>
        );
      } else {
        return createAPIRequest<Schema$SslCertsListResponse>(parameters);
      }
    }
  }

  export interface Params$Resource$Sslcerts$Createephemeral extends StandardParameters {
    /**
     * Cloud SQL instance ID. This does not include the project ID.
     */
    instance?: string;
    /**
     * Optional. Region of the Cloud SQL instance.
     */
    location?: string;
    /**
     * Project ID of the Cloud SQL project.
     */
    project?: string;

    /**
     * Request body metadata
     */
    requestBody?: Schema$SslCertsCreateEphemeralRequest;
  }
  export interface Params$Resource$Sslcerts$Delete extends StandardParameters {
    /**
     * Cloud SQL instance ID. This does not include the project ID.
     */
    instance?: string;
    /**
     * Project ID of the project that contains the instance.
     */
    project?: string;
    /**
     * Sha1 FingerPrint.
     */
    sha1Fingerprint?: string;
  }
  export interface Params$Resource$Sslcerts$Get extends StandardParameters {
    /**
     * Cloud SQL instance ID. This does not include the project ID.
     */
    instance?: string;
    /**
     * Project ID of the project that contains the instance.
     */
    project?: string;
    /**
     * Sha1 FingerPrint.
     */
    sha1Fingerprint?: string;
  }
  export interface Params$Resource$Sslcerts$Insert extends StandardParameters {
    /**
     * Cloud SQL instance ID. This does not include the project ID.
     */
    instance?: string;
    /**
     * Project ID of the project that contains the instance.
     */
    project?: string;

    /**
     * Request body metadata
     */
    requestBody?: Schema$SslCertsInsertRequest;
  }
  export interface Params$Resource$Sslcerts$List extends StandardParameters {
    /**
     * Cloud SQL instance ID. This does not include the project ID.
     */
    instance?: string;
    /**
     * Project ID of the project that contains the instance.
     */
    project?: string;
  }

  export class Resource$Tiers {
    context: APIRequestContext;
    constructor(context: APIRequestContext) {
      this.context = context;
    }

    /**
     * Lists all available machine types (tiers) for Cloud SQL, for example, `db-custom-1-3840`. For related information, see [Pricing](/sql/pricing).
     * @example
     * ```js
     * // Before running the sample:
     * // - Enable the API at:
     * //   https://console.developers.google.com/apis/api/sqladmin.googleapis.com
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
     * const sqladmin = google.sqladmin('v1beta4');
     *
     * async function main() {
     *   const auth = new google.auth.GoogleAuth({
     *     // Scopes can be specified either as an array or as a single, space-delimited string.
     *     scopes: [
     *       'https://www.googleapis.com/auth/cloud-platform',
     *       'https://www.googleapis.com/auth/sqlservice.admin',
     *     ],
     *   });
     *
     *   // Acquire an auth client, and bind it to all future calls
     *   const authClient = await auth.getClient();
     *   google.options({auth: authClient});
     *
     *   // Do the magic
     *   const res = await sql.tiers.list({
     *     // Project ID of the project for which to list tiers.
     *     project: 'placeholder-value',
     *   });
     *   console.log(res.data);
     *
     *   // Example response
     *   // {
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
      params: Params$Resource$Tiers$List,
      options: StreamMethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Readable>>;
    list(
      params?: Params$Resource$Tiers$List,
      options?: MethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Schema$TiersListResponse>>;
    list(
      params: Params$Resource$Tiers$List,
      options: StreamMethodOptions | BodyResponseCallback<Readable>,
      callback: BodyResponseCallback<Readable>
    ): void;
    list(
      params: Params$Resource$Tiers$List,
      options: MethodOptions | BodyResponseCallback<Schema$TiersListResponse>,
      callback: BodyResponseCallback<Schema$TiersListResponse>
    ): void;
    list(
      params: Params$Resource$Tiers$List,
      callback: BodyResponseCallback<Schema$TiersListResponse>
    ): void;
    list(callback: BodyResponseCallback<Schema$TiersListResponse>): void;
    list(
      paramsOrCallback?:
        | Params$Resource$Tiers$List
        | BodyResponseCallback<Schema$TiersListResponse>
        | BodyResponseCallback<Readable>,
      optionsOrCallback?:
        | MethodOptions
        | StreamMethodOptions
        | BodyResponseCallback<Schema$TiersListResponse>
        | BodyResponseCallback<Readable>,
      callback?:
        | BodyResponseCallback<Schema$TiersListResponse>
        | BodyResponseCallback<Readable>
    ):
      | void
      | Promise<GaxiosResponseWithHTTP2<Schema$TiersListResponse>>
      | Promise<GaxiosResponseWithHTTP2<Readable>> {
      let params = (paramsOrCallback || {}) as Params$Resource$Tiers$List;
      let options = (optionsOrCallback || {}) as MethodOptions;

      if (typeof paramsOrCallback === 'function') {
        callback = paramsOrCallback;
        params = {} as Params$Resource$Tiers$List;
        options = {};
      }

      if (typeof optionsOrCallback === 'function') {
        callback = optionsOrCallback;
        options = {};
      }

      const rootUrl = options.rootUrl || 'https://sqladmin.googleapis.com/';
      const parameters = {
        options: Object.assign(
          {
            url: (rootUrl + '/sql/v1beta4/projects/{project}/tiers').replace(
              /([^:]\/)\/+/g,
              '$1'
            ),
            method: 'GET',
            apiVersion: '',
          },
          options
        ),
        params,
        requiredParams: ['project'],
        pathParams: ['project'],
        context: this.context,
      };
      if (callback) {
        createAPIRequest<Schema$TiersListResponse>(
          parameters,
          callback as BodyResponseCallback<unknown>
        );
      } else {
        return createAPIRequest<Schema$TiersListResponse>(parameters);
      }
    }
  }

  export interface Params$Resource$Tiers$List extends StandardParameters {
    /**
     * Project ID of the project for which to list tiers.
     */
    project?: string;
  }

  export class Resource$Users {
    context: APIRequestContext;
    constructor(context: APIRequestContext) {
      this.context = context;
    }

    /**
     * Deletes a user from a Cloud SQL instance.
     * @example
     * ```js
     * // Before running the sample:
     * // - Enable the API at:
     * //   https://console.developers.google.com/apis/api/sqladmin.googleapis.com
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
     * const sqladmin = google.sqladmin('v1beta4');
     *
     * async function main() {
     *   const auth = new google.auth.GoogleAuth({
     *     // Scopes can be specified either as an array or as a single, space-delimited string.
     *     scopes: [
     *       'https://www.googleapis.com/auth/cloud-platform',
     *       'https://www.googleapis.com/auth/sqlservice.admin',
     *     ],
     *   });
     *
     *   // Acquire an auth client, and bind it to all future calls
     *   const authClient = await auth.getClient();
     *   google.options({auth: authClient});
     *
     *   // Do the magic
     *   const res = await sql.users.delete({
     *     // Host of the user in the instance.
     *     host: 'placeholder-value',
     *     // Database instance ID. This does not include the project ID.
     *     instance: 'placeholder-value',
     *     // Optional. Region of the Cloud SQL instance.
     *     location: 'placeholder-value',
     *     // Name of the user in the instance.
     *     name: 'placeholder-value',
     *     // Project ID of the project that contains the instance.
     *     project: 'placeholder-value',
     *   });
     *   console.log(res.data);
     *
     *   // Example response
     *   // {
     *   //   "acquireSsrsLeaseContext": {},
     *   //   "apiWarning": {},
     *   //   "backupContext": {},
     *   //   "endTime": "my_endTime",
     *   //   "error": {},
     *   //   "exportContext": {},
     *   //   "importContext": {},
     *   //   "insertTime": "my_insertTime",
     *   //   "kind": "my_kind",
     *   //   "name": "my_name",
     *   //   "operationType": "my_operationType",
     *   //   "preCheckMajorVersionUpgradeContext": {},
     *   //   "selfLink": "my_selfLink",
     *   //   "startTime": "my_startTime",
     *   //   "startWorkloadCaptureContext": {},
     *   //   "startWorkloadReplayContext": {},
     *   //   "status": "my_status",
     *   //   "stopWorkloadCaptureContext": {},
     *   //   "stopWorkloadReplayContext": {},
     *   //   "subOperationType": {},
     *   //   "targetId": "my_targetId",
     *   //   "targetLink": "my_targetLink",
     *   //   "targetProject": "my_targetProject",
     *   //   "user": "my_user"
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
    delete(
      params: Params$Resource$Users$Delete,
      options: StreamMethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Readable>>;
    delete(
      params?: Params$Resource$Users$Delete,
      options?: MethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Schema$Operation>>;
    delete(
      params: Params$Resource$Users$Delete,
      options: StreamMethodOptions | BodyResponseCallback<Readable>,
      callback: BodyResponseCallback<Readable>
    ): void;
    delete(
      params: Params$Resource$Users$Delete,
      options: MethodOptions | BodyResponseCallback<Schema$Operation>,
      callback: BodyResponseCallback<Schema$Operation>
    ): void;
    delete(
      params: Params$Resource$Users$Delete,
      callback: BodyResponseCallback<Schema$Operation>
    ): void;
    delete(callback: BodyResponseCallback<Schema$Operation>): void;
    delete(
      paramsOrCallback?:
        | Params$Resource$Users$Delete
        | BodyResponseCallback<Schema$Operation>
        | BodyResponseCallback<Readable>,
      optionsOrCallback?:
        | MethodOptions
        | StreamMethodOptions
        | BodyResponseCallback<Schema$Operation>
        | BodyResponseCallback<Readable>,
      callback?:
        BodyResponseCallback<Schema$Operation> | BodyResponseCallback<Readable>
    ):
      | void
      | Promise<GaxiosResponseWithHTTP2<Schema$Operation>>
      | Promise<GaxiosResponseWithHTTP2<Readable>> {
      let params = (paramsOrCallback || {}) as Params$Resource$Users$Delete;
      let options = (optionsOrCallback || {}) as MethodOptions;

      if (typeof paramsOrCallback === 'function') {
        callback = paramsOrCallback;
        params = {} as Params$Resource$Users$Delete;
        options = {};
      }

      if (typeof optionsOrCallback === 'function') {
        callback = optionsOrCallback;
        options = {};
      }

      const rootUrl = options.rootUrl || 'https://sqladmin.googleapis.com/';
      const parameters = {
        options: Object.assign(
          {
            url: (
              rootUrl +
              '/sql/v1beta4/projects/{project}/instances/{instance}/users'
            ).replace(/([^:]\/)\/+/g, '$1'),
            method: 'DELETE',
            apiVersion: '',
          },
          options
        ),
        params,
        requiredParams: ['project', 'instance'],
        pathParams: ['instance', 'project'],
        context: this.context,
      };
      if (callback) {
        createAPIRequest<Schema$Operation>(
          parameters,
          callback as BodyResponseCallback<unknown>
        );
      } else {
        return createAPIRequest<Schema$Operation>(parameters);
      }
    }

    /**
     * Retrieves a resource containing information about a user.
     * @example
     * ```js
     * // Before running the sample:
     * // - Enable the API at:
     * //   https://console.developers.google.com/apis/api/sqladmin.googleapis.com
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
     * const sqladmin = google.sqladmin('v1beta4');
     *
     * async function main() {
     *   const auth = new google.auth.GoogleAuth({
     *     // Scopes can be specified either as an array or as a single, space-delimited string.
     *     scopes: [
     *       'https://www.googleapis.com/auth/cloud-platform',
     *       'https://www.googleapis.com/auth/sqlservice.admin',
     *     ],
     *   });
     *
     *   // Acquire an auth client, and bind it to all future calls
     *   const authClient = await auth.getClient();
     *   google.options({auth: authClient});
     *
     *   // Do the magic
     *   const res = await sql.users.get({
     *     // Host of a user of the instance.
     *     host: 'placeholder-value',
     *     // Database instance ID. This does not include the project ID.
     *     instance: 'placeholder-value',
     *     // Optional. Region of the Cloud SQL instance.
     *     location: 'placeholder-value',
     *     // User of the instance.
     *     name: 'placeholder-value',
     *     // Project ID of the project that contains the instance.
     *     project: 'placeholder-value',
     *   });
     *   console.log(res.data);
     *
     *   // Example response
     *   // {
     *   //   "databaseRoles": [],
     *   //   "dualPasswordType": "my_dualPasswordType",
     *   //   "etag": "my_etag",
     *   //   "host": "my_host",
     *   //   "iamEmail": "my_iamEmail",
     *   //   "iamStatus": "my_iamStatus",
     *   //   "instance": "my_instance",
     *   //   "kind": "my_kind",
     *   //   "name": "my_name",
     *   //   "password": "my_password",
     *   //   "passwordPolicy": {},
     *   //   "project": "my_project",
     *   //   "serverRoles": [],
     *   //   "sqlserverUserDetails": {},
     *   //   "type": "my_type"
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
      params: Params$Resource$Users$Get,
      options: StreamMethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Readable>>;
    get(
      params?: Params$Resource$Users$Get,
      options?: MethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Schema$User>>;
    get(
      params: Params$Resource$Users$Get,
      options: StreamMethodOptions | BodyResponseCallback<Readable>,
      callback: BodyResponseCallback<Readable>
    ): void;
    get(
      params: Params$Resource$Users$Get,
      options: MethodOptions | BodyResponseCallback<Schema$User>,
      callback: BodyResponseCallback<Schema$User>
    ): void;
    get(
      params: Params$Resource$Users$Get,
      callback: BodyResponseCallback<Schema$User>
    ): void;
    get(callback: BodyResponseCallback<Schema$User>): void;
    get(
      paramsOrCallback?:
        | Params$Resource$Users$Get
        | BodyResponseCallback<Schema$User>
        | BodyResponseCallback<Readable>,
      optionsOrCallback?:
        | MethodOptions
        | StreamMethodOptions
        | BodyResponseCallback<Schema$User>
        | BodyResponseCallback<Readable>,
      callback?:
        BodyResponseCallback<Schema$User> | BodyResponseCallback<Readable>
    ):
      | void
      | Promise<GaxiosResponseWithHTTP2<Schema$User>>
      | Promise<GaxiosResponseWithHTTP2<Readable>> {
      let params = (paramsOrCallback || {}) as Params$Resource$Users$Get;
      let options = (optionsOrCallback || {}) as MethodOptions;

      if (typeof paramsOrCallback === 'function') {
        callback = paramsOrCallback;
        params = {} as Params$Resource$Users$Get;
        options = {};
      }

      if (typeof optionsOrCallback === 'function') {
        callback = optionsOrCallback;
        options = {};
      }

      const rootUrl = options.rootUrl || 'https://sqladmin.googleapis.com/';
      const parameters = {
        options: Object.assign(
          {
            url: (
              rootUrl +
              '/sql/v1beta4/projects/{project}/instances/{instance}/users/{name}'
            ).replace(/([^:]\/)\/+/g, '$1'),
            method: 'GET',
            apiVersion: '',
          },
          options
        ),
        params,
        requiredParams: ['project', 'instance', 'name'],
        pathParams: ['instance', 'name', 'project'],
        context: this.context,
      };
      if (callback) {
        createAPIRequest<Schema$User>(
          parameters,
          callback as BodyResponseCallback<unknown>
        );
      } else {
        return createAPIRequest<Schema$User>(parameters);
      }
    }

    /**
     * Creates a new user in a Cloud SQL instance.
     * @example
     * ```js
     * // Before running the sample:
     * // - Enable the API at:
     * //   https://console.developers.google.com/apis/api/sqladmin.googleapis.com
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
     * const sqladmin = google.sqladmin('v1beta4');
     *
     * async function main() {
     *   const auth = new google.auth.GoogleAuth({
     *     // Scopes can be specified either as an array or as a single, space-delimited string.
     *     scopes: [
     *       'https://www.googleapis.com/auth/cloud-platform',
     *       'https://www.googleapis.com/auth/sqlservice.admin',
     *     ],
     *   });
     *
     *   // Acquire an auth client, and bind it to all future calls
     *   const authClient = await auth.getClient();
     *   google.options({auth: authClient});
     *
     *   // Do the magic
     *   const res = await sql.users.insert({
     *     // Database instance ID. This does not include the project ID.
     *     instance: 'placeholder-value',
     *     // Optional. Region of the Cloud SQL instance.
     *     location: 'placeholder-value',
     *     // Project ID of the project that contains the instance.
     *     project: 'placeholder-value',
     *
     *     // Request body metadata
     *     requestBody: {
     *       // request body parameters
     *       // {
     *       //   "databaseRoles": [],
     *       //   "dualPasswordType": "my_dualPasswordType",
     *       //   "etag": "my_etag",
     *       //   "host": "my_host",
     *       //   "iamEmail": "my_iamEmail",
     *       //   "iamStatus": "my_iamStatus",
     *       //   "instance": "my_instance",
     *       //   "kind": "my_kind",
     *       //   "name": "my_name",
     *       //   "password": "my_password",
     *       //   "passwordPolicy": {},
     *       //   "project": "my_project",
     *       //   "serverRoles": [],
     *       //   "sqlserverUserDetails": {},
     *       //   "type": "my_type"
     *       // }
     *     },
     *   });
     *   console.log(res.data);
     *
     *   // Example response
     *   // {
     *   //   "acquireSsrsLeaseContext": {},
     *   //   "apiWarning": {},
     *   //   "backupContext": {},
     *   //   "endTime": "my_endTime",
     *   //   "error": {},
     *   //   "exportContext": {},
     *   //   "importContext": {},
     *   //   "insertTime": "my_insertTime",
     *   //   "kind": "my_kind",
     *   //   "name": "my_name",
     *   //   "operationType": "my_operationType",
     *   //   "preCheckMajorVersionUpgradeContext": {},
     *   //   "selfLink": "my_selfLink",
     *   //   "startTime": "my_startTime",
     *   //   "startWorkloadCaptureContext": {},
     *   //   "startWorkloadReplayContext": {},
     *   //   "status": "my_status",
     *   //   "stopWorkloadCaptureContext": {},
     *   //   "stopWorkloadReplayContext": {},
     *   //   "subOperationType": {},
     *   //   "targetId": "my_targetId",
     *   //   "targetLink": "my_targetLink",
     *   //   "targetProject": "my_targetProject",
     *   //   "user": "my_user"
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
      params: Params$Resource$Users$Insert,
      options: StreamMethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Readable>>;
    insert(
      params?: Params$Resource$Users$Insert,
      options?: MethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Schema$Operation>>;
    insert(
      params: Params$Resource$Users$Insert,
      options: StreamMethodOptions | BodyResponseCallback<Readable>,
      callback: BodyResponseCallback<Readable>
    ): void;
    insert(
      params: Params$Resource$Users$Insert,
      options: MethodOptions | BodyResponseCallback<Schema$Operation>,
      callback: BodyResponseCallback<Schema$Operation>
    ): void;
    insert(
      params: Params$Resource$Users$Insert,
      callback: BodyResponseCallback<Schema$Operation>
    ): void;
    insert(callback: BodyResponseCallback<Schema$Operation>): void;
    insert(
      paramsOrCallback?:
        | Params$Resource$Users$Insert
        | BodyResponseCallback<Schema$Operation>
        | BodyResponseCallback<Readable>,
      optionsOrCallback?:
        | MethodOptions
        | StreamMethodOptions
        | BodyResponseCallback<Schema$Operation>
        | BodyResponseCallback<Readable>,
      callback?:
        BodyResponseCallback<Schema$Operation> | BodyResponseCallback<Readable>
    ):
      | void
      | Promise<GaxiosResponseWithHTTP2<Schema$Operation>>
      | Promise<GaxiosResponseWithHTTP2<Readable>> {
      let params = (paramsOrCallback || {}) as Params$Resource$Users$Insert;
      let options = (optionsOrCallback || {}) as MethodOptions;

      if (typeof paramsOrCallback === 'function') {
        callback = paramsOrCallback;
        params = {} as Params$Resource$Users$Insert;
        options = {};
      }

      if (typeof optionsOrCallback === 'function') {
        callback = optionsOrCallback;
        options = {};
      }

      const rootUrl = options.rootUrl || 'https://sqladmin.googleapis.com/';
      const parameters = {
        options: Object.assign(
          {
            url: (
              rootUrl +
              '/sql/v1beta4/projects/{project}/instances/{instance}/users'
            ).replace(/([^:]\/)\/+/g, '$1'),
            method: 'POST',
            apiVersion: '',
          },
          options
        ),
        params,
        requiredParams: ['project', 'instance'],
        pathParams: ['instance', 'project'],
        context: this.context,
      };
      if (callback) {
        createAPIRequest<Schema$Operation>(
          parameters,
          callback as BodyResponseCallback<unknown>
        );
      } else {
        return createAPIRequest<Schema$Operation>(parameters);
      }
    }

    /**
     * Lists users in the specified Cloud SQL instance.
     * @example
     * ```js
     * // Before running the sample:
     * // - Enable the API at:
     * //   https://console.developers.google.com/apis/api/sqladmin.googleapis.com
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
     * const sqladmin = google.sqladmin('v1beta4');
     *
     * async function main() {
     *   const auth = new google.auth.GoogleAuth({
     *     // Scopes can be specified either as an array or as a single, space-delimited string.
     *     scopes: [
     *       'https://www.googleapis.com/auth/cloud-platform',
     *       'https://www.googleapis.com/auth/sqlservice.admin',
     *     ],
     *   });
     *
     *   // Acquire an auth client, and bind it to all future calls
     *   const authClient = await auth.getClient();
     *   google.options({auth: authClient});
     *
     *   // Do the magic
     *   const res = await sql.users.list({
     *     // Database instance ID. This does not include the project ID.
     *     instance: 'placeholder-value',
     *     // Optional. Region of the Cloud SQL instance.
     *     location: 'placeholder-value',
     *     // Project ID of the project that contains the instance.
     *     project: 'placeholder-value',
     *   });
     *   console.log(res.data);
     *
     *   // Example response
     *   // {
     *   //   "items": [],
     *   //   "kind": "my_kind",
     *   //   "nextPageToken": "my_nextPageToken"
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
      params: Params$Resource$Users$List,
      options: StreamMethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Readable>>;
    list(
      params?: Params$Resource$Users$List,
      options?: MethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Schema$UsersListResponse>>;
    list(
      params: Params$Resource$Users$List,
      options: StreamMethodOptions | BodyResponseCallback<Readable>,
      callback: BodyResponseCallback<Readable>
    ): void;
    list(
      params: Params$Resource$Users$List,
      options: MethodOptions | BodyResponseCallback<Schema$UsersListResponse>,
      callback: BodyResponseCallback<Schema$UsersListResponse>
    ): void;
    list(
      params: Params$Resource$Users$List,
      callback: BodyResponseCallback<Schema$UsersListResponse>
    ): void;
    list(callback: BodyResponseCallback<Schema$UsersListResponse>): void;
    list(
      paramsOrCallback?:
        | Params$Resource$Users$List
        | BodyResponseCallback<Schema$UsersListResponse>
        | BodyResponseCallback<Readable>,
      optionsOrCallback?:
        | MethodOptions
        | StreamMethodOptions
        | BodyResponseCallback<Schema$UsersListResponse>
        | BodyResponseCallback<Readable>,
      callback?:
        | BodyResponseCallback<Schema$UsersListResponse>
        | BodyResponseCallback<Readable>
    ):
      | void
      | Promise<GaxiosResponseWithHTTP2<Schema$UsersListResponse>>
      | Promise<GaxiosResponseWithHTTP2<Readable>> {
      let params = (paramsOrCallback || {}) as Params$Resource$Users$List;
      let options = (optionsOrCallback || {}) as MethodOptions;

      if (typeof paramsOrCallback === 'function') {
        callback = paramsOrCallback;
        params = {} as Params$Resource$Users$List;
        options = {};
      }

      if (typeof optionsOrCallback === 'function') {
        callback = optionsOrCallback;
        options = {};
      }

      const rootUrl = options.rootUrl || 'https://sqladmin.googleapis.com/';
      const parameters = {
        options: Object.assign(
          {
            url: (
              rootUrl +
              '/sql/v1beta4/projects/{project}/instances/{instance}/users'
            ).replace(/([^:]\/)\/+/g, '$1'),
            method: 'GET',
            apiVersion: '',
          },
          options
        ),
        params,
        requiredParams: ['project', 'instance'],
        pathParams: ['instance', 'project'],
        context: this.context,
      };
      if (callback) {
        createAPIRequest<Schema$UsersListResponse>(
          parameters,
          callback as BodyResponseCallback<unknown>
        );
      } else {
        return createAPIRequest<Schema$UsersListResponse>(parameters);
      }
    }

    /**
     * Updates an existing user in a Cloud SQL instance.
     * @example
     * ```js
     * // Before running the sample:
     * // - Enable the API at:
     * //   https://console.developers.google.com/apis/api/sqladmin.googleapis.com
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
     * const sqladmin = google.sqladmin('v1beta4');
     *
     * async function main() {
     *   const auth = new google.auth.GoogleAuth({
     *     // Scopes can be specified either as an array or as a single, space-delimited string.
     *     scopes: [
     *       'https://www.googleapis.com/auth/cloud-platform',
     *       'https://www.googleapis.com/auth/sqlservice.admin',
     *     ],
     *   });
     *
     *   // Acquire an auth client, and bind it to all future calls
     *   const authClient = await auth.getClient();
     *   google.options({auth: authClient});
     *
     *   // Do the magic
     *   const res = await sql.users.update({
     *     // Optional. List of database roles to grant to the user. body.database_roles will be ignored for update request.
     *     databaseRoles: 'placeholder-value',
     *     // Optional. Host of the user in the instance.
     *     host: 'placeholder-value',
     *     // Database instance ID. This does not include the project ID.
     *     instance: 'placeholder-value',
     *     // Optional. Region of the Cloud SQL instance.
     *     location: 'placeholder-value',
     *     // Name of the user in the instance.
     *     name: 'placeholder-value',
     *     // Project ID of the project that contains the instance.
     *     project: 'placeholder-value',
     *     // Optional. Specifies whether to revoke existing roles that are not present in the `database_roles` field. If `false` or unset, the database roles specified in `database_roles` are added to the user's existing roles.
     *     revokeExistingRoles: 'placeholder-value',
     *     // Optional. Specifies whether to revoke existing roles that are not present in the `server_roles` field. If `false` or unset, the server roles specified in `server_roles` are added to the user's existing server roles.
     *     revokeExistingServerRoles: 'placeholder-value',
     *     // Optional. The server roles to grant to the SQL Server login. Existing server roles will not be revoked if revoke_existing_roles is false. body.server_roles will be ignored for update request.
     *     serverRoles: 'placeholder-value',
     *
     *     // Request body metadata
     *     requestBody: {
     *       // request body parameters
     *       // {
     *       //   "databaseRoles": [],
     *       //   "dualPasswordType": "my_dualPasswordType",
     *       //   "etag": "my_etag",
     *       //   "host": "my_host",
     *       //   "iamEmail": "my_iamEmail",
     *       //   "iamStatus": "my_iamStatus",
     *       //   "instance": "my_instance",
     *       //   "kind": "my_kind",
     *       //   "name": "my_name",
     *       //   "password": "my_password",
     *       //   "passwordPolicy": {},
     *       //   "project": "my_project",
     *       //   "serverRoles": [],
     *       //   "sqlserverUserDetails": {},
     *       //   "type": "my_type"
     *       // }
     *     },
     *   });
     *   console.log(res.data);
     *
     *   // Example response
     *   // {
     *   //   "acquireSsrsLeaseContext": {},
     *   //   "apiWarning": {},
     *   //   "backupContext": {},
     *   //   "endTime": "my_endTime",
     *   //   "error": {},
     *   //   "exportContext": {},
     *   //   "importContext": {},
     *   //   "insertTime": "my_insertTime",
     *   //   "kind": "my_kind",
     *   //   "name": "my_name",
     *   //   "operationType": "my_operationType",
     *   //   "preCheckMajorVersionUpgradeContext": {},
     *   //   "selfLink": "my_selfLink",
     *   //   "startTime": "my_startTime",
     *   //   "startWorkloadCaptureContext": {},
     *   //   "startWorkloadReplayContext": {},
     *   //   "status": "my_status",
     *   //   "stopWorkloadCaptureContext": {},
     *   //   "stopWorkloadReplayContext": {},
     *   //   "subOperationType": {},
     *   //   "targetId": "my_targetId",
     *   //   "targetLink": "my_targetLink",
     *   //   "targetProject": "my_targetProject",
     *   //   "user": "my_user"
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
      params: Params$Resource$Users$Update,
      options: StreamMethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Readable>>;
    update(
      params?: Params$Resource$Users$Update,
      options?: MethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Schema$Operation>>;
    update(
      params: Params$Resource$Users$Update,
      options: StreamMethodOptions | BodyResponseCallback<Readable>,
      callback: BodyResponseCallback<Readable>
    ): void;
    update(
      params: Params$Resource$Users$Update,
      options: MethodOptions | BodyResponseCallback<Schema$Operation>,
      callback: BodyResponseCallback<Schema$Operation>
    ): void;
    update(
      params: Params$Resource$Users$Update,
      callback: BodyResponseCallback<Schema$Operation>
    ): void;
    update(callback: BodyResponseCallback<Schema$Operation>): void;
    update(
      paramsOrCallback?:
        | Params$Resource$Users$Update
        | BodyResponseCallback<Schema$Operation>
        | BodyResponseCallback<Readable>,
      optionsOrCallback?:
        | MethodOptions
        | StreamMethodOptions
        | BodyResponseCallback<Schema$Operation>
        | BodyResponseCallback<Readable>,
      callback?:
        BodyResponseCallback<Schema$Operation> | BodyResponseCallback<Readable>
    ):
      | void
      | Promise<GaxiosResponseWithHTTP2<Schema$Operation>>
      | Promise<GaxiosResponseWithHTTP2<Readable>> {
      let params = (paramsOrCallback || {}) as Params$Resource$Users$Update;
      let options = (optionsOrCallback || {}) as MethodOptions;

      if (typeof paramsOrCallback === 'function') {
        callback = paramsOrCallback;
        params = {} as Params$Resource$Users$Update;
        options = {};
      }

      if (typeof optionsOrCallback === 'function') {
        callback = optionsOrCallback;
        options = {};
      }

      const rootUrl = options.rootUrl || 'https://sqladmin.googleapis.com/';
      const parameters = {
        options: Object.assign(
          {
            url: (
              rootUrl +
              '/sql/v1beta4/projects/{project}/instances/{instance}/users'
            ).replace(/([^:]\/)\/+/g, '$1'),
            method: 'PUT',
            apiVersion: '',
          },
          options
        ),
        params,
        requiredParams: ['project', 'instance'],
        pathParams: ['instance', 'project'],
        context: this.context,
      };
      if (callback) {
        createAPIRequest<Schema$Operation>(
          parameters,
          callback as BodyResponseCallback<unknown>
        );
      } else {
        return createAPIRequest<Schema$Operation>(parameters);
      }
    }
  }

  export interface Params$Resource$Users$Delete extends StandardParameters {
    /**
     * Host of the user in the instance.
     */
    host?: string;
    /**
     * Database instance ID. This does not include the project ID.
     */
    instance?: string;
    /**
     * Optional. Region of the Cloud SQL instance.
     */
    location?: string;
    /**
     * Name of the user in the instance.
     */
    name?: string;
    /**
     * Project ID of the project that contains the instance.
     */
    project?: string;
  }
  export interface Params$Resource$Users$Get extends StandardParameters {
    /**
     * Host of a user of the instance.
     */
    host?: string;
    /**
     * Database instance ID. This does not include the project ID.
     */
    instance?: string;
    /**
     * Optional. Region of the Cloud SQL instance.
     */
    location?: string;
    /**
     * User of the instance.
     */
    name?: string;
    /**
     * Project ID of the project that contains the instance.
     */
    project?: string;
  }
  export interface Params$Resource$Users$Insert extends StandardParameters {
    /**
     * Database instance ID. This does not include the project ID.
     */
    instance?: string;
    /**
     * Optional. Region of the Cloud SQL instance.
     */
    location?: string;
    /**
     * Project ID of the project that contains the instance.
     */
    project?: string;

    /**
     * Request body metadata
     */
    requestBody?: Schema$User;
  }
  export interface Params$Resource$Users$List extends StandardParameters {
    /**
     * Database instance ID. This does not include the project ID.
     */
    instance?: string;
    /**
     * Optional. Region of the Cloud SQL instance.
     */
    location?: string;
    /**
     * Project ID of the project that contains the instance.
     */
    project?: string;
  }
  export interface Params$Resource$Users$Update extends StandardParameters {
    /**
     * Optional. List of database roles to grant to the user. body.database_roles will be ignored for update request.
     */
    databaseRoles?: string[];
    /**
     * Optional. Host of the user in the instance.
     */
    host?: string;
    /**
     * Database instance ID. This does not include the project ID.
     */
    instance?: string;
    /**
     * Optional. Region of the Cloud SQL instance.
     */
    location?: string;
    /**
     * Name of the user in the instance.
     */
    name?: string;
    /**
     * Project ID of the project that contains the instance.
     */
    project?: string;
    /**
     * Optional. Specifies whether to revoke existing roles that are not present in the `database_roles` field. If `false` or unset, the database roles specified in `database_roles` are added to the user's existing roles.
     */
    revokeExistingRoles?: boolean;
    /**
     * Optional. Specifies whether to revoke existing roles that are not present in the `server_roles` field. If `false` or unset, the server roles specified in `server_roles` are added to the user's existing server roles.
     */
    revokeExistingServerRoles?: boolean;
    /**
     * Optional. The server roles to grant to the SQL Server login. Existing server roles will not be revoked if revoke_existing_roles is false. body.server_roles will be ignored for update request.
     */
    serverRoles?: string[];

    /**
     * Request body metadata
     */
    requestBody?: Schema$User;
  }

  export class Resource$Workloadcaptures {
    context: APIRequestContext;
    constructor(context: APIRequestContext) {
      this.context = context;
    }

    /**
     * Lists all captured workloads associated with the instance.
     * @example
     * ```js
     * // Before running the sample:
     * // - Enable the API at:
     * //   https://console.developers.google.com/apis/api/sqladmin.googleapis.com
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
     * const sqladmin = google.sqladmin('v1beta4');
     *
     * async function main() {
     *   const auth = new google.auth.GoogleAuth({
     *     // Scopes can be specified either as an array or as a single, space-delimited string.
     *     scopes: [
     *       'https://www.googleapis.com/auth/cloud-platform',
     *       'https://www.googleapis.com/auth/sqlservice.admin',
     *     ],
     *   });
     *
     *   // Acquire an auth client, and bind it to all future calls
     *   const authClient = await auth.getClient();
     *   google.options({auth: authClient});
     *
     *   // Do the magic
     *   const res = await sql.workloadCaptures.list({
     *     // Required. Cloud SQL instance ID. This does not include the project ID.
     *     instance: 'placeholder-value',
     *     // Required. Project ID of the project that contains the instance.
     *     project: 'placeholder-value',
     *   });
     *   console.log(res.data);
     *
     *   // Example response
     *   // {
     *   //   "kind": "my_kind",
     *   //   "workloadCaptures": []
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
      params: Params$Resource$Workloadcaptures$List,
      options: StreamMethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Readable>>;
    list(
      params?: Params$Resource$Workloadcaptures$List,
      options?: MethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Schema$WorkloadCapturesListResponse>>;
    list(
      params: Params$Resource$Workloadcaptures$List,
      options: StreamMethodOptions | BodyResponseCallback<Readable>,
      callback: BodyResponseCallback<Readable>
    ): void;
    list(
      params: Params$Resource$Workloadcaptures$List,
      options:
        | MethodOptions
        | BodyResponseCallback<Schema$WorkloadCapturesListResponse>,
      callback: BodyResponseCallback<Schema$WorkloadCapturesListResponse>
    ): void;
    list(
      params: Params$Resource$Workloadcaptures$List,
      callback: BodyResponseCallback<Schema$WorkloadCapturesListResponse>
    ): void;
    list(
      callback: BodyResponseCallback<Schema$WorkloadCapturesListResponse>
    ): void;
    list(
      paramsOrCallback?:
        | Params$Resource$Workloadcaptures$List
        | BodyResponseCallback<Schema$WorkloadCapturesListResponse>
        | BodyResponseCallback<Readable>,
      optionsOrCallback?:
        | MethodOptions
        | StreamMethodOptions
        | BodyResponseCallback<Schema$WorkloadCapturesListResponse>
        | BodyResponseCallback<Readable>,
      callback?:
        | BodyResponseCallback<Schema$WorkloadCapturesListResponse>
        | BodyResponseCallback<Readable>
    ):
      | void
      | Promise<GaxiosResponseWithHTTP2<Schema$WorkloadCapturesListResponse>>
      | Promise<GaxiosResponseWithHTTP2<Readable>> {
      let params = (paramsOrCallback ||
        {}) as Params$Resource$Workloadcaptures$List;
      let options = (optionsOrCallback || {}) as MethodOptions;

      if (typeof paramsOrCallback === 'function') {
        callback = paramsOrCallback;
        params = {} as Params$Resource$Workloadcaptures$List;
        options = {};
      }

      if (typeof optionsOrCallback === 'function') {
        callback = optionsOrCallback;
        options = {};
      }

      const rootUrl = options.rootUrl || 'https://sqladmin.googleapis.com/';
      const parameters = {
        options: Object.assign(
          {
            url: (
              rootUrl +
              '/sql/v1beta4/projects/{project}/instances/{instance}/workloadCaptures'
            ).replace(/([^:]\/)\/+/g, '$1'),
            method: 'GET',
            apiVersion: '',
          },
          options
        ),
        params,
        requiredParams: ['project', 'instance'],
        pathParams: ['instance', 'project'],
        context: this.context,
      };
      if (callback) {
        createAPIRequest<Schema$WorkloadCapturesListResponse>(
          parameters,
          callback as BodyResponseCallback<unknown>
        );
      } else {
        return createAPIRequest<Schema$WorkloadCapturesListResponse>(
          parameters
        );
      }
    }

    /**
     * Starts capturing the SQL queries, transactions, and other operations executed on the primary instance. This traffic is securely stored and forms a "captured workload". This workload can be replayed later on a different instance to safely test performance impacts, database upgrades, configuration changes etc. before applying them to production.
     * @example
     * ```js
     * // Before running the sample:
     * // - Enable the API at:
     * //   https://console.developers.google.com/apis/api/sqladmin.googleapis.com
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
     * const sqladmin = google.sqladmin('v1beta4');
     *
     * async function main() {
     *   const auth = new google.auth.GoogleAuth({
     *     // Scopes can be specified either as an array or as a single, space-delimited string.
     *     scopes: [
     *       'https://www.googleapis.com/auth/cloud-platform',
     *       'https://www.googleapis.com/auth/sqlservice.admin',
     *     ],
     *   });
     *
     *   // Acquire an auth client, and bind it to all future calls
     *   const authClient = await auth.getClient();
     *   google.options({auth: authClient});
     *
     *   // Do the magic
     *   const res = await sql.workloadCaptures.start({
     *     // Required. Cloud SQL instance ID. This does not include the project ID.
     *     instance: 'placeholder-value',
     *     // Required. Project ID of the project that contains the instance.
     *     project: 'placeholder-value',
     *
     *     // Request body metadata
     *     requestBody: {
     *       // request body parameters
     *       // {
     *       //   "startWorkloadCaptureContext": {}
     *       // }
     *     },
     *   });
     *   console.log(res.data);
     *
     *   // Example response
     *   // {
     *   //   "acquireSsrsLeaseContext": {},
     *   //   "apiWarning": {},
     *   //   "backupContext": {},
     *   //   "endTime": "my_endTime",
     *   //   "error": {},
     *   //   "exportContext": {},
     *   //   "importContext": {},
     *   //   "insertTime": "my_insertTime",
     *   //   "kind": "my_kind",
     *   //   "name": "my_name",
     *   //   "operationType": "my_operationType",
     *   //   "preCheckMajorVersionUpgradeContext": {},
     *   //   "selfLink": "my_selfLink",
     *   //   "startTime": "my_startTime",
     *   //   "startWorkloadCaptureContext": {},
     *   //   "startWorkloadReplayContext": {},
     *   //   "status": "my_status",
     *   //   "stopWorkloadCaptureContext": {},
     *   //   "stopWorkloadReplayContext": {},
     *   //   "subOperationType": {},
     *   //   "targetId": "my_targetId",
     *   //   "targetLink": "my_targetLink",
     *   //   "targetProject": "my_targetProject",
     *   //   "user": "my_user"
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
    start(
      params: Params$Resource$Workloadcaptures$Start,
      options: StreamMethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Readable>>;
    start(
      params?: Params$Resource$Workloadcaptures$Start,
      options?: MethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Schema$Operation>>;
    start(
      params: Params$Resource$Workloadcaptures$Start,
      options: StreamMethodOptions | BodyResponseCallback<Readable>,
      callback: BodyResponseCallback<Readable>
    ): void;
    start(
      params: Params$Resource$Workloadcaptures$Start,
      options: MethodOptions | BodyResponseCallback<Schema$Operation>,
      callback: BodyResponseCallback<Schema$Operation>
    ): void;
    start(
      params: Params$Resource$Workloadcaptures$Start,
      callback: BodyResponseCallback<Schema$Operation>
    ): void;
    start(callback: BodyResponseCallback<Schema$Operation>): void;
    start(
      paramsOrCallback?:
        | Params$Resource$Workloadcaptures$Start
        | BodyResponseCallback<Schema$Operation>
        | BodyResponseCallback<Readable>,
      optionsOrCallback?:
        | MethodOptions
        | StreamMethodOptions
        | BodyResponseCallback<Schema$Operation>
        | BodyResponseCallback<Readable>,
      callback?:
        BodyResponseCallback<Schema$Operation> | BodyResponseCallback<Readable>
    ):
      | void
      | Promise<GaxiosResponseWithHTTP2<Schema$Operation>>
      | Promise<GaxiosResponseWithHTTP2<Readable>> {
      let params = (paramsOrCallback ||
        {}) as Params$Resource$Workloadcaptures$Start;
      let options = (optionsOrCallback || {}) as MethodOptions;

      if (typeof paramsOrCallback === 'function') {
        callback = paramsOrCallback;
        params = {} as Params$Resource$Workloadcaptures$Start;
        options = {};
      }

      if (typeof optionsOrCallback === 'function') {
        callback = optionsOrCallback;
        options = {};
      }

      const rootUrl = options.rootUrl || 'https://sqladmin.googleapis.com/';
      const parameters = {
        options: Object.assign(
          {
            url: (
              rootUrl +
              '/sql/v1beta4/projects/{project}/instances/{instance}/workloadCaptures:start'
            ).replace(/([^:]\/)\/+/g, '$1'),
            method: 'POST',
            apiVersion: '',
          },
          options
        ),
        params,
        requiredParams: ['project', 'instance'],
        pathParams: ['instance', 'project'],
        context: this.context,
      };
      if (callback) {
        createAPIRequest<Schema$Operation>(
          parameters,
          callback as BodyResponseCallback<unknown>
        );
      } else {
        return createAPIRequest<Schema$Operation>(parameters);
      }
    }

    /**
     * Starts executing a captured workload on a separate Cloud SQL instance provisioned for workload replay. This target instance simulates the production environment without affecting the primary instance.
     * @example
     * ```js
     * // Before running the sample:
     * // - Enable the API at:
     * //   https://console.developers.google.com/apis/api/sqladmin.googleapis.com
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
     * const sqladmin = google.sqladmin('v1beta4');
     *
     * async function main() {
     *   const auth = new google.auth.GoogleAuth({
     *     // Scopes can be specified either as an array or as a single, space-delimited string.
     *     scopes: [
     *       'https://www.googleapis.com/auth/cloud-platform',
     *       'https://www.googleapis.com/auth/sqlservice.admin',
     *     ],
     *   });
     *
     *   // Acquire an auth client, and bind it to all future calls
     *   const authClient = await auth.getClient();
     *   google.options({auth: authClient});
     *
     *   // Do the magic
     *   const res = await sql.workloadCaptures.startReplay({
     *     // Required. Cloud SQL instance ID. This does not include the project ID.
     *     instance: 'placeholder-value',
     *     // Required. Project ID of the project that contains the instance.
     *     project: 'placeholder-value',
     *     // Required. The ID of the workload to replay.
     *     workloadId: 'placeholder-value',
     *
     *     // Request body metadata
     *     requestBody: {
     *       // request body parameters
     *       // {
     *       //   "startWorkloadReplayContext": {}
     *       // }
     *     },
     *   });
     *   console.log(res.data);
     *
     *   // Example response
     *   // {
     *   //   "acquireSsrsLeaseContext": {},
     *   //   "apiWarning": {},
     *   //   "backupContext": {},
     *   //   "endTime": "my_endTime",
     *   //   "error": {},
     *   //   "exportContext": {},
     *   //   "importContext": {},
     *   //   "insertTime": "my_insertTime",
     *   //   "kind": "my_kind",
     *   //   "name": "my_name",
     *   //   "operationType": "my_operationType",
     *   //   "preCheckMajorVersionUpgradeContext": {},
     *   //   "selfLink": "my_selfLink",
     *   //   "startTime": "my_startTime",
     *   //   "startWorkloadCaptureContext": {},
     *   //   "startWorkloadReplayContext": {},
     *   //   "status": "my_status",
     *   //   "stopWorkloadCaptureContext": {},
     *   //   "stopWorkloadReplayContext": {},
     *   //   "subOperationType": {},
     *   //   "targetId": "my_targetId",
     *   //   "targetLink": "my_targetLink",
     *   //   "targetProject": "my_targetProject",
     *   //   "user": "my_user"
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
    startReplay(
      params: Params$Resource$Workloadcaptures$Startreplay,
      options: StreamMethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Readable>>;
    startReplay(
      params?: Params$Resource$Workloadcaptures$Startreplay,
      options?: MethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Schema$Operation>>;
    startReplay(
      params: Params$Resource$Workloadcaptures$Startreplay,
      options: StreamMethodOptions | BodyResponseCallback<Readable>,
      callback: BodyResponseCallback<Readable>
    ): void;
    startReplay(
      params: Params$Resource$Workloadcaptures$Startreplay,
      options: MethodOptions | BodyResponseCallback<Schema$Operation>,
      callback: BodyResponseCallback<Schema$Operation>
    ): void;
    startReplay(
      params: Params$Resource$Workloadcaptures$Startreplay,
      callback: BodyResponseCallback<Schema$Operation>
    ): void;
    startReplay(callback: BodyResponseCallback<Schema$Operation>): void;
    startReplay(
      paramsOrCallback?:
        | Params$Resource$Workloadcaptures$Startreplay
        | BodyResponseCallback<Schema$Operation>
        | BodyResponseCallback<Readable>,
      optionsOrCallback?:
        | MethodOptions
        | StreamMethodOptions
        | BodyResponseCallback<Schema$Operation>
        | BodyResponseCallback<Readable>,
      callback?:
        BodyResponseCallback<Schema$Operation> | BodyResponseCallback<Readable>
    ):
      | void
      | Promise<GaxiosResponseWithHTTP2<Schema$Operation>>
      | Promise<GaxiosResponseWithHTTP2<Readable>> {
      let params = (paramsOrCallback ||
        {}) as Params$Resource$Workloadcaptures$Startreplay;
      let options = (optionsOrCallback || {}) as MethodOptions;

      if (typeof paramsOrCallback === 'function') {
        callback = paramsOrCallback;
        params = {} as Params$Resource$Workloadcaptures$Startreplay;
        options = {};
      }

      if (typeof optionsOrCallback === 'function') {
        callback = optionsOrCallback;
        options = {};
      }

      const rootUrl = options.rootUrl || 'https://sqladmin.googleapis.com/';
      const parameters = {
        options: Object.assign(
          {
            url: (
              rootUrl +
              '/sql/v1beta4/projects/{project}/instances/{instance}/workloadCaptures/{workloadId}:startReplay'
            ).replace(/([^:]\/)\/+/g, '$1'),
            method: 'POST',
            apiVersion: '',
          },
          options
        ),
        params,
        requiredParams: ['project', 'instance', 'workloadId'],
        pathParams: ['instance', 'project', 'workloadId'],
        context: this.context,
      };
      if (callback) {
        createAPIRequest<Schema$Operation>(
          parameters,
          callback as BodyResponseCallback<unknown>
        );
      } else {
        return createAPIRequest<Schema$Operation>(parameters);
      }
    }

    /**
     * Stops capturing the query traffic and related operations executed on the primary instance.
     * @example
     * ```js
     * // Before running the sample:
     * // - Enable the API at:
     * //   https://console.developers.google.com/apis/api/sqladmin.googleapis.com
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
     * const sqladmin = google.sqladmin('v1beta4');
     *
     * async function main() {
     *   const auth = new google.auth.GoogleAuth({
     *     // Scopes can be specified either as an array or as a single, space-delimited string.
     *     scopes: [
     *       'https://www.googleapis.com/auth/cloud-platform',
     *       'https://www.googleapis.com/auth/sqlservice.admin',
     *     ],
     *   });
     *
     *   // Acquire an auth client, and bind it to all future calls
     *   const authClient = await auth.getClient();
     *   google.options({auth: authClient});
     *
     *   // Do the magic
     *   const res = await sql.workloadCaptures.stop({
     *     // Required. Cloud SQL instance ID. This does not include the project ID.
     *     instance: 'placeholder-value',
     *     // Required. Project ID of the project that contains the instance.
     *     project: 'placeholder-value',
     *
     *     // Request body metadata
     *     requestBody: {
     *       // request body parameters
     *       // {
     *       //   "stopWorkloadCaptureContext": {}
     *       // }
     *     },
     *   });
     *   console.log(res.data);
     *
     *   // Example response
     *   // {
     *   //   "acquireSsrsLeaseContext": {},
     *   //   "apiWarning": {},
     *   //   "backupContext": {},
     *   //   "endTime": "my_endTime",
     *   //   "error": {},
     *   //   "exportContext": {},
     *   //   "importContext": {},
     *   //   "insertTime": "my_insertTime",
     *   //   "kind": "my_kind",
     *   //   "name": "my_name",
     *   //   "operationType": "my_operationType",
     *   //   "preCheckMajorVersionUpgradeContext": {},
     *   //   "selfLink": "my_selfLink",
     *   //   "startTime": "my_startTime",
     *   //   "startWorkloadCaptureContext": {},
     *   //   "startWorkloadReplayContext": {},
     *   //   "status": "my_status",
     *   //   "stopWorkloadCaptureContext": {},
     *   //   "stopWorkloadReplayContext": {},
     *   //   "subOperationType": {},
     *   //   "targetId": "my_targetId",
     *   //   "targetLink": "my_targetLink",
     *   //   "targetProject": "my_targetProject",
     *   //   "user": "my_user"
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
    stop(
      params: Params$Resource$Workloadcaptures$Stop,
      options: StreamMethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Readable>>;
    stop(
      params?: Params$Resource$Workloadcaptures$Stop,
      options?: MethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Schema$Operation>>;
    stop(
      params: Params$Resource$Workloadcaptures$Stop,
      options: StreamMethodOptions | BodyResponseCallback<Readable>,
      callback: BodyResponseCallback<Readable>
    ): void;
    stop(
      params: Params$Resource$Workloadcaptures$Stop,
      options: MethodOptions | BodyResponseCallback<Schema$Operation>,
      callback: BodyResponseCallback<Schema$Operation>
    ): void;
    stop(
      params: Params$Resource$Workloadcaptures$Stop,
      callback: BodyResponseCallback<Schema$Operation>
    ): void;
    stop(callback: BodyResponseCallback<Schema$Operation>): void;
    stop(
      paramsOrCallback?:
        | Params$Resource$Workloadcaptures$Stop
        | BodyResponseCallback<Schema$Operation>
        | BodyResponseCallback<Readable>,
      optionsOrCallback?:
        | MethodOptions
        | StreamMethodOptions
        | BodyResponseCallback<Schema$Operation>
        | BodyResponseCallback<Readable>,
      callback?:
        BodyResponseCallback<Schema$Operation> | BodyResponseCallback<Readable>
    ):
      | void
      | Promise<GaxiosResponseWithHTTP2<Schema$Operation>>
      | Promise<GaxiosResponseWithHTTP2<Readable>> {
      let params = (paramsOrCallback ||
        {}) as Params$Resource$Workloadcaptures$Stop;
      let options = (optionsOrCallback || {}) as MethodOptions;

      if (typeof paramsOrCallback === 'function') {
        callback = paramsOrCallback;
        params = {} as Params$Resource$Workloadcaptures$Stop;
        options = {};
      }

      if (typeof optionsOrCallback === 'function') {
        callback = optionsOrCallback;
        options = {};
      }

      const rootUrl = options.rootUrl || 'https://sqladmin.googleapis.com/';
      const parameters = {
        options: Object.assign(
          {
            url: (
              rootUrl +
              '/sql/v1beta4/projects/{project}/instances/{instance}/workloadCaptures:stop'
            ).replace(/([^:]\/)\/+/g, '$1'),
            method: 'POST',
            apiVersion: '',
          },
          options
        ),
        params,
        requiredParams: ['project', 'instance'],
        pathParams: ['instance', 'project'],
        context: this.context,
      };
      if (callback) {
        createAPIRequest<Schema$Operation>(
          parameters,
          callback as BodyResponseCallback<unknown>
        );
      } else {
        return createAPIRequest<Schema$Operation>(parameters);
      }
    }

    /**
     * Stops an active workload replay on the target Cloud SQL replay instance.
     * @example
     * ```js
     * // Before running the sample:
     * // - Enable the API at:
     * //   https://console.developers.google.com/apis/api/sqladmin.googleapis.com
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
     * const sqladmin = google.sqladmin('v1beta4');
     *
     * async function main() {
     *   const auth = new google.auth.GoogleAuth({
     *     // Scopes can be specified either as an array or as a single, space-delimited string.
     *     scopes: [
     *       'https://www.googleapis.com/auth/cloud-platform',
     *       'https://www.googleapis.com/auth/sqlservice.admin',
     *     ],
     *   });
     *
     *   // Acquire an auth client, and bind it to all future calls
     *   const authClient = await auth.getClient();
     *   google.options({auth: authClient});
     *
     *   // Do the magic
     *   const res = await sql.workloadCaptures.stopReplay({
     *     // Required. Cloud SQL instance ID of the target replay instance. This does not include the project ID.
     *     instance: 'placeholder-value',
     *     // Required. Project ID of the project that contains the target replay instance.
     *     project: 'placeholder-value',
     *
     *     // Request body metadata
     *     requestBody: {
     *       // request body parameters
     *       // {
     *       //   "stopWorkloadReplayContext": {}
     *       // }
     *     },
     *   });
     *   console.log(res.data);
     *
     *   // Example response
     *   // {
     *   //   "acquireSsrsLeaseContext": {},
     *   //   "apiWarning": {},
     *   //   "backupContext": {},
     *   //   "endTime": "my_endTime",
     *   //   "error": {},
     *   //   "exportContext": {},
     *   //   "importContext": {},
     *   //   "insertTime": "my_insertTime",
     *   //   "kind": "my_kind",
     *   //   "name": "my_name",
     *   //   "operationType": "my_operationType",
     *   //   "preCheckMajorVersionUpgradeContext": {},
     *   //   "selfLink": "my_selfLink",
     *   //   "startTime": "my_startTime",
     *   //   "startWorkloadCaptureContext": {},
     *   //   "startWorkloadReplayContext": {},
     *   //   "status": "my_status",
     *   //   "stopWorkloadCaptureContext": {},
     *   //   "stopWorkloadReplayContext": {},
     *   //   "subOperationType": {},
     *   //   "targetId": "my_targetId",
     *   //   "targetLink": "my_targetLink",
     *   //   "targetProject": "my_targetProject",
     *   //   "user": "my_user"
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
    stopReplay(
      params: Params$Resource$Workloadcaptures$Stopreplay,
      options: StreamMethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Readable>>;
    stopReplay(
      params?: Params$Resource$Workloadcaptures$Stopreplay,
      options?: MethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Schema$Operation>>;
    stopReplay(
      params: Params$Resource$Workloadcaptures$Stopreplay,
      options: StreamMethodOptions | BodyResponseCallback<Readable>,
      callback: BodyResponseCallback<Readable>
    ): void;
    stopReplay(
      params: Params$Resource$Workloadcaptures$Stopreplay,
      options: MethodOptions | BodyResponseCallback<Schema$Operation>,
      callback: BodyResponseCallback<Schema$Operation>
    ): void;
    stopReplay(
      params: Params$Resource$Workloadcaptures$Stopreplay,
      callback: BodyResponseCallback<Schema$Operation>
    ): void;
    stopReplay(callback: BodyResponseCallback<Schema$Operation>): void;
    stopReplay(
      paramsOrCallback?:
        | Params$Resource$Workloadcaptures$Stopreplay
        | BodyResponseCallback<Schema$Operation>
        | BodyResponseCallback<Readable>,
      optionsOrCallback?:
        | MethodOptions
        | StreamMethodOptions
        | BodyResponseCallback<Schema$Operation>
        | BodyResponseCallback<Readable>,
      callback?:
        BodyResponseCallback<Schema$Operation> | BodyResponseCallback<Readable>
    ):
      | void
      | Promise<GaxiosResponseWithHTTP2<Schema$Operation>>
      | Promise<GaxiosResponseWithHTTP2<Readable>> {
      let params = (paramsOrCallback ||
        {}) as Params$Resource$Workloadcaptures$Stopreplay;
      let options = (optionsOrCallback || {}) as MethodOptions;

      if (typeof paramsOrCallback === 'function') {
        callback = paramsOrCallback;
        params = {} as Params$Resource$Workloadcaptures$Stopreplay;
        options = {};
      }

      if (typeof optionsOrCallback === 'function') {
        callback = optionsOrCallback;
        options = {};
      }

      const rootUrl = options.rootUrl || 'https://sqladmin.googleapis.com/';
      const parameters = {
        options: Object.assign(
          {
            url: (
              rootUrl +
              '/sql/v1beta4/projects/{project}/instances/{instance}/workloadCaptures:stopReplay'
            ).replace(/([^:]\/)\/+/g, '$1'),
            method: 'POST',
            apiVersion: '',
          },
          options
        ),
        params,
        requiredParams: ['project', 'instance'],
        pathParams: ['instance', 'project'],
        context: this.context,
      };
      if (callback) {
        createAPIRequest<Schema$Operation>(
          parameters,
          callback as BodyResponseCallback<unknown>
        );
      } else {
        return createAPIRequest<Schema$Operation>(parameters);
      }
    }
  }

  export interface Params$Resource$Workloadcaptures$List extends StandardParameters {
    /**
     * Required. Cloud SQL instance ID. This does not include the project ID.
     */
    instance?: string;
    /**
     * Required. Project ID of the project that contains the instance.
     */
    project?: string;
  }
  export interface Params$Resource$Workloadcaptures$Start extends StandardParameters {
    /**
     * Required. Cloud SQL instance ID. This does not include the project ID.
     */
    instance?: string;
    /**
     * Required. Project ID of the project that contains the instance.
     */
    project?: string;

    /**
     * Request body metadata
     */
    requestBody?: Schema$WorkloadCapturesStartRequest;
  }
  export interface Params$Resource$Workloadcaptures$Startreplay extends StandardParameters {
    /**
     * Required. Cloud SQL instance ID. This does not include the project ID.
     */
    instance?: string;
    /**
     * Required. Project ID of the project that contains the instance.
     */
    project?: string;
    /**
     * Required. The ID of the workload to replay.
     */
    workloadId?: string;

    /**
     * Request body metadata
     */
    requestBody?: Schema$WorkloadCapturesStartReplayRequest;
  }
  export interface Params$Resource$Workloadcaptures$Stop extends StandardParameters {
    /**
     * Required. Cloud SQL instance ID. This does not include the project ID.
     */
    instance?: string;
    /**
     * Required. Project ID of the project that contains the instance.
     */
    project?: string;

    /**
     * Request body metadata
     */
    requestBody?: Schema$WorkloadCapturesStopRequest;
  }
  export interface Params$Resource$Workloadcaptures$Stopreplay extends StandardParameters {
    /**
     * Required. Cloud SQL instance ID of the target replay instance. This does not include the project ID.
     */
    instance?: string;
    /**
     * Required. Project ID of the project that contains the target replay instance.
     */
    project?: string;

    /**
     * Request body metadata
     */
    requestBody?: Schema$WorkloadCapturesStopReplayRequest;
  }
}
