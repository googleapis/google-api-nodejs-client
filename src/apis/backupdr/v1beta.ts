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

export namespace backupdr_v1beta {
  export interface Options extends GlobalOptions {
    version: 'v1beta';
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
   * Backup and DR Service API
   *
   *
   *
   * @example
   * ```js
   * const {google} = require('googleapis');
   * const backupdr = google.backupdr('v1beta');
   * ```
   */
  export class Backupdr {
    context: APIRequestContext;
    folders: Resource$Folders;
    organizations: Resource$Organizations;
    projects: Resource$Projects;

    constructor(options: GlobalOptions, google?: GoogleConfigurable) {
      this.context = {
        _options: options || {},
        google,
      };

      this.folders = new Resource$Folders(this.context);
      this.organizations = new Resource$Organizations(this.context);
      this.projects = new Resource$Projects(this.context);
    }
  }

  /**
   * request message for AbandonBackup.
   */
  export interface Schema$AbandonBackupRequest {
    /**
     * Optional. An optional request ID to identify requests. Specify a unique request ID so that if you must retry your request, the server will know to ignore the request if it has already been completed. The server will guarantee that for at least 60 minutes since the first request. For example, consider a situation where you make an initial request and the request times out. If you make the request again with the same request ID, the server can check if original operation with the same request ID was received, and if so, will ignore the second request. This prevents clients from accidentally creating duplicate commitments. The request ID must be a valid UUID with the exception that zero UUID is not supported (00000000-0000-0000-0000-000000000000).
     */
    requestId?: string | null;
  }
  /**
   * A specification of the type and number of accelerator cards attached to the instance.
   */
  export interface Schema$AcceleratorConfig {
    /**
     * Optional. The number of the guest accelerator cards exposed to this instance.
     */
    acceleratorCount?: number | null;
    /**
     * Optional. Full or partial URL of the accelerator type resource to attach to this instance.
     */
    acceleratorType?: string | null;
  }
  /**
   * An access configuration attached to an instance's network interface. Only one access config per instance is supported.
   */
  export interface Schema$AccessConfig {
    /**
     * Optional. The external IPv6 address of this access configuration.
     */
    externalIpv6?: string | null;
    /**
     * Optional. The prefix length of the external IPv6 range.
     */
    externalIpv6PrefixLength?: number | null;
    /**
     * Optional. The name of this access configuration.
     */
    name?: string | null;
    /**
     * Optional. The external IP address of this access configuration.
     */
    natIP?: string | null;
    /**
     * Optional. This signifies the networking tier used for configuring this access
     */
    networkTier?: string | null;
    /**
     * Optional. The DNS domain name for the public PTR record.
     */
    publicPtrDomainName?: string | null;
    /**
     * Optional. Specifies whether a public DNS 'PTR' record should be created to map the external IP address of the instance to a DNS domain name.
     */
    setPublicPtr?: boolean | null;
    /**
     * Optional. In accessConfigs (IPv4), the default and only option is ONE_TO_ONE_NAT. In ipv6AccessConfigs, the default and only option is DIRECT_IPV6.
     */
    type?: string | null;
  }
  /**
   * Specifies options for controlling advanced machine features.
   */
  export interface Schema$AdvancedMachineFeatures {
    /**
     * Optional. Whether to enable nested virtualization or not (default is false).
     */
    enableNestedVirtualization?: boolean | null;
    /**
     * Optional. Whether to enable UEFI networking for instance creation.
     */
    enableUefiNetworking?: boolean | null;
    /**
     * Optional. The number of threads per physical core. To disable simultaneous multithreading (SMT) set this to 1. If unset, the maximum number of threads supported per core by the underlying processor is assumed.
     */
    threadsPerCore?: number | null;
    /**
     * Optional. The number of physical cores to expose to an instance. Multiply by the number of threads per core to compute the total number of virtual CPUs to expose to the instance. If unset, the number of cores is inferred from the instance's nominal CPU count and the underlying platform's SMT width.
     */
    visibleCoreCount?: number | null;
  }
  /**
   * An alias IP range attached to an instance's network interface.
   */
  export interface Schema$AliasIpRange {
    /**
     * Optional. The IP alias ranges to allocate for this interface.
     */
    ipCidrRange?: string | null;
    /**
     * Optional. The name of a subnetwork secondary IP range from which to allocate an IP alias range. If not specified, the primary range of the subnetwork is used.
     */
    subnetworkRangeName?: string | null;
  }
  /**
   * Specifies the reservations that this instance can consume from.
   */
  export interface Schema$AllocationAffinity {
    /**
     * Optional. Specifies the type of reservation from which this instance can consume
     */
    consumeReservationType?: string | null;
    /**
     * Optional. Corresponds to the label key of a reservation resource.
     */
    key?: string | null;
    /**
     * Optional. Corresponds to the label values of a reservation resource.
     */
    values?: string[] | null;
  }
  /**
   * Properties for an AlloyDB cluster backup plan association.
   */
  export interface Schema$AlloyDBClusterBackupPlanAssociationProperties {
    /**
     * Output only. The cluster UID of the AlloyDB cluster.
     */
    clusterUid?: string | null;
  }
  /**
   * AlloyDbClusterBackupProperties represents AlloyDB cluster backup properties. .
   */
  export interface Schema$AlloyDbClusterBackupProperties {
    /**
     * Output only. The chain id of this backup. Backups belonging to the same chain are sharing the same chain id. This property is calculated and maintained by BackupDR.
     */
    chainId?: string | null;
    /**
     * Output only. The PostgreSQL major version of the AlloyDB cluster when the backup was taken.
     */
    databaseVersion?: string | null;
    /**
     * An optional text description for the backup.
     */
    description?: string | null;
    /**
     * Output only. Storage usage of this particular backup
     */
    storedBytes?: string | null;
  }
  /**
   * AlloyDBClusterDataSourceProperties represents the properties of a AlloyDB cluster resource that are stored in the DataSource. .
   */
  export interface Schema$AlloyDBClusterDataSourceProperties {
    /**
     * Output only. The cluster UID of the AlloyDB cluster backed up by the datasource.
     */
    clusterUid?: string | null;
    /**
     * Output only. Name of the AlloyDB cluster backed up by the datasource.
     */
    name?: string | null;
    /**
     * Output only. Point in time recovery windows. The order is guaranteed to be ascending by start time.
     */
    pitrWindows?: Schema$AlloyDbPitrWindow[];
  }
  /**
   * AlloyDBClusterDataSourceReferenceProperties represents the properties of an AlloyDB cluster that are stored in the DataSourceReference.
   */
  export interface Schema$AlloyDBClusterDataSourceReferenceProperties {
    /**
     * Output only. Name of the AlloyDB cluster backed up by the datasource. Format: projects/{project\}/locations/{location\}/clusters/{cluster\}
     */
    name?: string | null;
  }
  /**
   * Point in time recovery window for an AlloyDB cluster.
   */
  export interface Schema$AlloyDbPitrWindow {
    /**
     * Output only. The end time of the PITR window. It is not set if the corresponding Backup Plan Association is active.
     */
    endTime?: string | null;
    /**
     * Output only. Log retention days for the PITR window.
     */
    logRetentionDays?: string | null;
    /**
     * Output only. The start time of the PITR window.
     */
    startTime?: string | null;
  }
  /**
   * AppliedAutoProtectionPolicy is a read-only view of AutoProtectionPolicy and AutoProtectionPolicyBinding resources that apply to a given workload project.
   */
  export interface Schema$AppliedAutoProtectionPolicy {
    /**
     * Output only. The set of backup plan configurations, mirroring the backup_plan_details from the source AutoProtectionPolicy. Each element specifies a backup plan for a given resource type.
     */
    backupPlanDetails?: Schema$BackupPlanDetail[];
    /**
     * Output only. The summary of the last policy application when the job has run.
     */
    bindingEvaluationSummary?: Schema$BindingEvaluationSummary;
    /**
     * Output only. Timestamp indicating when the binding was last created.
     */
    createTime?: string | null;
    /**
     * Output only. The criteria resources must meet for this rule to apply. From AutoProtectionPolicy.criteria.
     */
    criteria?: Schema$Criteria;
    /**
     * Identifier. Canonical resource name. Format: projects/{workload-project-number\}/locations/{location\}/appliedAutoProtectionPolicies/{id\}.
     */
    name?: string | null;
    /**
     * Output only. The full resource name of the AutoProtectionPolicyBinding that applies the source policy to a scope including this workload project. e.g., projects/{admin-project\}/locations/{location\}/autoProtectionPolicies/{policy_id\}/autoProtectionPolicyBindings/{binding_id\}.
     */
    sourceBinding?: string | null;
    /**
     * Output only. The status of the applied auto protection policy.
     */
    status?: string | null;
    /**
     * Output only. Timestamp indicating when the binding was last modified.
     */
    updateTime?: string | null;
  }
  /**
   * An instance-attached disk resource.
   */
  export interface Schema$AttachedDisk {
    /**
     * Optional. Specifies whether the disk will be auto-deleted when the instance is deleted (but not when the disk is detached from the instance).
     */
    autoDelete?: boolean | null;
    /**
     * Optional. Indicates that this is a boot disk. The virtual machine will use the first partition of the disk for its root filesystem.
     */
    boot?: boolean | null;
    /**
     * Optional. This is used as an identifier for the disks. This is the unique name has to provided to modify disk parameters like disk_name and replica_zones (in case of RePDs)
     */
    deviceName?: string | null;
    /**
     * Optional. Encrypts or decrypts a disk using a customer-supplied encryption key.
     */
    diskEncryptionKey?: Schema$CustomerEncryptionKey;
    /**
     * Optional. Specifies the disk interface to use for attaching this disk.
     */
    diskInterface?: string | null;
    /**
     * Optional. The size of the disk in GB.
     */
    diskSizeGb?: string | null;
    /**
     * Optional. Output only. The URI of the disk type resource. For example: projects/project/zones/zone/diskTypes/pd-standard or pd-ssd
     */
    diskType?: string | null;
    /**
     * Specifies the type of the disk.
     */
    diskTypeDeprecated?: string | null;
    /**
     * Optional. A list of features to enable on the guest operating system. Applicable only for bootable images.
     */
    guestOsFeature?: Schema$GuestOsFeature[];
    /**
     * Optional. A zero-based index to this disk, where 0 is reserved for the boot disk.
     */
    index?: string | null;
    /**
     * Optional. Specifies the parameters to initialize this disk.
     */
    initializeParams?: Schema$InitializeParams;
    /**
     * Optional. Type of the resource.
     */
    kind?: string | null;
    /**
     * Optional. Any valid publicly visible licenses.
     */
    license?: string[] | null;
    /**
     * Optional. The mode in which to attach this disk.
     */
    mode?: string | null;
    /**
     * Optional. Output only. The state of the disk.
     */
    savedState?: string | null;
    /**
     * Optional. Specifies a valid partial or full URL to an existing Persistent Disk resource.
     */
    source?: string | null;
    /**
     * Optional. Specifies the type of the disk.
     */
    type?: string | null;
  }
  /**
   * Specifies the audit configuration for a service. The configuration determines which permission types are logged, and what identities, if any, are exempted from logging. An AuditConfig must have one or more AuditLogConfigs. If there are AuditConfigs for both `allServices` and a specific service, the union of the two AuditConfigs is used for that service: the log_types specified in each AuditConfig are enabled, and the exempted_members in each AuditLogConfig are exempted. Example Policy with multiple AuditConfigs: { "audit_configs": [ { "service": "allServices", "audit_log_configs": [ { "log_type": "DATA_READ", "exempted_members": [ "user:jose@example.com" ] \}, { "log_type": "DATA_WRITE" \}, { "log_type": "ADMIN_READ" \} ] \}, { "service": "sampleservice.googleapis.com", "audit_log_configs": [ { "log_type": "DATA_READ" \}, { "log_type": "DATA_WRITE", "exempted_members": [ "user:aliya@example.com" ] \} ] \} ] \} For sampleservice, this policy enables DATA_READ, DATA_WRITE and ADMIN_READ logging. It also exempts `jose@example.com` from DATA_READ logging, and `aliya@example.com` from DATA_WRITE logging.
   */
  export interface Schema$AuditConfig {
    /**
     * The configuration for logging of each type of permission.
     */
    auditLogConfigs?: Schema$AuditLogConfig[];
    /**
     * Specifies a service that will be enabled for audit logging. For example, `storage.googleapis.com`, `cloudsql.googleapis.com`. `allServices` is a special value that covers all services.
     */
    service?: string | null;
  }
  /**
   * Provides the configuration for logging a type of permissions. Example: { "audit_log_configs": [ { "log_type": "DATA_READ", "exempted_members": [ "user:jose@example.com" ] \}, { "log_type": "DATA_WRITE" \} ] \} This enables 'DATA_READ' and 'DATA_WRITE' logging, while exempting jose@example.com from DATA_READ logging.
   */
  export interface Schema$AuditLogConfig {
    /**
     * Specifies the identities that do not cause logging for this type of permission. Follows the same format of Binding.members.
     */
    exemptedMembers?: string[] | null;
    /**
     * The log type that this config enables.
     */
    logType?: string | null;
  }
  /**
   * AutoProtectionDetails contains the protection details of a resource from the current binding's perspective.
   */
  export interface Schema$AutoProtectionDetails {
    /**
     * Output only. Resource name of backup plan association linked to the resource, if any. Format: projects/{project\}/locations/{location\}/backupPlanAssociations/{backupPlanAssociationId\}
     */
    backupPlanAssociation?: string | null;
    /**
     * Output only. Resource name of the datasource linked to the resource, if any. Format: projects/{project\}/locations/{location\}/backupVaults/{backupVaultId\}/dataSources/{dataSourceId\}
     */
    dataSource?: string | null;
    /**
     * Output only. Error during last sync for protection/unprotection, if any.
     */
    error?: Schema$Status;
    /**
     * Output only. Protection state of the resource from the current binding's perspective. Output only.
     */
    state?: string | null;
  }
  /**
   * An AutoprotectionPolicy is a policy resource designed to automate backup management, moving from manual per-resource protection to a bulk approach. The policy dynamically discovers and applies a specified backup plan to all eligible resources that match its defined scope and criteria.
   */
  export interface Schema$AutoProtectionPolicy {
    /**
     * Required. The backup plan details for matching resources.
     */
    backupPlanDetails?: Schema$BackupPlanDetail[];
    /**
     * Output only. Summary of total count of different containers covered through this policy.
     */
    bindingSummary?: Schema$BindingSummary;
    /**
     * Output only. The timestamp when the policy was created.
     */
    createTime?: string | null;
    /**
     * Required. The criteria for matching resources.
     */
    criteria?: Schema$Criteria;
    /**
     * Optional. A description of the policy. The description must be at most 2048 characters.
     */
    description?: string | null;
    /**
     * Output only. The etag for the policy. If this is provided on update, it must match the server's etag, otherwise the request will be rejected with an ABORTED error.
     */
    etag?: string | null;
    /**
     * Output only. Identifier. The resource name of the AutoprotectionPolicy. Format: `projects/{project\}/locations/{location\}/autoProtectionPolicies/{auto_protection_policy\}`
     */
    name?: string | null;
    /**
     * Output only. Summary of last policy application when job was run per workload type.
     */
    policyEvaluationSummary?: Schema$PolicyEvaluationSummary;
    /**
     * Output only. The current state of the AutoprotectionPolicy.
     */
    state?: string | null;
    /**
     * Output only. The timestamp when the policy was last updated.
     */
    updateTime?: string | null;
  }
  /**
   * An AutoprotectionPolicyBinding (APPA) acts as the bridge between an AutoprotectionPolicy and the scope (Project, Folder, or Organization) where the policy should be applied.
   */
  export interface Schema$AutoProtectionPolicyBinding {
    /**
     * Output only. Summaries of the last policy application when the job has run, with one entry per resource type specified in the AutoProtectionPolicy.
     */
    bindingEvaluationSummary?: Schema$BindingEvaluationSummary;
    /**
     * Output only. The timestamp when the binding was created.
     */
    createTime?: string | null;
    /**
     * Optional. A description of the binding. The description must be at most 2048 characters.
     */
    description?: string | null;
    /**
     * Output only. The etag for the binding. If this is provided on update, it must match the server's etag.
     */
    etag?: string | null;
    /**
     * Output only. Identifier. The resource name of the AutoProtectionPolicyBinding. Format: `projects/{project\}/locations/{location\}/autoProtectionPolicies/{auto_protection_policy\}/bindings/{binding\}`
     */
    name?: string | null;
    /**
     * Required. Immutable. Resource Id of target container on which policy will be applied. Format: projects/{project_id\}
     */
    scope?: string | null;
    /**
     * Output only. The current state of the AutoProtectionPolicyBinding.
     */
    state?: string | null;
    /**
     * Output only. The timestamp when the binding was last updated.
     */
    updateTime?: string | null;
  }
  /**
   * Message describing a Backup object.
   */
  export interface Schema$Backup {
    /**
     * Output only. AlloyDB specific backup properties.
     */
    alloyDbBackupProperties?: Schema$AlloyDbClusterBackupProperties;
    /**
     * Output only. Backup Appliance specific backup properties.
     */
    backupApplianceBackupProperties?: Schema$BackupApplianceBackupProperties;
    /**
     * Optional. The list of BackupLocks taken by the accessor Backup Appliance.
     */
    backupApplianceLocks?: Schema$BackupLock[];
    /**
     * Output only. Setting for how the enforced retention end time is inherited. This value is copied from this backup's BackupVault.
     */
    backupRetentionInheritance?: string | null;
    /**
     * Output only. Type of the backup, unspecified, scheduled or ondemand.
     */
    backupType?: string | null;
    /**
     * Output only. Cloud SQL specific backup properties.
     */
    cloudSqlInstanceBackupProperties?: Schema$CloudSqlInstanceBackupProperties;
    /**
     * Output only. Compute Engine specific backup properties.
     */
    computeInstanceBackupProperties?: Schema$ComputeInstanceBackupProperties;
    /**
     * Output only. The point in time when this backup was captured from the source.
     */
    consistencyTime?: string | null;
    /**
     * Output only. The time when the instance was created.
     */
    createTime?: string | null;
    /**
     * Output only. The description of the Backup instance (2048 characters or less).
     */
    description?: string | null;
    /**
     * Output only. Disk specific backup properties.
     */
    diskBackupProperties?: Schema$DiskBackupProperties;
    /**
     * Optional. The backup can not be deleted before this time.
     */
    enforcedRetentionEndTime?: string | null;
    /**
     * Optional. Server specified ETag to prevent updates from overwriting each other.
     */
    etag?: string | null;
    /**
     * Optional. When this backup is automatically expired.
     */
    expireTime?: string | null;
    /**
     * Output only. Filestore specific backup properties.
     */
    filestoreInstanceBackupProperties?: Schema$FilestoreInstanceBackupProperties;
    /**
     * Output only. Configuration for a Google Cloud resource.
     */
    gcpBackupPlanInfo?: Schema$GCPBackupPlanInfo;
    /**
     * Output only. Unique identifier of the GCP resource that is being backed up.
     */
    gcpResource?: Schema$BackupGcpResource;
    /**
     * Optional. Output only. The list of KMS key versions used to encrypt the backup.
     */
    kmsKeyVersions?: string[] | null;
    /**
     * Optional. Resource labels to represent user provided metadata. No labels currently defined.
     */
    labels?: {[key: string]: string} | null;
    /**
     * Output only. Identifier. Name of the backup to create. It must have the format`"projects//locations//backupVaults//dataSources/{datasource\}/backups/{backup\}"`. `{backup\}` cannot be changed after creation. It must be between 3-63 characters long and must be unique within the datasource.
     */
    name?: string | null;
    /**
     * Output only. NetApp Volume specific backup properties.
     */
    netappVolumeBackupProperties?: Schema$NetAppVolumeBackupProperties;
    /**
     * Output only. source resource size in bytes at the time of the backup.
     */
    resourceSizeBytes?: string | null;
    /**
     * Optional. Output only. Reserved for future use.
     */
    satisfiesPzi?: boolean | null;
    /**
     * Optional. Output only. Reserved for future use.
     */
    satisfiesPzs?: boolean | null;
    /**
     * Output only. The list of BackupLocks taken by the service to prevent the deletion of the backup.
     */
    serviceLocks?: Schema$BackupLock[];
    /**
     * Output only. The Backup resource instance state.
     */
    state?: string | null;
    /**
     * Output only. The time when the instance was updated.
     */
    updateTime?: string | null;
    /**
     * Output only. The restore verification status of the backup.
     */
    verificationSummary?: Schema$VerificationSummary;
  }
  /**
   * BackupApplianceBackupConfig captures the backup configuration for applications that are protected by Backup Appliances.
   */
  export interface Schema$BackupApplianceBackupConfig {
    /**
     * The name of the application.
     */
    applicationName?: string | null;
    /**
     * The ID of the backup appliance.
     */
    backupApplianceId?: string | null;
    /**
     * The name of the backup appliance.
     */
    backupApplianceName?: string | null;
    /**
     * The name of the host where the application is running.
     */
    hostName?: string | null;
    /**
     * The ID of the SLA of this application.
     */
    slaId?: string | null;
    /**
     * The name of the SLP associated with the application.
     */
    slpName?: string | null;
    /**
     * The name of the SLT associated with the application.
     */
    sltName?: string | null;
  }
  /**
   * BackupApplianceBackupProperties represents BackupDR backup appliance's properties.
   */
  export interface Schema$BackupApplianceBackupProperties {
    /**
     * Output only. The time when this backup object was finalized (if none, backup is not finalized).
     */
    finalizeTime?: string | null;
    /**
     * Output only. The numeric generation ID of the backup (monotonically increasing).
     */
    generationId?: number | null;
    /**
     * Optional. The latest timestamp of data available in this Backup.
     */
    recoveryRangeEndTime?: string | null;
    /**
     * Optional. The earliest timestamp of data available in this Backup.
     */
    recoveryRangeStartTime?: string | null;
  }
  /**
   * BackupApplianceLockInfo contains metadata about the backupappliance that created the lock.
   */
  export interface Schema$BackupApplianceLockInfo {
    /**
     * Required. The ID of the backup/recovery appliance that created this lock.
     */
    backupApplianceId?: string | null;
    /**
     * Required. The name of the backup/recovery appliance that created this lock.
     */
    backupApplianceName?: string | null;
    /**
     * The image name that depends on this Backup.
     */
    backupImage?: string | null;
    /**
     * The job name on the backup/recovery appliance that created this lock.
     */
    jobName?: string | null;
    /**
     * Required. The reason for the lock: e.g. MOUNT/RESTORE/BACKUP/etc. The value of this string is only meaningful to the client and it is not interpreted by the BackupVault service.
     */
    lockReason?: string | null;
    /**
     * The SLA on the backup/recovery appliance that owns the lock.
     */
    slaId?: string | null;
  }
  /**
   * BackupConfigDetails has information about how the resource is configured for backups and about the most recent backup taken for this configuration.
   */
  export interface Schema$BackupConfigDetails {
    /**
     * Output only. The [full resource name](https://cloud.google.com/asset-inventory/docs/resource-name-format) of the resource that is applicable for the backup configuration. Example: "//compute.googleapis.com/projects/{project\}/zones/{zone\}/instances/{instance\}"
     */
    applicableResource?: string | null;
    /**
     * Output only. The full resource name of the backup config source resource. For example, "//backupdr.googleapis.com/v1/projects/{project\}/locations/{region\}/backupPlans/{backupplanId\}" or "//compute.googleapis.com/projects/{project\}/locations/{region\}/resourcePolicies/{resourcePolicyId\}".
     */
    backupConfigSource?: string | null;
    /**
     * Output only. The display name of the backup config source resource.
     */
    backupConfigSourceDisplayName?: string | null;
    /**
     * Google Cloud Backup and DR's Backup Plan specific data.
     */
    backupDrPlanConfig?: Schema$BackupDrPlanConfig;
    /**
     * Google Cloud Backup and DR's Template specific data.
     */
    backupDrTemplateConfig?: Schema$BackupDrTemplateConfig;
    /**
     * The locations where the backups are to be stored.
     */
    backupLocations?: Schema$BackupLocation[];
    /**
     * Output only. The [full resource name](https://cloud.google.com/asset-inventory/docs/resource-name-format) of the backup vault that will store the backups generated through this backup configuration. Example: "//backupdr.googleapis.com/v1/projects/{project\}/locations/{region\}/backupVaults/{backupvaultId\}"
     */
    backupVault?: string | null;
    /**
     * Output only. Timestamp of the latest successful backup created via this backup configuration.
     */
    latestSuccessfulBackupTime?: string | null;
    /**
     * Output only. Point in time recovery settings of the backup configuration resource.
     */
    pitrSettings?: Schema$PitrSettings;
    /**
     * Output only. The state of the backup config resource.
     */
    state?: string | null;
    /**
     * Output only. The type of the backup config resource.
     */
    type?: string | null;
  }
  /**
   * BackupConfigInfo has information about how the resource is configured for Backup and about the most recent backup to this vault.
   */
  export interface Schema$BackupConfigInfo {
    /**
     * Configuration for an application backed up by a Backup Appliance.
     */
    backupApplianceBackupConfig?: Schema$BackupApplianceBackupConfig;
    /**
     * Configuration for a Google Cloud resource.
     */
    gcpBackupConfig?: Schema$GcpBackupConfig;
    /**
     * Output only. If the last backup failed, this field has the error message.
     */
    lastBackupError?: Schema$Status;
    /**
     * Output only. The status of the last backup to this BackupVault
     */
    lastBackupState?: string | null;
    /**
     * Output only. If the last backup were successful, this field has the consistency date.
     */
    lastSuccessfulBackupConsistencyTime?: string | null;
  }
  /**
   * BackupDrPlanConfig has additional information about Google Cloud Backup and DR's Plan backup configuration.
   */
  export interface Schema$BackupDrPlanConfig {
    /**
     * Backup rules of the backup plan resource.
     */
    backupDrPlanRules?: Schema$BackupDrPlanRule[];
  }
  /**
   * BackupDrPlanRule has rule specific information of the backup plan resource.
   */
  export interface Schema$BackupDrPlanRule {
    /**
     * Output only. Timestamp of the latest successful backup created via this backup rule.
     */
    lastSuccessfulBackupTime?: string | null;
    /**
     * Output only. Unique Id of the backup rule.
     */
    ruleId?: string | null;
  }
  /**
   * Provides additional information about Google Cloud Backup and DR's Template backup configuration.
   */
  export interface Schema$BackupDrTemplateConfig {
    /**
     * Output only. The URI of the BackupDr template resource for the first party identity users.
     */
    firstPartyManagementUri?: string | null;
    /**
     * Output only. The URI of the BackupDr template resource for the third party identity users.
     */
    thirdPartyManagementUri?: string | null;
  }
  /**
   * Minimum details to identify a Google Cloud resource for a backup.
   */
  export interface Schema$BackupGcpResource {
    /**
     * Name of the Google Cloud resource.
     */
    gcpResourcename?: string | null;
    /**
     * Location of the resource: //"global"/"unspecified".
     */
    location?: string | null;
    /**
     * Type of the resource. Use the Unified Resource Type, eg. compute.googleapis.com/Instance.
     */
    type?: string | null;
  }
  /**
   * BackupLocation represents a cloud location where a backup can be stored.
   */
  export interface Schema$BackupLocation {
    /**
     * Output only. The id of the cloud location. Example: "us-central1"
     */
    locationId?: string | null;
    /**
     * Output only. The type of the location.
     */
    type?: string | null;
  }
  /**
   * BackupLock represents a single lock on a Backup resource. An unexpired lock on a Backup prevents the Backup from being deleted.
   */
  export interface Schema$BackupLock {
    /**
     * If the client is a backup and recovery appliance, this contains metadata about why the lock exists.
     */
    backupApplianceLockInfo?: Schema$BackupApplianceLockInfo;
    /**
     * Required. The time after which this lock is not considered valid and will no longer protect the Backup from deletion.
     */
    lockUntilTime?: string | null;
    /**
     * Output only. Contains metadata about the lock exist for Google Cloud native backups.
     */
    serviceLockInfo?: Schema$ServiceLockInfo;
  }
  /**
   * A `BackupPlan` specifies some common fields, such as `description` as well as one or more `BackupRule` messages. Each `BackupRule` has a retention policy and defines a schedule by which the system is to perform backup workloads.
   */
  export interface Schema$BackupPlan {
    /**
     * Optional. The backup rules for this `BackupPlan`.
     */
    backupRules?: Schema$BackupRule[];
    /**
     * Required. Resource name of backup vault which will be used as storage location for backups. Format: projects/{project\}/locations/{location\}/backupVaults/{backupvault\}
     */
    backupVault?: string | null;
    /**
     * Output only. The Google Cloud service account to be used by the BackupVault for taking backups. Specify the email address of the Backup Vault Service Account.
     */
    backupVaultServiceAccount?: string | null;
    /**
     * Optional. Defines optional properties specific to backups of compute instance based resources, such as Compute Engine Instances. This includes settings like whether to perform a guest flush.
     */
    computeInstanceBackupPlanProperties?: Schema$ComputeInstanceBackupPlanProperties;
    /**
     * Output only. When the `BackupPlan` was created.
     */
    createTime?: string | null;
    /**
     * Optional. The description of the `BackupPlan` resource. The description allows for additional details about `BackupPlan` and its use cases to be provided. An example description is the following: "This is a backup plan that performs a daily backup at 6pm and retains data for 3 months". The description must be at most 2048 characters.
     */
    description?: string | null;
    /**
     * Optional. Defines optional properties specific to backups of disk-based resources, such as Compute Engine Persistent Disks. This includes settings like whether to perform a guest flush.
     */
    diskBackupPlanProperties?: Schema$DiskBackupPlanProperties;
    /**
     * Optional. `etag` is returned from the service in the response. As a user of the service, you may provide an etag value in this field to prevent stale resources.
     */
    etag?: string | null;
    /**
     * Optional. This collection of key/value pairs allows for custom labels to be supplied by the user. Example, {"tag": "Weekly"\}.
     */
    labels?: {[key: string]: string} | null;
    /**
     * Optional. Applicable only for Cloud SQL resource_type. Configures how long logs will be stored. It is defined in “days”. This value should be greater than or equal to minimum enforced log retention duration of the backup vault.
     */
    logRetentionDays?: string | null;
    /**
     * Optional. Optional field to configure the maximum number of days for which a backup can be retained. This field is only applicable for on-demand backups taken with custom retention value.
     */
    maxCustomOnDemandRetentionDays?: number | null;
    /**
     * Output only. Identifier. The resource name of the `BackupPlan`. Format: `projects/{project\}/locations/{location\}/backupPlans/{backup_plan\}`
     */
    name?: string | null;
    /**
     * Required. The resource type to which the `BackupPlan` will be applied. Examples include, "compute.googleapis.com/Instance", "sqladmin.googleapis.com/Instance", "alloydb.googleapis.com/Cluster", "compute.googleapis.com/Disk".
     */
    resourceType?: string | null;
    /**
     * Output only. The user friendly revision ID of the `BackupPlanRevision`. Example: v0, v1, v2, etc.
     */
    revisionId?: string | null;
    /**
     * Output only. The resource id of the `BackupPlanRevision`. Format: `projects/{project\}/locations/{location\}/backupPlans/{backup_plan\}/revisions/{revision_id\}`
     */
    revisionName?: string | null;
    /**
     * Output only. The `State` for the `BackupPlan`.
     */
    state?: string | null;
    /**
     * Output only. All resource types to which backupPlan can be applied.
     */
    supportedResourceTypes?: string[] | null;
    /**
     * Output only. When the `BackupPlan` was last updated.
     */
    updateTime?: string | null;
  }
  /**
   * A BackupPlanAssociation represents a single BackupPlanAssociation which contains details like workload, backup plan etc
   */
  export interface Schema$BackupPlanAssociation {
    /**
     * Output only. AlloyDB cluster's backup plan association properties.
     */
    alloydbClusterBackupPlanAssociationProperties?: Schema$AlloyDBClusterBackupPlanAssociationProperties;
    /**
     * Output only. The resource name of the `AutoProtectionPolicyBinding` that manages this association, if any. Format: `projects/{project\}/locations/{location\}/autoProtectionPolicies/{policy\}/bindings/{binding\}`.
     */
    autoProtectionPolicyBinding?: string | null;
    /**
     * Required. Resource name of backup plan which needs to be applied on workload. Format: projects/{project\}/locations/{location\}/backupPlans/{backupPlanId\}
     */
    backupPlan?: string | null;
    /**
     * Output only. The user friendly revision ID of the `BackupPlanRevision`. Example: v0, v1, v2, etc.
     */
    backupPlanRevisionId?: string | null;
    /**
     * Output only. The resource id of the `BackupPlanRevision`. Format: `projects/{project\}/locations/{location\}/backupPlans/{backup_plan\}/revisions/{revision_id\}`
     */
    backupPlanRevisionName?: string | null;
    /**
     * Output only. Cloud SQL instance's backup plan association properties.
     */
    cloudSqlInstanceBackupPlanAssociationProperties?: Schema$CloudSqlInstanceBackupPlanAssociationProperties;
    /**
     * Output only. The time when the instance was created.
     */
    createTime?: string | null;
    /**
     * Output only. Resource name of data source which will be used as storage location for backups taken. Format : projects/{project\}/locations/{location\}/backupVaults/{backupvault\}/dataSources/{datasource\}
     */
    dataSource?: string | null;
    /**
     * Output only. Filestore instance's backup plan association properties.
     */
    filestoreInstanceBackupPlanAssociationProperties?: Schema$FilestoreInstanceBackupPlanAssociationProperties;
    /**
     * Output only. Identifier. The resource name of BackupPlanAssociation in below format Format : projects/{project\}/locations/{location\}/backupPlanAssociations/{backupPlanAssociationId\}
     */
    name?: string | null;
    /**
     * Output only. NetApp volume backup plan association properties.
     */
    netappVolumeBackupPlanAssociationProperties?: Schema$NetAppVolumeBackupPlanAssociationProperties;
    /**
     * Required. Immutable. Resource name of workload on which the backup plan is applied. The format can either be the resource name (e.g., "projects/my-project/zones/us-central1-a/instances/my-instance") or the full resource URI (e.g., "https://www.googleapis.com/compute/v1/projects/my-project/zones/us-central1-a/instances/my-instance").
     */
    resource?: string | null;
    /**
     * Required. Immutable. Resource type of workload on which backupplan is applied
     */
    resourceType?: string | null;
    /**
     * Output only. The config info related to backup rules.
     */
    rulesConfigInfo?: Schema$RuleConfigInfo[];
    /**
     * Output only. The BackupPlanAssociation resource state.
     */
    state?: string | null;
    /**
     * Output only. The time when the instance was updated.
     */
    updateTime?: string | null;
  }
  /**
   * BackupPlanDetail defines configuration of protection.
   */
  export interface Schema$BackupPlanDetail {
    /**
     * Required. The resource name of the BackupPlan to apply to resources that match the policy's criteria. This backup plan must be in the same location as AutoProtectionPolicy. Format: projects/{project\}/locations/{location\}/backupPlans/{backupPlanId\}
     */
    backupPlan?: string | null;
    /**
     * Required. The type of resource that this policy will automatically protect. For MVP, `compute.googleapis.com/Instance` and `compute.googleapis.com/Disk` are supported.
     */
    resourceType?: string | null;
  }
  /**
   * `BackupPlanRevision` represents a snapshot of a `BackupPlan` at a point in time.
   */
  export interface Schema$BackupPlanRevision {
    /**
     * The Backup Plan being encompassed by this revision.
     */
    backupPlanSnapshot?: Schema$BackupPlan;
    /**
     * Output only. The timestamp that the revision was created.
     */
    createTime?: string | null;
    /**
     * Output only. Identifier. The resource name of the `BackupPlanRevision`. Format: `projects/{project\}/locations/{location\}/backupPlans/{backup_plan\}/revisions/{revision\}`
     */
    name?: string | null;
    /**
     * Output only. The user friendly revision ID of the `BackupPlanRevision`. Example: v0, v1, v2, etc.
     */
    revisionId?: string | null;
    /**
     * Output only. Resource State
     */
    state?: string | null;
  }
  /**
   * `BackupRule` binds the backup schedule to a retention policy.
   */
  export interface Schema$BackupRule {
    /**
     * Required. Configures the duration for which backup data will be kept. It is defined in “days”. The value should be greater than or equal to minimum enforced retention of the backup vault. Minimum value is 1 and maximum value is 36159 for custom retention on-demand backup. Minimum and maximum values are workload specific for all other rules. Note: Longer retention can lead to higher storage costs post introductory trial. We recommend starting with a short duration of 3 days or less.
     */
    backupRetentionDays?: number | null;
    /**
     * Optional. Resource name of backup vault which will be used as storage location for backups generated by this rule. Format: projects/{project\}/locations/{location\}/backupVaults/{backup_vault\}
     */
    backupVault?: string | null;
    /**
     * Output only. The service account used by the BackupVault to take backups.
     */
    backupVaultServiceAccount?: string | null;
    /**
     * Required. Immutable. The unique id of this `BackupRule`. The `rule_id` is unique per `BackupPlan`.The `rule_id` must start with a lowercase letter followed by up to 62 lowercase letters, numbers, or hyphens. Pattern, /a-z{,62\}/.
     */
    ruleId?: string | null;
    /**
     * Optional. Defines a schedule that runs within the confines of a defined window of time.
     */
    standardSchedule?: Schema$StandardSchedule;
  }
  /**
   * Configuration for selecting a backup.
   */
  export interface Schema$BackupSelectionConfig {
    /**
     * Required. Immutable. The fully qualified URI of the backupdr data source.
     */
    dataSource?: string | null;
  }
  /**
   * Message describing a BackupVault object.
   */
  export interface Schema$BackupVault {
    /**
     * Optional. Restricts access to certain sources and destinations for data being sent into, or restored from, the backup vault. Defaults to WITHIN_ORGANIZATION if not provided during creation.
     */
    accessRestriction?: string | null;
    /**
     * Optional. User annotations. See https://google.aip.dev/128#annotations Stores small amounts of arbitrary data.
     */
    annotations?: {[key: string]: string} | null;
    /**
     * Output only. The number of backups in this backup vault.
     */
    backupCount?: string | null;
    /**
     * Required. The default and minimum enforced retention for each backup within the backup vault. The enforced retention for each backup can be extended. Note: Longer minimum enforced retention period impacts potential storage costs post introductory trial. We recommend starting with a short duration of 3 days or less.
     */
    backupMinimumEnforcedRetentionDuration?: string | null;
    /**
     * Optional. Setting for how a backup's enforced retention end time is inherited.
     */
    backupRetentionInheritance?: string | null;
    /**
     * Output only. The time when the instance was created.
     */
    createTime?: string | null;
    /**
     * Output only. Set to true when there are no backups nested under this resource.
     */
    deletable?: boolean | null;
    /**
     * Optional. The description of the BackupVault instance (2048 characters or less).
     */
    description?: string | null;
    /**
     * Optional. Time after which the BackupVault resource is locked.
     */
    effectiveTime?: string | null;
    /**
     * Optional. The encryption config of the backup vault.
     */
    encryptionConfig?: Schema$EncryptionConfig;
    /**
     * Optional. Server specified ETag for the backup vault resource to prevent simultaneous updates from overwiting each other.
     */
    etag?: string | null;
    /**
     * Optional. Resource labels to represent user provided metadata. No labels currently defined:
     */
    labels?: {[key: string]: string} | null;
    /**
     * Output only. Identifier. Name of the backup vault to create. It must have the format`"projects/{project\}/locations/{location\}/backupVaults/{backupvault\}"`. `{backupvault\}` cannot be changed after creation. It must be between 3-63 characters long and must be unique within the project and location.
     */
    name?: string | null;
    /**
     * Output only. Service account used by the BackupVault Service for this BackupVault. The user should grant this account permissions in their workload project to enable the service to run backups and restores there.
     */
    serviceAccount?: string | null;
    /**
     * Output only. The BackupVault resource instance state.
     */
    state?: string | null;
    /**
     * Output only. Total size of the storage used by all backup resources.
     */
    totalStoredBytes?: string | null;
    /**
     * Output only. Immutable after resource creation until resource deletion.
     */
    uid?: string | null;
    /**
     * Output only. The time when the instance was updated.
     */
    updateTime?: string | null;
  }
  /**
   * `BackupWindow` defines a window of the day during which backup jobs will run.
   */
  export interface Schema$BackupWindow {
    /**
     * Required. The hour of day (1-24) when the window end for e.g. if value of end hour of day is 10 that mean backup window end time is 10:00. End hour of day should be greater than start hour of day. 0 <= start_hour_of_day < end_hour_of_day <= 24 End hour of day is not include in backup window that mean if end_hour_of_day= 10 jobs should start before 10:00.
     */
    endHourOfDay?: number | null;
    /**
     * Required. The hour of day (0-23) when the window starts for e.g. if value of start hour of day is 6 that mean backup window start at 6:00.
     */
    startHourOfDay?: number | null;
  }
  /**
   * Associates `members`, or principals, with a `role`.
   */
  export interface Schema$Binding {
    /**
     * The condition that is associated with this binding. If the condition evaluates to `true`, then this binding applies to the current request. If the condition evaluates to `false`, then this binding does not apply to the current request. However, a different role binding might grant the same role to one or more of the principals in this binding. To learn which resources support conditions in their IAM policies, see the [IAM documentation](https://cloud.google.com/iam/help/conditions/resource-policies).
     */
    condition?: Schema$Expr;
    /**
     * Specifies the principals requesting access for a Google Cloud resource. `members` can have the following values: * `allUsers`: A special identifier that represents anyone who is on the internet; with or without a Google account. * `allAuthenticatedUsers`: A special identifier that represents anyone who is authenticated with a Google account or a service account. Does not include identities that come from external identity providers (IdPs) through identity federation. * `user:{emailid\}`: An email address that represents a specific Google account. For example, `alice@example.com` . * `serviceAccount:{emailid\}`: An email address that represents a Google service account. For example, `my-other-app@appspot.gserviceaccount.com`. * `serviceAccount:{projectid\}.svc.id.goog[{namespace\}/{kubernetes-sa\}]`: An identifier for a [Kubernetes service account](https://cloud.google.com/kubernetes-engine/docs/how-to/kubernetes-service-accounts). For example, `my-project.svc.id.goog[my-namespace/my-kubernetes-sa]`. * `group:{emailid\}`: An email address that represents a Google group. For example, `admins@example.com`. * `domain:{domain\}`: The G Suite domain (primary) that represents all the users of that domain. For example, `google.com` or `example.com`. * `principal://iam.googleapis.com/locations/global/workforcePools/{pool_id\}/subject/{subject_attribute_value\}`: A single identity in a workforce identity pool. * `principalSet://iam.googleapis.com/locations/global/workforcePools/{pool_id\}/group/{group_id\}`: All workforce identities in a group. * `principalSet://iam.googleapis.com/locations/global/workforcePools/{pool_id\}/attribute.{attribute_name\}/{attribute_value\}`: All workforce identities with a specific attribute value. * `principalSet://iam.googleapis.com/locations/global/workforcePools/{pool_id\}/x`: All identities in a workforce identity pool. * `principal://iam.googleapis.com/projects/{project_number\}/locations/global/workloadIdentityPools/{pool_id\}/subject/{subject_attribute_value\}`: A single identity in a workload identity pool. * `principalSet://iam.googleapis.com/projects/{project_number\}/locations/global/workloadIdentityPools/{pool_id\}/group/{group_id\}`: A workload identity pool group. * `principalSet://iam.googleapis.com/projects/{project_number\}/locations/global/workloadIdentityPools/{pool_id\}/attribute.{attribute_name\}/{attribute_value\}`: All identities in a workload identity pool with a certain attribute. * `principalSet://iam.googleapis.com/projects/{project_number\}/locations/global/workloadIdentityPools/{pool_id\}/x`: All identities in a workload identity pool. * `deleted:user:{emailid\}?uid={uniqueid\}`: An email address (plus unique identifier) representing a user that has been recently deleted. For example, `alice@example.com?uid=123456789012345678901`. If the user is recovered, this value reverts to `user:{emailid\}` and the recovered user retains the role in the binding. * `deleted:serviceAccount:{emailid\}?uid={uniqueid\}`: An email address (plus unique identifier) representing a service account that has been recently deleted. For example, `my-other-app@appspot.gserviceaccount.com?uid=123456789012345678901`. If the service account is undeleted, this value reverts to `serviceAccount:{emailid\}` and the undeleted service account retains the role in the binding. * `deleted:group:{emailid\}?uid={uniqueid\}`: An email address (plus unique identifier) representing a Google group that has been recently deleted. For example, `admins@example.com?uid=123456789012345678901`. If the group is recovered, this value reverts to `group:{emailid\}` and the recovered group retains the role in the binding. * `deleted:principal://iam.googleapis.com/locations/global/workforcePools/{pool_id\}/subject/{subject_attribute_value\}`: Deleted single identity in a workforce identity pool. For example, `deleted:principal://iam.googleapis.com/locations/global/workforcePools/my-pool-id/subject/my-subject-attribute-value`.
     */
    members?: string[] | null;
    /**
     * Role that is assigned to the list of `members`, or principals. For example, `roles/viewer`, `roles/editor`, or `roles/owner`. For an overview of the IAM roles and permissions, see the [IAM documentation](https://cloud.google.com/iam/docs/roles-overview). For a list of the available pre-defined roles, see [here](https://cloud.google.com/iam/docs/understanding-roles).
     */
    role?: string | null;
  }
  /**
   * BindingEvaluationSummary contains the summary of the last run of job that applies policy to matching resources for a given binding.
   */
  export interface Schema$BindingEvaluationSummary {
    /**
     * Output only. The number of matching resources whose protection failed during job run.
     */
    failedResourceCount?: string | null;
    /**
     * Output only. The number of resources that currently match the policy's criteria.
     */
    matchingResourceCount?: string | null;
    /**
     * Output only. The number of matching resources that are successfully protected.
     */
    protectedResourceCount?: string | null;
  }
  /**
   * BindingMatchingResource contains the details of a resource that matches the criteria of a binding.
   */
  export interface Schema$BindingMatchingResource {
    /**
     * Output only. The auto protection details of the resource from the current binding's perspective.
     */
    autoProtectionDetails?: Schema$AutoProtectionDetails;
    /**
     * Output only. The timestamp when the resource was last evaluated for protection.
     */
    lastEvaluationTime?: string | null;
    /**
     * Output only. Identifier. The resource name of the `BindingMatchingResource`. Format: `projects/{project\}/locations/{location\}/autoProtectionPolicies/{auto_protection_policy\}/bindings/{binding\}/matchingResources/{matching_resource\}`
     */
    name?: string | null;
    /**
     * Output only. Resource name of the workload that matches the criteria of the binding. The format can be either a relative resource name (e.g., `projects/my-project/zones/us-central1-a/instances/my-instance`) or a schemeless full resource name (e.g., `//compute.googleapis.com/projects/my-project/zones/us-central1-a/instances/my-instance`).
     */
    resource?: string | null;
  }
  /**
   * BindingSummary contains count of different containers covered through this policy.
   */
  export interface Schema$BindingSummary {
    /**
     * Output only. Total count of Projects protected with this policy.
     */
    projectCount?: string | null;
  }
  /**
   * The request message for Operations.CancelOperation.
   */
  export interface Schema$CancelOperationRequest {}
  /**
   * Info for Cleanup phase execution.
   */
  export interface Schema$CleanupPhaseInfo {
    /**
     * Output only. Time taken to perform the cleanup of restored resource.
     */
    cleanupDuration?: string | null;
    /**
     * Output only. The time when the resources will be cleaned up.
     */
    cleanupTime?: string | null;
    /**
     * Output only. End time of the phase.
     */
    endTime?: string | null;
    /**
     * Output only. Error details if the phase failed.
     */
    error?: Schema$Status;
    /**
     * Output only. Snapshot of cleanup rule provided for this execution when execution is failed.
     */
    failureCleanupRule?: Schema$RestoreVerificationCleanupRule;
    /**
     * Output only. The state of this phase.
     */
    phaseState?: string | null;
    /**
     * Output only. Start time of the phase.
     */
    startTime?: string | null;
    /**
     * Output only. Snapshot of cleanup rule provided for this execution when execution is successful.
     */
    successCleanupRule?: Schema$RestoreVerificationCleanupRule;
  }
  /**
   * Cloud SQL instance's BPA properties.
   */
  export interface Schema$CloudSqlInstanceBackupPlanAssociationProperties {
    /**
     * Output only. The time when the instance was created.
     */
    instanceCreateTime?: string | null;
  }
  /**
   * CloudSqlInstanceBackupProperties represents Cloud SQL Instance Backup properties.
   */
  export interface Schema$CloudSqlInstanceBackupProperties {
    /**
     * Output only. The installed database version of the Cloud SQL instance when the backup was taken.
     */
    databaseInstalledVersion?: string | null;
    /**
     * Output only. Whether the backup is a final backup.
     */
    finalBackup?: boolean | null;
    /**
     * Output only. The instance creation timestamp.
     */
    instanceCreateTime?: string | null;
    /**
     * Output only. The instance delete timestamp.
     */
    instanceDeleteTime?: string | null;
    /**
     * Output only. The tier (or machine type) for this instance. Example: `db-custom-1-3840`
     */
    instanceTier?: string | null;
    /**
     * Output only. The source instance of the backup. Format: projects/{project\}/instances/{instance\}
     */
    sourceInstance?: string | null;
  }
  /**
   * CloudSqlInstanceDataSourceProperties represents the properties of a Cloud SQL resource that are stored in the DataSource.
   */
  export interface Schema$CloudSqlInstanceDataSourceProperties {
    /**
     * Output only. The installed database version of the Cloud SQL instance.
     */
    databaseInstalledVersion?: string | null;
    /**
     * Output only. The instance creation timestamp.
     */
    instanceCreateTime?: string | null;
    /**
     * Output only. The tier (or machine type) for this instance. Example: `db-custom-1-3840`
     */
    instanceTier?: string | null;
    /**
     * Output only. Name of the Cloud SQL instance backed up by the datasource. Format: projects/{project\}/instances/{instance\}
     */
    name?: string | null;
  }
  /**
   * CloudSqlInstanceDataSourceReferenceProperties represents the properties of a Cloud SQL resource that are stored in the DataSourceReference.
   */
  export interface Schema$CloudSqlInstanceDataSourceReferenceProperties {
    /**
     * Output only. The installed database version of the Cloud SQL instance.
     */
    databaseInstalledVersion?: string | null;
    /**
     * Output only. The instance creation timestamp.
     */
    instanceCreateTime?: string | null;
    /**
     * Output only. The tier (or machine type) for this instance. Example: `db-custom-1-3840`
     */
    instanceTier?: string | null;
    /**
     * Output only. Name of the Cloud SQL instance backed up by the datasource. Format: projects/{project\}/instances/{instance\}
     */
    name?: string | null;
  }
  /**
   * CloudSqlInstanceInitializationConfig contains the configuration for initializing a Cloud SQL instance.
   */
  export interface Schema$CloudSqlInstanceInitializationConfig {
    /**
     * Required. The edition of the Cloud SQL instance.
     */
    edition?: string | null;
  }
  /**
   * Properties for a compute instance backup plan.
   */
  export interface Schema$ComputeInstanceBackupPlanProperties {
    /**
     * Optional. If true, only the boot disk will be backed up.
     */
    bootDiskOnly?: boolean | null;
    /**
     * Optional. Labels used to identify disks for exclusion from the backup. If a disk carries any of these labels, it will be excluded (OR logic).
     */
    diskExclusionLabels?: Schema$DiskExclusionLabels;
    /**
     * Optional. Indicates whether to perform a guest flush operation before taking a compute backup. When set to false, the system will create crash-consistent backups. Default value is false.
     */
    guestFlush?: boolean | null;
  }
  /**
   * ComputeInstanceBackupProperties represents Compute Engine instance backup properties.
   */
  export interface Schema$ComputeInstanceBackupProperties {
    /**
     * Enables instances created based on these properties to send packets with source IP addresses other than their own and receive packets with destination IP addresses other than their own. If these instances will be used as an IP gateway or it will be set as the next-hop in a Route resource, specify `true`. If unsure, leave this set to `false`. See the https://cloud.google.com/vpc/docs/using-routes#canipforward documentation for more information.
     */
    canIpForward?: boolean | null;
    /**
     * An optional text description for the instances that are created from these properties.
     */
    description?: string | null;
    /**
     * An array of disks that are associated with the instances that are created from these properties.
     */
    disk?: Schema$AttachedDisk[];
    /**
     * Optional. List of disks excluded from the backup.
     */
    excludedDisks?: string[] | null;
    /**
     * A list of guest accelerator cards' type and count to use for instances created from these properties.
     */
    guestAccelerator?: Schema$AcceleratorConfig[];
    /**
     * Optional. Indicates whether to perform a guest flush operation before taking a compute backup. When set to false, the system will create crash-consistent backups. Default value is false.
     */
    guestFlush?: boolean | null;
    /**
     * Optional. List of disks included in the backup.
     */
    includedDisks?: string[] | null;
    /**
     * KeyRevocationActionType of the instance. Supported options are "STOP" and "NONE". The default value is "NONE" if it is not specified.
     */
    keyRevocationActionType?: string | null;
    /**
     * Labels to apply to instances that are created from these properties.
     */
    labels?: {[key: string]: string} | null;
    /**
     * The machine type to use for instances that are created from these properties.
     */
    machineType?: string | null;
    /**
     * The metadata key/value pairs to assign to instances that are created from these properties. These pairs can consist of custom metadata or predefined keys. See https://cloud.google.com/compute/docs/metadata/overview for more information.
     */
    metadata?: Schema$Metadata;
    /**
     * Minimum cpu/platform to be used by instances. The instance may be scheduled on the specified or newer cpu/platform. Applicable values are the friendly names of CPU platforms, such as `minCpuPlatform: Intel Haswell` or `minCpuPlatform: Intel Sandy Bridge`. For more information, read https://cloud.google.com/compute/docs/instances/specify-min-cpu-platform.
     */
    minCpuPlatform?: string | null;
    /**
     * An array of network access configurations for this interface.
     */
    networkInterface?: Schema$NetworkInterface[];
    /**
     * Specifies the scheduling options for the instances that are created from these properties.
     */
    scheduling?: Schema$Scheduling;
    /**
     * A list of service accounts with specified scopes. Access tokens for these service accounts are available to the instances that are created from these properties. Use metadata queries to obtain the access tokens for these instances.
     */
    serviceAccount?: Schema$ServiceAccount[];
    /**
     * The source instance used to create this backup. This can be a partial or full URL to the resource. For example, the following are valid values: -https://www.googleapis.com/compute/v1/projects/project/zones/zone/instances/instance -projects/project/zones/zone/instances/instance
     */
    sourceInstance?: string | null;
    /**
     * A list of tags to apply to the instances that are created from these properties. The tags identify valid sources or targets for network firewalls. The setTags method can modify this list of tags. Each tag within the list must comply with RFC1035 (https://www.ietf.org/rfc/rfc1035.txt).
     */
    tags?: Schema$Tags;
  }
  /**
   * ComputeInstanceDataSourceProperties represents the properties of a ComputeEngine resource that are stored in the DataSource.
   */
  export interface Schema$ComputeInstanceDataSourceProperties {
    /**
     * The description of the Compute Engine instance.
     */
    description?: string | null;
    /**
     * The machine type of the instance.
     */
    machineType?: string | null;
    /**
     * Name of the compute instance backed up by the datasource.
     */
    name?: string | null;
    /**
     * The total number of disks attached to the Instance.
     */
    totalDiskCount?: string | null;
    /**
     * The sum of all the disk sizes.
     */
    totalDiskSizeGb?: string | null;
  }
  /**
   * ComputeInstanceRestoreProperties represents Compute Engine instance properties to be overridden during restore.
   */
  export interface Schema$ComputeInstanceRestoreProperties {
    /**
     * Optional. Controls for advanced machine-related behavior features.
     */
    advancedMachineFeatures?: Schema$AdvancedMachineFeatures;
    /**
     * Optional. Allows this instance to send and receive packets with non-matching destination or source IPs.
     */
    canIpForward?: boolean | null;
    /**
     * Optional. Controls Confidential compute options on the instance
     */
    confidentialInstanceConfig?: Schema$ConfidentialInstanceConfig;
    /**
     * Optional. Whether the resource should be protected against deletion.
     */
    deletionProtection?: boolean | null;
    /**
     * Optional. An optional description of this resource. Provide this property when you create the resource.
     */
    description?: string | null;
    /**
     * Optional. Array of disks associated with this instance. Persistent disks must be created before you can assign them. Source regional persistent disks will be restored with default replica zones if not specified.
     */
    disks?: Schema$AttachedDisk[];
    /**
     * Optional. Enables display device for the instance.
     */
    displayDevice?: Schema$DisplayDevice;
    /**
     * Optional. A list of the type and count of accelerator cards attached to the instance.
     */
    guestAccelerators?: Schema$AcceleratorConfig[];
    /**
     * Optional. Specifies the hostname of the instance. The specified hostname must be RFC1035 compliant. If hostname is not specified, the default hostname is [INSTANCE_NAME].c.[PROJECT_ID].internal when using the global DNS, and [INSTANCE_NAME].[ZONE].c.[PROJECT_ID].internal when using zonal DNS.
     */
    hostname?: string | null;
    /**
     * Optional. Encrypts suspended data for an instance with a customer-managed encryption key.
     */
    instanceEncryptionKey?: Schema$CustomerEncryptionKey;
    /**
     * Optional. KeyRevocationActionType of the instance.
     */
    keyRevocationActionType?: string | null;
    /**
     * Optional. Labels to apply to this instance.
     */
    labels?: {[key: string]: string} | null;
    /**
     * Optional. Full or partial URL of the machine type resource to use for this instance.
     */
    machineType?: string | null;
    /**
     * Optional. This includes custom metadata and predefined keys.
     */
    metadata?: Schema$Metadata;
    /**
     * Optional. Minimum CPU platform to use for this instance.
     */
    minCpuPlatform?: string | null;
    /**
     * Required. Name of the compute instance.
     */
    name?: string | null;
    /**
     * Optional. An array of network configurations for this instance. These specify how interfaces are configured to interact with other network services, such as connecting to the internet. Multiple interfaces are supported per instance. Required to restore in different project or region.
     */
    networkInterfaces?: Schema$NetworkInterface[];
    /**
     * Optional. Configure network performance such as egress bandwidth tier.
     */
    networkPerformanceConfig?: Schema$NetworkPerformanceConfig;
    /**
     * Input only. Additional params passed with the request, but not persisted as part of resource payload.
     */
    params?: Schema$InstanceParams;
    /**
     * Optional. The private IPv6 google access type for the VM. If not specified, use INHERIT_FROM_SUBNETWORK as default.
     */
    privateIpv6GoogleAccess?: string | null;
    /**
     * Optional. Specifies the reservations that this instance can consume from.
     */
    reservationAffinity?: Schema$AllocationAffinity;
    /**
     * Optional. Resource policies applied to this instance. By default, no resource policies will be applied.
     */
    resourcePolicies?: string[] | null;
    /**
     * Optional. Sets the scheduling options for this instance.
     */
    scheduling?: Schema$Scheduling;
    /**
     * Optional. A list of service accounts, with their specified scopes, authorized for this instance. Only one service account per VM instance is supported.
     */
    serviceAccounts?: Schema$ServiceAccount[];
    /**
     * Optional. Tags to apply to this instance. Tags are used to identify valid sources or targets for network firewalls and are specified by the client during instance creation.
     */
    tags?: Schema$Tags;
  }
  /**
   * ComputeInstanceTargetEnvironment represents Compute Engine target environment to be used during restore.
   */
  export interface Schema$ComputeInstanceTargetEnvironment {
    /**
     * Required. Target project for the Compute Engine instance.
     */
    project?: string | null;
    /**
     * Optional. Whether to use the project service account for the Compute Engine instance restore.
     */
    useProjectServiceAccount?: boolean | null;
    /**
     * Required. The zone of the Compute Engine instance.
     */
    zone?: string | null;
  }
  /**
   * A set of Confidential Instance options.
   */
  export interface Schema$ConfidentialInstanceConfig {
    /**
     * Optional. Defines whether the instance should have confidential compute enabled.
     */
    enableConfidentialCompute?: boolean | null;
  }
  /**
   * Criteria specifies a set of criteria for matching resources.
   */
  export interface Schema$Criteria {
    /**
     * Required. A list of matching conditions that a resource must meet to be protected by the policy.
     */
    matchingConditions?: Schema$MatchingCondition[];
  }
  /**
   * A customer-supplied encryption key.
   */
  export interface Schema$CustomerEncryptionKey {
    /**
     * Optional. The name of the encryption key that is stored in Google Cloud KMS.
     */
    kmsKeyName?: string | null;
    /**
     * Optional. The service account being used for the encryption request for the given KMS key. If absent, the Compute Engine default service account is used.
     */
    kmsKeyServiceAccount?: string | null;
    /**
     * Optional. Specifies a 256-bit customer-supplied encryption key.
     */
    rawKey?: string | null;
    /**
     * Optional. RSA-wrapped 2048-bit customer-supplied encryption key to either encrypt or decrypt this resource.
     */
    rsaEncryptedKey?: string | null;
  }
  /**
   * Message describing a DataSource object. Datasource object used to represent Datasource details for both admin and basic view.
   */
  export interface Schema$DataSource {
    /**
     * Output only. This field is set to true if the backup is blocked by vault access restriction.
     */
    backupBlockedByVaultAccessRestriction?: boolean | null;
    /**
     * Output only. Details of how the resource is configured for backup.
     */
    backupConfigInfo?: Schema$BackupConfigInfo;
    /**
     * Number of backups in the data source.
     */
    backupCount?: string | null;
    /**
     * Output only. The backup configuration state.
     */
    configState?: string | null;
    /**
     * Output only. The time when the instance was created.
     */
    createTime?: string | null;
    /**
     * The backed up resource is a backup appliance application.
     */
    dataSourceBackupApplianceApplication?: Schema$DataSourceBackupApplianceApplication;
    /**
     * The backed up resource is a Google Cloud resource. The word 'DataSource' was included in the names to indicate that this is the representation of the Google Cloud resource used within the DataSource object.
     */
    dataSourceGcpResource?: Schema$DataSourceGcpResource;
    /**
     * Server specified ETag for the ManagementServer resource to prevent simultaneous updates from overwiting each other.
     */
    etag?: string | null;
    /**
     * Optional. Resource labels to represent user provided metadata. No labels currently defined:
     */
    labels?: {[key: string]: string} | null;
    /**
     * Output only. Identifier. Name of the datasource to create. It must have the format`"projects/{project\}/locations/{location\}/backupVaults/{backupvault\}/dataSources/{datasource\}"`. `{datasource\}` cannot be changed after creation. It must be between 3-63 characters long and must be unique within the backup vault.
     */
    name?: string | null;
    /**
     * Output only. The DataSource resource instance state.
     */
    state?: string | null;
    /**
     * The number of bytes (metadata and data) stored in this datasource.
     */
    totalStoredBytes?: string | null;
    /**
     * Output only. The time when the instance was updated.
     */
    updateTime?: string | null;
  }
  /**
   * BackupApplianceApplication describes a Source Resource when it is an application backed up by a BackupAppliance.
   */
  export interface Schema$DataSourceBackupApplianceApplication {
    /**
     * Appliance Id of the Backup Appliance.
     */
    applianceId?: string | null;
    /**
     * The appid field of the application within the Backup Appliance.
     */
    applicationId?: string | null;
    /**
     * The name of the Application as known to the Backup Appliance.
     */
    applicationName?: string | null;
    /**
     * Appliance name.
     */
    backupAppliance?: string | null;
    /**
     * Hostid of the application host.
     */
    hostId?: string | null;
    /**
     * Hostname of the host where the application is running.
     */
    hostname?: string | null;
    /**
     * The type of the application. e.g. VMBackup
     */
    type?: string | null;
  }
  /**
   * Information of backup configuration on the DataSource.
   */
  export interface Schema$DataSourceBackupConfigInfo {
    /**
     * Output only. The status of the last backup in this DataSource
     */
    lastBackupState?: string | null;
    /**
     * Output only. Timestamp of the last successful backup to this DataSource.
     */
    lastSuccessfulBackupConsistencyTime?: string | null;
  }
  /**
   * DataSourceGcpResource is used for protected resources that are Google Cloud Resources. This name is easeier to understand than GcpResourceDataSource or GcpDataSourceResource
   */
  export interface Schema$DataSourceGcpResource {
    /**
     * Output only. AlloyDBClusterDataSourceProperties has a subset of AlloyDB cluster properties that are useful at the Datasource level. Currently none of its child properties are auditable. If new auditable properties are added, the AUDIT annotation should be added.
     */
    alloyDbClusterDatasourceProperties?: Schema$AlloyDBClusterDataSourceProperties;
    /**
     * Output only. CloudSqlInstanceDataSourceProperties has a subset of Cloud SQL Instance properties that are useful at the Datasource level.
     */
    cloudSqlInstanceDatasourceProperties?: Schema$CloudSqlInstanceDataSourceProperties;
    /**
     * ComputeInstanceDataSourceProperties has a subset of Compute Instance properties that are useful at the Datasource level.
     */
    computeInstanceDatasourceProperties?: Schema$ComputeInstanceDataSourceProperties;
    /**
     * DiskDataSourceProperties has a subset of Disk properties that are useful at the Datasource level.
     */
    diskDatasourceProperties?: Schema$DiskDataSourceProperties;
    /**
     * Output only. FilestoreInstanceDataSourceProperties has a subset of FileStore instance properties that are useful at the Datasource level.
     */
    filestoreInstanceDatasourceProperties?: Schema$FilestoreInstanceDataSourceProperties;
    /**
     * Output only. Full resource pathname URL of the source Google Cloud resource.
     */
    gcpResourcename?: string | null;
    /**
     * Location of the resource: //"global"/"unspecified".
     */
    location?: string | null;
    /**
     * Output only. NetAppVolumeDataSourceProperties has a subset of NetApp Volume properties that are useful at the Datasource level.
     */
    netappVolumeDatasourceProperties?: Schema$NetAppVolumeDataSourceProperties;
    /**
     * The type of the Google Cloud resource. Use the Unified Resource Type, eg. compute.googleapis.com/Instance.
     */
    type?: string | null;
  }
  /**
   * The Google Cloud resource that the DataSource is associated with.
   */
  export interface Schema$DataSourceGcpResourceInfo {
    /**
     * Output only. The properties of the AlloyDB cluster.
     */
    alloyDbClusterProperties?: Schema$AlloyDBClusterDataSourceReferenceProperties;
    /**
     * Output only. The properties of the Cloud SQL instance.
     */
    cloudSqlInstanceProperties?: Schema$CloudSqlInstanceDataSourceReferenceProperties;
    /**
     * Output only. The properties of the Filestore instance.
     */
    filestoreInstanceProperties?: Schema$FilestoreInstanceDataSourceReferenceProperties;
    /**
     * Output only. The resource name of the Google Cloud resource. Ex: projects/{project\}/zones/{zone\}/instances/{instance\}
     */
    gcpResourcename?: string | null;
    /**
     * Output only. The location of the Google Cloud resource. Ex: //"global"/"unspecified"
     */
    location?: string | null;
    /**
     * Output only. The properties of the NetApp volume.
     */
    netappVolumeProperties?: Schema$NetAppVolumeDataSourceReferenceProperties;
    /**
     * Output only. The type of the Google Cloud resource. Ex: compute.googleapis.com/Instance
     */
    type?: string | null;
  }
  /**
   * DataSourceReference is a reference to a DataSource resource.
   */
  export interface Schema$DataSourceReference {
    /**
     * Output only. The time when the DataSourceReference was created.
     */
    createTime?: string | null;
    /**
     * Output only. The resource name of the DataSource. Format: projects/{project\}/locations/{location\}/backupVaults/{backupVault\}/dataSources/{dataSource\}
     */
    dataSource?: string | null;
    /**
     * Output only. Information of backup configuration on the DataSource.
     */
    dataSourceBackupConfigInfo?: Schema$DataSourceBackupConfigInfo;
    /**
     * Output only. The backup configuration state of the DataSource.
     */
    dataSourceBackupConfigState?: string | null;
    /**
     * Output only. Number of backups in the DataSource.
     */
    dataSourceBackupCount?: string | null;
    /**
     * Output only. The Google Cloud resource that the DataSource is associated with.
     */
    dataSourceGcpResourceInfo?: Schema$DataSourceGcpResourceInfo;
    /**
     * Identifier. The resource name of the DataSourceReference. Format: projects/{project\}/locations/{location\}/dataSourceReferences/{data_source_reference\}
     */
    name?: string | null;
    /**
     * Output only. Total size of the storage used by all backup resources for the referenced datasource.
     */
    totalStoredBytes?: string | null;
  }
  /**
   * Properties for a disk backup plan.
   */
  export interface Schema$DiskBackupPlanProperties {
    /**
     * Optional. Indicates whether to perform a guest flush operation before taking a disk backup. When set to false, the system will create crash-consistent backups. Default value is false.
     */
    guestFlush?: boolean | null;
  }
  /**
   * DiskBackupProperties represents the properties of a Disk backup.
   */
  export interface Schema$DiskBackupProperties {
    /**
     * The access mode of the source disk.
     */
    accessMode?: string | null;
    /**
     * The architecture of the source disk. Valid values are ARM64 or X86_64.
     */
    architecture?: string | null;
    /**
     * A description of the source disk.
     */
    description?: string | null;
    /**
     * Indicates whether the source disk is using confidential compute mode.
     */
    enableConfidentialCompute?: boolean | null;
    /**
     * Optional. Defines if the guest flush is enabled for the source disk. Default value is false.
     */
    guestFlush?: boolean | null;
    /**
     * A list of guest OS features that are applicable to this backup.
     */
    guestOsFeature?: Schema$GuestOsFeature[];
    /**
     * The labels of the source disk.
     */
    labels?: {[key: string]: string} | null;
    /**
     * A list of publicly available licenses that are applicable to this backup. This is applicable if the original image had licenses attached, e.g. Windows image.
     */
    licenses?: string[] | null;
    /**
     * The physical block size of the source disk.
     */
    physicalBlockSizeBytes?: string | null;
    /**
     * The number of IOPS provisioned for the source disk.
     */
    provisionedIops?: string | null;
    /**
     * The number of throughput provisioned for the source disk.
     */
    provisionedThroughput?: string | null;
    /**
     * Region and zone are mutually exclusive fields. The URL of the region of the source disk.
     */
    region?: string | null;
    /**
     * The URL of the Zones where the source disk should be replicated.
     */
    replicaZones?: string[] | null;
    /**
     * Size(in GB) of the source disk.
     */
    sizeGb?: string | null;
    /**
     * The source disk used to create this backup.
     */
    sourceDisk?: string | null;
    /**
     * The storage pool of the source disk.
     */
    storagePool?: string | null;
    /**
     * The URL of the type of the disk.
     */
    type?: string | null;
    /**
     * The URL of the Zone where the source disk.
     */
    zone?: string | null;
  }
  /**
   * DiskDataSourceProperties represents the properties of a Disk resource that are stored in the DataSource. .
   */
  export interface Schema$DiskDataSourceProperties {
    /**
     * The description of the disk.
     */
    description?: string | null;
    /**
     * Name of the disk backed up by the datasource.
     */
    name?: string | null;
    /**
     * The size of the disk in GB.
     */
    sizeGb?: string | null;
    /**
     * The type of the disk.
     */
    type?: string | null;
  }
  /**
   * Message for selective disk backup exclusion labels.
   */
  export interface Schema$DiskExclusionLabels {
    /**
     * Optional. Labels used to identify disks for exclusion from the backup. If a disk carries any this label.
     */
    labels?: Schema$LabelKeyValPair[];
  }
  /**
   * DiskRestoreProperties represents the properties of a Disk restore.
   */
  export interface Schema$DiskRestoreProperties {
    /**
     * Optional. The access mode of the disk.
     */
    accessMode?: string | null;
    /**
     * Optional. The architecture of the source disk. Valid values are ARM64 or X86_64.
     */
    architecture?: string | null;
    /**
     * Optional. An optional description of this resource. Provide this property when you create the resource.
     */
    description?: string | null;
    /**
     * Optional. Encrypts the disk using a customer-supplied encryption key or a customer-managed encryption key.
     */
    diskEncryptionKey?: Schema$CustomerEncryptionKey;
    /**
     * Optional. Indicates whether this disk is using confidential compute mode. Encryption with a Cloud KMS key is required to enable this option.
     */
    enableConfidentialCompute?: boolean | null;
    /**
     * Optional. A list of features to enable in the guest operating system. This is applicable only for bootable images.
     */
    guestOsFeature?: Schema$GuestOsFeature[];
    /**
     * Options for creating a disk from a source Compute Instance backup.
     */
    instanceBackupSource?: Schema$RestoreDiskFromInstanceOptions;
    /**
     * Optional. Labels to apply to this disk. These can be modified later using setLabels method. Label values can be empty.
     */
    labels?: {[key: string]: string} | null;
    /**
     * Optional. A list of publicly available licenses that are applicable to this backup. This is applicable if the original image had licenses attached, e.g. Windows image
     */
    licenses?: string[] | null;
    /**
     * Required. Name of the disk.
     */
    name?: string | null;
    /**
     * Optional. Physical block size of the persistent disk, in bytes. If not present in a request, a default value is used. Currently, the supported size is 4096.
     */
    physicalBlockSizeBytes?: string | null;
    /**
     * Optional. Indicates how many IOPS to provision for the disk. This sets the number of I/O operations per second that the disk can handle.
     */
    provisionedIops?: string | null;
    /**
     * Optional. Indicates how much throughput to provision for the disk. This sets the number of throughput MB per second that the disk can handle.
     */
    provisionedThroughput?: string | null;
    /**
     * Optional. Resource manager tags to be bound to the disk.
     */
    resourceManagerTags?: {[key: string]: string} | null;
    /**
     * Optional. Resource policies applied to this disk.
     */
    resourcePolicy?: string[] | null;
    /**
     * Required. The size of the disk in GB.
     */
    sizeGb?: string | null;
    /**
     * Optional. The storage pool in which the new disk is created. You can provide this as a partial or full URL to the resource.
     */
    storagePool?: string | null;
    /**
     * Required. URL of the disk type resource describing which disk type to use to create the disk.
     */
    type?: string | null;
  }
  /**
   * DiskTargetEnvironment represents the target environment for the disk.
   */
  export interface Schema$DiskTargetEnvironment {
    /**
     * Required. Target project for the disk.
     */
    project?: string | null;
    /**
     * Optional. Whether to use the project service account for the disk restore.
     */
    useProjectServiceAccount?: boolean | null;
    /**
     * Required. Target zone for the disk.
     */
    zone?: string | null;
  }
  /**
   * A set of Display Device options
   */
  export interface Schema$DisplayDevice {
    /**
     * Optional. Enables display for the Compute Engine VM
     */
    enableDisplay?: boolean | null;
  }
  /**
   * A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); \}
   */
  export interface Schema$Empty {}
  /**
   * Message describing the EncryptionConfig of backup vault. This determines how data within the vault is encrypted at rest.
   */
  export interface Schema$EncryptionConfig {
    /**
     * Optional. The Cloud KMS key name to encrypt backups in this backup vault. Must be in the same region as the vault. Some workload backups like compute disk backups may use their inherited source key instead. Format: projects/{project\}/locations/{location\}/keyRings/{ring\}/cryptoKeys/{key\}
     */
    kmsKeyName?: string | null;
  }
  /**
   * Request message for ending a trial.
   */
  export interface Schema$EndTrialRequest {
    /**
     * Required. The reason for ending the trial.
     */
    endReason?: string | null;
  }
  /**
   * A key/value pair to be used for storing metadata.
   */
  export interface Schema$Entry {
    /**
     * Optional. Key for the metadata entry.
     */
    key?: string | null;
    /**
     * Optional. Value for the metadata entry. These are free-form strings, and only have meaning as interpreted by the image running in the instance. The only restriction placed on values is that their size must be less than or equal to 262144 bytes (256 KiB).
     */
    value?: string | null;
  }
  /**
   * Summary of the last execution.
   */
  export interface Schema$ExecutionSummary {
    /**
     * Output only. The resource name of the last execution. Format: `projects/{project\}/locations/{location\}/restoreTemplates/{restore_template\}/executions/{execution\}`
     */
    lastExecution?: string | null;
    /**
     * Output only. The state of the last execution.
     */
    lastExecutionState?: string | null;
  }
  /**
   * Represents a textual expression in the Common Expression Language (CEL) syntax. CEL is a C-like expression language. The syntax and semantics of CEL are documented at https://github.com/google/cel-spec. Example (Comparison): title: "Summary size limit" description: "Determines if a summary is less than 100 chars" expression: "document.summary.size() < 100" Example (Equality): title: "Requestor is owner" description: "Determines if requestor is the document owner" expression: "document.owner == request.auth.claims.email" Example (Logic): title: "Public documents" description: "Determine whether the document should be publicly visible" expression: "document.type != 'private' && document.type != 'internal'" Example (Data Manipulation): title: "Notification string" description: "Create a notification string with a timestamp." expression: "'New message received at ' + string(document.create_time)" The exact variables and functions that may be referenced within an expression are determined by the service that evaluates it. See the service documentation for additional information.
   */
  export interface Schema$Expr {
    /**
     * Optional. Description of the expression. This is a longer text which describes the expression, e.g. when hovered over it in a UI.
     */
    description?: string | null;
    /**
     * Textual representation of an expression in Common Expression Language syntax.
     */
    expression?: string | null;
    /**
     * Optional. String indicating the location of the expression for error reporting, e.g. a file name and a position in the file.
     */
    location?: string | null;
    /**
     * Optional. Title for the expression, i.e. a short string describing its purpose. This can be used e.g. in UIs which allow to enter the expression.
     */
    title?: string | null;
  }
  /**
   * Request message for FetchAccessToken.
   */
  export interface Schema$FetchAccessTokenRequest {
    /**
     * Required. The generation of the backup to update.
     */
    generationId?: number | null;
  }
  /**
   * Response message for FetchAccessToken.
   */
  export interface Schema$FetchAccessTokenResponse {
    /**
     * The token is valid until this time.
     */
    expireTime?: string | null;
    /**
     * The location in bucket that can be used for reading.
     */
    readLocation?: string | null;
    /**
     * Input only. The downscoped token that was created.
     */
    token?: string | null;
    /**
     * The location in bucket that can be used for writing.
     */
    writeLocation?: string | null;
  }
  /**
   * Response for the FetchBackupPlanAssociationsForResourceType method.
   */
  export interface Schema$FetchBackupPlanAssociationsForResourceTypeResponse {
    /**
     * Output only. The BackupPlanAssociations from the specified parent.
     */
    backupPlanAssociations?: Schema$BackupPlanAssociation[];
    /**
     * Output only. A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.
     */
    nextPageToken?: string | null;
  }
  /**
   * Response for the FetchBackupsForResourceType method.
   */
  export interface Schema$FetchBackupsForResourceTypeResponse {
    /**
     * The Backups from the specified parent.
     */
    backups?: Schema$Backup[];
    /**
     * A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.
     */
    nextPageToken?: string | null;
  }
  /**
   * Response for the FetchDataSourceReferencesForResourceType method.
   */
  export interface Schema$FetchDataSourceReferencesForResourceTypeResponse {
    /**
     * The DataSourceReferences from the specified parent.
     */
    dataSourceReferences?: Schema$DataSourceReference[];
    /**
     * A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.
     */
    nextPageToken?: string | null;
  }
  /**
   * Request message for GetMsComplianceMetadata
   */
  export interface Schema$FetchMsComplianceMetadataRequest {
    /**
     * Required. The project id of the target project
     */
    projectId?: string | null;
  }
  /**
   * Response message for GetMsComplianceMetadata
   */
  export interface Schema$FetchMsComplianceMetadataResponse {
    /**
     * The ms compliance metadata of the target project, if the project is an Assured Workloads project, values will be true, otherwise false.
     */
    isAssuredWorkload?: boolean | null;
  }
  /**
   * Response for FetchResourceBackupConfigs.
   */
  export interface Schema$FetchResourceBackupConfigsResponse {
    /**
     * A token identifying a page of results the server should return.
     */
    nextPageToken?: string | null;
    /**
     * The list of ResourceBackupConfigs for the specified scope.
     */
    resourceBackupConfigs?: Schema$ResourceBackupConfig[];
  }
  /**
   * Response message for fetching usable BackupVaults.
   */
  export interface Schema$FetchUsableBackupVaultsResponse {
    /**
     * The list of BackupVault instances in the project for the specified location. If the '{location\}' value in the request is "-", the response contains a list of instances from all locations. In case any location is unreachable, the response will only return backup vaults in reachable locations and the 'unreachable' field will be populated with a list of unreachable locations.
     */
    backupVaults?: Schema$BackupVault[];
    /**
     * A token identifying a page of results the server should return.
     */
    nextPageToken?: string | null;
    /**
     * Locations that could not be reached.
     */
    unreachable?: string[] | null;
  }
  /**
   * Filestore instance's BPA properties.
   */
  export interface Schema$FilestoreInstanceBackupPlanAssociationProperties {
    /**
     * Output only. The time when the instance was created.
     */
    instanceCreateTime?: string | null;
  }
  /**
   * FilestoreInstanceBackupProperties represents the properties of a Filestore instance that are backed up by the datasource. .
   */
  export interface Schema$FilestoreInstanceBackupProperties {
    /**
     * Output only. The source instance of the backup.
     */
    sourceInstance?: string | null;
  }
  /**
   * FilestoreInstanceDataSourceProperties represents the properties of a Filestore resource that are stored in the DataSource. .
   */
  export interface Schema$FilestoreInstanceDataSourceProperties {
    /**
     * Output only. The instance creation timestamp.
     */
    instanceCreateTime?: string | null;
    /**
     * Output only. Name of the Filestore instance backed up by the datasource.
     */
    name?: string | null;
  }
  /**
   * FilestoreInstanceDataSourceReferenceProperties represents the properties of a Filestore resource that are stored in the DataSourceReference. .
   */
  export interface Schema$FilestoreInstanceDataSourceReferenceProperties {
    /**
     * Output only. The instance creation timestamp.
     */
    instanceCreateTime?: string | null;
    /**
     * Output only. Name of the Filestore instance backed up by the datasource. Format: projects/{project\}/instances/{instance\}
     */
    name?: string | null;
  }
  /**
   * Message for finalizing a Backup.
   */
  export interface Schema$FinalizeBackupRequest {
    /**
     * Required. Resource ID of the Backup resource to be finalized. This must be the same backup_id that was used in the InitiateBackupRequest.
     */
    backupId?: string | null;
    /**
     * The point in time when this backup was captured from the source. This will be assigned to the consistency_time field of the newly created Backup.
     */
    consistencyTime?: string | null;
    /**
     * This will be assigned to the description field of the newly created Backup.
     */
    description?: string | null;
    /**
     * The latest timestamp of data available in this Backup. This will be set on the newly created Backup.
     */
    recoveryRangeEndTime?: string | null;
    /**
     * The earliest timestamp of data available in this Backup. This will set on the newly created Backup.
     */
    recoveryRangeStartTime?: string | null;
    /**
     * Optional. An optional request ID to identify requests. Specify a unique request ID so that if you must retry your request, the server will know to ignore the request if it has already been completed. The server will guarantee that for at least 60 minutes after the first request. For example, consider a situation where you make an initial request and the request times out. If you make the request again with the same request ID, the server can check if original operation with the same request ID was received, and if so, will ignore the second request. This prevents clients from accidentally creating duplicate commitments. The request ID must be a valid UUID with the exception that zero UUID is not supported (00000000-0000-0000-0000-000000000000).
     */
    requestId?: string | null;
    /**
     * The ExpireTime on the backup will be set to FinalizeTime plus this duration. If the resulting ExpireTime is less than EnforcedRetentionEndTime, then ExpireTime is set to EnforcedRetentionEndTime.
     */
    retentionDuration?: string | null;
  }
  /**
   * GcpBackupConfig captures the Backup configuration details for Google Cloud resources. All Google Cloud resources regardless of type are protected with backup plan associations.
   */
  export interface Schema$GcpBackupConfig {
    /**
     * Output only. The resource name of the `AutoProtectionPolicyBinding` that manages this datasource, if any. Format: `projects/{project\}/locations/{location\}/autoProtectionPolicies/{policy\}/bindings/{binding\}`.
     */
    autoProtectionPolicyBinding?: string | null;
    /**
     * The name of the backup plan.
     */
    backupPlan?: string | null;
    /**
     * The name of the backup plan association.
     */
    backupPlanAssociation?: string | null;
    /**
     * The description of the backup plan.
     */
    backupPlanDescription?: string | null;
    /**
     * The user friendly id of the backup plan revision. E.g. v0, v1 etc.
     */
    backupPlanRevisionId?: string | null;
    /**
     * The name of the backup plan revision.
     */
    backupPlanRevisionName?: string | null;
    /**
     * The names of the backup plan rules which point to this backupvault
     */
    backupPlanRules?: string[] | null;
  }
  /**
   * GCPBackupPlanInfo captures the plan configuration details of Google Cloud resources at the time of backup.
   */
  export interface Schema$GCPBackupPlanInfo {
    /**
     * Resource name of backup plan by which workload is protected at the time of the backup. Format: projects/{project\}/locations/{location\}/backupPlans/{backupPlanId\}
     */
    backupPlan?: string | null;
    /**
     * The user friendly id of the backup plan revision which triggered this backup in case of scheduled backup or used for on demand backup.
     */
    backupPlanRevisionId?: string | null;
    /**
     * Resource name of the backup plan revision which triggered this backup in case of scheduled backup or used for on demand backup. Format: projects/{project\}/locations/{location\}/backupPlans/{backupPlanId\}/revisions/{revisionId\}
     */
    backupPlanRevisionName?: string | null;
    /**
     * The rule id of the backup plan which triggered this backup in case of scheduled backup or used for
     */
    backupPlanRuleId?: string | null;
  }
  /**
   * Represents the metadata of the long-running operation.
   */
  export interface Schema$GoogleCloudBackupdrV1betaOperationMetadata {
    /**
     * Output only. AdditionalInfo contains additional Info related to backup plan association resource.
     */
    additionalInfo?: {[key: string]: string} | null;
    /**
     * Output only. API version used to start the operation.
     */
    apiVersion?: string | null;
    /**
     * Output only. The time the operation was created.
     */
    createTime?: string | null;
    /**
     * Output only. The time the operation finished running.
     */
    endTime?: string | null;
    /**
     * Output only. Identifies whether the user has requested cancellation of the operation. Operations that have successfully been cancelled have google.longrunning.Operation.error value with a google.rpc.Status.code of 1, corresponding to 'Code.CANCELLED'.
     */
    requestedCancellation?: boolean | null;
    /**
     * Output only. Human-readable status of the operation, if any.
     */
    statusMessage?: string | null;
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
   * Feature type of the Guest OS.
   */
  export interface Schema$GuestOsFeature {
    /**
     * The ID of a supported feature.
     */
    type?: string | null;
  }
  /**
   * Specifies the parameters to initialize this disk.
   */
  export interface Schema$InitializeParams {
    /**
     * Optional. Specifies the disk name. If not specified, the default is to use the name of the instance.
     */
    diskName?: string | null;
    /**
     * Optional. URL of the zone where the disk should be created. Required for each regional disk associated with the instance.
     */
    replicaZones?: string[] | null;
  }
  /**
   * Request message for initializing the service.
   */
  export interface Schema$InitializeServiceRequest {
    /**
     * Optional. The location where the BackupPlan will be created. This field is required for multi-region BackupVaults and is optional for regional BackupVaults. It is useful when creating a Backup Vault in a multi-region, allowing the BackupPlan to reside in a specific region within that multi-region. If this field is not provided, the BackupPlan will be created in the same location as specified in the `name` field.
     */
    backupPlanLocation?: string | null;
    /**
     * Optional. The configuration for initializing a Cloud SQL instance.
     */
    cloudSqlInstanceInitializationConfig?: Schema$CloudSqlInstanceInitializationConfig;
    /**
     * Optional. An optional request ID to identify requests. Specify a unique request ID so that if you must retry your request, the server will know to ignore the request if it has already been completed. The server will guarantee that for at least 60 minutes since the first request. For example, consider a situation where you make an initial request and t he request times out. If you make the request again with the same request ID, the server can check if original operation with the same request ID was received, and if so, will ignore the second request. This prevents clients from accidentally creating duplicate commitments. The request ID must be a valid UUID with the exception that zero UUID is not supported (00000000-0000-0000-0000-000000000000).
     */
    requestId?: string | null;
    /**
     * Required. The resource type to which the default service config will be applied. Examples include, "compute.googleapis.com/Instance" and "storage.googleapis.com/Bucket".
     */
    resourceType?: string | null;
    /**
     * Optional. If set to `true`, only provisions the Backup and DR service agent for the project and skips creating the default BackupVault and BackupPlan resources. When set to `true`, `validate_only` must also be set to `true`.
     */
    serviceAgentOnly?: boolean | null;
    /**
     * Optional. If set, validates the request and returns the result, but does not actually run it.
     */
    validateOnly?: boolean | null;
  }
  /**
   * request message for InitiateBackup.
   */
  export interface Schema$InitiateBackupRequest {
    /**
     * Required. Resource ID of the Backup resource.
     */
    backupId?: string | null;
    /**
     * Optional. An optional request ID to identify requests. Specify a unique request ID so that if you must retry your request, the server will know to ignore the request if it has already been completed. The server will guarantee that for at least 60 minutes since the first request. For example, consider a situation where you make an initial request and the request times out. If you make the request again with the same request ID, the server can check if original operation with the same request ID was received, and if so, will ignore the second request. This prevents clients from accidentally creating duplicate commitments. The request ID must be a valid UUID with the exception that zero UUID is not supported (00000000-0000-0000-0000-000000000000).
     */
    requestId?: string | null;
  }
  /**
   * Response message for InitiateBackup.
   */
  export interface Schema$InitiateBackupResponse {
    /**
     * The name of the backup that was created.
     */
    backup?: string | null;
    /**
     * The generation id of the base backup. It is needed for the incremental backups.
     */
    baseBackupGenerationId?: number | null;
    /**
     * The generation id of the new backup.
     */
    newBackupGenerationId?: number | null;
  }
  /**
   * Request message for initiating delete of an AutoProtectionPolicyBinding.
   */
  export interface Schema$InitiateDeleteAutoProtectionPolicyBindingRequest {
    /**
     * Optional. The current etag of the AutoProtectionPolicyBinding. If an etag is provided and does not match the current etag of the binding, deletion will be blocked and an ABORTED error will be returned.
     */
    etag?: string | null;
    /**
     * Optional. An optional request ID to identify requests. Specify a unique request ID so that if you must retry your request, the server will know to ignore the request if it has already been completed. The server will guarantee that for at least 60 minutes since the first request. The request ID must be a valid UUID with the exception that zero UUID is not supported (00000000-0000-0000-0000-000000000000).
     */
    requestId?: string | null;
  }
  /**
   * Additional instance params.
   */
  export interface Schema$InstanceParams {
    /**
     * Optional. Resource manager tags to be bound to the instance.
     */
    resourceManagerTags?: {[key: string]: string} | null;
  }
  /**
   * KeyValuePair defines a key-value pair for matching resource labels.
   */
  export interface Schema$KeyValuePair {
    /**
     * Required. The key of the label to match. This must be in the format `{label_key\}`. The key must match the regex Format:`\p{Ll\}\p{Lo\}{0,62\}`.
     */
    key?: string | null;
    /**
     * Required. The values of the label to match. There will be explicit “OR” between values of array. Each value must be in the format `{label_value\}`. The value must match the regex Format: `[\\p{Ll\}\\p{Lo\}\\p{N\}_-]{1,63\}`.
     */
    values?: string[] | null;
  }
  /**
   * Message for a label key-value pair.
   */
  export interface Schema$LabelKeyValPair {
    /**
     * Required. Key of the label. The key must follow the format: `\p{Ll\}\p{Lo\}{0,62\}`. This means the key must start with a lowercase letter or a lowercase international character, followed by zero or more lowercase letters, lowercase international characters, numbers, underscores, or dashes. The key must be at most 63 characters long. International characters are allowed.
     */
    key?: string | null;
    /**
     * Required. Value of the label. The value must follow the format: `[\p{Ll\}\p{Lo\}\p{N\}_-]{1,63\}`. This means the value must be one or more lowercase letters, lowercase international characters, numbers, underscores, or dashes. The value must be at most 63 characters long. International characters are allowed.
     */
    value?: string | null;
  }
  /**
   * Response message for ListAppliedAutoProtectionPolicies.
   */
  export interface Schema$ListAppliedAutoProtectionPoliciesResponse {
    /**
     * A list of the AppliedAutoProtectionPolicy resources found.
     */
    appliedAutoProtectionPolicies?: Schema$AppliedAutoProtectionPolicy[];
    /**
     * A token that can be sent as `page_token` to retrieve the next page.
     */
    nextPageToken?: string | null;
    /**
     * Unordered list. Locations that could not be reached.
     */
    unreachable?: string[] | null;
  }
  /**
   * Response message for ListAutoProtectionPolicies.
   */
  export interface Schema$ListAutoProtectionPoliciesResponse {
    /**
     * A list of the AutoProtectionPolicy resources found.
     */
    autoProtectionPolicies?: Schema$AutoProtectionPolicy[];
    /**
     * A token that can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.
     */
    nextPageToken?: string | null;
    /**
     * Unordered list. Locations that could not be reached.
     */
    unreachable?: string[] | null;
  }
  /**
   * Response message for ListAutoProtectionPolicyBindings.
   */
  export interface Schema$ListAutoProtectionPolicyBindingsResponse {
    /**
     * A list of the AutoProtectionPolicyBindings resources found.
     */
    autoProtectionPolicyBindings?: Schema$AutoProtectionPolicyBinding[];
    /**
     * A token that can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.
     */
    nextPageToken?: string | null;
    /**
     * Unordered list. Locations that could not be reached.
     */
    unreachable?: string[] | null;
  }
  /**
   * Response message for List BackupPlanAssociation
   */
  export interface Schema$ListBackupPlanAssociationsResponse {
    /**
     * The list of Backup Plan Associations in the project for the specified location. If the `{location\}` value in the request is "-", the response contains a list of instances from all locations. In case any location is unreachable, the response will only return backup plan associations in reachable locations and the 'unreachable' field will be populated with a list of unreachable locations.
     */
    backupPlanAssociations?: Schema$BackupPlanAssociation[];
    /**
     * A token identifying a page of results the server should return.
     */
    nextPageToken?: string | null;
    /**
     * Locations that could not be reached.
     */
    unreachable?: string[] | null;
  }
  /**
   * The response message for getting a list of `BackupPlanRevision`.
   */
  export interface Schema$ListBackupPlanRevisionsResponse {
    /**
     * The list of `BackupPlanRevisions` in the project for the specified location. If the `{location\}` value in the request is "-", the response contains a list of resources from all locations. In case any location is unreachable, the response will only return backup plans in reachable locations and the 'unreachable' field will be populated with a list of unreachable locations.
     */
    backupPlanRevisions?: Schema$BackupPlanRevision[];
    /**
     * A token which may be sent as page_token in a subsequent `ListBackupPlanRevisions` call to retrieve the next page of results. If this field is omitted or empty, then there are no more results to return.
     */
    nextPageToken?: string | null;
    /**
     * Locations that could not be reached.
     */
    unreachable?: string[] | null;
  }
  /**
   * The response message for getting a list of `BackupPlan`.
   */
  export interface Schema$ListBackupPlansResponse {
    /**
     * The list of `BackupPlans` in the project for the specified location. If the `{location\}` value in the request is "-", the response contains a list of resources from all locations. In case any location is unreachable, the response will only return backup plans in reachable locations and the 'unreachable' field will be populated with a list of unreachable locations. BackupPlan
     */
    backupPlans?: Schema$BackupPlan[];
    /**
     * A token which may be sent as page_token in a subsequent `ListBackupPlans` call to retrieve the next page of results. If this field is omitted or empty, then there are no more results to return.
     */
    nextPageToken?: string | null;
    /**
     * Locations that could not be reached.
     */
    unreachable?: string[] | null;
  }
  /**
   * Response message for listing Backups.
   */
  export interface Schema$ListBackupsResponse {
    /**
     * The list of Backup instances in the project for the specified location. If the '{location\}' value in the request is "-", the response contains a list of instances from all locations. In case any location is unreachable, the response will only return data sources in reachable locations and the 'unreachable' field will be populated with a list of unreachable locations.
     */
    backups?: Schema$Backup[];
    /**
     * A token identifying a page of results the server should return.
     */
    nextPageToken?: string | null;
    /**
     * Locations that could not be reached.
     */
    unreachable?: string[] | null;
  }
  /**
   * Response message for listing BackupVaults.
   */
  export interface Schema$ListBackupVaultsResponse {
    /**
     * The list of BackupVault instances in the project for the specified location. If the '{location\}' value in the request is "-", the response contains a list of instances from all locations. In case any location is unreachable, the response will only return backup vaults in reachable locations and the 'unreachable' field will be populated with a list of unreachable locations.
     */
    backupVaults?: Schema$BackupVault[];
    /**
     * A token identifying a page of results the server should return.
     */
    nextPageToken?: string | null;
    /**
     * Locations that could not be reached.
     */
    unreachable?: string[] | null;
  }
  /**
   * The response message for getting a list of `BindingMatchingResources`.
   */
  export interface Schema$ListBindingMatchingResourcesResponse {
    /**
     * The list of `BindingMatchingResources` in the project,location for the specified binding.
     */
    matchingResources?: Schema$BindingMatchingResource[];
    /**
     * A token which may be sent as page_token in a subsequent `ListBindingMatchingResources` call to retrieve the next page of results. If this field is omitted or empty, then there are no more results to return.
     */
    nextPageToken?: string | null;
  }
  /**
   * Response for the ListDataSourceReferences method.
   */
  export interface Schema$ListDataSourceReferencesResponse {
    /**
     * The DataSourceReferences from the specified parent.
     */
    dataSourceReferences?: Schema$DataSourceReference[];
    /**
     * A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.
     */
    nextPageToken?: string | null;
    /**
     * Locations that could not be reached.
     */
    unreachable?: string[] | null;
  }
  /**
   * Response message for listing DataSources.
   */
  export interface Schema$ListDataSourcesResponse {
    /**
     * The list of DataSource instances in the project for the specified location. If the '{location\}' value in the request is "-", the response contains a list of instances from all locations. In case any location is unreachable, the response will only return data sources in reachable locations and the 'unreachable' field will be populated with a list of unreachable locations.
     */
    dataSources?: Schema$DataSource[];
    /**
     * A token identifying a page of results the server should return.
     */
    nextPageToken?: string | null;
    /**
     * Locations that could not be reached.
     */
    unreachable?: string[] | null;
  }
  /**
   * The response message for Locations.ListLocations.
   */
  export interface Schema$ListLocationsResponse {
    /**
     * A list of locations that matches the specified filter in the request.
     */
    locations?: Schema$Location[];
    /**
     * The standard List next-page token.
     */
    nextPageToken?: string | null;
  }
  /**
   * Response message for listing management servers.
   */
  export interface Schema$ListManagementServersResponse {
    /**
     * The list of ManagementServer instances in the project for the specified location. If the '{location\}' value in the request is "-", the response contains a list of instances from all locations. In case any location is unreachable, the response will only return management servers in reachable locations and the 'unreachable' field will be populated with a list of unreachable locations.
     */
    managementServers?: Schema$ManagementServer[];
    /**
     * A token identifying a page of results the server should return.
     */
    nextPageToken?: string | null;
    /**
     * Locations that could not be reached.
     */
    unreachable?: string[] | null;
  }
  /**
   * The response message for Operations.ListOperations.
   */
  export interface Schema$ListOperationsResponse {
    /**
     * The standard List next-page token.
     */
    nextPageToken?: string | null;
    /**
     * A list of operations that matches the specified filter in the request.
     */
    operations?: Schema$Operation[];
    /**
     * Unordered list. Unreachable resources. Populated when the request sets `ListOperationsRequest.return_partial_success` and reads across collections. For example, when attempting to list all resources across all supported locations.
     */
    unreachable?: string[] | null;
  }
  /**
   * Response for ListResourceBackupConfigs.
   */
  export interface Schema$ListResourceBackupConfigsResponse {
    /**
     * A token identifying a page of results the server should return.
     */
    nextPageToken?: string | null;
    /**
     * The list of ResourceBackupConfigs for the specified scope.
     */
    resourceBackupConfigs?: Schema$ResourceBackupConfig[];
  }
  /**
   * Response message for listing RestoreTemplateExecutions.
   */
  export interface Schema$ListRestoreTemplateExecutionsResponse {
    /**
     * A token identifying a page of results.
     */
    nextPageToken?: string | null;
    /**
     * The list of RestoreTemplateExecution instances.
     */
    restoreTemplateExecutions?: Schema$RestoreTemplateExecution[];
    /**
     * Locations that could not be reached.
     */
    unreachable?: string[] | null;
  }
  /**
   * Response message for listing RestoreTemplates.
   */
  export interface Schema$ListRestoreTemplatesResponse {
    /**
     * A token which may be sent as `page_token` in a subsequent `ListRestoreTemplates` call.
     */
    nextPageToken?: string | null;
    /**
     * The list of RestoreTemplates.
     */
    restoreTemplates?: Schema$RestoreTemplate[];
    /**
     * Locations that could not be reached.
     */
    unreachable?: string[] | null;
  }
  /**
   * Response message for ListRestoreVerificationPlanAssociations.
   */
  export interface Schema$ListRestoreVerificationPlanAssociationsResponse {
    /**
     * A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.
     */
    nextPageToken?: string | null;
    /**
     * The list of RestoreVerificationPlanAssociations.
     */
    restoreVerificationPlanAssociations?: Schema$RestoreVerificationPlanAssociation[];
    /**
     * Unordered list. Locations that could not be reached.
     */
    unreachable?: string[] | null;
  }
  /**
   * The response message for getting a list of `RestoreVerificationPlans`.
   */
  export interface Schema$ListRestoreVerificationPlansResponse {
    /**
     * A token which may be sent as page_token in a subsequent `ListRestoreVerificationPlans` call to retrieve the next page of results. If this field is omitted or empty, then there are no more results to return.
     */
    nextPageToken?: string | null;
    /**
     * The list of `RestoreVerificationPlans` in the project for the specified location. If the `{location\}` value in the request is "-", the response contains a list of resources from all locations. In case any location is unreachable, the response will only return restore verification plans in reachable locations and the 'unreachable' field will be populated with a list of unreachable locations.
     */
    restoreVerificationPlans?: Schema$RestoreVerificationPlan[];
    /**
     * Locations that could not be reached.
     */
    unreachable?: string[] | null;
  }
  /**
   * A resource that represents a Google Cloud location.
   */
  export interface Schema$Location {
    /**
     * The friendly name for this location, typically a nearby city name. For example, "Tokyo".
     */
    displayName?: string | null;
    /**
     * Cross-service attributes for the location. For example {"cloud.googleapis.com/region": "us-east1"\}
     */
    labels?: {[key: string]: string} | null;
    /**
     * The canonical id for this location. For example: `"us-east1"`.
     */
    locationId?: string | null;
    /**
     * Service-specific metadata. For example the available capacity at the given location.
     */
    metadata?: {[key: string]: any} | null;
    /**
     * Resource name for the location, which may vary between implementations. For example: `"projects/example-project/locations/us-east1"`
     */
    name?: string | null;
  }
  export interface Schema$LocationMetadata {
    /**
     * List of features that are not supported in the location.
     */
    unsupportedFeatures?: string[] | null;
  }
  /**
   * ManagementServer describes a single BackupDR ManagementServer instance.
   */
  export interface Schema$ManagementServer {
    /**
     * Output only. The hostname or ip address of the exposed AGM endpoints, used by BAs to connect to BA proxy.
     */
    baProxyUri?: string[] | null;
    /**
     * Output only. The time when the instance was created.
     */
    createTime?: string | null;
    /**
     * Optional. The description of the ManagementServer instance (2048 characters or less).
     */
    description?: string | null;
    /**
     * Optional. Server specified ETag for the ManagementServer resource to prevent simultaneous updates from overwiting each other.
     */
    etag?: string | null;
    /**
     * Optional. Resource labels to represent user provided metadata. Labels currently defined: 1. migrate_from_go= If set to true, the MS is created in migration ready mode.
     */
    labels?: {[key: string]: string} | null;
    /**
     * Output only. The hostname or ip address of the exposed AGM endpoints, used by clients to connect to AGM/RD graphical user interface and APIs.
     */
    managementUri?: Schema$ManagementURI;
    /**
     * Output only. Identifier. The resource name.
     */
    name?: string | null;
    /**
     * Optional. VPC networks to which the ManagementServer instance is connected. For this version, only a single network is supported. This field is optional if MS is created without PSA
     */
    networks?: Schema$NetworkConfig[];
    /**
     * Output only. The OAuth 2.0 client id is required to make API calls to the Backup and DR instance API of this ManagementServer. This is the value that should be provided in the 'aud' field of the OIDC ID Token (see openid specification https://openid.net/specs/openid-connect-core-1_0.html#IDToken).
     */
    oauth2ClientId?: string | null;
    /**
     * Output only. Reserved for future use.
     */
    satisfiesPzi?: boolean | null;
    /**
     * Output only. Reserved for future use.
     */
    satisfiesPzs?: boolean | null;
    /**
     * Output only. The ManagementServer state.
     */
    state?: string | null;
    /**
     * Optional. The type of the ManagementServer resource.
     */
    type?: string | null;
    /**
     * Output only. The time when the instance was updated.
     */
    updateTime?: string | null;
    /**
     * Output only. The hostnames of the exposed AGM endpoints for both types of user i.e. 1p and 3p, used to connect AGM/RM UI.
     */
    workforceIdentityBasedManagementUri?: Schema$WorkforceIdentityBasedManagementURI;
    /**
     * Output only. The OAuth client IDs for both types of user i.e. 1p and 3p.
     */
    workforceIdentityBasedOauth2ClientId?: Schema$WorkforceIdentityBasedOAuth2ClientID;
  }
  /**
   * ManagementURI for the Management Server resource.
   */
  export interface Schema$ManagementURI {
    /**
     * Output only. The ManagementServer AGM/RD API URL.
     */
    api?: string | null;
    /**
     * Output only. The ManagementServer AGM/RD WebUI URL.
     */
    webUi?: string | null;
  }
  /**
   * MatchingCondition specifies a set of conditions for matching resources.
   */
  export interface Schema$MatchingCondition {
    /**
     * Optional. A condition that matches resources based on their labels. For MVP, this is limited to a single label match.
     */
    labelCondition?: Schema$KeyValuePair;
  }
  /**
   * A metadata key/value entry.
   */
  export interface Schema$Metadata {
    /**
     * Optional. Array of key/value pairs. The total size of all keys and values must be less than 512 KB.
     */
    items?: Schema$Entry[];
  }
  /**
   * NetAppVolumeBackupPlanAssociationProperties represents NetApp Volume backup plan association properties in BackupPlanAssociation. .
   */
  export interface Schema$NetAppVolumeBackupPlanAssociationProperties {
    /**
     * Output only. The creation timestamp of the source resource.
     */
    sourceResourceCreateTime?: string | null;
  }
  /**
   * NetAppVolumeBackupProperties represents NetApp Volume backup properties in Backup. .
   */
  export interface Schema$NetAppVolumeBackupProperties {
    /**
     * Output only. The source volume of the Backup.
     */
    sourceResource?: string | null;
  }
  /**
   * NetAppVolumeDataSourceProperties represents NetApp Volume properties stored in DataSource. .
   */
  export interface Schema$NetAppVolumeDataSourceProperties {
    /**
     * Output only. The source volume represented by this DataSource.
     */
    sourceResource?: string | null;
    /**
     * Output only. The volume creation timestamp.
     */
    sourceResourceCreateTime?: string | null;
  }
  /**
   * NetAppVolumeDataSourceReferenceProperties represents NetApp Volume properties stored in DataSourceReference. .
   */
  export interface Schema$NetAppVolumeDataSourceReferenceProperties {
    /**
     * Output only. The source volume represented by this DataSourceReference.
     */
    sourceResource?: string | null;
    /**
     * Output only. The volume creation timestamp.
     */
    sourceResourceCreateTime?: string | null;
  }
  /**
   * Network configuration for ManagementServer instance.
   */
  export interface Schema$NetworkConfig {
    /**
     * Optional. The resource name of the Google Compute Engine VPC network to which the ManagementServer instance is connected.
     */
    network?: string | null;
    /**
     * Optional. The network connect mode of the ManagementServer instance. For this version, only PRIVATE_SERVICE_ACCESS is supported.
     */
    peeringMode?: string | null;
  }
  /**
   * A network interface resource attached to an instance. s
   */
  export interface Schema$NetworkInterface {
    /**
     * Optional. An array of configurations for this interface. Currently, only one access config,ONE_TO_ONE_NAT is supported. If there are no accessConfigs specified, then this instance will have no external internet access.
     */
    accessConfigs?: Schema$AccessConfig[];
    /**
     * Optional. An array of alias IP ranges for this network interface. You can only specify this field for network interfaces in VPC networks.
     */
    aliasIpRanges?: Schema$AliasIpRange[];
    /**
     * Optional. The prefix length of the primary internal IPv6 range.
     */
    internalIpv6PrefixLength?: number | null;
    /**
     * Optional. An array of IPv6 access configurations for this interface. Currently, only one IPv6 access config, DIRECT_IPV6, is supported. If there is no ipv6AccessConfig specified, then this instance will have no external IPv6 Internet access.
     */
    ipv6AccessConfigs?: Schema$AccessConfig[];
    /**
     * Optional. [Output Only] One of EXTERNAL, INTERNAL to indicate whether the IP can be accessed from the Internet. This field is always inherited from its subnetwork.
     */
    ipv6AccessType?: string | null;
    /**
     * Optional. An IPv6 internal network address for this network interface. To use a static internal IP address, it must be unused and in the same region as the instance's zone. If not specified, Google Cloud will automatically assign an internal IPv6 address from the instance's subnetwork.
     */
    ipv6Address?: string | null;
    /**
     * Output only. [Output Only] The name of the network interface, which is generated by the server.
     */
    name?: string | null;
    /**
     * Optional. URL of the VPC network resource for this instance.
     */
    network?: string | null;
    /**
     * Optional. The URL of the network attachment that this interface should connect to in the following format: projects/{project_number\}/regions/{region_name\}/networkAttachments/{network_attachment_name\}.
     */
    networkAttachment?: string | null;
    /**
     * Optional. An IPv4 internal IP address to assign to the instance for this network interface. If not specified by the user, an unused internal IP is assigned by the system.
     */
    networkIP?: string | null;
    /**
     * Optional. The type of vNIC to be used on this interface. This may be gVNIC or VirtioNet.
     */
    nicType?: string | null;
    /**
     * Optional. The networking queue count that's specified by users for the network interface. Both Rx and Tx queues will be set to this number. It'll be empty if not specified by the users.
     */
    queueCount?: number | null;
    /**
     * The stack type for this network interface.
     */
    stackType?: string | null;
    /**
     * Optional. The URL of the Subnetwork resource for this instance.
     */
    subnetwork?: string | null;
  }
  /**
   * Network performance configuration.
   */
  export interface Schema$NetworkPerformanceConfig {
    /**
     * Optional. The tier of the total egress bandwidth.
     */
    totalEgressBandwidthTier?: string | null;
  }
  /**
   * Node Affinity: the configuration of desired nodes onto which this Instance could be scheduled.
   */
  export interface Schema$NodeAffinity {
    /**
     * Optional. Corresponds to the label key of Node resource.
     */
    key?: string | null;
    /**
     * Optional. Defines the operation of node selection.
     */
    operator?: string | null;
    /**
     * Optional. Corresponds to the label values of Node resource.
     */
    values?: string[] | null;
  }
  /**
   * This resource represents a long-running operation that is the result of a network API call.
   */
  export interface Schema$Operation {
    /**
     * If the value is `false`, it means the operation is still in progress. If `true`, the operation is completed, and either `error` or `response` is available.
     */
    done?: boolean | null;
    /**
     * The error result of the operation in case of failure or cancellation.
     */
    error?: Schema$Status;
    /**
     * Service-specific metadata associated with the operation. It typically contains progress information and common metadata such as create time. Some services might not provide such metadata. Any method that returns a long-running operation should document the metadata type, if any.
     */
    metadata?: {[key: string]: any} | null;
    /**
     * The server-assigned name, which is only unique within the same service that originally returns it. If you use the default HTTP mapping, the `name` should be a resource name ending with `operations/{unique_id\}`.
     */
    name?: string | null;
    /**
     * The normal, successful response of the operation. If the original method returns no data on success, such as `Delete`, the response is `google.protobuf.Empty`. If the original method is standard `Get`/`Create`/`Update`, the response should be the resource. For other methods, the response should have the type `XxxResponse`, where `Xxx` is the original method name. For example, if the original method name is `TakeSnapshot()`, the inferred response type is `TakeSnapshotResponse`.
     */
    response?: {[key: string]: any} | null;
  }
  /**
   * Point in time recovery settings of the backup configuration resource.
   */
  export interface Schema$PitrSettings {
    /**
     * Output only. Number of days to retain the backup.
     */
    retentionDays?: number | null;
  }
  /**
   * An Identity and Access Management (IAM) policy, which specifies access controls for Google Cloud resources. A `Policy` is a collection of `bindings`. A `binding` binds one or more `members`, or principals, to a single `role`. Principals can be user accounts, service accounts, Google groups, and domains (such as G Suite). A `role` is a named list of permissions; each `role` can be an IAM predefined role or a user-created custom role. For some types of Google Cloud resources, a `binding` can also specify a `condition`, which is a logical expression that allows access to a resource only if the expression evaluates to `true`. A condition can add constraints based on attributes of the request, the resource, or both. To learn which resources support conditions in their IAM policies, see the [IAM documentation](https://cloud.google.com/iam/help/conditions/resource-policies). **JSON example:** ``` { "bindings": [ { "role": "roles/resourcemanager.organizationAdmin", "members": [ "user:mike@example.com", "group:admins@example.com", "domain:google.com", "serviceAccount:my-project-id@appspot.gserviceaccount.com" ] \}, { "role": "roles/resourcemanager.organizationViewer", "members": [ "user:eve@example.com" ], "condition": { "title": "expirable access", "description": "Does not grant access after Sep 2020", "expression": "request.time < timestamp('2020-10-01T00:00:00.000Z')", \} \} ], "etag": "BwWWja0YfJA=", "version": 3 \} ``` **YAML example:** ``` bindings: - members: - user:mike@example.com - group:admins@example.com - domain:google.com - serviceAccount:my-project-id@appspot.gserviceaccount.com role: roles/resourcemanager.organizationAdmin - members: - user:eve@example.com role: roles/resourcemanager.organizationViewer condition: title: expirable access description: Does not grant access after Sep 2020 expression: request.time < timestamp('2020-10-01T00:00:00.000Z') etag: BwWWja0YfJA= version: 3 ``` For a description of IAM and its features, see the [IAM documentation](https://cloud.google.com/iam/docs/).
   */
  export interface Schema$Policy {
    /**
     * Specifies cloud audit logging configuration for this policy.
     */
    auditConfigs?: Schema$AuditConfig[];
    /**
     * Associates a list of `members`, or principals, with a `role`. Optionally, may specify a `condition` that determines how and when the `bindings` are applied. Each of the `bindings` must contain at least one principal. The `bindings` in a `Policy` can refer to up to 1,500 principals; up to 250 of these principals can be Google groups. Each occurrence of a principal counts towards these limits. For example, if the `bindings` grant 50 different roles to `user:alice@example.com`, and not to any other principal, then you can add another 1,450 principals to the `bindings` in the `Policy`.
     */
    bindings?: Schema$Binding[];
    /**
     * `etag` is used for optimistic concurrency control as a way to help prevent simultaneous updates of a policy from overwriting each other. It is strongly suggested that systems make use of the `etag` in the read-modify-write cycle to perform policy updates in order to avoid race conditions: An `etag` is returned in the response to `getIamPolicy`, and systems are expected to put that etag in the request to `setIamPolicy` to ensure that their change will be applied to the same version of the policy. **Important:** If you use IAM Conditions, you must include the `etag` field whenever you call `setIamPolicy`. If you omit this field, then IAM allows you to overwrite a version `3` policy with a version `1` policy, and all of the conditions in the version `3` policy are lost.
     */
    etag?: string | null;
    /**
     * Specifies the format of the policy. Valid values are `0`, `1`, and `3`. Requests that specify an invalid value are rejected. Any operation that affects conditional role bindings must specify version `3`. This requirement applies to the following operations: * Getting a policy that includes a conditional role binding * Adding a conditional role binding to a policy * Changing a conditional role binding in a policy * Removing any role binding, with or without a condition, from a policy that includes conditions **Important:** If you use IAM Conditions, you must include the `etag` field whenever you call `setIamPolicy`. If you omit this field, then IAM allows you to overwrite a version `3` policy with a version `1` policy, and all of the conditions in the version `3` policy are lost. If a policy does not include any conditions, operations on that policy may specify any valid version or leave the field unset. To learn which resources support conditions in their IAM policies, see the [IAM documentation](https://cloud.google.com/iam/help/conditions/resource-policies).
     */
    version?: number | null;
  }
  /**
   * PolicyEvaluationSummary contains the summary of the last run of job that applies policy to matching resources.
   */
  export interface Schema$PolicyEvaluationSummary {
    /**
     * Output only. The number of matching resources whose protection failed during job run.
     */
    failedResourceCount?: string | null;
    /**
     * Output only. The number of resources that currently match the policy's criteria.
     */
    matchingResourceCount?: string | null;
    /**
     * Output only. The number of matching resources that are successfully protected.
     */
    protectedResourceCount?: string | null;
  }
  /**
   * Configuration for Post-Restore.
   */
  export interface Schema$PostRestoreConfig {
    /**
     * Cloud Run job action to execute. Format: `projects/{project\}/locations/{location\}/jobs/{job\}`
     */
    cloudRunJob?: string | null;
    /**
     * Optional. The timeout for this phase. If set, the timeout must be positive and less than or equal to 24 hours (86400s).
     */
    timeout?: string | null;
  }
  /**
   * Info for Post-Restore phase execution.
   */
  export interface Schema$PostRestorePhaseInfo {
    /**
     * Output only. The fully qualified URI of the Cloud Run Execution triggered for post-restore actions.
     */
    cloudRunExecution?: string | null;
    /**
     * Output only. End time of the phase.
     */
    endTime?: string | null;
    /**
     * Output only. Error details if the phase failed.
     */
    error?: Schema$Status;
    /**
     * Output only. The state of this phase.
     */
    phaseState?: string | null;
    /**
     * Output only. Snapshot of config that will be executed after successful restore operation.
     */
    postRestoreConfig?: Schema$PostRestoreConfig;
    /**
     * Output only. Start time of the phase.
     */
    startTime?: string | null;
  }
  /**
   * Info for Prepare phase execution.
   */
  export interface Schema$PreparePhaseInfo {
    /**
     * Output only. The source backup used for the restore. The fully qualified URI of the backupdr backup.
     */
    backup?: string | null;
    /**
     * Output only. Snapshot of config used in this execution.
     */
    backupSelectionConfig?: Schema$BackupSelectionConfig;
    /**
     * Output only. End time of the phase.
     */
    endTime?: string | null;
    /**
     * Output only. Error details if the phase failed.
     */
    error?: Schema$Status;
    /**
     * Output only. Indicates whether the backup was explicitly passed in the request.
     */
    isBackupExplicitlyPassed?: boolean | null;
    /**
     * Output only. The state of this phase.
     */
    phaseState?: string | null;
    /**
     * Output only. The restore verification plan association associated with the execution.
     */
    restoreVerificationPlanAssociation?: string | null;
    /**
     * Output only. Start time of the phase.
     */
    startTime?: string | null;
  }
  /**
   * Configuration for Pre-Restore.
   */
  export interface Schema$PreRestoreConfig {
    /**
     * Cloud Run job action to execute. Format: `projects/{project\}/locations/{location\}/jobs/{job\}`
     */
    cloudRunJob?: string | null;
    /**
     * Optional. The timeout for this phase. If set, the timeout must be positive and less than or equal to 24 hours (86400s).
     */
    timeout?: string | null;
  }
  /**
   * Info for Pre-Restore phase execution.
   */
  export interface Schema$PreRestorePhaseInfo {
    /**
     * Output only. The fully qualified URI of the Cloud Run Execution triggered for pre-restore actions.
     */
    cloudRunExecution?: string | null;
    /**
     * Output only. End time of the phase.
     */
    endTime?: string | null;
    /**
     * Output only. Error details if the phase failed.
     */
    error?: Schema$Status;
    /**
     * Output only. The state of this phase.
     */
    phaseState?: string | null;
    /**
     * Output only. Snapshot of config that will be executed before restore operation.
     */
    preRestoreConfig?: Schema$PreRestoreConfig;
    /**
     * Output only. Start time of the phase.
     */
    startTime?: string | null;
  }
  /**
   * Operation metadata returned by the CLH during resource state reconciliation.
   */
  export interface Schema$ReconciliationOperationMetadata {
    /**
     * DEPRECATED. Use exclusive_action instead.
     */
    deleteResource?: boolean | null;
    /**
     * Excluisive action returned by the CLH.
     */
    exclusiveAction?: string | null;
  }
  /**
   * RegionDiskTargetEnvironment represents the target environment for the disk.
   */
  export interface Schema$RegionDiskTargetEnvironment {
    /**
     * Required. Target project for the disk.
     */
    project?: string | null;
    /**
     * Required. Target region for the disk.
     */
    region?: string | null;
    /**
     * Required. Target URLs of the replica zones for the disk.
     */
    replicaZones?: string[] | null;
    /**
     * Optional. Whether to use the project service account for the disk restore.
     */
    useProjectServiceAccount?: boolean | null;
  }
  /**
   * Message for deleting a DataSource.
   */
  export interface Schema$RemoveDataSourceRequest {
    /**
     * Optional. An optional request ID to identify requests. Specify a unique request ID so that if you must retry your request, the server will know to ignore the request if it has already been completed. The server will guarantee that for at least 60 minutes after the first request. For example, consider a situation where you make an initial request and the request times out. If you make the request again with the same request ID, the server can check if original operation with the same request ID was received, and if so, will ignore the second request. This prevents clients from accidentally creating duplicate commitments. The request ID must be a valid UUID with the exception that zero UUID is not supported (00000000-0000-0000-0000-000000000000).
     */
    requestId?: string | null;
  }
  /**
   * ResourceBackupConfig represents a resource along with its backup configurations.
   */
  export interface Schema$ResourceBackupConfig {
    /**
     * Backup configurations applying to the target resource, including those targeting its related/child resources. For example, backup configuration applicable to Compute Engine disks will be populated in this field for a Compute Engine VM which has the disk associated.
     */
    backupConfigsDetails?: Schema$BackupConfigDetails[];
    /**
     * Output only. Whether the target resource is configured for backup. This is true if the backup_configs_details is not empty.
     */
    backupConfigured?: boolean | null;
    /**
     * Identifier. The resource name of the ResourceBackupConfig. Format: projects/{project\}/locations/{location\}/resourceBackupConfigs/{uid\}
     */
    name?: string | null;
    /**
     * Output only. The [full resource name](https://cloud.google.com/asset-inventory/docs/resource-name-format) of the cloud resource that this configuration applies to. Supported resource types are ResourceBackupConfig.ResourceType.
     */
    targetResource?: string | null;
    /**
     * Output only. The human friendly name of the target resource.
     */
    targetResourceDisplayName?: string | null;
    /**
     * Labels associated with the target resource.
     */
    targetResourceLabels?: {[key: string]: string} | null;
    /**
     * Output only. The type of the target resource.
     */
    targetResourceType?: string | null;
    /**
     * Output only. The unique identifier of the resource backup config.
     */
    uid?: string | null;
    /**
     * Output only. Whether the target resource is protected by a backup vault. This is true if the backup_configs_details is not empty and any of the ResourceBackupConfig.backup_configs_details has a backup configuration with BackupConfigDetails.backup_vault set.
     */
    vaulted?: boolean | null;
  }
  /**
   * Request message for restoring from a Backup.
   */
  export interface Schema$RestoreBackupRequest {
    /**
     * Optional. A field mask used to clear server-side default values for fields within the `instance_properties` oneof. When a field in this mask is cleared, the server will not apply its default logic (like inheriting a value from the source) for that field. The most common current use case is clearing default encryption keys. Examples of field mask paths: - Compute Instance Disks: `compute_instance_restore_properties.disks.*.disk_encryption_key` - Single Disk: `disk_restore_properties.disk_encryption_key`
     */
    clearOverridesFieldMask?: string | null;
    /**
     * Compute Engine instance properties to be overridden during restore.
     */
    computeInstanceRestoreProperties?: Schema$ComputeInstanceRestoreProperties;
    /**
     * Compute Engine target environment to be used during restore.
     */
    computeInstanceTargetEnvironment?: Schema$ComputeInstanceTargetEnvironment;
    /**
     * Disk properties to be overridden during restore.
     */
    diskRestoreProperties?: Schema$DiskRestoreProperties;
    /**
     * Disk target environment to be used during restore.
     */
    diskTargetEnvironment?: Schema$DiskTargetEnvironment;
    /**
     * Region disk target environment to be used during restore.
     */
    regionDiskTargetEnvironment?: Schema$RegionDiskTargetEnvironment;
    /**
     * Optional. An optional request ID to identify requests. Specify a unique request ID so that if you must retry your request, the server will know to ignore the request if it has already been completed. The server will guarantee that for at least 60 minutes after the first request. For example, consider a situation where you make an initial request and the request times out. If you make the request again with the same request ID, the server can check if original operation with the same request ID was received, and if so, will ignore the second request. This prevents clients from accidentally creating duplicate commitments. The request ID must be a valid UUID with the exception that zero UUID is not supported (00000000-0000-0000-0000-000000000000).
     */
    requestId?: string | null;
  }
  /**
   * Options for creating a disk from a source Compute Instance backup.
   */
  export interface Schema$RestoreDiskFromInstanceOptions {
    /**
     * Set to true to restore the boot disk from the instance backup. This field should only be set to true if selected.
     */
    bootDisk?: boolean | null;
    /**
     * The device name of the disk to restore from the VM backup.
     */
    sourceDeviceName?: string | null;
  }
  /**
   * Info for Restore phase execution.
   */
  export interface Schema$RestorePhaseInfo {
    /**
     * Output only. End time of the phase.
     */
    endTime?: string | null;
    /**
     * Output only. Error details if the phase failed.
     */
    error?: Schema$Status;
    /**
     * Output only. The state of this phase.
     */
    phaseState?: string | null;
    /**
     * Output only. Time taken to restore the resource.
     */
    restoreDuration?: string | null;
    /**
     * Output only. Snapshot of environment config used during restore of this RestoreTemplateExecution.
     */
    restoreProperties?: {[key: string]: any} | null;
    /**
     * Output only. The resource created or restored by this execution.
     */
    restoreResource?: string | null;
    /**
     * Output only. Start time of the phase.
     */
    startTime?: string | null;
  }
  /**
   * A `RestoreTemplate` encapsulates DR readiness configurations for validating backups.
   */
  export interface Schema$RestoreTemplate {
    /**
     * Required. Backup selection configuration.
     */
    backupSelectionConfig?: Schema$BackupSelectionConfig;
    /**
     * Output only. The time when the restore template was created.
     */
    createTime?: string | null;
    /**
     * Optional. User-provided description of the restore template.
     */
    description?: string | null;
    /**
     * Optional. Etag for concurrency control.
     */
    etag?: string | null;
    /**
     * Output only. Summary of the last execution.
     */
    executionSummary?: Schema$ExecutionSummary;
    /**
     * Optional. User-defined labels.
     */
    labels?: {[key: string]: string} | null;
    /**
     * Identifier. The resource name of the RestoreTemplate.
     */
    name?: string | null;
    /**
     * Optional. Post-restore configuration.
     */
    postRestoreConfig?: Schema$PostRestoreConfig;
    /**
     * Optional. Pre-restore configuration.
     */
    preRestoreConfig?: Schema$PreRestoreConfig;
    /**
     * Required. Immutable. The specific type of the workload being restored. The format is "{service_name\}/{resource_kind\}", for example, "compute.googleapis.com/Instance".
     */
    resourceType?: string | null;
    /**
     * Required. Defines target environments where the resource will be restored. The target resource name in `restore_properties` supports the `{EXECUTION_ID\}` token to dynamically generate unique resource names for each execution. During restore execution, every occurrence of `{EXECUTION_ID\}` in the target resource name is replaced with the 8-character `RestoreTemplateExecution` ID (for example, `"restored-resource-{EXECUTION_ID\}"` or `"restored-{EXECUTION_ID\}-resource"` resolves to `"restored-resource-5d437b06"` or `"restored-5d437b06-resource"`).
     */
    restoreProperties?: {[key: string]: any} | null;
    /**
     * Output only. The state of the restore template.
     */
    state?: string | null;
    /**
     * Output only. The time when the restore template was last updated.
     */
    updateTime?: string | null;
    /**
     * Optional. Verification configuration.
     */
    verificationConfig?: Schema$VerificationConfig;
  }
  /**
   * A `RestoreTemplateExecution` represents a single historical or active execution run.
   */
  export interface Schema$RestoreTemplateExecution {
    /**
     * Output only. Info for the cleanup phase.
     */
    cleanupPhaseInfo?: Schema$CleanupPhaseInfo;
    /**
     * Output only. Create time of the execution.
     */
    createTime?: string | null;
    /**
     * Identifier. Resource name of the execution.
     */
    name?: string | null;
    /**
     * Output only. The current active phase.
     */
    phase?: string | null;
    /**
     * Output only. Info for the post-restore phase.
     */
    postRestorePhaseInfo?: Schema$PostRestorePhaseInfo;
    /**
     * Output only. Info for the prepare phase.
     */
    preparePhaseInfo?: Schema$PreparePhaseInfo;
    /**
     * Output only. Info for the pre-restore phase.
     */
    preRestorePhaseInfo?: Schema$PreRestorePhaseInfo;
    /**
     * Output only. The workload resource type being restored. The format is "{service_name\}/{resource_kind\}", for example, "compute.googleapis.com/Instance".
     */
    resourceType?: string | null;
    /**
     * Output only. Info for the restore phase.
     */
    restorePhaseInfo?: Schema$RestorePhaseInfo;
    /**
     * Output only. State of the execution.
     */
    state?: string | null;
    /**
     * Output only. The type of the execution.
     */
    type?: string | null;
    /**
     * Output only. Update time of the execution.
     */
    updateTime?: string | null;
    /**
     * Output only. Info for the verification phase.
     */
    verificationPhaseInfo?: Schema$VerificationPhaseInfo;
  }
  /**
   * Defines the specific cleanup action.
   */
  export interface Schema$RestoreVerificationCleanupRule {
    /**
     * Optional. Duration after restore finishes when cleanup triggers. Delay must be non-negative and at most 30 days (2592000 seconds).
     */
    cleanupDelay?: string | null;
    /**
     * Optional. If set to true, the restored resource will not be cleaned up.
     */
    skipCleanup?: boolean | null;
  }
  /**
   * A `RestoreVerificationPlan` specifies the scheduling and clean-up template for automated restore verification. It contains a `schedule` to dictate when the verifications should run, and a `RestoreVerificationCleanupRule` for post-verification resource deletion.
   */
  export interface Schema$RestoreVerificationPlan {
    /**
     * Output only. When the `RestoreVerificationPlan` was created.
     */
    createTime?: string | null;
    /**
     * Optional. The description of the `RestoreVerificationPlan` resource. The description allows for additional details about `RestoreVerificationPlan` and its use cases to be provided. An example description is the following: "This is a restore verification plan that performs a daily verification and cleans up the resources immediately after." The description must be at most 2048 characters.
     */
    description?: string | null;
    /**
     * Optional. The cleanup rule to apply if the restore verification fails.
     */
    failureCleanupRule?: Schema$RestoreVerificationCleanupRule;
    /**
     * Optional. User-defined labels.
     */
    labels?: {[key: string]: string} | null;
    /**
     * Output only. Identifier. The resource name of the `RestoreVerificationPlan`. Format: `projects/{project\}/locations/{location\}/restoreVerificationPlans/{restoreVerificationPlan\}`
     */
    name?: string | null;
    /**
     * Required. Describes the schedule on which the restore verification will be executed. The schedule is specified as a [Crontab](https://en.wikipedia.org/wiki/Cron#Overview) string.
     */
    schedule?: string | null;
    /**
     * Output only. The `State` for the `RestoreVerificationPlan`.
     */
    state?: string | null;
    /**
     * Optional. The cleanup rule to apply if the restore verification succeeds.
     */
    successCleanupRule?: Schema$RestoreVerificationCleanupRule;
    /**
     * Optional. Specifies the time zone to be used in interpreting schedule. The value of this field must be a time zone name from the [tz database](https://en.wikipedia.org/wiki/Tz_database), like "America/New_York" or "UTC". Defaults to `UTC` if not specified.
     */
    timeZone?: string | null;
    /**
     * Output only. When the `RestoreVerificationPlan` was last updated.
     */
    updateTime?: string | null;
  }
  /**
   * A `RestoreVerificationPlanAssociation` binds a specific workload to a `RestoreVerificationPlan`.
   */
  export interface Schema$RestoreVerificationPlanAssociation {
    /**
     * Output only. The time when the association was created.
     */
    createTime?: string | null;
    /**
     * Optional. The description of the `RestoreVerificationPlanAssociation` resource.
     */
    description?: string | null;
    /**
     * Optional. User-defined labels.
     */
    labels?: {[key: string]: string} | null;
    /**
     * Output only. Identifier. The resource name of the `RestoreVerificationPlanAssociation`. Format: `projects/{project\}/locations/{location\}/restoreVerificationPlans/{restore_verification_plan\}/associations/{association\}`
     */
    name?: string | null;
    /**
     * Required. Immutable. The type of the Google Cloud resource (e.g., `compute.googleapis.com/Instance`, `sqladmin.googleapis.com/Instance`).
     */
    resourceType?: string | null;
    /**
     * Required. Immutable. The canonical name of the RestoreTemplate to trigger.
     */
    restoreTemplate?: string | null;
    /**
     * Output only. The `State` for the `RestoreVerificationPlanAssociation`.
     */
    state?: string | null;
    /**
     * Output only. Results of the most recent automated restore initiation and the next scheduled execution time.
     */
    triggerSummary?: Schema$TriggerSummary;
    /**
     * Output only. The time when the association was updated.
     */
    updateTime?: string | null;
  }
  /**
   * Message for rules config info.
   */
  export interface Schema$RuleConfigInfo {
    /**
     * Output only. The DataSource in the vault targeted by this rule. Format: projects/{project\}/locations/{location\}/backupVaults/{backup_vault\}/dataSources/{data_source\}
     */
    dataSource?: string | null;
    /**
     * Output only. google.rpc.Status object to store the last backup error.
     */
    lastBackupError?: Schema$Status;
    /**
     * Output only. The last backup state for rule.
     */
    lastBackupState?: string | null;
    /**
     * Output only. The point in time when the last successful backup was captured from the source.
     */
    lastSuccessfulBackupConsistencyTime?: string | null;
    /**
     * Output only. Backup Rule id fetched from backup plan.
     */
    ruleId?: string | null;
  }
  /**
   * Request message for running a RestoreTemplate.
   */
  export interface Schema$RunRestoreTemplateRequest {
    /**
     * Optional. The resource name of the Backup to restore from. If not specified, the latest backup matching the backup selection configuration in the RestoreTemplate will be used. Format: 'projects/{project\}/locations/{location\}/backupVaults/{backup_vault\}/dataSources/{data_source\}/backups/{backup\}'
     */
    backup?: string | null;
    /**
     * Optional. An optional request ID to identify requests. Specify a unique request ID so that if you must retry your request, the server will know to ignore the request if it has already been completed. The request ID must be a valid UUID with the exception that zero UUID is not supported (00000000-0000-0000-0000-000000000000).
     */
    requestId?: string | null;
  }
  /**
   * Sets the scheduling options for an Instance.
   */
  export interface Schema$Scheduling {
    /**
     * Optional. Specifies whether the instance should be automatically restarted if it is terminated by Compute Engine (not terminated by a user).
     */
    automaticRestart?: boolean | null;
    /**
     * Optional. Specifies the termination action for the instance.
     */
    instanceTerminationAction?: string | null;
    /**
     * Optional. Specifies the maximum amount of time a Local Ssd Vm should wait while recovery of the Local Ssd state is attempted. Its value should be in between 0 and 168 hours with hour granularity and the default value being 1 hour.
     */
    localSsdRecoveryTimeout?: Schema$SchedulingDuration;
    /**
     * Optional. The minimum number of virtual CPUs this instance will consume when running on a sole-tenant node.
     */
    minNodeCpus?: number | null;
    /**
     * Optional. A set of node affinity and anti-affinity configurations. Overrides reservationAffinity.
     */
    nodeAffinities?: Schema$NodeAffinity[];
    /**
     * Optional. Defines the maintenance behavior for this instance.
     */
    onHostMaintenance?: string | null;
    /**
     * Optional. Defines whether the instance is preemptible.
     */
    preemptible?: boolean | null;
    /**
     * Optional. Specifies the provisioning model of the instance.
     */
    provisioningModel?: string | null;
  }
  /**
   * A SchedulingDuration represents a fixed-length span of time represented as a count of seconds and fractions of seconds at nanosecond resolution. It is independent of any calendar and concepts like "day" or "month". Range is approximately 10,000 years.
   */
  export interface Schema$SchedulingDuration {
    /**
     * Optional. Span of time that's a fraction of a second at nanosecond resolution.
     */
    nanos?: number | null;
    /**
     * Optional. Span of time at a resolution of a second.
     */
    seconds?: string | null;
  }
  /**
   * A service account.
   */
  export interface Schema$ServiceAccount {
    /**
     * Optional. Email address of the service account.
     */
    email?: string | null;
    /**
     * Optional. The list of scopes to be made available for this service account.
     */
    scopes?: string[] | null;
  }
  /**
   * ServiceLockInfo represents the details of a lock taken by the service on a Backup resource.
   */
  export interface Schema$ServiceLockInfo {
    /**
     * Output only. The name of the operation that created this lock. The lock will automatically be released when the operation completes.
     */
    operation?: string | null;
  }
  /**
   * Request message for `SetIamPolicy` method.
   */
  export interface Schema$SetIamPolicyRequest {
    /**
     * REQUIRED: The complete policy to be applied to the `resource`. The size of the policy is limited to a few 10s of KB. An empty policy is a valid policy but certain Google Cloud services (such as Projects) might reject them.
     */
    policy?: Schema$Policy;
    /**
     * OPTIONAL: A FieldMask specifying which fields of the policy to modify. Only the fields in the mask will be modified. If no mask is provided, the following default mask is used: `paths: "bindings, etag"`
     */
    updateMask?: string | null;
  }
  /**
   * Request message for SetStatusInternal method.
   */
  export interface Schema$SetInternalStatusRequest {
    /**
     * Required. Output only. The new BackupConfigState to set for the DataSource.
     */
    backupConfigState?: string | null;
    /**
     * Optional. An optional request ID to identify requests. Specify a unique request ID so that if you must retry your request, the server will know to ignore the request if it has already been completed. The server will guarantee that for at least 60 minutes after the first request. The request ID must be a valid UUID with the exception that zero UUID is not supported (00000000-0000-0000-0000-000000000000).
     */
    requestId?: string | null;
    /**
     * Required. The value required for this method to work. This field must be the 32-byte SHA256 hash of the DataSourceID. The DataSourceID used here is only the final piece of the fully qualified resource path for this DataSource (i.e. the part after '.../dataSources/'). This field exists to make this method difficult to call since it is intended for use only by Backup Appliances.
     */
    value?: string | null;
  }
  /**
   * `StandardSchedule` defines a schedule that run within the confines of a defined window of days. We can define recurrence type for schedule as HOURLY, DAILY, WEEKLY, MONTHLY or YEARLY.
   */
  export interface Schema$StandardSchedule {
    /**
     * Required. A BackupWindow defines the window of day during which backup jobs will run. Jobs are queued at the beginning of the window and will be marked as `NOT_RUN` if they do not start by the end of the window. Note: running jobs will not be cancelled at the end of the window.
     */
    backupWindow?: Schema$BackupWindow;
    /**
     * Optional. Specifies days of months like 1, 5, or 14 on which jobs will run. Values for `days_of_month` are only applicable for `recurrence_type`, `MONTHLY` and `YEARLY`. A validation error will occur if other values are supplied.
     */
    daysOfMonth?: number[] | null;
    /**
     * Optional. Specifies days of week like, MONDAY or TUESDAY, on which jobs will run. This is required for `recurrence_type`, `WEEKLY` and is not applicable otherwise. A validation error will occur if a value is supplied and `recurrence_type` is not `WEEKLY`.
     */
    daysOfWeek?: string[] | null;
    /**
     * Optional. Specifies frequency for hourly backups. A hourly frequency of 2 means jobs will run every 2 hours from start time till end time defined. This is required for `recurrence_type`, `HOURLY` and is not applicable otherwise. A validation error will occur if a value is supplied and `recurrence_type` is not `HOURLY`. The supported values for each resource type are as follows: * `compute.googleapis.com/Instance`: 1-23 * `compute.googleapis.com/Disk`: 1-23 * `sqladmin.googleapis.com/Instance`: 6-23 * `alloydb.googleapis.com/Cluster`: 1-23 * `file.googleapis.com/Instance`: 1-23 Refer to link https://cloud.google.com/backup-disaster-recovery/docs/concepts/cloud_best_practices for more details.
     */
    hourlyFrequency?: number | null;
    /**
     * Optional. Specifies the months of year, like `FEBRUARY` and/or `MAY`, on which jobs will run. This field is only applicable when `recurrence_type` is `YEARLY`. A validation error will occur if other values are supplied.
     */
    months?: string[] | null;
    /**
     * Required. Specifies the `RecurrenceType` for the schedule.
     */
    recurrenceType?: string | null;
    /**
     * Required. The time zone to be used when interpreting the schedule. The value of this field must be a time zone name from the IANA tz database. See https://en.wikipedia.org/wiki/List_of_tz_database_time_zones for the list of valid timezone names. For e.g., Europe/Paris.
     */
    timeZone?: string | null;
    /**
     * Optional. Specifies a week day of the month like, FIRST SUNDAY or LAST MONDAY, on which jobs will run. This will be specified by two fields in `WeekDayOfMonth`, one for the day, e.g. `MONDAY`, and one for the week, e.g. `LAST`. This field is only applicable for `recurrence_type`, `MONTHLY` and `YEARLY`. A validation error will occur if other values are supplied.
     */
    weekDayOfMonth?: Schema$WeekDayOfMonth;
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
   * Request message for subscribing to a trial.
   */
  export interface Schema$SubscribeTrialRequest {}
  /**
   * A set of instance tags.
   */
  export interface Schema$Tags {
    /**
     * Optional. An array of tags. Each tag must be 1-63 characters long, and comply with RFC1035.
     */
    items?: string[] | null;
  }
  /**
   * Request message for `TestIamPermissions` method.
   */
  export interface Schema$TestIamPermissionsRequest {
    /**
     * The set of permissions to check for the `resource`. Permissions with wildcards (such as `*` or `storage.*`) are not allowed. For more information see [IAM Overview](https://cloud.google.com/iam/docs/overview#permissions).
     */
    permissions?: string[] | null;
  }
  /**
   * Response message for `TestIamPermissions` method.
   */
  export interface Schema$TestIamPermissionsResponse {
    /**
     * A subset of `TestPermissionsRequest.permissions` that the caller is allowed.
     */
    permissions?: string[] | null;
  }
  /**
   * Represents a Trial for a project.
   */
  export interface Schema$Trial {
    /**
     * Output only. The reason for ending the trial.
     */
    endReason?: string | null;
    /**
     * Output only. The time when the trial will expire.
     */
    endTime?: string | null;
    /**
     * Identifier. The resource name of the trial. Format: projects/{project\}/locations/{location\}/trial
     */
    name?: string | null;
    /**
     * Output only. The time when the trial was subscribed.
     */
    startTime?: string | null;
    /**
     * Output only. The state of the trial.
     */
    state?: string | null;
  }
  /**
   * Request message for triggering a backup.
   */
  export interface Schema$TriggerBackupRequest {
    /**
     * Optional. The duration for which backup data will be kept, while taking an on-demand backup with custom retention. It is defined in "days". It is mutually exclusive with rule_id. This field is required if rule_id is not provided.
     */
    customRetentionDays?: number | null;
    /**
     * Optional. Labels to be applied on the backup.
     */
    labels?: {[key: string]: string} | null;
    /**
     * Optional. An optional request ID to identify requests. Specify a unique request ID so that if you must retry your request, the server will know to ignore the request if it has already been completed. The server will guarantee that for at least 60 minutes after the first request. For example, consider a situation where you make an initial request and the request times out. If you make the request again with the same request ID, the server can check if original operation with the same request ID was received, and if so, will ignore the second request. This prevents clients from accidentally creating duplicate commitments. The request ID must be a valid UUID with the exception that zero UUID is not supported (00000000-0000-0000-0000-000000000000).
     */
    requestId?: string | null;
    /**
     * Optional. backup rule_id for which a backup needs to be triggered. If not specified, on-demand backup with custom retention will be triggered.
     */
    ruleId?: string | null;
  }
  /**
   * Request message for triggering a restore cleanup.
   */
  export interface Schema$TriggerRestoreCleanupRequest {
    /**
     * Optional. An optional request ID to identify requests. Specify a unique request ID so that if you must retry your request, the server will know to ignore the request if it has already been completed. The server will guarantee that for at least 60 minutes after the first request. The request ID must be a valid UUID with the exception that zero UUID is not supported (00000000-0000-0000-0000-000000000000).
     */
    requestId?: string | null;
  }
  /**
   * Request message for TriggerRestoreVerification.
   */
  export interface Schema$TriggerRestoreVerificationRequest {
    /**
     * Optional. An optional request ID to identify requests. Specify a unique request ID so that if you must retry your request, the server will know that the server has already received the duplicate request and can avoid responding with an error. The request ID must be a valid UUID with the exception that zero UUID is not supported (00000000-0000-0000-0000-000000000000).
     */
    requestId?: string | null;
  }
  /**
   * `TriggerSummary` contains the results of the most recent automated restore initiation and the next scheduled execution time.
   */
  export interface Schema$TriggerSummary {
    /**
     * Output only. The error status of the most recent failed trigger.
     */
    lastTriggerError?: Schema$Status;
    /**
     * Output only. The time of the most recent trigger initiation.
     */
    lastTriggerTime?: string | null;
    /**
     * Output only. The resource name of the most recent initiated RestoreTemplateExecution. Format: `projects/{project\}/locations/{location\}/restoreTemplates/{restore_template\}/executions/{execution\}`
     */
    lastVerificationExecution?: string | null;
    /**
     * Output only. The scheduled time of the next trigger initiation.
     */
    nextTriggerTime?: string | null;
  }
  /**
   * Configuration for Verification.
   */
  export interface Schema$VerificationConfig {
    /**
     * Cloud Run job action to execute. Format: `projects/{project\}/locations/{location\}/jobs/{job\}`
     */
    cloudRunJob?: string | null;
    /**
     * Optional. The timeout for this phase. If set, the timeout must be positive and less than or equal to 24 hours (86400s).
     */
    timeout?: string | null;
  }
  /**
   * Info for Verification phase execution.
   */
  export interface Schema$VerificationPhaseInfo {
    /**
     * Output only. The fully qualified URI of the Cloud Run Execution triggered for verification.
     */
    cloudRunExecution?: string | null;
    /**
     * Output only. End time of the phase.
     */
    endTime?: string | null;
    /**
     * Output only. Error details if the phase failed.
     */
    error?: Schema$Status;
    /**
     * Output only. The state of this phase.
     */
    phaseState?: string | null;
    /**
     * Output only. Start time of the phase.
     */
    startTime?: string | null;
    /**
     * Output only. Snapshot of config that will be executed after successful post restore validation.
     */
    verificationConfig?: Schema$VerificationConfig;
  }
  /**
   * VerificationSummary contains the status and timestamp of the latest Automated Verification test.
   */
  export interface Schema$VerificationSummary {
    /**
     * Output only. The last verification execution.
     */
    lastVerificationExecution?: string | null;
    /**
     * Output only. The state of the last verification.
     */
    lastVerificationState?: string | null;
    /**
     * Output only. The time when the backup was last verified.
     */
    lastVerificationTime?: string | null;
  }
  /**
   * `WeekDayOfMonth` defines the week day of the month on which the backups will run. The message combines a `WeekOfMonth` and `DayOfWeek` to produce values like `FIRST`/`MONDAY` or `LAST`/`FRIDAY`.
   */
  export interface Schema$WeekDayOfMonth {
    /**
     * Required. Specifies the day of the week.
     */
    dayOfWeek?: string | null;
    /**
     * Required. Specifies the week of the month.
     */
    weekOfMonth?: string | null;
  }
  /**
   * ManagementURI depending on the Workforce Identity i.e. either 1p or 3p.
   */
  export interface Schema$WorkforceIdentityBasedManagementURI {
    /**
     * Output only. First party Management URI for Google Identities.
     */
    firstPartyManagementUri?: string | null;
    /**
     * Output only. Third party Management URI for External Identity Providers.
     */
    thirdPartyManagementUri?: string | null;
  }
  /**
   * OAuth Client ID depending on the Workforce Identity i.e. either 1p or 3p,
   */
  export interface Schema$WorkforceIdentityBasedOAuth2ClientID {
    /**
     * Output only. First party OAuth Client ID for Google Identities.
     */
    firstPartyOauth2ClientId?: string | null;
    /**
     * Output only. Third party OAuth Client ID for External Identity Providers.
     */
    thirdPartyOauth2ClientId?: string | null;
  }

  export class Resource$Folders {
    context: APIRequestContext;
    locations: Resource$Folders$Locations;
    constructor(context: APIRequestContext) {
      this.context = context;
      this.locations = new Resource$Folders$Locations(this.context);
    }
  }

  export class Resource$Folders$Locations {
    context: APIRequestContext;
    resourceBackupConfigs: Resource$Folders$Locations$Resourcebackupconfigs;
    constructor(context: APIRequestContext) {
      this.context = context;
      this.resourceBackupConfigs =
        new Resource$Folders$Locations$Resourcebackupconfigs(this.context);
    }
  }

  export class Resource$Folders$Locations$Resourcebackupconfigs {
    context: APIRequestContext;
    constructor(context: APIRequestContext) {
      this.context = context;
    }

    /**
     * Fetches ResourceBackupConfigs.
     * @example
     * ```js
     * // Before running the sample:
     * // - Enable the API at:
     * //   https://console.developers.google.com/apis/api/backupdr.googleapis.com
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
     * const backupdr = google.backupdr('v1beta');
     *
     * async function main() {
     *   const auth = new google.auth.GoogleAuth({
     *     // Scopes can be specified either as an array or as a single, space-delimited string.
     *     scopes: [
     *       'https://www.googleapis.com/auth/cloud-backupdr',
     *       'https://www.googleapis.com/auth/cloud-platform',
     *     ],
     *   });
     *
     *   // Acquire an auth client, and bind it to all future calls
     *   const authClient = await auth.getClient();
     *   google.options({auth: authClient});
     *
     *   // Do the magic
     *   const res = await backupdr.folders.locations.resourceBackupConfigs.fetch({
     *     // Optional. Filtering results.
     *     filter: 'placeholder-value',
     *     // Optional. Hint for how to order the results.
     *     orderBy: 'placeholder-value',
     *     // Optional. Requested page size. Server may return fewer items than requested. If unspecified, server will use 100 as default. Maximum value is 500 and values above 500 will be coerced to 500.
     *     pageSize: 'placeholder-value',
     *     // Optional. A token identifying a page of results the server should return.
     *     pageToken: 'placeholder-value',
     *     // Required. The project, folder or organization and location for which to retrieve resource backup configs. Format: 'projects/{project_id\}/locations/{location\}', 'folders/{folder_id\}/locations/{location\}', or 'organizations/{organization_id\}/locations/{location\}'.
     *     parent: 'folders/my-folder/locations/my-location',
     *   });
     *   console.log(res.data);
     *
     *   // Example response
     *   // {
     *   //   "nextPageToken": "my_nextPageToken",
     *   //   "resourceBackupConfigs": []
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
    fetch(
      params: Params$Resource$Folders$Locations$Resourcebackupconfigs$Fetch,
      options: StreamMethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Readable>>;
    fetch(
      params?: Params$Resource$Folders$Locations$Resourcebackupconfigs$Fetch,
      options?: MethodOptions
    ): Promise<
      GaxiosResponseWithHTTP2<Schema$FetchResourceBackupConfigsResponse>
    >;
    fetch(
      params: Params$Resource$Folders$Locations$Resourcebackupconfigs$Fetch,
      options: StreamMethodOptions | BodyResponseCallback<Readable>,
      callback: BodyResponseCallback<Readable>
    ): void;
    fetch(
      params: Params$Resource$Folders$Locations$Resourcebackupconfigs$Fetch,
      options:
        | MethodOptions
        | BodyResponseCallback<Schema$FetchResourceBackupConfigsResponse>,
      callback: BodyResponseCallback<Schema$FetchResourceBackupConfigsResponse>
    ): void;
    fetch(
      params: Params$Resource$Folders$Locations$Resourcebackupconfigs$Fetch,
      callback: BodyResponseCallback<Schema$FetchResourceBackupConfigsResponse>
    ): void;
    fetch(
      callback: BodyResponseCallback<Schema$FetchResourceBackupConfigsResponse>
    ): void;
    fetch(
      paramsOrCallback?:
        | Params$Resource$Folders$Locations$Resourcebackupconfigs$Fetch
        | BodyResponseCallback<Schema$FetchResourceBackupConfigsResponse>
        | BodyResponseCallback<Readable>,
      optionsOrCallback?:
        | MethodOptions
        | StreamMethodOptions
        | BodyResponseCallback<Schema$FetchResourceBackupConfigsResponse>
        | BodyResponseCallback<Readable>,
      callback?:
        | BodyResponseCallback<Schema$FetchResourceBackupConfigsResponse>
        | BodyResponseCallback<Readable>
    ):
      | void
      | Promise<
          GaxiosResponseWithHTTP2<Schema$FetchResourceBackupConfigsResponse>
        >
      | Promise<GaxiosResponseWithHTTP2<Readable>> {
      let params = (paramsOrCallback ||
        {}) as Params$Resource$Folders$Locations$Resourcebackupconfigs$Fetch;
      let options = (optionsOrCallback || {}) as MethodOptions;

      if (typeof paramsOrCallback === 'function') {
        callback = paramsOrCallback;
        params =
          {} as Params$Resource$Folders$Locations$Resourcebackupconfigs$Fetch;
        options = {};
      }

      if (typeof optionsOrCallback === 'function') {
        callback = optionsOrCallback;
        options = {};
      }

      const rootUrl = options.rootUrl || 'https://backupdr.googleapis.com/';
      const parameters = {
        options: Object.assign(
          {
            url: (
              rootUrl + '/v1beta/{+parent}/resourceBackupConfigs:fetch'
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
        createAPIRequest<Schema$FetchResourceBackupConfigsResponse>(
          parameters,
          callback as BodyResponseCallback<unknown>
        );
      } else {
        return createAPIRequest<Schema$FetchResourceBackupConfigsResponse>(
          parameters
        );
      }
    }
  }

  export interface Params$Resource$Folders$Locations$Resourcebackupconfigs$Fetch extends StandardParameters {
    /**
     * Optional. Filtering results.
     */
    filter?: string;
    /**
     * Optional. Hint for how to order the results.
     */
    orderBy?: string;
    /**
     * Optional. Requested page size. Server may return fewer items than requested. If unspecified, server will use 100 as default. Maximum value is 500 and values above 500 will be coerced to 500.
     */
    pageSize?: number;
    /**
     * Optional. A token identifying a page of results the server should return.
     */
    pageToken?: string;
    /**
     * Required. The project, folder or organization and location for which to retrieve resource backup configs. Format: 'projects/{project_id\}/locations/{location\}', 'folders/{folder_id\}/locations/{location\}', or 'organizations/{organization_id\}/locations/{location\}'.
     */
    parent?: string;
  }

  export class Resource$Organizations {
    context: APIRequestContext;
    locations: Resource$Organizations$Locations;
    constructor(context: APIRequestContext) {
      this.context = context;
      this.locations = new Resource$Organizations$Locations(this.context);
    }
  }

  export class Resource$Organizations$Locations {
    context: APIRequestContext;
    resourceBackupConfigs: Resource$Organizations$Locations$Resourcebackupconfigs;
    constructor(context: APIRequestContext) {
      this.context = context;
      this.resourceBackupConfigs =
        new Resource$Organizations$Locations$Resourcebackupconfigs(
          this.context
        );
    }
  }

  export class Resource$Organizations$Locations$Resourcebackupconfigs {
    context: APIRequestContext;
    constructor(context: APIRequestContext) {
      this.context = context;
    }

    /**
     * Fetches ResourceBackupConfigs.
     * @example
     * ```js
     * // Before running the sample:
     * // - Enable the API at:
     * //   https://console.developers.google.com/apis/api/backupdr.googleapis.com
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
     * const backupdr = google.backupdr('v1beta');
     *
     * async function main() {
     *   const auth = new google.auth.GoogleAuth({
     *     // Scopes can be specified either as an array or as a single, space-delimited string.
     *     scopes: [
     *       'https://www.googleapis.com/auth/cloud-backupdr',
     *       'https://www.googleapis.com/auth/cloud-platform',
     *     ],
     *   });
     *
     *   // Acquire an auth client, and bind it to all future calls
     *   const authClient = await auth.getClient();
     *   google.options({auth: authClient});
     *
     *   // Do the magic
     *   const res =
     *     await backupdr.organizations.locations.resourceBackupConfigs.fetch({
     *       // Optional. Filtering results.
     *       filter: 'placeholder-value',
     *       // Optional. Hint for how to order the results.
     *       orderBy: 'placeholder-value',
     *       // Optional. Requested page size. Server may return fewer items than requested. If unspecified, server will use 100 as default. Maximum value is 500 and values above 500 will be coerced to 500.
     *       pageSize: 'placeholder-value',
     *       // Optional. A token identifying a page of results the server should return.
     *       pageToken: 'placeholder-value',
     *       // Required. The project, folder or organization and location for which to retrieve resource backup configs. Format: 'projects/{project_id\}/locations/{location\}', 'folders/{folder_id\}/locations/{location\}', or 'organizations/{organization_id\}/locations/{location\}'.
     *       parent: 'organizations/my-organization/locations/my-location',
     *     });
     *   console.log(res.data);
     *
     *   // Example response
     *   // {
     *   //   "nextPageToken": "my_nextPageToken",
     *   //   "resourceBackupConfigs": []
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
    fetch(
      params: Params$Resource$Organizations$Locations$Resourcebackupconfigs$Fetch,
      options: StreamMethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Readable>>;
    fetch(
      params?: Params$Resource$Organizations$Locations$Resourcebackupconfigs$Fetch,
      options?: MethodOptions
    ): Promise<
      GaxiosResponseWithHTTP2<Schema$FetchResourceBackupConfigsResponse>
    >;
    fetch(
      params: Params$Resource$Organizations$Locations$Resourcebackupconfigs$Fetch,
      options: StreamMethodOptions | BodyResponseCallback<Readable>,
      callback: BodyResponseCallback<Readable>
    ): void;
    fetch(
      params: Params$Resource$Organizations$Locations$Resourcebackupconfigs$Fetch,
      options:
        | MethodOptions
        | BodyResponseCallback<Schema$FetchResourceBackupConfigsResponse>,
      callback: BodyResponseCallback<Schema$FetchResourceBackupConfigsResponse>
    ): void;
    fetch(
      params: Params$Resource$Organizations$Locations$Resourcebackupconfigs$Fetch,
      callback: BodyResponseCallback<Schema$FetchResourceBackupConfigsResponse>
    ): void;
    fetch(
      callback: BodyResponseCallback<Schema$FetchResourceBackupConfigsResponse>
    ): void;
    fetch(
      paramsOrCallback?:
        | Params$Resource$Organizations$Locations$Resourcebackupconfigs$Fetch
        | BodyResponseCallback<Schema$FetchResourceBackupConfigsResponse>
        | BodyResponseCallback<Readable>,
      optionsOrCallback?:
        | MethodOptions
        | StreamMethodOptions
        | BodyResponseCallback<Schema$FetchResourceBackupConfigsResponse>
        | BodyResponseCallback<Readable>,
      callback?:
        | BodyResponseCallback<Schema$FetchResourceBackupConfigsResponse>
        | BodyResponseCallback<Readable>
    ):
      | void
      | Promise<
          GaxiosResponseWithHTTP2<Schema$FetchResourceBackupConfigsResponse>
        >
      | Promise<GaxiosResponseWithHTTP2<Readable>> {
      let params = (paramsOrCallback ||
        {}) as Params$Resource$Organizations$Locations$Resourcebackupconfigs$Fetch;
      let options = (optionsOrCallback || {}) as MethodOptions;

      if (typeof paramsOrCallback === 'function') {
        callback = paramsOrCallback;
        params =
          {} as Params$Resource$Organizations$Locations$Resourcebackupconfigs$Fetch;
        options = {};
      }

      if (typeof optionsOrCallback === 'function') {
        callback = optionsOrCallback;
        options = {};
      }

      const rootUrl = options.rootUrl || 'https://backupdr.googleapis.com/';
      const parameters = {
        options: Object.assign(
          {
            url: (
              rootUrl + '/v1beta/{+parent}/resourceBackupConfigs:fetch'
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
        createAPIRequest<Schema$FetchResourceBackupConfigsResponse>(
          parameters,
          callback as BodyResponseCallback<unknown>
        );
      } else {
        return createAPIRequest<Schema$FetchResourceBackupConfigsResponse>(
          parameters
        );
      }
    }
  }

  export interface Params$Resource$Organizations$Locations$Resourcebackupconfigs$Fetch extends StandardParameters {
    /**
     * Optional. Filtering results.
     */
    filter?: string;
    /**
     * Optional. Hint for how to order the results.
     */
    orderBy?: string;
    /**
     * Optional. Requested page size. Server may return fewer items than requested. If unspecified, server will use 100 as default. Maximum value is 500 and values above 500 will be coerced to 500.
     */
    pageSize?: number;
    /**
     * Optional. A token identifying a page of results the server should return.
     */
    pageToken?: string;
    /**
     * Required. The project, folder or organization and location for which to retrieve resource backup configs. Format: 'projects/{project_id\}/locations/{location\}', 'folders/{folder_id\}/locations/{location\}', or 'organizations/{organization_id\}/locations/{location\}'.
     */
    parent?: string;
  }

  export class Resource$Projects {
    context: APIRequestContext;
    locations: Resource$Projects$Locations;
    constructor(context: APIRequestContext) {
      this.context = context;
      this.locations = new Resource$Projects$Locations(this.context);
    }
  }

  export class Resource$Projects$Locations {
    context: APIRequestContext;
    appliedAutoProtectionPolicies: Resource$Projects$Locations$Appliedautoprotectionpolicies;
    autoProtectionPolicies: Resource$Projects$Locations$Autoprotectionpolicies;
    backupPlanAssociations: Resource$Projects$Locations$Backupplanassociations;
    backupPlans: Resource$Projects$Locations$Backupplans;
    backupVaults: Resource$Projects$Locations$Backupvaults;
    dataSourceReferences: Resource$Projects$Locations$Datasourcereferences;
    managementServers: Resource$Projects$Locations$Managementservers;
    operations: Resource$Projects$Locations$Operations;
    resourceBackupConfigs: Resource$Projects$Locations$Resourcebackupconfigs;
    restoreTemplates: Resource$Projects$Locations$Restoretemplates;
    restoreVerificationPlans: Resource$Projects$Locations$Restoreverificationplans;
    serviceConfig: Resource$Projects$Locations$Serviceconfig;
    trial: Resource$Projects$Locations$Trial;
    constructor(context: APIRequestContext) {
      this.context = context;
      this.appliedAutoProtectionPolicies =
        new Resource$Projects$Locations$Appliedautoprotectionpolicies(
          this.context
        );
      this.autoProtectionPolicies =
        new Resource$Projects$Locations$Autoprotectionpolicies(this.context);
      this.backupPlanAssociations =
        new Resource$Projects$Locations$Backupplanassociations(this.context);
      this.backupPlans = new Resource$Projects$Locations$Backupplans(
        this.context
      );
      this.backupVaults = new Resource$Projects$Locations$Backupvaults(
        this.context
      );
      this.dataSourceReferences =
        new Resource$Projects$Locations$Datasourcereferences(this.context);
      this.managementServers =
        new Resource$Projects$Locations$Managementservers(this.context);
      this.operations = new Resource$Projects$Locations$Operations(
        this.context
      );
      this.resourceBackupConfigs =
        new Resource$Projects$Locations$Resourcebackupconfigs(this.context);
      this.restoreTemplates = new Resource$Projects$Locations$Restoretemplates(
        this.context
      );
      this.restoreVerificationPlans =
        new Resource$Projects$Locations$Restoreverificationplans(this.context);
      this.serviceConfig = new Resource$Projects$Locations$Serviceconfig(
        this.context
      );
      this.trial = new Resource$Projects$Locations$Trial(this.context);
    }

    /**
     * Gets information about a location.
     * @example
     * ```js
     * // Before running the sample:
     * // - Enable the API at:
     * //   https://console.developers.google.com/apis/api/backupdr.googleapis.com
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
     * const backupdr = google.backupdr('v1beta');
     *
     * async function main() {
     *   const auth = new google.auth.GoogleAuth({
     *     // Scopes can be specified either as an array or as a single, space-delimited string.
     *     scopes: [
     *       'https://www.googleapis.com/auth/cloud-backupdr',
     *       'https://www.googleapis.com/auth/cloud-platform',
     *     ],
     *   });
     *
     *   // Acquire an auth client, and bind it to all future calls
     *   const authClient = await auth.getClient();
     *   google.options({auth: authClient});
     *
     *   // Do the magic
     *   const res = await backupdr.projects.locations.get({
     *     // Resource name for the location.
     *     name: 'projects/my-project/locations/my-location',
     *   });
     *   console.log(res.data);
     *
     *   // Example response
     *   // {
     *   //   "displayName": "my_displayName",
     *   //   "labels": {},
     *   //   "locationId": "my_locationId",
     *   //   "metadata": {},
     *   //   "name": "my_name"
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
      params: Params$Resource$Projects$Locations$Get,
      options: StreamMethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Readable>>;
    get(
      params?: Params$Resource$Projects$Locations$Get,
      options?: MethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Schema$Location>>;
    get(
      params: Params$Resource$Projects$Locations$Get,
      options: StreamMethodOptions | BodyResponseCallback<Readable>,
      callback: BodyResponseCallback<Readable>
    ): void;
    get(
      params: Params$Resource$Projects$Locations$Get,
      options: MethodOptions | BodyResponseCallback<Schema$Location>,
      callback: BodyResponseCallback<Schema$Location>
    ): void;
    get(
      params: Params$Resource$Projects$Locations$Get,
      callback: BodyResponseCallback<Schema$Location>
    ): void;
    get(callback: BodyResponseCallback<Schema$Location>): void;
    get(
      paramsOrCallback?:
        | Params$Resource$Projects$Locations$Get
        | BodyResponseCallback<Schema$Location>
        | BodyResponseCallback<Readable>,
      optionsOrCallback?:
        | MethodOptions
        | StreamMethodOptions
        | BodyResponseCallback<Schema$Location>
        | BodyResponseCallback<Readable>,
      callback?:
        BodyResponseCallback<Schema$Location> | BodyResponseCallback<Readable>
    ):
      | void
      | Promise<GaxiosResponseWithHTTP2<Schema$Location>>
      | Promise<GaxiosResponseWithHTTP2<Readable>> {
      let params = (paramsOrCallback ||
        {}) as Params$Resource$Projects$Locations$Get;
      let options = (optionsOrCallback || {}) as MethodOptions;

      if (typeof paramsOrCallback === 'function') {
        callback = paramsOrCallback;
        params = {} as Params$Resource$Projects$Locations$Get;
        options = {};
      }

      if (typeof optionsOrCallback === 'function') {
        callback = optionsOrCallback;
        options = {};
      }

      const rootUrl = options.rootUrl || 'https://backupdr.googleapis.com/';
      const parameters = {
        options: Object.assign(
          {
            url: (rootUrl + '/v1beta/{+name}').replace(/([^:]\/)\/+/g, '$1'),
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
        createAPIRequest<Schema$Location>(
          parameters,
          callback as BodyResponseCallback<unknown>
        );
      } else {
        return createAPIRequest<Schema$Location>(parameters);
      }
    }

    /**
     * Gets the Trial state for a given project
     * @example
     * ```js
     * // Before running the sample:
     * // - Enable the API at:
     * //   https://console.developers.google.com/apis/api/backupdr.googleapis.com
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
     * const backupdr = google.backupdr('v1beta');
     *
     * async function main() {
     *   const auth = new google.auth.GoogleAuth({
     *     // Scopes can be specified either as an array or as a single, space-delimited string.
     *     scopes: [
     *       'https://www.googleapis.com/auth/cloud-backupdr',
     *       'https://www.googleapis.com/auth/cloud-platform',
     *     ],
     *   });
     *
     *   // Acquire an auth client, and bind it to all future calls
     *   const authClient = await auth.getClient();
     *   google.options({auth: authClient});
     *
     *   // Do the magic
     *   const res = await backupdr.projects.locations.getTrial({
     *     // Required. The project for which trial details need to be retrieved. Format: projects/{project\}/locations/{location\} Supported Locations are - us, eu and asia.
     *     name: 'projects/my-project/locations/my-location/trial',
     *   });
     *   console.log(res.data);
     *
     *   // Example response
     *   // {
     *   //   "endReason": "my_endReason",
     *   //   "endTime": "my_endTime",
     *   //   "name": "my_name",
     *   //   "startTime": "my_startTime",
     *   //   "state": "my_state"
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
    getTrial(
      params: Params$Resource$Projects$Locations$Gettrial,
      options: StreamMethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Readable>>;
    getTrial(
      params?: Params$Resource$Projects$Locations$Gettrial,
      options?: MethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Schema$Trial>>;
    getTrial(
      params: Params$Resource$Projects$Locations$Gettrial,
      options: StreamMethodOptions | BodyResponseCallback<Readable>,
      callback: BodyResponseCallback<Readable>
    ): void;
    getTrial(
      params: Params$Resource$Projects$Locations$Gettrial,
      options: MethodOptions | BodyResponseCallback<Schema$Trial>,
      callback: BodyResponseCallback<Schema$Trial>
    ): void;
    getTrial(
      params: Params$Resource$Projects$Locations$Gettrial,
      callback: BodyResponseCallback<Schema$Trial>
    ): void;
    getTrial(callback: BodyResponseCallback<Schema$Trial>): void;
    getTrial(
      paramsOrCallback?:
        | Params$Resource$Projects$Locations$Gettrial
        | BodyResponseCallback<Schema$Trial>
        | BodyResponseCallback<Readable>,
      optionsOrCallback?:
        | MethodOptions
        | StreamMethodOptions
        | BodyResponseCallback<Schema$Trial>
        | BodyResponseCallback<Readable>,
      callback?:
        BodyResponseCallback<Schema$Trial> | BodyResponseCallback<Readable>
    ):
      | void
      | Promise<GaxiosResponseWithHTTP2<Schema$Trial>>
      | Promise<GaxiosResponseWithHTTP2<Readable>> {
      let params = (paramsOrCallback ||
        {}) as Params$Resource$Projects$Locations$Gettrial;
      let options = (optionsOrCallback || {}) as MethodOptions;

      if (typeof paramsOrCallback === 'function') {
        callback = paramsOrCallback;
        params = {} as Params$Resource$Projects$Locations$Gettrial;
        options = {};
      }

      if (typeof optionsOrCallback === 'function') {
        callback = optionsOrCallback;
        options = {};
      }

      const rootUrl = options.rootUrl || 'https://backupdr.googleapis.com/';
      const parameters = {
        options: Object.assign(
          {
            url: (rootUrl + '/v1beta/{+name}').replace(/([^:]\/)\/+/g, '$1'),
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
        createAPIRequest<Schema$Trial>(
          parameters,
          callback as BodyResponseCallback<unknown>
        );
      } else {
        return createAPIRequest<Schema$Trial>(parameters);
      }
    }

    /**
     * Lists information about the supported locations for this service. This method lists locations based on the resource scope provided in the ListLocationsRequest.name field: * **Global locations**: If `name` is empty, the method lists the public locations available to all projects. * **Project-specific locations**: If `name` follows the format `projects/{project\}`, the method lists locations visible to that specific project. This includes public, private, or other project-specific locations enabled for the project. For gRPC and client library implementations, the resource name is passed as the `name` field. For direct service calls, the resource name is incorporated into the request path based on the specific service implementation and version.
     * @example
     * ```js
     * // Before running the sample:
     * // - Enable the API at:
     * //   https://console.developers.google.com/apis/api/backupdr.googleapis.com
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
     * const backupdr = google.backupdr('v1beta');
     *
     * async function main() {
     *   const auth = new google.auth.GoogleAuth({
     *     // Scopes can be specified either as an array or as a single, space-delimited string.
     *     scopes: [
     *       'https://www.googleapis.com/auth/cloud-backupdr',
     *       'https://www.googleapis.com/auth/cloud-platform',
     *     ],
     *   });
     *
     *   // Acquire an auth client, and bind it to all future calls
     *   const authClient = await auth.getClient();
     *   google.options({auth: authClient});
     *
     *   // Do the magic
     *   const res = await backupdr.projects.locations.list({
     *     // Optional. Do not use this field unless explicitly documented otherwise. This is primarily for internal usage.
     *     extraLocationTypes: 'placeholder-value',
     *     // A filter to narrow down results to a preferred subset. The filtering language accepts strings like `"displayName=tokyo"`, and is documented in more detail in [AIP-160](https://google.aip.dev/160).
     *     filter: 'placeholder-value',
     *     // The resource that owns the locations collection, if applicable.
     *     name: 'projects/my-project',
     *     // The maximum number of results to return. If not set, the service selects a default.
     *     pageSize: 'placeholder-value',
     *     // A page token received from the `next_page_token` field in the response. Send that page token to receive the subsequent page.
     *     pageToken: 'placeholder-value',
     *   });
     *   console.log(res.data);
     *
     *   // Example response
     *   // {
     *   //   "locations": [],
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
      params: Params$Resource$Projects$Locations$List,
      options: StreamMethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Readable>>;
    list(
      params?: Params$Resource$Projects$Locations$List,
      options?: MethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Schema$ListLocationsResponse>>;
    list(
      params: Params$Resource$Projects$Locations$List,
      options: StreamMethodOptions | BodyResponseCallback<Readable>,
      callback: BodyResponseCallback<Readable>
    ): void;
    list(
      params: Params$Resource$Projects$Locations$List,
      options:
        MethodOptions | BodyResponseCallback<Schema$ListLocationsResponse>,
      callback: BodyResponseCallback<Schema$ListLocationsResponse>
    ): void;
    list(
      params: Params$Resource$Projects$Locations$List,
      callback: BodyResponseCallback<Schema$ListLocationsResponse>
    ): void;
    list(callback: BodyResponseCallback<Schema$ListLocationsResponse>): void;
    list(
      paramsOrCallback?:
        | Params$Resource$Projects$Locations$List
        | BodyResponseCallback<Schema$ListLocationsResponse>
        | BodyResponseCallback<Readable>,
      optionsOrCallback?:
        | MethodOptions
        | StreamMethodOptions
        | BodyResponseCallback<Schema$ListLocationsResponse>
        | BodyResponseCallback<Readable>,
      callback?:
        | BodyResponseCallback<Schema$ListLocationsResponse>
        | BodyResponseCallback<Readable>
    ):
      | void
      | Promise<GaxiosResponseWithHTTP2<Schema$ListLocationsResponse>>
      | Promise<GaxiosResponseWithHTTP2<Readable>> {
      let params = (paramsOrCallback ||
        {}) as Params$Resource$Projects$Locations$List;
      let options = (optionsOrCallback || {}) as MethodOptions;

      if (typeof paramsOrCallback === 'function') {
        callback = paramsOrCallback;
        params = {} as Params$Resource$Projects$Locations$List;
        options = {};
      }

      if (typeof optionsOrCallback === 'function') {
        callback = optionsOrCallback;
        options = {};
      }

      const rootUrl = options.rootUrl || 'https://backupdr.googleapis.com/';
      const parameters = {
        options: Object.assign(
          {
            url: (rootUrl + '/v1beta/{+name}/locations').replace(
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
        createAPIRequest<Schema$ListLocationsResponse>(
          parameters,
          callback as BodyResponseCallback<unknown>
        );
      } else {
        return createAPIRequest<Schema$ListLocationsResponse>(parameters);
      }
    }
  }

  export interface Params$Resource$Projects$Locations$Get extends StandardParameters {
    /**
     * Resource name for the location.
     */
    name?: string;
  }
  export interface Params$Resource$Projects$Locations$Gettrial extends StandardParameters {
    /**
     * Required. The project for which trial details need to be retrieved. Format: projects/{project\}/locations/{location\} Supported Locations are - us, eu and asia.
     */
    name?: string;
  }
  export interface Params$Resource$Projects$Locations$List extends StandardParameters {
    /**
     * Optional. Do not use this field unless explicitly documented otherwise. This is primarily for internal usage.
     */
    extraLocationTypes?: string[];
    /**
     * A filter to narrow down results to a preferred subset. The filtering language accepts strings like `"displayName=tokyo"`, and is documented in more detail in [AIP-160](https://google.aip.dev/160).
     */
    filter?: string;
    /**
     * The resource that owns the locations collection, if applicable.
     */
    name?: string;
    /**
     * The maximum number of results to return. If not set, the service selects a default.
     */
    pageSize?: number;
    /**
     * A page token received from the `next_page_token` field in the response. Send that page token to receive the subsequent page.
     */
    pageToken?: string;
  }

  export class Resource$Projects$Locations$Appliedautoprotectionpolicies {
    context: APIRequestContext;
    constructor(context: APIRequestContext) {
      this.context = context;
    }

    /**
     * Lists AppliedAutoProtectionPolicies in a given project and location.
     * @example
     * ```js
     * // Before running the sample:
     * // - Enable the API at:
     * //   https://console.developers.google.com/apis/api/backupdr.googleapis.com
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
     * const backupdr = google.backupdr('v1beta');
     *
     * async function main() {
     *   const auth = new google.auth.GoogleAuth({
     *     // Scopes can be specified either as an array or as a single, space-delimited string.
     *     scopes: [
     *       'https://www.googleapis.com/auth/cloud-backupdr',
     *       'https://www.googleapis.com/auth/cloud-platform',
     *     ],
     *   });
     *
     *   // Acquire an auth client, and bind it to all future calls
     *   const authClient = await auth.getClient();
     *   google.options({auth: authClient});
     *
     *   // Do the magic
     *   const res =
     *     await backupdr.projects.locations.appliedAutoProtectionPolicies.list({
     *       // Optional. A filter expression that filters resources listed in the response.
     *       filter: 'placeholder-value',
     *       // Optional. An expression that sorts the results in the response.
     *       orderBy: 'placeholder-value',
     *       // Optional. The maximum number of applied policies to return in a single page.
     *       pageSize: 'placeholder-value',
     *       // Optional. A page token, received from a previous `ListAppliedAutoProtectionPolicies` call.
     *       pageToken: 'placeholder-value',
     *       // Required. The project and location for which to retrieve the list of applied policies. Format: projects/{project\}/locations/{location\}
     *       parent: 'projects/my-project/locations/my-location',
     *     });
     *   console.log(res.data);
     *
     *   // Example response
     *   // {
     *   //   "appliedAutoProtectionPolicies": [],
     *   //   "nextPageToken": "my_nextPageToken",
     *   //   "unreachable": []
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
      params: Params$Resource$Projects$Locations$Appliedautoprotectionpolicies$List,
      options: StreamMethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Readable>>;
    list(
      params?: Params$Resource$Projects$Locations$Appliedautoprotectionpolicies$List,
      options?: MethodOptions
    ): Promise<
      GaxiosResponseWithHTTP2<Schema$ListAppliedAutoProtectionPoliciesResponse>
    >;
    list(
      params: Params$Resource$Projects$Locations$Appliedautoprotectionpolicies$List,
      options: StreamMethodOptions | BodyResponseCallback<Readable>,
      callback: BodyResponseCallback<Readable>
    ): void;
    list(
      params: Params$Resource$Projects$Locations$Appliedautoprotectionpolicies$List,
      options:
        | MethodOptions
        | BodyResponseCallback<Schema$ListAppliedAutoProtectionPoliciesResponse>,
      callback: BodyResponseCallback<Schema$ListAppliedAutoProtectionPoliciesResponse>
    ): void;
    list(
      params: Params$Resource$Projects$Locations$Appliedautoprotectionpolicies$List,
      callback: BodyResponseCallback<Schema$ListAppliedAutoProtectionPoliciesResponse>
    ): void;
    list(
      callback: BodyResponseCallback<Schema$ListAppliedAutoProtectionPoliciesResponse>
    ): void;
    list(
      paramsOrCallback?:
        | Params$Resource$Projects$Locations$Appliedautoprotectionpolicies$List
        | BodyResponseCallback<Schema$ListAppliedAutoProtectionPoliciesResponse>
        | BodyResponseCallback<Readable>,
      optionsOrCallback?:
        | MethodOptions
        | StreamMethodOptions
        | BodyResponseCallback<Schema$ListAppliedAutoProtectionPoliciesResponse>
        | BodyResponseCallback<Readable>,
      callback?:
        | BodyResponseCallback<Schema$ListAppliedAutoProtectionPoliciesResponse>
        | BodyResponseCallback<Readable>
    ):
      | void
      | Promise<
          GaxiosResponseWithHTTP2<Schema$ListAppliedAutoProtectionPoliciesResponse>
        >
      | Promise<GaxiosResponseWithHTTP2<Readable>> {
      let params = (paramsOrCallback ||
        {}) as Params$Resource$Projects$Locations$Appliedautoprotectionpolicies$List;
      let options = (optionsOrCallback || {}) as MethodOptions;

      if (typeof paramsOrCallback === 'function') {
        callback = paramsOrCallback;
        params =
          {} as Params$Resource$Projects$Locations$Appliedautoprotectionpolicies$List;
        options = {};
      }

      if (typeof optionsOrCallback === 'function') {
        callback = optionsOrCallback;
        options = {};
      }

      const rootUrl = options.rootUrl || 'https://backupdr.googleapis.com/';
      const parameters = {
        options: Object.assign(
          {
            url: (
              rootUrl + '/v1beta/{+parent}/appliedAutoProtectionPolicies'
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
        createAPIRequest<Schema$ListAppliedAutoProtectionPoliciesResponse>(
          parameters,
          callback as BodyResponseCallback<unknown>
        );
      } else {
        return createAPIRequest<Schema$ListAppliedAutoProtectionPoliciesResponse>(
          parameters
        );
      }
    }
  }

  export interface Params$Resource$Projects$Locations$Appliedautoprotectionpolicies$List extends StandardParameters {
    /**
     * Optional. A filter expression that filters resources listed in the response.
     */
    filter?: string;
    /**
     * Optional. An expression that sorts the results in the response.
     */
    orderBy?: string;
    /**
     * Optional. The maximum number of applied policies to return in a single page.
     */
    pageSize?: number;
    /**
     * Optional. A page token, received from a previous `ListAppliedAutoProtectionPolicies` call.
     */
    pageToken?: string;
    /**
     * Required. The project and location for which to retrieve the list of applied policies. Format: projects/{project\}/locations/{location\}
     */
    parent?: string;
  }

  export class Resource$Projects$Locations$Autoprotectionpolicies {
    context: APIRequestContext;
    bindings: Resource$Projects$Locations$Autoprotectionpolicies$Bindings;
    constructor(context: APIRequestContext) {
      this.context = context;
      this.bindings =
        new Resource$Projects$Locations$Autoprotectionpolicies$Bindings(
          this.context
        );
    }

    /**
     * Creates a new AutoProtectionPolicy in a given project and location.
     * @example
     * ```js
     * // Before running the sample:
     * // - Enable the API at:
     * //   https://console.developers.google.com/apis/api/backupdr.googleapis.com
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
     * const backupdr = google.backupdr('v1beta');
     *
     * async function main() {
     *   const auth = new google.auth.GoogleAuth({
     *     // Scopes can be specified either as an array or as a single, space-delimited string.
     *     scopes: [
     *       'https://www.googleapis.com/auth/cloud-backupdr',
     *       'https://www.googleapis.com/auth/cloud-platform',
     *     ],
     *   });
     *
     *   // Acquire an auth client, and bind it to all future calls
     *   const authClient = await auth.getClient();
     *   google.options({auth: authClient});
     *
     *   // Do the magic
     *   const res = await backupdr.projects.locations.autoProtectionPolicies.create({
     *     // Required. The ID to use for the policy. This will become the final component of the policy's resource name. This value must start with a lowercase letter followed by up to 62 lowercase letters, numbers, or hyphens, and cannot end with a hyphen.
     *     autoProtectionPolicyId: 'placeholder-value',
     *     // Required. The parent resource where this policy will be created. Format: projects/{project\}/locations/{location\}
     *     parent: 'projects/my-project/locations/my-location',
     *     // Optional. An optional request ID to identify requests. Specify a unique request ID so that if you must retry your request, the server will know to ignore the request if it has already been completed. The server will guarantee that for at least 60 minutes since the first request. The request ID must be a valid UUID with the exception that zero UUID is not supported (00000000-0000-0000-0000-000000000000).
     *     requestId: 'placeholder-value',
     *
     *     // Request body metadata
     *     requestBody: {
     *       // request body parameters
     *       // {
     *       //   "backupPlanDetails": [],
     *       //   "bindingSummary": {},
     *       //   "createTime": "my_createTime",
     *       //   "criteria": {},
     *       //   "description": "my_description",
     *       //   "etag": "my_etag",
     *       //   "name": "my_name",
     *       //   "policyEvaluationSummary": {},
     *       //   "state": "my_state",
     *       //   "updateTime": "my_updateTime"
     *       // }
     *     },
     *   });
     *   console.log(res.data);
     *
     *   // Example response
     *   // {
     *   //   "done": false,
     *   //   "error": {},
     *   //   "metadata": {},
     *   //   "name": "my_name",
     *   //   "response": {}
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
      params: Params$Resource$Projects$Locations$Autoprotectionpolicies$Create,
      options: StreamMethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Readable>>;
    create(
      params?: Params$Resource$Projects$Locations$Autoprotectionpolicies$Create,
      options?: MethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Schema$Operation>>;
    create(
      params: Params$Resource$Projects$Locations$Autoprotectionpolicies$Create,
      options: StreamMethodOptions | BodyResponseCallback<Readable>,
      callback: BodyResponseCallback<Readable>
    ): void;
    create(
      params: Params$Resource$Projects$Locations$Autoprotectionpolicies$Create,
      options: MethodOptions | BodyResponseCallback<Schema$Operation>,
      callback: BodyResponseCallback<Schema$Operation>
    ): void;
    create(
      params: Params$Resource$Projects$Locations$Autoprotectionpolicies$Create,
      callback: BodyResponseCallback<Schema$Operation>
    ): void;
    create(callback: BodyResponseCallback<Schema$Operation>): void;
    create(
      paramsOrCallback?:
        | Params$Resource$Projects$Locations$Autoprotectionpolicies$Create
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
        {}) as Params$Resource$Projects$Locations$Autoprotectionpolicies$Create;
      let options = (optionsOrCallback || {}) as MethodOptions;

      if (typeof paramsOrCallback === 'function') {
        callback = paramsOrCallback;
        params =
          {} as Params$Resource$Projects$Locations$Autoprotectionpolicies$Create;
        options = {};
      }

      if (typeof optionsOrCallback === 'function') {
        callback = optionsOrCallback;
        options = {};
      }

      const rootUrl = options.rootUrl || 'https://backupdr.googleapis.com/';
      const parameters = {
        options: Object.assign(
          {
            url: (rootUrl + '/v1beta/{+parent}/autoProtectionPolicies').replace(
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
     * Deletes a single AutoProtectionPolicy.
     * @example
     * ```js
     * // Before running the sample:
     * // - Enable the API at:
     * //   https://console.developers.google.com/apis/api/backupdr.googleapis.com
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
     * const backupdr = google.backupdr('v1beta');
     *
     * async function main() {
     *   const auth = new google.auth.GoogleAuth({
     *     // Scopes can be specified either as an array or as a single, space-delimited string.
     *     scopes: [
     *       'https://www.googleapis.com/auth/cloud-backupdr',
     *       'https://www.googleapis.com/auth/cloud-platform',
     *     ],
     *   });
     *
     *   // Acquire an auth client, and bind it to all future calls
     *   const authClient = await auth.getClient();
     *   google.options({auth: authClient});
     *
     *   // Do the magic
     *   const res = await backupdr.projects.locations.autoProtectionPolicies.delete({
     *     // Optional. The current etag of the AutoProtectionPolicy. If an etag is provided and does not match the current etag of the connection, the request will be rejected with an ABORTED error.
     *     etag: 'placeholder-value',
     *     // Required. The name of the policy to delete. Format: projects/{project\}/locations/{location\}/autoProtectionPolicies/{auto_protection_policy\}
     *     name: 'projects/my-project/locations/my-location/autoProtectionPolicies/my-autoProtectionPolicie',
     *     // Optional. An optional request ID to identify requests. Specify a unique request ID so that if you must retry your request, the server will know to ignore the request if it has already been completed. The server will guarantee that for at least 60 minutes since the first request. The request ID must be a valid UUID with the exception that zero UUID is not supported (00000000-0000-0000-0000-000000000000).
     *     requestId: 'placeholder-value',
     *   });
     *   console.log(res.data);
     *
     *   // Example response
     *   // {
     *   //   "done": false,
     *   //   "error": {},
     *   //   "metadata": {},
     *   //   "name": "my_name",
     *   //   "response": {}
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
      params: Params$Resource$Projects$Locations$Autoprotectionpolicies$Delete,
      options: StreamMethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Readable>>;
    delete(
      params?: Params$Resource$Projects$Locations$Autoprotectionpolicies$Delete,
      options?: MethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Schema$Operation>>;
    delete(
      params: Params$Resource$Projects$Locations$Autoprotectionpolicies$Delete,
      options: StreamMethodOptions | BodyResponseCallback<Readable>,
      callback: BodyResponseCallback<Readable>
    ): void;
    delete(
      params: Params$Resource$Projects$Locations$Autoprotectionpolicies$Delete,
      options: MethodOptions | BodyResponseCallback<Schema$Operation>,
      callback: BodyResponseCallback<Schema$Operation>
    ): void;
    delete(
      params: Params$Resource$Projects$Locations$Autoprotectionpolicies$Delete,
      callback: BodyResponseCallback<Schema$Operation>
    ): void;
    delete(callback: BodyResponseCallback<Schema$Operation>): void;
    delete(
      paramsOrCallback?:
        | Params$Resource$Projects$Locations$Autoprotectionpolicies$Delete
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
        {}) as Params$Resource$Projects$Locations$Autoprotectionpolicies$Delete;
      let options = (optionsOrCallback || {}) as MethodOptions;

      if (typeof paramsOrCallback === 'function') {
        callback = paramsOrCallback;
        params =
          {} as Params$Resource$Projects$Locations$Autoprotectionpolicies$Delete;
        options = {};
      }

      if (typeof optionsOrCallback === 'function') {
        callback = optionsOrCallback;
        options = {};
      }

      const rootUrl = options.rootUrl || 'https://backupdr.googleapis.com/';
      const parameters = {
        options: Object.assign(
          {
            url: (rootUrl + '/v1beta/{+name}').replace(/([^:]\/)\/+/g, '$1'),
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
     * Gets details of a single AutoProtectionPolicy.
     * @example
     * ```js
     * // Before running the sample:
     * // - Enable the API at:
     * //   https://console.developers.google.com/apis/api/backupdr.googleapis.com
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
     * const backupdr = google.backupdr('v1beta');
     *
     * async function main() {
     *   const auth = new google.auth.GoogleAuth({
     *     // Scopes can be specified either as an array or as a single, space-delimited string.
     *     scopes: [
     *       'https://www.googleapis.com/auth/cloud-backupdr',
     *       'https://www.googleapis.com/auth/cloud-platform',
     *     ],
     *   });
     *
     *   // Acquire an auth client, and bind it to all future calls
     *   const authClient = await auth.getClient();
     *   google.options({auth: authClient});
     *
     *   // Do the magic
     *   const res = await backupdr.projects.locations.autoProtectionPolicies.get({
     *     // Required. The name of the policy to retrieve. Format: projects/{project\}/locations/{location\}/autoProtectionPolicies/{auto_protection_policy\}
     *     name: 'projects/my-project/locations/my-location/autoProtectionPolicies/my-autoProtectionPolicie',
     *   });
     *   console.log(res.data);
     *
     *   // Example response
     *   // {
     *   //   "backupPlanDetails": [],
     *   //   "bindingSummary": {},
     *   //   "createTime": "my_createTime",
     *   //   "criteria": {},
     *   //   "description": "my_description",
     *   //   "etag": "my_etag",
     *   //   "name": "my_name",
     *   //   "policyEvaluationSummary": {},
     *   //   "state": "my_state",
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
      params: Params$Resource$Projects$Locations$Autoprotectionpolicies$Get,
      options: StreamMethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Readable>>;
    get(
      params?: Params$Resource$Projects$Locations$Autoprotectionpolicies$Get,
      options?: MethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Schema$AutoProtectionPolicy>>;
    get(
      params: Params$Resource$Projects$Locations$Autoprotectionpolicies$Get,
      options: StreamMethodOptions | BodyResponseCallback<Readable>,
      callback: BodyResponseCallback<Readable>
    ): void;
    get(
      params: Params$Resource$Projects$Locations$Autoprotectionpolicies$Get,
      options:
        MethodOptions | BodyResponseCallback<Schema$AutoProtectionPolicy>,
      callback: BodyResponseCallback<Schema$AutoProtectionPolicy>
    ): void;
    get(
      params: Params$Resource$Projects$Locations$Autoprotectionpolicies$Get,
      callback: BodyResponseCallback<Schema$AutoProtectionPolicy>
    ): void;
    get(callback: BodyResponseCallback<Schema$AutoProtectionPolicy>): void;
    get(
      paramsOrCallback?:
        | Params$Resource$Projects$Locations$Autoprotectionpolicies$Get
        | BodyResponseCallback<Schema$AutoProtectionPolicy>
        | BodyResponseCallback<Readable>,
      optionsOrCallback?:
        | MethodOptions
        | StreamMethodOptions
        | BodyResponseCallback<Schema$AutoProtectionPolicy>
        | BodyResponseCallback<Readable>,
      callback?:
        | BodyResponseCallback<Schema$AutoProtectionPolicy>
        | BodyResponseCallback<Readable>
    ):
      | void
      | Promise<GaxiosResponseWithHTTP2<Schema$AutoProtectionPolicy>>
      | Promise<GaxiosResponseWithHTTP2<Readable>> {
      let params = (paramsOrCallback ||
        {}) as Params$Resource$Projects$Locations$Autoprotectionpolicies$Get;
      let options = (optionsOrCallback || {}) as MethodOptions;

      if (typeof paramsOrCallback === 'function') {
        callback = paramsOrCallback;
        params =
          {} as Params$Resource$Projects$Locations$Autoprotectionpolicies$Get;
        options = {};
      }

      if (typeof optionsOrCallback === 'function') {
        callback = optionsOrCallback;
        options = {};
      }

      const rootUrl = options.rootUrl || 'https://backupdr.googleapis.com/';
      const parameters = {
        options: Object.assign(
          {
            url: (rootUrl + '/v1beta/{+name}').replace(/([^:]\/)\/+/g, '$1'),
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
        createAPIRequest<Schema$AutoProtectionPolicy>(
          parameters,
          callback as BodyResponseCallback<unknown>
        );
      } else {
        return createAPIRequest<Schema$AutoProtectionPolicy>(parameters);
      }
    }

    /**
     * Lists AutoProtectionPolicies for a given project and location.
     * @example
     * ```js
     * // Before running the sample:
     * // - Enable the API at:
     * //   https://console.developers.google.com/apis/api/backupdr.googleapis.com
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
     * const backupdr = google.backupdr('v1beta');
     *
     * async function main() {
     *   const auth = new google.auth.GoogleAuth({
     *     // Scopes can be specified either as an array or as a single, space-delimited string.
     *     scopes: [
     *       'https://www.googleapis.com/auth/cloud-backupdr',
     *       'https://www.googleapis.com/auth/cloud-platform',
     *     ],
     *   });
     *
     *   // Acquire an auth client, and bind it to all future calls
     *   const authClient = await auth.getClient();
     *   google.options({auth: authClient});
     *
     *   // Do the magic
     *   const res = await backupdr.projects.locations.autoProtectionPolicies.list({
     *     // Optional. A filter expression that filters resources listed in the response. Filtering follows AIP-160 (https://google.aip.dev/160). The following fields are filterable: * `name` * `description` * `state` * `create_time` * `update_time` * `backup_plan_details.resource_type` * `backup_plan_details.backup_plan` * `criteria.matching_conditions.label_condition.key` * `criteria.matching_conditions.label_condition.values` * `binding_summary.project_count` * `policy_evaluation_summary.matching_resource_count` * `policy_evaluation_summary.protected_resource_count` * `policy_evaluation_summary.failed_resource_count` Note: `backup_plan_details` and `criteria.matching_conditions` are repeated fields, so filters on their subfields must use the `:` (has) operator rather than `=` (for example, `backup_plan_details.resource_type:"compute.googleapis.com/Disk"` or `criteria.matching_conditions.label_condition.key:"env"`). Examples: * `state:ACTIVE` * `backup_plan_details.resource_type:"compute.googleapis.com/Disk"` * `criteria.matching_conditions.label_condition.key:"env"` * `policy_evaluation_summary.protected_resource_count\>0`
     *     filter: 'placeholder-value',
     *     // Optional. An expression that sorts the results in the response. The following fields are sortable:
     *     orderBy: 'placeholder-value',
     *     // Optional. The maximum number of policies to return in a single page. If unspecified, a server-default value will be used.
     *     pageSize: 'placeholder-value',
     *     // Optional. A page token, received from a previous `ListAutoProtectionPolicies` call. Provide this to retrieve the subsequent page.
     *     pageToken: 'placeholder-value',
     *     // Required. The project and location for which to retrieve the list of policies. Format: projects/{project\}/locations/{location\}
     *     parent: 'projects/my-project/locations/my-location',
     *   });
     *   console.log(res.data);
     *
     *   // Example response
     *   // {
     *   //   "autoProtectionPolicies": [],
     *   //   "nextPageToken": "my_nextPageToken",
     *   //   "unreachable": []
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
      params: Params$Resource$Projects$Locations$Autoprotectionpolicies$List,
      options: StreamMethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Readable>>;
    list(
      params?: Params$Resource$Projects$Locations$Autoprotectionpolicies$List,
      options?: MethodOptions
    ): Promise<
      GaxiosResponseWithHTTP2<Schema$ListAutoProtectionPoliciesResponse>
    >;
    list(
      params: Params$Resource$Projects$Locations$Autoprotectionpolicies$List,
      options: StreamMethodOptions | BodyResponseCallback<Readable>,
      callback: BodyResponseCallback<Readable>
    ): void;
    list(
      params: Params$Resource$Projects$Locations$Autoprotectionpolicies$List,
      options:
        | MethodOptions
        | BodyResponseCallback<Schema$ListAutoProtectionPoliciesResponse>,
      callback: BodyResponseCallback<Schema$ListAutoProtectionPoliciesResponse>
    ): void;
    list(
      params: Params$Resource$Projects$Locations$Autoprotectionpolicies$List,
      callback: BodyResponseCallback<Schema$ListAutoProtectionPoliciesResponse>
    ): void;
    list(
      callback: BodyResponseCallback<Schema$ListAutoProtectionPoliciesResponse>
    ): void;
    list(
      paramsOrCallback?:
        | Params$Resource$Projects$Locations$Autoprotectionpolicies$List
        | BodyResponseCallback<Schema$ListAutoProtectionPoliciesResponse>
        | BodyResponseCallback<Readable>,
      optionsOrCallback?:
        | MethodOptions
        | StreamMethodOptions
        | BodyResponseCallback<Schema$ListAutoProtectionPoliciesResponse>
        | BodyResponseCallback<Readable>,
      callback?:
        | BodyResponseCallback<Schema$ListAutoProtectionPoliciesResponse>
        | BodyResponseCallback<Readable>
    ):
      | void
      | Promise<
          GaxiosResponseWithHTTP2<Schema$ListAutoProtectionPoliciesResponse>
        >
      | Promise<GaxiosResponseWithHTTP2<Readable>> {
      let params = (paramsOrCallback ||
        {}) as Params$Resource$Projects$Locations$Autoprotectionpolicies$List;
      let options = (optionsOrCallback || {}) as MethodOptions;

      if (typeof paramsOrCallback === 'function') {
        callback = paramsOrCallback;
        params =
          {} as Params$Resource$Projects$Locations$Autoprotectionpolicies$List;
        options = {};
      }

      if (typeof optionsOrCallback === 'function') {
        callback = optionsOrCallback;
        options = {};
      }

      const rootUrl = options.rootUrl || 'https://backupdr.googleapis.com/';
      const parameters = {
        options: Object.assign(
          {
            url: (rootUrl + '/v1beta/{+parent}/autoProtectionPolicies').replace(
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
        createAPIRequest<Schema$ListAutoProtectionPoliciesResponse>(
          parameters,
          callback as BodyResponseCallback<unknown>
        );
      } else {
        return createAPIRequest<Schema$ListAutoProtectionPoliciesResponse>(
          parameters
        );
      }
    }

    /**
     * Updates the parameters of a single AutoProtectionPolicy.
     * @example
     * ```js
     * // Before running the sample:
     * // - Enable the API at:
     * //   https://console.developers.google.com/apis/api/backupdr.googleapis.com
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
     * const backupdr = google.backupdr('v1beta');
     *
     * async function main() {
     *   const auth = new google.auth.GoogleAuth({
     *     // Scopes can be specified either as an array or as a single, space-delimited string.
     *     scopes: [
     *       'https://www.googleapis.com/auth/cloud-backupdr',
     *       'https://www.googleapis.com/auth/cloud-platform',
     *     ],
     *   });
     *
     *   // Acquire an auth client, and bind it to all future calls
     *   const authClient = await auth.getClient();
     *   google.options({auth: authClient});
     *
     *   // Do the magic
     *   const res = await backupdr.projects.locations.autoProtectionPolicies.patch({
     *     // Output only. Identifier. The resource name of the AutoprotectionPolicy. Format: `projects/{project\}/locations/{location\}/autoProtectionPolicies/{auto_protection_policy\}`
     *     name: 'projects/my-project/locations/my-location/autoProtectionPolicies/my-autoProtectionPolicie',
     *     // Optional. An optional request ID to identify requests. Specify a unique request ID so that if you must retry your request, the server will know to ignore the request if it has already been completed. The server will guarantee that for at least 60 minutes since the first request. The request ID must be a valid UUID with the exception that zero UUID is not supported (00000000-0000-0000-0000-000000000000).
     *     requestId: 'placeholder-value',
     *     // Optional. Field mask is used to specify the fields to be overwritten in the AutoProtectionPolicy resource by the update. The fields specified in the update_mask are relative to the resource, not the full request. A field will be overwritten if it is in the mask. If the user does not provide a mask then all fields will be overwritten.
     *     updateMask: 'placeholder-value',
     *
     *     // Request body metadata
     *     requestBody: {
     *       // request body parameters
     *       // {
     *       //   "backupPlanDetails": [],
     *       //   "bindingSummary": {},
     *       //   "createTime": "my_createTime",
     *       //   "criteria": {},
     *       //   "description": "my_description",
     *       //   "etag": "my_etag",
     *       //   "name": "my_name",
     *       //   "policyEvaluationSummary": {},
     *       //   "state": "my_state",
     *       //   "updateTime": "my_updateTime"
     *       // }
     *     },
     *   });
     *   console.log(res.data);
     *
     *   // Example response
     *   // {
     *   //   "done": false,
     *   //   "error": {},
     *   //   "metadata": {},
     *   //   "name": "my_name",
     *   //   "response": {}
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
      params: Params$Resource$Projects$Locations$Autoprotectionpolicies$Patch,
      options: StreamMethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Readable>>;
    patch(
      params?: Params$Resource$Projects$Locations$Autoprotectionpolicies$Patch,
      options?: MethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Schema$Operation>>;
    patch(
      params: Params$Resource$Projects$Locations$Autoprotectionpolicies$Patch,
      options: StreamMethodOptions | BodyResponseCallback<Readable>,
      callback: BodyResponseCallback<Readable>
    ): void;
    patch(
      params: Params$Resource$Projects$Locations$Autoprotectionpolicies$Patch,
      options: MethodOptions | BodyResponseCallback<Schema$Operation>,
      callback: BodyResponseCallback<Schema$Operation>
    ): void;
    patch(
      params: Params$Resource$Projects$Locations$Autoprotectionpolicies$Patch,
      callback: BodyResponseCallback<Schema$Operation>
    ): void;
    patch(callback: BodyResponseCallback<Schema$Operation>): void;
    patch(
      paramsOrCallback?:
        | Params$Resource$Projects$Locations$Autoprotectionpolicies$Patch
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
        {}) as Params$Resource$Projects$Locations$Autoprotectionpolicies$Patch;
      let options = (optionsOrCallback || {}) as MethodOptions;

      if (typeof paramsOrCallback === 'function') {
        callback = paramsOrCallback;
        params =
          {} as Params$Resource$Projects$Locations$Autoprotectionpolicies$Patch;
        options = {};
      }

      if (typeof optionsOrCallback === 'function') {
        callback = optionsOrCallback;
        options = {};
      }

      const rootUrl = options.rootUrl || 'https://backupdr.googleapis.com/';
      const parameters = {
        options: Object.assign(
          {
            url: (rootUrl + '/v1beta/{+name}').replace(/([^:]\/)\/+/g, '$1'),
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

  export interface Params$Resource$Projects$Locations$Autoprotectionpolicies$Create extends StandardParameters {
    /**
     * Required. The ID to use for the policy. This will become the final component of the policy's resource name. This value must start with a lowercase letter followed by up to 62 lowercase letters, numbers, or hyphens, and cannot end with a hyphen.
     */
    autoProtectionPolicyId?: string;
    /**
     * Required. The parent resource where this policy will be created. Format: projects/{project\}/locations/{location\}
     */
    parent?: string;
    /**
     * Optional. An optional request ID to identify requests. Specify a unique request ID so that if you must retry your request, the server will know to ignore the request if it has already been completed. The server will guarantee that for at least 60 minutes since the first request. The request ID must be a valid UUID with the exception that zero UUID is not supported (00000000-0000-0000-0000-000000000000).
     */
    requestId?: string;

    /**
     * Request body metadata
     */
    requestBody?: Schema$AutoProtectionPolicy;
  }
  export interface Params$Resource$Projects$Locations$Autoprotectionpolicies$Delete extends StandardParameters {
    /**
     * Optional. The current etag of the AutoProtectionPolicy. If an etag is provided and does not match the current etag of the connection, the request will be rejected with an ABORTED error.
     */
    etag?: string;
    /**
     * Required. The name of the policy to delete. Format: projects/{project\}/locations/{location\}/autoProtectionPolicies/{auto_protection_policy\}
     */
    name?: string;
    /**
     * Optional. An optional request ID to identify requests. Specify a unique request ID so that if you must retry your request, the server will know to ignore the request if it has already been completed. The server will guarantee that for at least 60 minutes since the first request. The request ID must be a valid UUID with the exception that zero UUID is not supported (00000000-0000-0000-0000-000000000000).
     */
    requestId?: string;
  }
  export interface Params$Resource$Projects$Locations$Autoprotectionpolicies$Get extends StandardParameters {
    /**
     * Required. The name of the policy to retrieve. Format: projects/{project\}/locations/{location\}/autoProtectionPolicies/{auto_protection_policy\}
     */
    name?: string;
  }
  export interface Params$Resource$Projects$Locations$Autoprotectionpolicies$List extends StandardParameters {
    /**
     * Optional. A filter expression that filters resources listed in the response. Filtering follows AIP-160 (https://google.aip.dev/160). The following fields are filterable: * `name` * `description` * `state` * `create_time` * `update_time` * `backup_plan_details.resource_type` * `backup_plan_details.backup_plan` * `criteria.matching_conditions.label_condition.key` * `criteria.matching_conditions.label_condition.values` * `binding_summary.project_count` * `policy_evaluation_summary.matching_resource_count` * `policy_evaluation_summary.protected_resource_count` * `policy_evaluation_summary.failed_resource_count` Note: `backup_plan_details` and `criteria.matching_conditions` are repeated fields, so filters on their subfields must use the `:` (has) operator rather than `=` (for example, `backup_plan_details.resource_type:"compute.googleapis.com/Disk"` or `criteria.matching_conditions.label_condition.key:"env"`). Examples: * `state:ACTIVE` * `backup_plan_details.resource_type:"compute.googleapis.com/Disk"` * `criteria.matching_conditions.label_condition.key:"env"` * `policy_evaluation_summary.protected_resource_count\>0`
     */
    filter?: string;
    /**
     * Optional. An expression that sorts the results in the response. The following fields are sortable:
     */
    orderBy?: string;
    /**
     * Optional. The maximum number of policies to return in a single page. If unspecified, a server-default value will be used.
     */
    pageSize?: number;
    /**
     * Optional. A page token, received from a previous `ListAutoProtectionPolicies` call. Provide this to retrieve the subsequent page.
     */
    pageToken?: string;
    /**
     * Required. The project and location for which to retrieve the list of policies. Format: projects/{project\}/locations/{location\}
     */
    parent?: string;
  }
  export interface Params$Resource$Projects$Locations$Autoprotectionpolicies$Patch extends StandardParameters {
    /**
     * Output only. Identifier. The resource name of the AutoprotectionPolicy. Format: `projects/{project\}/locations/{location\}/autoProtectionPolicies/{auto_protection_policy\}`
     */
    name?: string;
    /**
     * Optional. An optional request ID to identify requests. Specify a unique request ID so that if you must retry your request, the server will know to ignore the request if it has already been completed. The server will guarantee that for at least 60 minutes since the first request. The request ID must be a valid UUID with the exception that zero UUID is not supported (00000000-0000-0000-0000-000000000000).
     */
    requestId?: string;
    /**
     * Optional. Field mask is used to specify the fields to be overwritten in the AutoProtectionPolicy resource by the update. The fields specified in the update_mask are relative to the resource, not the full request. A field will be overwritten if it is in the mask. If the user does not provide a mask then all fields will be overwritten.
     */
    updateMask?: string;

    /**
     * Request body metadata
     */
    requestBody?: Schema$AutoProtectionPolicy;
  }

  export class Resource$Projects$Locations$Autoprotectionpolicies$Bindings {
    context: APIRequestContext;
    matchingResources: Resource$Projects$Locations$Autoprotectionpolicies$Bindings$Matchingresources;
    constructor(context: APIRequestContext) {
      this.context = context;
      this.matchingResources =
        new Resource$Projects$Locations$Autoprotectionpolicies$Bindings$Matchingresources(
          this.context
        );
    }

    /**
     * Creates a new AutoProtectionPolicyBinding in a given project and location.
     * @example
     * ```js
     * // Before running the sample:
     * // - Enable the API at:
     * //   https://console.developers.google.com/apis/api/backupdr.googleapis.com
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
     * const backupdr = google.backupdr('v1beta');
     *
     * async function main() {
     *   const auth = new google.auth.GoogleAuth({
     *     // Scopes can be specified either as an array or as a single, space-delimited string.
     *     scopes: [
     *       'https://www.googleapis.com/auth/cloud-backupdr',
     *       'https://www.googleapis.com/auth/cloud-platform',
     *     ],
     *   });
     *
     *   // Acquire an auth client, and bind it to all future calls
     *   const authClient = await auth.getClient();
     *   google.options({auth: authClient});
     *
     *   // Do the magic
     *   const res =
     *     await backupdr.projects.locations.autoProtectionPolicies.bindings.create({
     *       // Required. The ID to use for the binding. This will become the final component of the binding's resource name. This value must start with a lowercase letter followed by up to 62 lowercase letters, numbers, or hyphens, and cannot end with a hyphen.
     *       autoProtectionPolicyBindingId: 'placeholder-value',
     *       // Required. The parent resource where this binding will be created. Format: projects/{project\}/locations/{location\}/autoProtectionPolicies/{auto_protection_policy\}
     *       parent:
     *         'projects/my-project/locations/my-location/autoProtectionPolicies/my-autoProtectionPolicie',
     *       // Optional. An optional request ID to identify requests. Specify a unique request ID so that if you must retry your request, the server will know to ignore the request if it has already been completed. The server will guarantee that for at least 60 minutes since the first request. The request ID must be a valid UUID with the exception that zero UUID is not supported (00000000-0000-0000-0000-000000000000).
     *       requestId: 'placeholder-value',
     *
     *       // Request body metadata
     *       requestBody: {
     *         // request body parameters
     *         // {
     *         //   "bindingEvaluationSummary": {},
     *         //   "createTime": "my_createTime",
     *         //   "description": "my_description",
     *         //   "etag": "my_etag",
     *         //   "name": "my_name",
     *         //   "scope": "my_scope",
     *         //   "state": "my_state",
     *         //   "updateTime": "my_updateTime"
     *         // }
     *       },
     *     });
     *   console.log(res.data);
     *
     *   // Example response
     *   // {
     *   //   "done": false,
     *   //   "error": {},
     *   //   "metadata": {},
     *   //   "name": "my_name",
     *   //   "response": {}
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
      params: Params$Resource$Projects$Locations$Autoprotectionpolicies$Bindings$Create,
      options: StreamMethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Readable>>;
    create(
      params?: Params$Resource$Projects$Locations$Autoprotectionpolicies$Bindings$Create,
      options?: MethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Schema$Operation>>;
    create(
      params: Params$Resource$Projects$Locations$Autoprotectionpolicies$Bindings$Create,
      options: StreamMethodOptions | BodyResponseCallback<Readable>,
      callback: BodyResponseCallback<Readable>
    ): void;
    create(
      params: Params$Resource$Projects$Locations$Autoprotectionpolicies$Bindings$Create,
      options: MethodOptions | BodyResponseCallback<Schema$Operation>,
      callback: BodyResponseCallback<Schema$Operation>
    ): void;
    create(
      params: Params$Resource$Projects$Locations$Autoprotectionpolicies$Bindings$Create,
      callback: BodyResponseCallback<Schema$Operation>
    ): void;
    create(callback: BodyResponseCallback<Schema$Operation>): void;
    create(
      paramsOrCallback?:
        | Params$Resource$Projects$Locations$Autoprotectionpolicies$Bindings$Create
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
        {}) as Params$Resource$Projects$Locations$Autoprotectionpolicies$Bindings$Create;
      let options = (optionsOrCallback || {}) as MethodOptions;

      if (typeof paramsOrCallback === 'function') {
        callback = paramsOrCallback;
        params =
          {} as Params$Resource$Projects$Locations$Autoprotectionpolicies$Bindings$Create;
        options = {};
      }

      if (typeof optionsOrCallback === 'function') {
        callback = optionsOrCallback;
        options = {};
      }

      const rootUrl = options.rootUrl || 'https://backupdr.googleapis.com/';
      const parameters = {
        options: Object.assign(
          {
            url: (rootUrl + '/v1beta/{+parent}/bindings').replace(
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
     * Returns the auto protection policy binding read from the CCFE tables.
     * @example
     * ```js
     * // Before running the sample:
     * // - Enable the API at:
     * //   https://console.developers.google.com/apis/api/backupdr.googleapis.com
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
     * const backupdr = google.backupdr('v1beta');
     *
     * async function main() {
     *   const auth = new google.auth.GoogleAuth({
     *     // Scopes can be specified either as an array or as a single, space-delimited string.
     *     scopes: [
     *       'https://www.googleapis.com/auth/cloud-backupdr',
     *       'https://www.googleapis.com/auth/cloud-platform',
     *     ],
     *   });
     *
     *   // Acquire an auth client, and bind it to all future calls
     *   const authClient = await auth.getClient();
     *   google.options({auth: authClient});
     *
     *   // Do the magic
     *   const res =
     *     await backupdr.projects.locations.autoProtectionPolicies.bindings.get({
     *       // Required. The name of the binding to retrieve. Format: projects/{project\}/locations/{location\}/autoProtectionPolicies/{auto_protection_policy\}/bindings/{binding\}
     *       name: 'projects/my-project/locations/my-location/autoProtectionPolicies/my-autoProtectionPolicie/bindings/my-binding',
     *     });
     *   console.log(res.data);
     *
     *   // Example response
     *   // {
     *   //   "bindingEvaluationSummary": {},
     *   //   "createTime": "my_createTime",
     *   //   "description": "my_description",
     *   //   "etag": "my_etag",
     *   //   "name": "my_name",
     *   //   "scope": "my_scope",
     *   //   "state": "my_state",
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
      params: Params$Resource$Projects$Locations$Autoprotectionpolicies$Bindings$Get,
      options: StreamMethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Readable>>;
    get(
      params?: Params$Resource$Projects$Locations$Autoprotectionpolicies$Bindings$Get,
      options?: MethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Schema$AutoProtectionPolicyBinding>>;
    get(
      params: Params$Resource$Projects$Locations$Autoprotectionpolicies$Bindings$Get,
      options: StreamMethodOptions | BodyResponseCallback<Readable>,
      callback: BodyResponseCallback<Readable>
    ): void;
    get(
      params: Params$Resource$Projects$Locations$Autoprotectionpolicies$Bindings$Get,
      options:
        | MethodOptions
        | BodyResponseCallback<Schema$AutoProtectionPolicyBinding>,
      callback: BodyResponseCallback<Schema$AutoProtectionPolicyBinding>
    ): void;
    get(
      params: Params$Resource$Projects$Locations$Autoprotectionpolicies$Bindings$Get,
      callback: BodyResponseCallback<Schema$AutoProtectionPolicyBinding>
    ): void;
    get(
      callback: BodyResponseCallback<Schema$AutoProtectionPolicyBinding>
    ): void;
    get(
      paramsOrCallback?:
        | Params$Resource$Projects$Locations$Autoprotectionpolicies$Bindings$Get
        | BodyResponseCallback<Schema$AutoProtectionPolicyBinding>
        | BodyResponseCallback<Readable>,
      optionsOrCallback?:
        | MethodOptions
        | StreamMethodOptions
        | BodyResponseCallback<Schema$AutoProtectionPolicyBinding>
        | BodyResponseCallback<Readable>,
      callback?:
        | BodyResponseCallback<Schema$AutoProtectionPolicyBinding>
        | BodyResponseCallback<Readable>
    ):
      | void
      | Promise<GaxiosResponseWithHTTP2<Schema$AutoProtectionPolicyBinding>>
      | Promise<GaxiosResponseWithHTTP2<Readable>> {
      let params = (paramsOrCallback ||
        {}) as Params$Resource$Projects$Locations$Autoprotectionpolicies$Bindings$Get;
      let options = (optionsOrCallback || {}) as MethodOptions;

      if (typeof paramsOrCallback === 'function') {
        callback = paramsOrCallback;
        params =
          {} as Params$Resource$Projects$Locations$Autoprotectionpolicies$Bindings$Get;
        options = {};
      }

      if (typeof optionsOrCallback === 'function') {
        callback = optionsOrCallback;
        options = {};
      }

      const rootUrl = options.rootUrl || 'https://backupdr.googleapis.com/';
      const parameters = {
        options: Object.assign(
          {
            url: (rootUrl + '/v1beta/{+name}').replace(/([^:]\/)\/+/g, '$1'),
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
        createAPIRequest<Schema$AutoProtectionPolicyBinding>(
          parameters,
          callback as BodyResponseCallback<unknown>
        );
      } else {
        return createAPIRequest<Schema$AutoProtectionPolicyBinding>(parameters);
      }
    }

    /**
     * InitiateDeleteAutoProtectionPolicyBinding initiates delete for AutoProtectionPolicy Binding
     * @example
     * ```js
     * // Before running the sample:
     * // - Enable the API at:
     * //   https://console.developers.google.com/apis/api/backupdr.googleapis.com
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
     * const backupdr = google.backupdr('v1beta');
     *
     * async function main() {
     *   const auth = new google.auth.GoogleAuth({
     *     // Scopes can be specified either as an array or as a single, space-delimited string.
     *     scopes: [
     *       'https://www.googleapis.com/auth/cloud-backupdr',
     *       'https://www.googleapis.com/auth/cloud-platform',
     *     ],
     *   });
     *
     *   // Acquire an auth client, and bind it to all future calls
     *   const authClient = await auth.getClient();
     *   google.options({auth: authClient});
     *
     *   // Do the magic
     *   const res =
     *     await backupdr.projects.locations.autoProtectionPolicies.bindings.initiateDelete(
     *       {
     *         // Required. The name of the binding to delete. Format: projects/{project\}/locations/{location\}/autoProtectionPolicies/{auto_protection_policy\}/bindings/{binding\}
     *         name: 'projects/my-project/locations/my-location/autoProtectionPolicies/my-autoProtectionPolicie/bindings/my-binding',
     *
     *         // Request body metadata
     *         requestBody: {
     *           // request body parameters
     *           // {
     *           //   "etag": "my_etag",
     *           //   "requestId": "my_requestId"
     *           // }
     *         },
     *       },
     *     );
     *   console.log(res.data);
     *
     *   // Example response
     *   // {
     *   //   "done": false,
     *   //   "error": {},
     *   //   "metadata": {},
     *   //   "name": "my_name",
     *   //   "response": {}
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
    initiateDelete(
      params: Params$Resource$Projects$Locations$Autoprotectionpolicies$Bindings$Initiatedelete,
      options: StreamMethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Readable>>;
    initiateDelete(
      params?: Params$Resource$Projects$Locations$Autoprotectionpolicies$Bindings$Initiatedelete,
      options?: MethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Schema$Operation>>;
    initiateDelete(
      params: Params$Resource$Projects$Locations$Autoprotectionpolicies$Bindings$Initiatedelete,
      options: StreamMethodOptions | BodyResponseCallback<Readable>,
      callback: BodyResponseCallback<Readable>
    ): void;
    initiateDelete(
      params: Params$Resource$Projects$Locations$Autoprotectionpolicies$Bindings$Initiatedelete,
      options: MethodOptions | BodyResponseCallback<Schema$Operation>,
      callback: BodyResponseCallback<Schema$Operation>
    ): void;
    initiateDelete(
      params: Params$Resource$Projects$Locations$Autoprotectionpolicies$Bindings$Initiatedelete,
      callback: BodyResponseCallback<Schema$Operation>
    ): void;
    initiateDelete(callback: BodyResponseCallback<Schema$Operation>): void;
    initiateDelete(
      paramsOrCallback?:
        | Params$Resource$Projects$Locations$Autoprotectionpolicies$Bindings$Initiatedelete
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
        {}) as Params$Resource$Projects$Locations$Autoprotectionpolicies$Bindings$Initiatedelete;
      let options = (optionsOrCallback || {}) as MethodOptions;

      if (typeof paramsOrCallback === 'function') {
        callback = paramsOrCallback;
        params =
          {} as Params$Resource$Projects$Locations$Autoprotectionpolicies$Bindings$Initiatedelete;
        options = {};
      }

      if (typeof optionsOrCallback === 'function') {
        callback = optionsOrCallback;
        options = {};
      }

      const rootUrl = options.rootUrl || 'https://backupdr.googleapis.com/';
      const parameters = {
        options: Object.assign(
          {
            url: (rootUrl + '/v1beta/{+name}:initiateDelete').replace(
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

    /**
     * Returns the auto protection policy bindings read from the CCFE tables.
     * @example
     * ```js
     * // Before running the sample:
     * // - Enable the API at:
     * //   https://console.developers.google.com/apis/api/backupdr.googleapis.com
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
     * const backupdr = google.backupdr('v1beta');
     *
     * async function main() {
     *   const auth = new google.auth.GoogleAuth({
     *     // Scopes can be specified either as an array or as a single, space-delimited string.
     *     scopes: [
     *       'https://www.googleapis.com/auth/cloud-backupdr',
     *       'https://www.googleapis.com/auth/cloud-platform',
     *     ],
     *   });
     *
     *   // Acquire an auth client, and bind it to all future calls
     *   const authClient = await auth.getClient();
     *   google.options({auth: authClient});
     *
     *   // Do the magic
     *   const res =
     *     await backupdr.projects.locations.autoProtectionPolicies.bindings.list({
     *       // Optional. A filter expression that filters resources listed in the response. The following fields are filterable:
     *       filter: 'placeholder-value',
     *       // Optional. An expression that sorts the results in the response. The following fields are sortable:
     *       orderBy: 'placeholder-value',
     *       // Optional. The maximum number of policies to return in a single page. If unspecified, a server-default value will be used.
     *       pageSize: 'placeholder-value',
     *       // Optional. A page token, received from a previous `ListAutoProtectionPolicies` call. Provide this to retrieve the subsequent page.
     *       pageToken: 'placeholder-value',
     *       // Required. The project and location for which to retrieve the list of policies. Format: projects/{project\}/locations/{location\}
     *       parent:
     *         'projects/my-project/locations/my-location/autoProtectionPolicies/my-autoProtectionPolicie',
     *     });
     *   console.log(res.data);
     *
     *   // Example response
     *   // {
     *   //   "autoProtectionPolicyBindings": [],
     *   //   "nextPageToken": "my_nextPageToken",
     *   //   "unreachable": []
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
      params: Params$Resource$Projects$Locations$Autoprotectionpolicies$Bindings$List,
      options: StreamMethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Readable>>;
    list(
      params?: Params$Resource$Projects$Locations$Autoprotectionpolicies$Bindings$List,
      options?: MethodOptions
    ): Promise<
      GaxiosResponseWithHTTP2<Schema$ListAutoProtectionPolicyBindingsResponse>
    >;
    list(
      params: Params$Resource$Projects$Locations$Autoprotectionpolicies$Bindings$List,
      options: StreamMethodOptions | BodyResponseCallback<Readable>,
      callback: BodyResponseCallback<Readable>
    ): void;
    list(
      params: Params$Resource$Projects$Locations$Autoprotectionpolicies$Bindings$List,
      options:
        | MethodOptions
        | BodyResponseCallback<Schema$ListAutoProtectionPolicyBindingsResponse>,
      callback: BodyResponseCallback<Schema$ListAutoProtectionPolicyBindingsResponse>
    ): void;
    list(
      params: Params$Resource$Projects$Locations$Autoprotectionpolicies$Bindings$List,
      callback: BodyResponseCallback<Schema$ListAutoProtectionPolicyBindingsResponse>
    ): void;
    list(
      callback: BodyResponseCallback<Schema$ListAutoProtectionPolicyBindingsResponse>
    ): void;
    list(
      paramsOrCallback?:
        | Params$Resource$Projects$Locations$Autoprotectionpolicies$Bindings$List
        | BodyResponseCallback<Schema$ListAutoProtectionPolicyBindingsResponse>
        | BodyResponseCallback<Readable>,
      optionsOrCallback?:
        | MethodOptions
        | StreamMethodOptions
        | BodyResponseCallback<Schema$ListAutoProtectionPolicyBindingsResponse>
        | BodyResponseCallback<Readable>,
      callback?:
        | BodyResponseCallback<Schema$ListAutoProtectionPolicyBindingsResponse>
        | BodyResponseCallback<Readable>
    ):
      | void
      | Promise<
          GaxiosResponseWithHTTP2<Schema$ListAutoProtectionPolicyBindingsResponse>
        >
      | Promise<GaxiosResponseWithHTTP2<Readable>> {
      let params = (paramsOrCallback ||
        {}) as Params$Resource$Projects$Locations$Autoprotectionpolicies$Bindings$List;
      let options = (optionsOrCallback || {}) as MethodOptions;

      if (typeof paramsOrCallback === 'function') {
        callback = paramsOrCallback;
        params =
          {} as Params$Resource$Projects$Locations$Autoprotectionpolicies$Bindings$List;
        options = {};
      }

      if (typeof optionsOrCallback === 'function') {
        callback = optionsOrCallback;
        options = {};
      }

      const rootUrl = options.rootUrl || 'https://backupdr.googleapis.com/';
      const parameters = {
        options: Object.assign(
          {
            url: (rootUrl + '/v1beta/{+parent}/bindings').replace(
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
        createAPIRequest<Schema$ListAutoProtectionPolicyBindingsResponse>(
          parameters,
          callback as BodyResponseCallback<unknown>
        );
      } else {
        return createAPIRequest<Schema$ListAutoProtectionPolicyBindingsResponse>(
          parameters
        );
      }
    }
  }

  export interface Params$Resource$Projects$Locations$Autoprotectionpolicies$Bindings$Create extends StandardParameters {
    /**
     * Required. The ID to use for the binding. This will become the final component of the binding's resource name. This value must start with a lowercase letter followed by up to 62 lowercase letters, numbers, or hyphens, and cannot end with a hyphen.
     */
    autoProtectionPolicyBindingId?: string;
    /**
     * Required. The parent resource where this binding will be created. Format: projects/{project\}/locations/{location\}/autoProtectionPolicies/{auto_protection_policy\}
     */
    parent?: string;
    /**
     * Optional. An optional request ID to identify requests. Specify a unique request ID so that if you must retry your request, the server will know to ignore the request if it has already been completed. The server will guarantee that for at least 60 minutes since the first request. The request ID must be a valid UUID with the exception that zero UUID is not supported (00000000-0000-0000-0000-000000000000).
     */
    requestId?: string;

    /**
     * Request body metadata
     */
    requestBody?: Schema$AutoProtectionPolicyBinding;
  }
  export interface Params$Resource$Projects$Locations$Autoprotectionpolicies$Bindings$Get extends StandardParameters {
    /**
     * Required. The name of the binding to retrieve. Format: projects/{project\}/locations/{location\}/autoProtectionPolicies/{auto_protection_policy\}/bindings/{binding\}
     */
    name?: string;
  }
  export interface Params$Resource$Projects$Locations$Autoprotectionpolicies$Bindings$Initiatedelete extends StandardParameters {
    /**
     * Required. The name of the binding to delete. Format: projects/{project\}/locations/{location\}/autoProtectionPolicies/{auto_protection_policy\}/bindings/{binding\}
     */
    name?: string;

    /**
     * Request body metadata
     */
    requestBody?: Schema$InitiateDeleteAutoProtectionPolicyBindingRequest;
  }
  export interface Params$Resource$Projects$Locations$Autoprotectionpolicies$Bindings$List extends StandardParameters {
    /**
     * Optional. A filter expression that filters resources listed in the response. The following fields are filterable:
     */
    filter?: string;
    /**
     * Optional. An expression that sorts the results in the response. The following fields are sortable:
     */
    orderBy?: string;
    /**
     * Optional. The maximum number of policies to return in a single page. If unspecified, a server-default value will be used.
     */
    pageSize?: number;
    /**
     * Optional. A page token, received from a previous `ListAutoProtectionPolicies` call. Provide this to retrieve the subsequent page.
     */
    pageToken?: string;
    /**
     * Required. The project and location for which to retrieve the list of policies. Format: projects/{project\}/locations/{location\}
     */
    parent?: string;
  }

  export class Resource$Projects$Locations$Autoprotectionpolicies$Bindings$Matchingresources {
    context: APIRequestContext;
    constructor(context: APIRequestContext) {
      this.context = context;
    }

    /**
     * Gets details of a single Binding Matching Resource.
     * @example
     * ```js
     * // Before running the sample:
     * // - Enable the API at:
     * //   https://console.developers.google.com/apis/api/backupdr.googleapis.com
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
     * const backupdr = google.backupdr('v1beta');
     *
     * async function main() {
     *   const auth = new google.auth.GoogleAuth({
     *     // Scopes can be specified either as an array or as a single, space-delimited string.
     *     scopes: [
     *       'https://www.googleapis.com/auth/cloud-backupdr',
     *       'https://www.googleapis.com/auth/cloud-platform',
     *     ],
     *   });
     *
     *   // Acquire an auth client, and bind it to all future calls
     *   const authClient = await auth.getClient();
     *   google.options({auth: authClient});
     *
     *   // Do the magic
     *   const res =
     *     await backupdr.projects.locations.autoProtectionPolicies.bindings.matchingResources.get(
     *       {
     *         // Required. The name of the matching resource to retrieve. Format: projects/{project\}/locations/{location\}/autoProtectionPolicies/{auto_protection_policy\}/bindings/{binding\}/matchingResources/{matching_resource\}
     *         name: 'projects/my-project/locations/my-location/autoProtectionPolicies/my-autoProtectionPolicie/bindings/my-binding/matchingResources/my-matchingResource',
     *       },
     *     );
     *   console.log(res.data);
     *
     *   // Example response
     *   // {
     *   //   "autoProtectionDetails": {},
     *   //   "lastEvaluationTime": "my_lastEvaluationTime",
     *   //   "name": "my_name",
     *   //   "resource": "my_resource"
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
      params: Params$Resource$Projects$Locations$Autoprotectionpolicies$Bindings$Matchingresources$Get,
      options: StreamMethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Readable>>;
    get(
      params?: Params$Resource$Projects$Locations$Autoprotectionpolicies$Bindings$Matchingresources$Get,
      options?: MethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Schema$BindingMatchingResource>>;
    get(
      params: Params$Resource$Projects$Locations$Autoprotectionpolicies$Bindings$Matchingresources$Get,
      options: StreamMethodOptions | BodyResponseCallback<Readable>,
      callback: BodyResponseCallback<Readable>
    ): void;
    get(
      params: Params$Resource$Projects$Locations$Autoprotectionpolicies$Bindings$Matchingresources$Get,
      options:
        MethodOptions | BodyResponseCallback<Schema$BindingMatchingResource>,
      callback: BodyResponseCallback<Schema$BindingMatchingResource>
    ): void;
    get(
      params: Params$Resource$Projects$Locations$Autoprotectionpolicies$Bindings$Matchingresources$Get,
      callback: BodyResponseCallback<Schema$BindingMatchingResource>
    ): void;
    get(callback: BodyResponseCallback<Schema$BindingMatchingResource>): void;
    get(
      paramsOrCallback?:
        | Params$Resource$Projects$Locations$Autoprotectionpolicies$Bindings$Matchingresources$Get
        | BodyResponseCallback<Schema$BindingMatchingResource>
        | BodyResponseCallback<Readable>,
      optionsOrCallback?:
        | MethodOptions
        | StreamMethodOptions
        | BodyResponseCallback<Schema$BindingMatchingResource>
        | BodyResponseCallback<Readable>,
      callback?:
        | BodyResponseCallback<Schema$BindingMatchingResource>
        | BodyResponseCallback<Readable>
    ):
      | void
      | Promise<GaxiosResponseWithHTTP2<Schema$BindingMatchingResource>>
      | Promise<GaxiosResponseWithHTTP2<Readable>> {
      let params = (paramsOrCallback ||
        {}) as Params$Resource$Projects$Locations$Autoprotectionpolicies$Bindings$Matchingresources$Get;
      let options = (optionsOrCallback || {}) as MethodOptions;

      if (typeof paramsOrCallback === 'function') {
        callback = paramsOrCallback;
        params =
          {} as Params$Resource$Projects$Locations$Autoprotectionpolicies$Bindings$Matchingresources$Get;
        options = {};
      }

      if (typeof optionsOrCallback === 'function') {
        callback = optionsOrCallback;
        options = {};
      }

      const rootUrl = options.rootUrl || 'https://backupdr.googleapis.com/';
      const parameters = {
        options: Object.assign(
          {
            url: (rootUrl + '/v1beta/{+name}').replace(/([^:]\/)\/+/g, '$1'),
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
        createAPIRequest<Schema$BindingMatchingResource>(
          parameters,
          callback as BodyResponseCallback<unknown>
        );
      } else {
        return createAPIRequest<Schema$BindingMatchingResource>(parameters);
      }
    }

    /**
     * Lists Binding Matching Resources for a given AutoProtectionPolicyBinding.
     * @example
     * ```js
     * // Before running the sample:
     * // - Enable the API at:
     * //   https://console.developers.google.com/apis/api/backupdr.googleapis.com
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
     * const backupdr = google.backupdr('v1beta');
     *
     * async function main() {
     *   const auth = new google.auth.GoogleAuth({
     *     // Scopes can be specified either as an array or as a single, space-delimited string.
     *     scopes: [
     *       'https://www.googleapis.com/auth/cloud-backupdr',
     *       'https://www.googleapis.com/auth/cloud-platform',
     *     ],
     *   });
     *
     *   // Acquire an auth client, and bind it to all future calls
     *   const authClient = await auth.getClient();
     *   google.options({auth: authClient});
     *
     *   // Do the magic
     *   const res =
     *     await backupdr.projects.locations.autoProtectionPolicies.bindings.matchingResources.list(
     *       {
     *         // Optional. Field match expression used to filter the results.
     *         filter: 'placeholder-value',
     *         // Optional. Field by which to sort the results.
     *         orderBy: 'placeholder-value',
     *         // Optional. The maximum number of `BindingMatchingResources` to return in a single response. The default page size is 100 and maximum page size is 200. Note that the response may include a partial list and a caller should only rely on the response's next_page_token to determine if there are more instances left to be queried.
     *         pageSize: 'placeholder-value',
     *         // Optional. The value of next_page_token received from a previous `ListBindingMatchingResources` call. Provide this to retrieve the subsequent page in a multi-page list of results. When paginating, all other parameters provided to `ListBindingMatchingResources` must match the call that provided the page token.
     *         pageToken: 'placeholder-value',
     *         // Required. The project, location, auto protection policy and binding for which to retrieve `BindingMatchingResources` information. Format: `projects/{project\}/locations/{location\}/autoProtectionPolicies/{auto_protection_policy\}/bindings/{binding\}`. In Google Cloud Backup and DR, locations map to Google Cloud regions, for example **us-central1**.
     *         parent:
     *           'projects/my-project/locations/my-location/autoProtectionPolicies/my-autoProtectionPolicie/bindings/my-binding',
     *       },
     *     );
     *   console.log(res.data);
     *
     *   // Example response
     *   // {
     *   //   "matchingResources": [],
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
      params: Params$Resource$Projects$Locations$Autoprotectionpolicies$Bindings$Matchingresources$List,
      options: StreamMethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Readable>>;
    list(
      params?: Params$Resource$Projects$Locations$Autoprotectionpolicies$Bindings$Matchingresources$List,
      options?: MethodOptions
    ): Promise<
      GaxiosResponseWithHTTP2<Schema$ListBindingMatchingResourcesResponse>
    >;
    list(
      params: Params$Resource$Projects$Locations$Autoprotectionpolicies$Bindings$Matchingresources$List,
      options: StreamMethodOptions | BodyResponseCallback<Readable>,
      callback: BodyResponseCallback<Readable>
    ): void;
    list(
      params: Params$Resource$Projects$Locations$Autoprotectionpolicies$Bindings$Matchingresources$List,
      options:
        | MethodOptions
        | BodyResponseCallback<Schema$ListBindingMatchingResourcesResponse>,
      callback: BodyResponseCallback<Schema$ListBindingMatchingResourcesResponse>
    ): void;
    list(
      params: Params$Resource$Projects$Locations$Autoprotectionpolicies$Bindings$Matchingresources$List,
      callback: BodyResponseCallback<Schema$ListBindingMatchingResourcesResponse>
    ): void;
    list(
      callback: BodyResponseCallback<Schema$ListBindingMatchingResourcesResponse>
    ): void;
    list(
      paramsOrCallback?:
        | Params$Resource$Projects$Locations$Autoprotectionpolicies$Bindings$Matchingresources$List
        | BodyResponseCallback<Schema$ListBindingMatchingResourcesResponse>
        | BodyResponseCallback<Readable>,
      optionsOrCallback?:
        | MethodOptions
        | StreamMethodOptions
        | BodyResponseCallback<Schema$ListBindingMatchingResourcesResponse>
        | BodyResponseCallback<Readable>,
      callback?:
        | BodyResponseCallback<Schema$ListBindingMatchingResourcesResponse>
        | BodyResponseCallback<Readable>
    ):
      | void
      | Promise<
          GaxiosResponseWithHTTP2<Schema$ListBindingMatchingResourcesResponse>
        >
      | Promise<GaxiosResponseWithHTTP2<Readable>> {
      let params = (paramsOrCallback ||
        {}) as Params$Resource$Projects$Locations$Autoprotectionpolicies$Bindings$Matchingresources$List;
      let options = (optionsOrCallback || {}) as MethodOptions;

      if (typeof paramsOrCallback === 'function') {
        callback = paramsOrCallback;
        params =
          {} as Params$Resource$Projects$Locations$Autoprotectionpolicies$Bindings$Matchingresources$List;
        options = {};
      }

      if (typeof optionsOrCallback === 'function') {
        callback = optionsOrCallback;
        options = {};
      }

      const rootUrl = options.rootUrl || 'https://backupdr.googleapis.com/';
      const parameters = {
        options: Object.assign(
          {
            url: (rootUrl + '/v1beta/{+parent}/matchingResources').replace(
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
        createAPIRequest<Schema$ListBindingMatchingResourcesResponse>(
          parameters,
          callback as BodyResponseCallback<unknown>
        );
      } else {
        return createAPIRequest<Schema$ListBindingMatchingResourcesResponse>(
          parameters
        );
      }
    }
  }

  export interface Params$Resource$Projects$Locations$Autoprotectionpolicies$Bindings$Matchingresources$Get extends StandardParameters {
    /**
     * Required. The name of the matching resource to retrieve. Format: projects/{project\}/locations/{location\}/autoProtectionPolicies/{auto_protection_policy\}/bindings/{binding\}/matchingResources/{matching_resource\}
     */
    name?: string;
  }
  export interface Params$Resource$Projects$Locations$Autoprotectionpolicies$Bindings$Matchingresources$List extends StandardParameters {
    /**
     * Optional. Field match expression used to filter the results.
     */
    filter?: string;
    /**
     * Optional. Field by which to sort the results.
     */
    orderBy?: string;
    /**
     * Optional. The maximum number of `BindingMatchingResources` to return in a single response. The default page size is 100 and maximum page size is 200. Note that the response may include a partial list and a caller should only rely on the response's next_page_token to determine if there are more instances left to be queried.
     */
    pageSize?: number;
    /**
     * Optional. The value of next_page_token received from a previous `ListBindingMatchingResources` call. Provide this to retrieve the subsequent page in a multi-page list of results. When paginating, all other parameters provided to `ListBindingMatchingResources` must match the call that provided the page token.
     */
    pageToken?: string;
    /**
     * Required. The project, location, auto protection policy and binding for which to retrieve `BindingMatchingResources` information. Format: `projects/{project\}/locations/{location\}/autoProtectionPolicies/{auto_protection_policy\}/bindings/{binding\}`. In Google Cloud Backup and DR, locations map to Google Cloud regions, for example **us-central1**.
     */
    parent?: string;
  }

  export class Resource$Projects$Locations$Backupplanassociations {
    context: APIRequestContext;
    constructor(context: APIRequestContext) {
      this.context = context;
    }

    /**
     * Create a BackupPlanAssociation
     * @example
     * ```js
     * // Before running the sample:
     * // - Enable the API at:
     * //   https://console.developers.google.com/apis/api/backupdr.googleapis.com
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
     * const backupdr = google.backupdr('v1beta');
     *
     * async function main() {
     *   const auth = new google.auth.GoogleAuth({
     *     // Scopes can be specified either as an array or as a single, space-delimited string.
     *     scopes: [
     *       'https://www.googleapis.com/auth/cloud-backupdr',
     *       'https://www.googleapis.com/auth/cloud-platform',
     *     ],
     *   });
     *
     *   // Acquire an auth client, and bind it to all future calls
     *   const authClient = await auth.getClient();
     *   google.options({auth: authClient});
     *
     *   // Do the magic
     *   const res = await backupdr.projects.locations.backupPlanAssociations.create({
     *     // Required. The name of the backup plan association to create. The name must be unique for the specified project and location.
     *     backupPlanAssociationId: 'placeholder-value',
     *     // Required. The backup plan association project and location in the format `projects/{project_id\}/locations/{location\}`. In Backup and DR locations map to Google Cloud regions, for example **us-central1**.
     *     parent: 'projects/my-project/locations/my-location',
     *     // Optional. An optional request ID to identify requests. Specify a unique request ID so that if you must retry your request, the server will know to ignore the request if it has already been completed. The server will guarantee that for at least 60 minutes since the first request. For example, consider a situation where you make an initial request and t he request times out. If you make the request again with the same request ID, the server can check if original operation with the same request ID was received, and if so, will ignore the second request. This prevents clients from accidentally creating duplicate commitments. The request ID must be a valid UUID with the exception that zero UUID is not supported (00000000-0000-0000-0000-000000000000).
     *     requestId: 'placeholder-value',
     *
     *     // Request body metadata
     *     requestBody: {
     *       // request body parameters
     *       // {
     *       //   "alloydbClusterBackupPlanAssociationProperties": {},
     *       //   "autoProtectionPolicyBinding": "my_autoProtectionPolicyBinding",
     *       //   "backupPlan": "my_backupPlan",
     *       //   "backupPlanRevisionId": "my_backupPlanRevisionId",
     *       //   "backupPlanRevisionName": "my_backupPlanRevisionName",
     *       //   "cloudSqlInstanceBackupPlanAssociationProperties": {},
     *       //   "createTime": "my_createTime",
     *       //   "dataSource": "my_dataSource",
     *       //   "filestoreInstanceBackupPlanAssociationProperties": {},
     *       //   "name": "my_name",
     *       //   "netappVolumeBackupPlanAssociationProperties": {},
     *       //   "resource": "my_resource",
     *       //   "resourceType": "my_resourceType",
     *       //   "rulesConfigInfo": [],
     *       //   "state": "my_state",
     *       //   "updateTime": "my_updateTime"
     *       // }
     *     },
     *   });
     *   console.log(res.data);
     *
     *   // Example response
     *   // {
     *   //   "done": false,
     *   //   "error": {},
     *   //   "metadata": {},
     *   //   "name": "my_name",
     *   //   "response": {}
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
      params: Params$Resource$Projects$Locations$Backupplanassociations$Create,
      options: StreamMethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Readable>>;
    create(
      params?: Params$Resource$Projects$Locations$Backupplanassociations$Create,
      options?: MethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Schema$Operation>>;
    create(
      params: Params$Resource$Projects$Locations$Backupplanassociations$Create,
      options: StreamMethodOptions | BodyResponseCallback<Readable>,
      callback: BodyResponseCallback<Readable>
    ): void;
    create(
      params: Params$Resource$Projects$Locations$Backupplanassociations$Create,
      options: MethodOptions | BodyResponseCallback<Schema$Operation>,
      callback: BodyResponseCallback<Schema$Operation>
    ): void;
    create(
      params: Params$Resource$Projects$Locations$Backupplanassociations$Create,
      callback: BodyResponseCallback<Schema$Operation>
    ): void;
    create(callback: BodyResponseCallback<Schema$Operation>): void;
    create(
      paramsOrCallback?:
        | Params$Resource$Projects$Locations$Backupplanassociations$Create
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
        {}) as Params$Resource$Projects$Locations$Backupplanassociations$Create;
      let options = (optionsOrCallback || {}) as MethodOptions;

      if (typeof paramsOrCallback === 'function') {
        callback = paramsOrCallback;
        params =
          {} as Params$Resource$Projects$Locations$Backupplanassociations$Create;
        options = {};
      }

      if (typeof optionsOrCallback === 'function') {
        callback = optionsOrCallback;
        options = {};
      }

      const rootUrl = options.rootUrl || 'https://backupdr.googleapis.com/';
      const parameters = {
        options: Object.assign(
          {
            url: (rootUrl + '/v1beta/{+parent}/backupPlanAssociations').replace(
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
     * Deletes a single BackupPlanAssociation.
     * @example
     * ```js
     * // Before running the sample:
     * // - Enable the API at:
     * //   https://console.developers.google.com/apis/api/backupdr.googleapis.com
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
     * const backupdr = google.backupdr('v1beta');
     *
     * async function main() {
     *   const auth = new google.auth.GoogleAuth({
     *     // Scopes can be specified either as an array or as a single, space-delimited string.
     *     scopes: [
     *       'https://www.googleapis.com/auth/cloud-backupdr',
     *       'https://www.googleapis.com/auth/cloud-platform',
     *     ],
     *   });
     *
     *   // Acquire an auth client, and bind it to all future calls
     *   const authClient = await auth.getClient();
     *   google.options({auth: authClient});
     *
     *   // Do the magic
     *   const res = await backupdr.projects.locations.backupPlanAssociations.delete({
     *     // Optional. This field is exclusively used by Backup and DR's auto-protection feature. The resource name of the `AutoProtectionPolicyBinding` that triggered the deletion of this association. Format: `projects/{project\}/locations/{location\}/autoProtectionPolicies/{policy\}/bindings/{binding\}`.
     *     autoProtectionPolicyBinding: 'placeholder-value',
     *     // Required. Name of the backup plan association resource, in the format `projects/{project\}/locations/{location\}/backupPlanAssociations/{backupPlanAssociationId\}`
     *     name: 'projects/my-project/locations/my-location/backupPlanAssociations/my-backupPlanAssociation',
     *     // Optional. An optional request ID to identify requests. Specify a unique request ID so that if you must retry your request, the server will know to ignore the request if it has already been completed. The server will guarantee that for at least 60 minutes after the first request. For example, consider a situation where you make an initial request and the request times out. If you make the request again with the same request ID, the server can check if original operation with the same request ID was received, and if so, will ignore the second request. This prevents clients from accidentally creating duplicate commitments. The request ID must be a valid UUID with the exception that zero UUID is not supported (00000000-0000-0000-0000-000000000000).
     *     requestId: 'placeholder-value',
     *   });
     *   console.log(res.data);
     *
     *   // Example response
     *   // {
     *   //   "done": false,
     *   //   "error": {},
     *   //   "metadata": {},
     *   //   "name": "my_name",
     *   //   "response": {}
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
      params: Params$Resource$Projects$Locations$Backupplanassociations$Delete,
      options: StreamMethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Readable>>;
    delete(
      params?: Params$Resource$Projects$Locations$Backupplanassociations$Delete,
      options?: MethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Schema$Operation>>;
    delete(
      params: Params$Resource$Projects$Locations$Backupplanassociations$Delete,
      options: StreamMethodOptions | BodyResponseCallback<Readable>,
      callback: BodyResponseCallback<Readable>
    ): void;
    delete(
      params: Params$Resource$Projects$Locations$Backupplanassociations$Delete,
      options: MethodOptions | BodyResponseCallback<Schema$Operation>,
      callback: BodyResponseCallback<Schema$Operation>
    ): void;
    delete(
      params: Params$Resource$Projects$Locations$Backupplanassociations$Delete,
      callback: BodyResponseCallback<Schema$Operation>
    ): void;
    delete(callback: BodyResponseCallback<Schema$Operation>): void;
    delete(
      paramsOrCallback?:
        | Params$Resource$Projects$Locations$Backupplanassociations$Delete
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
        {}) as Params$Resource$Projects$Locations$Backupplanassociations$Delete;
      let options = (optionsOrCallback || {}) as MethodOptions;

      if (typeof paramsOrCallback === 'function') {
        callback = paramsOrCallback;
        params =
          {} as Params$Resource$Projects$Locations$Backupplanassociations$Delete;
        options = {};
      }

      if (typeof optionsOrCallback === 'function') {
        callback = optionsOrCallback;
        options = {};
      }

      const rootUrl = options.rootUrl || 'https://backupdr.googleapis.com/';
      const parameters = {
        options: Object.assign(
          {
            url: (rootUrl + '/v1beta/{+name}').replace(/([^:]\/)\/+/g, '$1'),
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
     * List BackupPlanAssociations for a given resource type.
     * @example
     * ```js
     * // Before running the sample:
     * // - Enable the API at:
     * //   https://console.developers.google.com/apis/api/backupdr.googleapis.com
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
     * const backupdr = google.backupdr('v1beta');
     *
     * async function main() {
     *   const auth = new google.auth.GoogleAuth({
     *     // Scopes can be specified either as an array or as a single, space-delimited string.
     *     scopes: [
     *       'https://www.googleapis.com/auth/cloud-backupdr',
     *       'https://www.googleapis.com/auth/cloud-platform',
     *     ],
     *   });
     *
     *   // Acquire an auth client, and bind it to all future calls
     *   const authClient = await auth.getClient();
     *   google.options({auth: authClient});
     *
     *   // Do the magic
     *   const res =
     *     await backupdr.projects.locations.backupPlanAssociations.fetchForResourceType(
     *       {
     *         // Optional. A filter expression that filters the results fetched in the response. The expression must specify the field name, a comparison operator, and the value that you want to use for filtering. Supported fields: * resource * backup_plan * state * data_source * cloud_sql_instance_backup_plan_association_properties.instance_create_time
     *         filter: 'placeholder-value',
     *         // Optional. A comma-separated list of fields to order by, sorted in ascending order. Use "desc" after a field name for descending. Supported fields: * name
     *         orderBy: 'placeholder-value',
     *         // Optional. The maximum number of BackupPlanAssociations to return. The service may return fewer than this value. If unspecified, at most 50 BackupPlanAssociations will be returned. The maximum value is 100; values above 100 will be coerced to 100.
     *         pageSize: 'placeholder-value',
     *         // Optional. A page token, received from a previous call of `FetchBackupPlanAssociationsForResourceType`. Provide this to retrieve the subsequent page. When paginating, all other parameters provided to `FetchBackupPlanAssociationsForResourceType` must match the call that provided the page token.
     *         pageToken: 'placeholder-value',
     *         // Required. The parent resource name. Format: projects/{project\}/locations/{location\}
     *         parent: 'projects/my-project/locations/my-location',
     *         // Required. The type of the Google Cloud resource. Ex: sql.googleapis.com/Instance
     *         resourceType: 'placeholder-value',
     *       },
     *     );
     *   console.log(res.data);
     *
     *   // Example response
     *   // {
     *   //   "backupPlanAssociations": [],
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
    fetchForResourceType(
      params: Params$Resource$Projects$Locations$Backupplanassociations$Fetchforresourcetype,
      options: StreamMethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Readable>>;
    fetchForResourceType(
      params?: Params$Resource$Projects$Locations$Backupplanassociations$Fetchforresourcetype,
      options?: MethodOptions
    ): Promise<
      GaxiosResponseWithHTTP2<Schema$FetchBackupPlanAssociationsForResourceTypeResponse>
    >;
    fetchForResourceType(
      params: Params$Resource$Projects$Locations$Backupplanassociations$Fetchforresourcetype,
      options: StreamMethodOptions | BodyResponseCallback<Readable>,
      callback: BodyResponseCallback<Readable>
    ): void;
    fetchForResourceType(
      params: Params$Resource$Projects$Locations$Backupplanassociations$Fetchforresourcetype,
      options:
        | MethodOptions
        | BodyResponseCallback<Schema$FetchBackupPlanAssociationsForResourceTypeResponse>,
      callback: BodyResponseCallback<Schema$FetchBackupPlanAssociationsForResourceTypeResponse>
    ): void;
    fetchForResourceType(
      params: Params$Resource$Projects$Locations$Backupplanassociations$Fetchforresourcetype,
      callback: BodyResponseCallback<Schema$FetchBackupPlanAssociationsForResourceTypeResponse>
    ): void;
    fetchForResourceType(
      callback: BodyResponseCallback<Schema$FetchBackupPlanAssociationsForResourceTypeResponse>
    ): void;
    fetchForResourceType(
      paramsOrCallback?:
        | Params$Resource$Projects$Locations$Backupplanassociations$Fetchforresourcetype
        | BodyResponseCallback<Schema$FetchBackupPlanAssociationsForResourceTypeResponse>
        | BodyResponseCallback<Readable>,
      optionsOrCallback?:
        | MethodOptions
        | StreamMethodOptions
        | BodyResponseCallback<Schema$FetchBackupPlanAssociationsForResourceTypeResponse>
        | BodyResponseCallback<Readable>,
      callback?:
        | BodyResponseCallback<Schema$FetchBackupPlanAssociationsForResourceTypeResponse>
        | BodyResponseCallback<Readable>
    ):
      | void
      | Promise<
          GaxiosResponseWithHTTP2<Schema$FetchBackupPlanAssociationsForResourceTypeResponse>
        >
      | Promise<GaxiosResponseWithHTTP2<Readable>> {
      let params = (paramsOrCallback ||
        {}) as Params$Resource$Projects$Locations$Backupplanassociations$Fetchforresourcetype;
      let options = (optionsOrCallback || {}) as MethodOptions;

      if (typeof paramsOrCallback === 'function') {
        callback = paramsOrCallback;
        params =
          {} as Params$Resource$Projects$Locations$Backupplanassociations$Fetchforresourcetype;
        options = {};
      }

      if (typeof optionsOrCallback === 'function') {
        callback = optionsOrCallback;
        options = {};
      }

      const rootUrl = options.rootUrl || 'https://backupdr.googleapis.com/';
      const parameters = {
        options: Object.assign(
          {
            url: (
              rootUrl +
              '/v1beta/{+parent}/backupPlanAssociations:fetchForResourceType'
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
        createAPIRequest<Schema$FetchBackupPlanAssociationsForResourceTypeResponse>(
          parameters,
          callback as BodyResponseCallback<unknown>
        );
      } else {
        return createAPIRequest<Schema$FetchBackupPlanAssociationsForResourceTypeResponse>(
          parameters
        );
      }
    }

    /**
     * Gets details of a single BackupPlanAssociation.
     * @example
     * ```js
     * // Before running the sample:
     * // - Enable the API at:
     * //   https://console.developers.google.com/apis/api/backupdr.googleapis.com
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
     * const backupdr = google.backupdr('v1beta');
     *
     * async function main() {
     *   const auth = new google.auth.GoogleAuth({
     *     // Scopes can be specified either as an array or as a single, space-delimited string.
     *     scopes: [
     *       'https://www.googleapis.com/auth/cloud-backupdr',
     *       'https://www.googleapis.com/auth/cloud-platform',
     *     ],
     *   });
     *
     *   // Acquire an auth client, and bind it to all future calls
     *   const authClient = await auth.getClient();
     *   google.options({auth: authClient});
     *
     *   // Do the magic
     *   const res = await backupdr.projects.locations.backupPlanAssociations.get({
     *     // Required. Name of the backup plan association resource, in the format `projects/{project\}/locations/{location\}/backupPlanAssociations/{backupPlanAssociationId\}`
     *     name: 'projects/my-project/locations/my-location/backupPlanAssociations/my-backupPlanAssociation',
     *   });
     *   console.log(res.data);
     *
     *   // Example response
     *   // {
     *   //   "alloydbClusterBackupPlanAssociationProperties": {},
     *   //   "autoProtectionPolicyBinding": "my_autoProtectionPolicyBinding",
     *   //   "backupPlan": "my_backupPlan",
     *   //   "backupPlanRevisionId": "my_backupPlanRevisionId",
     *   //   "backupPlanRevisionName": "my_backupPlanRevisionName",
     *   //   "cloudSqlInstanceBackupPlanAssociationProperties": {},
     *   //   "createTime": "my_createTime",
     *   //   "dataSource": "my_dataSource",
     *   //   "filestoreInstanceBackupPlanAssociationProperties": {},
     *   //   "name": "my_name",
     *   //   "netappVolumeBackupPlanAssociationProperties": {},
     *   //   "resource": "my_resource",
     *   //   "resourceType": "my_resourceType",
     *   //   "rulesConfigInfo": [],
     *   //   "state": "my_state",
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
      params: Params$Resource$Projects$Locations$Backupplanassociations$Get,
      options: StreamMethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Readable>>;
    get(
      params?: Params$Resource$Projects$Locations$Backupplanassociations$Get,
      options?: MethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Schema$BackupPlanAssociation>>;
    get(
      params: Params$Resource$Projects$Locations$Backupplanassociations$Get,
      options: StreamMethodOptions | BodyResponseCallback<Readable>,
      callback: BodyResponseCallback<Readable>
    ): void;
    get(
      params: Params$Resource$Projects$Locations$Backupplanassociations$Get,
      options:
        MethodOptions | BodyResponseCallback<Schema$BackupPlanAssociation>,
      callback: BodyResponseCallback<Schema$BackupPlanAssociation>
    ): void;
    get(
      params: Params$Resource$Projects$Locations$Backupplanassociations$Get,
      callback: BodyResponseCallback<Schema$BackupPlanAssociation>
    ): void;
    get(callback: BodyResponseCallback<Schema$BackupPlanAssociation>): void;
    get(
      paramsOrCallback?:
        | Params$Resource$Projects$Locations$Backupplanassociations$Get
        | BodyResponseCallback<Schema$BackupPlanAssociation>
        | BodyResponseCallback<Readable>,
      optionsOrCallback?:
        | MethodOptions
        | StreamMethodOptions
        | BodyResponseCallback<Schema$BackupPlanAssociation>
        | BodyResponseCallback<Readable>,
      callback?:
        | BodyResponseCallback<Schema$BackupPlanAssociation>
        | BodyResponseCallback<Readable>
    ):
      | void
      | Promise<GaxiosResponseWithHTTP2<Schema$BackupPlanAssociation>>
      | Promise<GaxiosResponseWithHTTP2<Readable>> {
      let params = (paramsOrCallback ||
        {}) as Params$Resource$Projects$Locations$Backupplanassociations$Get;
      let options = (optionsOrCallback || {}) as MethodOptions;

      if (typeof paramsOrCallback === 'function') {
        callback = paramsOrCallback;
        params =
          {} as Params$Resource$Projects$Locations$Backupplanassociations$Get;
        options = {};
      }

      if (typeof optionsOrCallback === 'function') {
        callback = optionsOrCallback;
        options = {};
      }

      const rootUrl = options.rootUrl || 'https://backupdr.googleapis.com/';
      const parameters = {
        options: Object.assign(
          {
            url: (rootUrl + '/v1beta/{+name}').replace(/([^:]\/)\/+/g, '$1'),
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
        createAPIRequest<Schema$BackupPlanAssociation>(
          parameters,
          callback as BodyResponseCallback<unknown>
        );
      } else {
        return createAPIRequest<Schema$BackupPlanAssociation>(parameters);
      }
    }

    /**
     * Lists BackupPlanAssociations in a given project and location.
     * @example
     * ```js
     * // Before running the sample:
     * // - Enable the API at:
     * //   https://console.developers.google.com/apis/api/backupdr.googleapis.com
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
     * const backupdr = google.backupdr('v1beta');
     *
     * async function main() {
     *   const auth = new google.auth.GoogleAuth({
     *     // Scopes can be specified either as an array or as a single, space-delimited string.
     *     scopes: [
     *       'https://www.googleapis.com/auth/cloud-backupdr',
     *       'https://www.googleapis.com/auth/cloud-platform',
     *     ],
     *   });
     *
     *   // Acquire an auth client, and bind it to all future calls
     *   const authClient = await auth.getClient();
     *   google.options({auth: authClient});
     *
     *   // Do the magic
     *   const res = await backupdr.projects.locations.backupPlanAssociations.list({
     *     // Optional. Filtering results
     *     filter: 'placeholder-value',
     *     // Optional. Requested page size. Server may return fewer items than requested. If unspecified, server will pick an appropriate default.
     *     pageSize: 'placeholder-value',
     *     // Optional. A token identifying a page of results the server should return.
     *     pageToken: 'placeholder-value',
     *     // Required. The project and location for which to retrieve backup Plan Associations information, in the format `projects/{project_id\}/locations/{location\}`. In Backup and DR, locations map to Google Cloud regions, for example **us-central1**. To retrieve backup plan associations for all locations, use "-" for the `{location\}` value.
     *     parent: 'projects/my-project/locations/my-location',
     *   });
     *   console.log(res.data);
     *
     *   // Example response
     *   // {
     *   //   "backupPlanAssociations": [],
     *   //   "nextPageToken": "my_nextPageToken",
     *   //   "unreachable": []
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
      params: Params$Resource$Projects$Locations$Backupplanassociations$List,
      options: StreamMethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Readable>>;
    list(
      params?: Params$Resource$Projects$Locations$Backupplanassociations$List,
      options?: MethodOptions
    ): Promise<
      GaxiosResponseWithHTTP2<Schema$ListBackupPlanAssociationsResponse>
    >;
    list(
      params: Params$Resource$Projects$Locations$Backupplanassociations$List,
      options: StreamMethodOptions | BodyResponseCallback<Readable>,
      callback: BodyResponseCallback<Readable>
    ): void;
    list(
      params: Params$Resource$Projects$Locations$Backupplanassociations$List,
      options:
        | MethodOptions
        | BodyResponseCallback<Schema$ListBackupPlanAssociationsResponse>,
      callback: BodyResponseCallback<Schema$ListBackupPlanAssociationsResponse>
    ): void;
    list(
      params: Params$Resource$Projects$Locations$Backupplanassociations$List,
      callback: BodyResponseCallback<Schema$ListBackupPlanAssociationsResponse>
    ): void;
    list(
      callback: BodyResponseCallback<Schema$ListBackupPlanAssociationsResponse>
    ): void;
    list(
      paramsOrCallback?:
        | Params$Resource$Projects$Locations$Backupplanassociations$List
        | BodyResponseCallback<Schema$ListBackupPlanAssociationsResponse>
        | BodyResponseCallback<Readable>,
      optionsOrCallback?:
        | MethodOptions
        | StreamMethodOptions
        | BodyResponseCallback<Schema$ListBackupPlanAssociationsResponse>
        | BodyResponseCallback<Readable>,
      callback?:
        | BodyResponseCallback<Schema$ListBackupPlanAssociationsResponse>
        | BodyResponseCallback<Readable>
    ):
      | void
      | Promise<
          GaxiosResponseWithHTTP2<Schema$ListBackupPlanAssociationsResponse>
        >
      | Promise<GaxiosResponseWithHTTP2<Readable>> {
      let params = (paramsOrCallback ||
        {}) as Params$Resource$Projects$Locations$Backupplanassociations$List;
      let options = (optionsOrCallback || {}) as MethodOptions;

      if (typeof paramsOrCallback === 'function') {
        callback = paramsOrCallback;
        params =
          {} as Params$Resource$Projects$Locations$Backupplanassociations$List;
        options = {};
      }

      if (typeof optionsOrCallback === 'function') {
        callback = optionsOrCallback;
        options = {};
      }

      const rootUrl = options.rootUrl || 'https://backupdr.googleapis.com/';
      const parameters = {
        options: Object.assign(
          {
            url: (rootUrl + '/v1beta/{+parent}/backupPlanAssociations').replace(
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
        createAPIRequest<Schema$ListBackupPlanAssociationsResponse>(
          parameters,
          callback as BodyResponseCallback<unknown>
        );
      } else {
        return createAPIRequest<Schema$ListBackupPlanAssociationsResponse>(
          parameters
        );
      }
    }

    /**
     * Update a BackupPlanAssociation.
     * @example
     * ```js
     * // Before running the sample:
     * // - Enable the API at:
     * //   https://console.developers.google.com/apis/api/backupdr.googleapis.com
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
     * const backupdr = google.backupdr('v1beta');
     *
     * async function main() {
     *   const auth = new google.auth.GoogleAuth({
     *     // Scopes can be specified either as an array or as a single, space-delimited string.
     *     scopes: [
     *       'https://www.googleapis.com/auth/cloud-backupdr',
     *       'https://www.googleapis.com/auth/cloud-platform',
     *     ],
     *   });
     *
     *   // Acquire an auth client, and bind it to all future calls
     *   const authClient = await auth.getClient();
     *   google.options({auth: authClient});
     *
     *   // Do the magic
     *   const res = await backupdr.projects.locations.backupPlanAssociations.patch({
     *     // Output only. Identifier. The resource name of BackupPlanAssociation in below format Format : projects/{project\}/locations/{location\}/backupPlanAssociations/{backupPlanAssociationId\}
     *     name: 'projects/my-project/locations/my-location/backupPlanAssociations/my-backupPlanAssociation',
     *     // Optional. An optional request ID to identify requests. Specify a unique request ID so that if you must retry your request, the server will know to ignore the request if it has already been completed. The server will guarantee that for at least 60 minutes since the first request. For example, consider a situation where you make an initial request and t he request times out. If you make the request again with the same request ID, the server can check if original operation with the same request ID was received, and if so, will ignore the second request. This prevents clients from accidentally creating duplicate commitments. The request ID must be a valid UUID with the exception that zero UUID is not supported (00000000-0000-0000-0000-000000000000).
     *     requestId: 'placeholder-value',
     *     // Required. The list of fields to update. Field mask is used to specify the fields to be overwritten in the BackupPlanAssociation resource by the update. The fields specified in the update_mask are relative to the resource, not the full request. A field will be overwritten if it is in the mask. If the user does not provide a mask then the request will fail. Currently backup_plan_association.backup_plan is the only supported field.
     *     updateMask: 'placeholder-value',
     *
     *     // Request body metadata
     *     requestBody: {
     *       // request body parameters
     *       // {
     *       //   "alloydbClusterBackupPlanAssociationProperties": {},
     *       //   "autoProtectionPolicyBinding": "my_autoProtectionPolicyBinding",
     *       //   "backupPlan": "my_backupPlan",
     *       //   "backupPlanRevisionId": "my_backupPlanRevisionId",
     *       //   "backupPlanRevisionName": "my_backupPlanRevisionName",
     *       //   "cloudSqlInstanceBackupPlanAssociationProperties": {},
     *       //   "createTime": "my_createTime",
     *       //   "dataSource": "my_dataSource",
     *       //   "filestoreInstanceBackupPlanAssociationProperties": {},
     *       //   "name": "my_name",
     *       //   "netappVolumeBackupPlanAssociationProperties": {},
     *       //   "resource": "my_resource",
     *       //   "resourceType": "my_resourceType",
     *       //   "rulesConfigInfo": [],
     *       //   "state": "my_state",
     *       //   "updateTime": "my_updateTime"
     *       // }
     *     },
     *   });
     *   console.log(res.data);
     *
     *   // Example response
     *   // {
     *   //   "done": false,
     *   //   "error": {},
     *   //   "metadata": {},
     *   //   "name": "my_name",
     *   //   "response": {}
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
      params: Params$Resource$Projects$Locations$Backupplanassociations$Patch,
      options: StreamMethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Readable>>;
    patch(
      params?: Params$Resource$Projects$Locations$Backupplanassociations$Patch,
      options?: MethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Schema$Operation>>;
    patch(
      params: Params$Resource$Projects$Locations$Backupplanassociations$Patch,
      options: StreamMethodOptions | BodyResponseCallback<Readable>,
      callback: BodyResponseCallback<Readable>
    ): void;
    patch(
      params: Params$Resource$Projects$Locations$Backupplanassociations$Patch,
      options: MethodOptions | BodyResponseCallback<Schema$Operation>,
      callback: BodyResponseCallback<Schema$Operation>
    ): void;
    patch(
      params: Params$Resource$Projects$Locations$Backupplanassociations$Patch,
      callback: BodyResponseCallback<Schema$Operation>
    ): void;
    patch(callback: BodyResponseCallback<Schema$Operation>): void;
    patch(
      paramsOrCallback?:
        | Params$Resource$Projects$Locations$Backupplanassociations$Patch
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
        {}) as Params$Resource$Projects$Locations$Backupplanassociations$Patch;
      let options = (optionsOrCallback || {}) as MethodOptions;

      if (typeof paramsOrCallback === 'function') {
        callback = paramsOrCallback;
        params =
          {} as Params$Resource$Projects$Locations$Backupplanassociations$Patch;
        options = {};
      }

      if (typeof optionsOrCallback === 'function') {
        callback = optionsOrCallback;
        options = {};
      }

      const rootUrl = options.rootUrl || 'https://backupdr.googleapis.com/';
      const parameters = {
        options: Object.assign(
          {
            url: (rootUrl + '/v1beta/{+name}').replace(/([^:]\/)\/+/g, '$1'),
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

    /**
     * Triggers a new Backup.
     * @example
     * ```js
     * // Before running the sample:
     * // - Enable the API at:
     * //   https://console.developers.google.com/apis/api/backupdr.googleapis.com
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
     * const backupdr = google.backupdr('v1beta');
     *
     * async function main() {
     *   const auth = new google.auth.GoogleAuth({
     *     // Scopes can be specified either as an array or as a single, space-delimited string.
     *     scopes: [
     *       'https://www.googleapis.com/auth/cloud-backupdr',
     *       'https://www.googleapis.com/auth/cloud-platform',
     *     ],
     *   });
     *
     *   // Acquire an auth client, and bind it to all future calls
     *   const authClient = await auth.getClient();
     *   google.options({auth: authClient});
     *
     *   // Do the magic
     *   const res =
     *     await backupdr.projects.locations.backupPlanAssociations.triggerBackup({
     *       // Required. Name of the backup plan association resource, in the format `projects/{project\}/locations/{location\}/backupPlanAssociations/{backupPlanAssociationId\}`
     *       name: 'projects/my-project/locations/my-location/backupPlanAssociations/my-backupPlanAssociation',
     *
     *       // Request body metadata
     *       requestBody: {
     *         // request body parameters
     *         // {
     *         //   "customRetentionDays": 0,
     *         //   "labels": {},
     *         //   "requestId": "my_requestId",
     *         //   "ruleId": "my_ruleId"
     *         // }
     *       },
     *     });
     *   console.log(res.data);
     *
     *   // Example response
     *   // {
     *   //   "done": false,
     *   //   "error": {},
     *   //   "metadata": {},
     *   //   "name": "my_name",
     *   //   "response": {}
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
    triggerBackup(
      params: Params$Resource$Projects$Locations$Backupplanassociations$Triggerbackup,
      options: StreamMethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Readable>>;
    triggerBackup(
      params?: Params$Resource$Projects$Locations$Backupplanassociations$Triggerbackup,
      options?: MethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Schema$Operation>>;
    triggerBackup(
      params: Params$Resource$Projects$Locations$Backupplanassociations$Triggerbackup,
      options: StreamMethodOptions | BodyResponseCallback<Readable>,
      callback: BodyResponseCallback<Readable>
    ): void;
    triggerBackup(
      params: Params$Resource$Projects$Locations$Backupplanassociations$Triggerbackup,
      options: MethodOptions | BodyResponseCallback<Schema$Operation>,
      callback: BodyResponseCallback<Schema$Operation>
    ): void;
    triggerBackup(
      params: Params$Resource$Projects$Locations$Backupplanassociations$Triggerbackup,
      callback: BodyResponseCallback<Schema$Operation>
    ): void;
    triggerBackup(callback: BodyResponseCallback<Schema$Operation>): void;
    triggerBackup(
      paramsOrCallback?:
        | Params$Resource$Projects$Locations$Backupplanassociations$Triggerbackup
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
        {}) as Params$Resource$Projects$Locations$Backupplanassociations$Triggerbackup;
      let options = (optionsOrCallback || {}) as MethodOptions;

      if (typeof paramsOrCallback === 'function') {
        callback = paramsOrCallback;
        params =
          {} as Params$Resource$Projects$Locations$Backupplanassociations$Triggerbackup;
        options = {};
      }

      if (typeof optionsOrCallback === 'function') {
        callback = optionsOrCallback;
        options = {};
      }

      const rootUrl = options.rootUrl || 'https://backupdr.googleapis.com/';
      const parameters = {
        options: Object.assign(
          {
            url: (rootUrl + '/v1beta/{+name}:triggerBackup').replace(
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

  export interface Params$Resource$Projects$Locations$Backupplanassociations$Create extends StandardParameters {
    /**
     * Required. The name of the backup plan association to create. The name must be unique for the specified project and location.
     */
    backupPlanAssociationId?: string;
    /**
     * Required. The backup plan association project and location in the format `projects/{project_id\}/locations/{location\}`. In Backup and DR locations map to Google Cloud regions, for example **us-central1**.
     */
    parent?: string;
    /**
     * Optional. An optional request ID to identify requests. Specify a unique request ID so that if you must retry your request, the server will know to ignore the request if it has already been completed. The server will guarantee that for at least 60 minutes since the first request. For example, consider a situation where you make an initial request and t he request times out. If you make the request again with the same request ID, the server can check if original operation with the same request ID was received, and if so, will ignore the second request. This prevents clients from accidentally creating duplicate commitments. The request ID must be a valid UUID with the exception that zero UUID is not supported (00000000-0000-0000-0000-000000000000).
     */
    requestId?: string;

    /**
     * Request body metadata
     */
    requestBody?: Schema$BackupPlanAssociation;
  }
  export interface Params$Resource$Projects$Locations$Backupplanassociations$Delete extends StandardParameters {
    /**
     * Optional. This field is exclusively used by Backup and DR's auto-protection feature. The resource name of the `AutoProtectionPolicyBinding` that triggered the deletion of this association. Format: `projects/{project\}/locations/{location\}/autoProtectionPolicies/{policy\}/bindings/{binding\}`.
     */
    autoProtectionPolicyBinding?: string;
    /**
     * Required. Name of the backup plan association resource, in the format `projects/{project\}/locations/{location\}/backupPlanAssociations/{backupPlanAssociationId\}`
     */
    name?: string;
    /**
     * Optional. An optional request ID to identify requests. Specify a unique request ID so that if you must retry your request, the server will know to ignore the request if it has already been completed. The server will guarantee that for at least 60 minutes after the first request. For example, consider a situation where you make an initial request and the request times out. If you make the request again with the same request ID, the server can check if original operation with the same request ID was received, and if so, will ignore the second request. This prevents clients from accidentally creating duplicate commitments. The request ID must be a valid UUID with the exception that zero UUID is not supported (00000000-0000-0000-0000-000000000000).
     */
    requestId?: string;
  }
  export interface Params$Resource$Projects$Locations$Backupplanassociations$Fetchforresourcetype extends StandardParameters {
    /**
     * Optional. A filter expression that filters the results fetched in the response. The expression must specify the field name, a comparison operator, and the value that you want to use for filtering. Supported fields: * resource * backup_plan * state * data_source * cloud_sql_instance_backup_plan_association_properties.instance_create_time
     */
    filter?: string;
    /**
     * Optional. A comma-separated list of fields to order by, sorted in ascending order. Use "desc" after a field name for descending. Supported fields: * name
     */
    orderBy?: string;
    /**
     * Optional. The maximum number of BackupPlanAssociations to return. The service may return fewer than this value. If unspecified, at most 50 BackupPlanAssociations will be returned. The maximum value is 100; values above 100 will be coerced to 100.
     */
    pageSize?: number;
    /**
     * Optional. A page token, received from a previous call of `FetchBackupPlanAssociationsForResourceType`. Provide this to retrieve the subsequent page. When paginating, all other parameters provided to `FetchBackupPlanAssociationsForResourceType` must match the call that provided the page token.
     */
    pageToken?: string;
    /**
     * Required. The parent resource name. Format: projects/{project\}/locations/{location\}
     */
    parent?: string;
    /**
     * Required. The type of the Google Cloud resource. Ex: sql.googleapis.com/Instance
     */
    resourceType?: string;
  }
  export interface Params$Resource$Projects$Locations$Backupplanassociations$Get extends StandardParameters {
    /**
     * Required. Name of the backup plan association resource, in the format `projects/{project\}/locations/{location\}/backupPlanAssociations/{backupPlanAssociationId\}`
     */
    name?: string;
  }
  export interface Params$Resource$Projects$Locations$Backupplanassociations$List extends StandardParameters {
    /**
     * Optional. Filtering results
     */
    filter?: string;
    /**
     * Optional. Requested page size. Server may return fewer items than requested. If unspecified, server will pick an appropriate default.
     */
    pageSize?: number;
    /**
     * Optional. A token identifying a page of results the server should return.
     */
    pageToken?: string;
    /**
     * Required. The project and location for which to retrieve backup Plan Associations information, in the format `projects/{project_id\}/locations/{location\}`. In Backup and DR, locations map to Google Cloud regions, for example **us-central1**. To retrieve backup plan associations for all locations, use "-" for the `{location\}` value.
     */
    parent?: string;
  }
  export interface Params$Resource$Projects$Locations$Backupplanassociations$Patch extends StandardParameters {
    /**
     * Output only. Identifier. The resource name of BackupPlanAssociation in below format Format : projects/{project\}/locations/{location\}/backupPlanAssociations/{backupPlanAssociationId\}
     */
    name?: string;
    /**
     * Optional. An optional request ID to identify requests. Specify a unique request ID so that if you must retry your request, the server will know to ignore the request if it has already been completed. The server will guarantee that for at least 60 minutes since the first request. For example, consider a situation where you make an initial request and t he request times out. If you make the request again with the same request ID, the server can check if original operation with the same request ID was received, and if so, will ignore the second request. This prevents clients from accidentally creating duplicate commitments. The request ID must be a valid UUID with the exception that zero UUID is not supported (00000000-0000-0000-0000-000000000000).
     */
    requestId?: string;
    /**
     * Required. The list of fields to update. Field mask is used to specify the fields to be overwritten in the BackupPlanAssociation resource by the update. The fields specified in the update_mask are relative to the resource, not the full request. A field will be overwritten if it is in the mask. If the user does not provide a mask then the request will fail. Currently backup_plan_association.backup_plan is the only supported field.
     */
    updateMask?: string;

    /**
     * Request body metadata
     */
    requestBody?: Schema$BackupPlanAssociation;
  }
  export interface Params$Resource$Projects$Locations$Backupplanassociations$Triggerbackup extends StandardParameters {
    /**
     * Required. Name of the backup plan association resource, in the format `projects/{project\}/locations/{location\}/backupPlanAssociations/{backupPlanAssociationId\}`
     */
    name?: string;

    /**
     * Request body metadata
     */
    requestBody?: Schema$TriggerBackupRequest;
  }

  export class Resource$Projects$Locations$Backupplans {
    context: APIRequestContext;
    revisions: Resource$Projects$Locations$Backupplans$Revisions;
    constructor(context: APIRequestContext) {
      this.context = context;
      this.revisions = new Resource$Projects$Locations$Backupplans$Revisions(
        this.context
      );
    }

    /**
     * Create a BackupPlan
     * @example
     * ```js
     * // Before running the sample:
     * // - Enable the API at:
     * //   https://console.developers.google.com/apis/api/backupdr.googleapis.com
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
     * const backupdr = google.backupdr('v1beta');
     *
     * async function main() {
     *   const auth = new google.auth.GoogleAuth({
     *     // Scopes can be specified either as an array or as a single, space-delimited string.
     *     scopes: [
     *       'https://www.googleapis.com/auth/cloud-backupdr',
     *       'https://www.googleapis.com/auth/cloud-platform',
     *     ],
     *   });
     *
     *   // Acquire an auth client, and bind it to all future calls
     *   const authClient = await auth.getClient();
     *   google.options({auth: authClient});
     *
     *   // Do the magic
     *   const res = await backupdr.projects.locations.backupPlans.create({
     *     // Required. The name of the `BackupPlan` to create. The name must be unique for the specified project and location.The name must start with a lowercase letter followed by up to 62 lowercase letters, numbers, or hyphens. Pattern, /a-z{,62\}/.
     *     backupPlanId: 'placeholder-value',
     *     // Required. The `BackupPlan` project and location in the format `projects/{project\}/locations/{location\}`. In Google Cloud Backup and DR locations map to Google Cloud regions, for example **us-central1**.
     *     parent: 'projects/my-project/locations/my-location',
     *     // Optional. An optional request ID to identify requests. Specify a unique request ID so that if you must retry your request, the server will know to ignore the request if it has already been completed. The server will guarantee that for at least 60 minutes since the first request. For example, consider a situation where you make an initial request and t he request times out. If you make the request again with the same request ID, the server can check if original operation with the same request ID was received, and if so, will ignore the second request. This prevents clients from accidentally creating duplicate commitments. The request ID must be a valid UUID with the exception that zero UUID is not supported (00000000-0000-0000-0000-000000000000).
     *     requestId: 'placeholder-value',
     *
     *     // Request body metadata
     *     requestBody: {
     *       // request body parameters
     *       // {
     *       //   "backupRules": [],
     *       //   "backupVault": "my_backupVault",
     *       //   "backupVaultServiceAccount": "my_backupVaultServiceAccount",
     *       //   "computeInstanceBackupPlanProperties": {},
     *       //   "createTime": "my_createTime",
     *       //   "description": "my_description",
     *       //   "diskBackupPlanProperties": {},
     *       //   "etag": "my_etag",
     *       //   "labels": {},
     *       //   "logRetentionDays": "my_logRetentionDays",
     *       //   "maxCustomOnDemandRetentionDays": 0,
     *       //   "name": "my_name",
     *       //   "resourceType": "my_resourceType",
     *       //   "revisionId": "my_revisionId",
     *       //   "revisionName": "my_revisionName",
     *       //   "state": "my_state",
     *       //   "supportedResourceTypes": [],
     *       //   "updateTime": "my_updateTime"
     *       // }
     *     },
     *   });
     *   console.log(res.data);
     *
     *   // Example response
     *   // {
     *   //   "done": false,
     *   //   "error": {},
     *   //   "metadata": {},
     *   //   "name": "my_name",
     *   //   "response": {}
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
      params: Params$Resource$Projects$Locations$Backupplans$Create,
      options: StreamMethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Readable>>;
    create(
      params?: Params$Resource$Projects$Locations$Backupplans$Create,
      options?: MethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Schema$Operation>>;
    create(
      params: Params$Resource$Projects$Locations$Backupplans$Create,
      options: StreamMethodOptions | BodyResponseCallback<Readable>,
      callback: BodyResponseCallback<Readable>
    ): void;
    create(
      params: Params$Resource$Projects$Locations$Backupplans$Create,
      options: MethodOptions | BodyResponseCallback<Schema$Operation>,
      callback: BodyResponseCallback<Schema$Operation>
    ): void;
    create(
      params: Params$Resource$Projects$Locations$Backupplans$Create,
      callback: BodyResponseCallback<Schema$Operation>
    ): void;
    create(callback: BodyResponseCallback<Schema$Operation>): void;
    create(
      paramsOrCallback?:
        | Params$Resource$Projects$Locations$Backupplans$Create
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
        {}) as Params$Resource$Projects$Locations$Backupplans$Create;
      let options = (optionsOrCallback || {}) as MethodOptions;

      if (typeof paramsOrCallback === 'function') {
        callback = paramsOrCallback;
        params = {} as Params$Resource$Projects$Locations$Backupplans$Create;
        options = {};
      }

      if (typeof optionsOrCallback === 'function') {
        callback = optionsOrCallback;
        options = {};
      }

      const rootUrl = options.rootUrl || 'https://backupdr.googleapis.com/';
      const parameters = {
        options: Object.assign(
          {
            url: (rootUrl + '/v1beta/{+parent}/backupPlans').replace(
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
     * Deletes a single BackupPlan.
     * @example
     * ```js
     * // Before running the sample:
     * // - Enable the API at:
     * //   https://console.developers.google.com/apis/api/backupdr.googleapis.com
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
     * const backupdr = google.backupdr('v1beta');
     *
     * async function main() {
     *   const auth = new google.auth.GoogleAuth({
     *     // Scopes can be specified either as an array or as a single, space-delimited string.
     *     scopes: [
     *       'https://www.googleapis.com/auth/cloud-backupdr',
     *       'https://www.googleapis.com/auth/cloud-platform',
     *     ],
     *   });
     *
     *   // Acquire an auth client, and bind it to all future calls
     *   const authClient = await auth.getClient();
     *   google.options({auth: authClient});
     *
     *   // Do the magic
     *   const res = await backupdr.projects.locations.backupPlans.delete({
     *     // Required. The resource name of the `BackupPlan` to delete. Format: `projects/{project\}/locations/{location\}/backupPlans/{backup_plan\}`
     *     name: 'projects/my-project/locations/my-location/backupPlans/my-backupPlan',
     *     // Optional. An optional request ID to identify requests. Specify a unique request ID so that if you must retry your request, the server will know to ignore the request if it has already been completed. The server will guarantee that for at least 60 minutes after the first request. For example, consider a situation where you make an initial request and the request times out. If you make the request again with the same request ID, the server can check if original operation with the same request ID was received, and if so, will ignore the second request. This prevents clients from accidentally creating duplicate commitments. The request ID must be a valid UUID with the exception that zero UUID is not supported (00000000-0000-0000-0000-000000000000).
     *     requestId: 'placeholder-value',
     *   });
     *   console.log(res.data);
     *
     *   // Example response
     *   // {
     *   //   "done": false,
     *   //   "error": {},
     *   //   "metadata": {},
     *   //   "name": "my_name",
     *   //   "response": {}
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
      params: Params$Resource$Projects$Locations$Backupplans$Delete,
      options: StreamMethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Readable>>;
    delete(
      params?: Params$Resource$Projects$Locations$Backupplans$Delete,
      options?: MethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Schema$Operation>>;
    delete(
      params: Params$Resource$Projects$Locations$Backupplans$Delete,
      options: StreamMethodOptions | BodyResponseCallback<Readable>,
      callback: BodyResponseCallback<Readable>
    ): void;
    delete(
      params: Params$Resource$Projects$Locations$Backupplans$Delete,
      options: MethodOptions | BodyResponseCallback<Schema$Operation>,
      callback: BodyResponseCallback<Schema$Operation>
    ): void;
    delete(
      params: Params$Resource$Projects$Locations$Backupplans$Delete,
      callback: BodyResponseCallback<Schema$Operation>
    ): void;
    delete(callback: BodyResponseCallback<Schema$Operation>): void;
    delete(
      paramsOrCallback?:
        | Params$Resource$Projects$Locations$Backupplans$Delete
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
        {}) as Params$Resource$Projects$Locations$Backupplans$Delete;
      let options = (optionsOrCallback || {}) as MethodOptions;

      if (typeof paramsOrCallback === 'function') {
        callback = paramsOrCallback;
        params = {} as Params$Resource$Projects$Locations$Backupplans$Delete;
        options = {};
      }

      if (typeof optionsOrCallback === 'function') {
        callback = optionsOrCallback;
        options = {};
      }

      const rootUrl = options.rootUrl || 'https://backupdr.googleapis.com/';
      const parameters = {
        options: Object.assign(
          {
            url: (rootUrl + '/v1beta/{+name}').replace(/([^:]\/)\/+/g, '$1'),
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
     * Gets details of a single BackupPlan.
     * @example
     * ```js
     * // Before running the sample:
     * // - Enable the API at:
     * //   https://console.developers.google.com/apis/api/backupdr.googleapis.com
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
     * const backupdr = google.backupdr('v1beta');
     *
     * async function main() {
     *   const auth = new google.auth.GoogleAuth({
     *     // Scopes can be specified either as an array or as a single, space-delimited string.
     *     scopes: [
     *       'https://www.googleapis.com/auth/cloud-backupdr',
     *       'https://www.googleapis.com/auth/cloud-platform',
     *     ],
     *   });
     *
     *   // Acquire an auth client, and bind it to all future calls
     *   const authClient = await auth.getClient();
     *   google.options({auth: authClient});
     *
     *   // Do the magic
     *   const res = await backupdr.projects.locations.backupPlans.get({
     *     // Required. The resource name of the `BackupPlan` to retrieve. Format: `projects/{project\}/locations/{location\}/backupPlans/{backup_plan\}`
     *     name: 'projects/my-project/locations/my-location/backupPlans/my-backupPlan',
     *   });
     *   console.log(res.data);
     *
     *   // Example response
     *   // {
     *   //   "backupRules": [],
     *   //   "backupVault": "my_backupVault",
     *   //   "backupVaultServiceAccount": "my_backupVaultServiceAccount",
     *   //   "computeInstanceBackupPlanProperties": {},
     *   //   "createTime": "my_createTime",
     *   //   "description": "my_description",
     *   //   "diskBackupPlanProperties": {},
     *   //   "etag": "my_etag",
     *   //   "labels": {},
     *   //   "logRetentionDays": "my_logRetentionDays",
     *   //   "maxCustomOnDemandRetentionDays": 0,
     *   //   "name": "my_name",
     *   //   "resourceType": "my_resourceType",
     *   //   "revisionId": "my_revisionId",
     *   //   "revisionName": "my_revisionName",
     *   //   "state": "my_state",
     *   //   "supportedResourceTypes": [],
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
      params: Params$Resource$Projects$Locations$Backupplans$Get,
      options: StreamMethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Readable>>;
    get(
      params?: Params$Resource$Projects$Locations$Backupplans$Get,
      options?: MethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Schema$BackupPlan>>;
    get(
      params: Params$Resource$Projects$Locations$Backupplans$Get,
      options: StreamMethodOptions | BodyResponseCallback<Readable>,
      callback: BodyResponseCallback<Readable>
    ): void;
    get(
      params: Params$Resource$Projects$Locations$Backupplans$Get,
      options: MethodOptions | BodyResponseCallback<Schema$BackupPlan>,
      callback: BodyResponseCallback<Schema$BackupPlan>
    ): void;
    get(
      params: Params$Resource$Projects$Locations$Backupplans$Get,
      callback: BodyResponseCallback<Schema$BackupPlan>
    ): void;
    get(callback: BodyResponseCallback<Schema$BackupPlan>): void;
    get(
      paramsOrCallback?:
        | Params$Resource$Projects$Locations$Backupplans$Get
        | BodyResponseCallback<Schema$BackupPlan>
        | BodyResponseCallback<Readable>,
      optionsOrCallback?:
        | MethodOptions
        | StreamMethodOptions
        | BodyResponseCallback<Schema$BackupPlan>
        | BodyResponseCallback<Readable>,
      callback?:
        BodyResponseCallback<Schema$BackupPlan> | BodyResponseCallback<Readable>
    ):
      | void
      | Promise<GaxiosResponseWithHTTP2<Schema$BackupPlan>>
      | Promise<GaxiosResponseWithHTTP2<Readable>> {
      let params = (paramsOrCallback ||
        {}) as Params$Resource$Projects$Locations$Backupplans$Get;
      let options = (optionsOrCallback || {}) as MethodOptions;

      if (typeof paramsOrCallback === 'function') {
        callback = paramsOrCallback;
        params = {} as Params$Resource$Projects$Locations$Backupplans$Get;
        options = {};
      }

      if (typeof optionsOrCallback === 'function') {
        callback = optionsOrCallback;
        options = {};
      }

      const rootUrl = options.rootUrl || 'https://backupdr.googleapis.com/';
      const parameters = {
        options: Object.assign(
          {
            url: (rootUrl + '/v1beta/{+name}').replace(/([^:]\/)\/+/g, '$1'),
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
        createAPIRequest<Schema$BackupPlan>(
          parameters,
          callback as BodyResponseCallback<unknown>
        );
      } else {
        return createAPIRequest<Schema$BackupPlan>(parameters);
      }
    }

    /**
     * Lists BackupPlans in a given project and location.
     * @example
     * ```js
     * // Before running the sample:
     * // - Enable the API at:
     * //   https://console.developers.google.com/apis/api/backupdr.googleapis.com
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
     * const backupdr = google.backupdr('v1beta');
     *
     * async function main() {
     *   const auth = new google.auth.GoogleAuth({
     *     // Scopes can be specified either as an array or as a single, space-delimited string.
     *     scopes: [
     *       'https://www.googleapis.com/auth/cloud-backupdr',
     *       'https://www.googleapis.com/auth/cloud-platform',
     *     ],
     *   });
     *
     *   // Acquire an auth client, and bind it to all future calls
     *   const authClient = await auth.getClient();
     *   google.options({auth: authClient});
     *
     *   // Do the magic
     *   const res = await backupdr.projects.locations.backupPlans.list({
     *     // Optional. Field match expression used to filter the results.
     *     filter: 'placeholder-value',
     *     // Optional. Field by which to sort the results.
     *     orderBy: 'placeholder-value',
     *     // Optional. The maximum number of `BackupPlans` to return in a single response. If not specified, a default value will be chosen by the service. Note that the response may include a partial list and a caller should only rely on the response's next_page_token to determine if there are more instances left to be queried.
     *     pageSize: 'placeholder-value',
     *     // Optional. The value of next_page_token received from a previous `ListBackupPlans` call. Provide this to retrieve the subsequent page in a multi-page list of results. When paginating, all other parameters provided to `ListBackupPlans` must match the call that provided the page token.
     *     pageToken: 'placeholder-value',
     *     // Required. The project and location for which to retrieve `BackupPlans` information. Format: `projects/{project\}/locations/{location\}`. In Google Cloud Backup and DR, locations map to Google Cloud regions, for e.g. **us-central1**. To retrieve backup plans for all locations, use "-" for the `{location\}` value.
     *     parent: 'projects/my-project/locations/my-location',
     *   });
     *   console.log(res.data);
     *
     *   // Example response
     *   // {
     *   //   "backupPlans": [],
     *   //   "nextPageToken": "my_nextPageToken",
     *   //   "unreachable": []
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
      params: Params$Resource$Projects$Locations$Backupplans$List,
      options: StreamMethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Readable>>;
    list(
      params?: Params$Resource$Projects$Locations$Backupplans$List,
      options?: MethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Schema$ListBackupPlansResponse>>;
    list(
      params: Params$Resource$Projects$Locations$Backupplans$List,
      options: StreamMethodOptions | BodyResponseCallback<Readable>,
      callback: BodyResponseCallback<Readable>
    ): void;
    list(
      params: Params$Resource$Projects$Locations$Backupplans$List,
      options:
        MethodOptions | BodyResponseCallback<Schema$ListBackupPlansResponse>,
      callback: BodyResponseCallback<Schema$ListBackupPlansResponse>
    ): void;
    list(
      params: Params$Resource$Projects$Locations$Backupplans$List,
      callback: BodyResponseCallback<Schema$ListBackupPlansResponse>
    ): void;
    list(callback: BodyResponseCallback<Schema$ListBackupPlansResponse>): void;
    list(
      paramsOrCallback?:
        | Params$Resource$Projects$Locations$Backupplans$List
        | BodyResponseCallback<Schema$ListBackupPlansResponse>
        | BodyResponseCallback<Readable>,
      optionsOrCallback?:
        | MethodOptions
        | StreamMethodOptions
        | BodyResponseCallback<Schema$ListBackupPlansResponse>
        | BodyResponseCallback<Readable>,
      callback?:
        | BodyResponseCallback<Schema$ListBackupPlansResponse>
        | BodyResponseCallback<Readable>
    ):
      | void
      | Promise<GaxiosResponseWithHTTP2<Schema$ListBackupPlansResponse>>
      | Promise<GaxiosResponseWithHTTP2<Readable>> {
      let params = (paramsOrCallback ||
        {}) as Params$Resource$Projects$Locations$Backupplans$List;
      let options = (optionsOrCallback || {}) as MethodOptions;

      if (typeof paramsOrCallback === 'function') {
        callback = paramsOrCallback;
        params = {} as Params$Resource$Projects$Locations$Backupplans$List;
        options = {};
      }

      if (typeof optionsOrCallback === 'function') {
        callback = optionsOrCallback;
        options = {};
      }

      const rootUrl = options.rootUrl || 'https://backupdr.googleapis.com/';
      const parameters = {
        options: Object.assign(
          {
            url: (rootUrl + '/v1beta/{+parent}/backupPlans').replace(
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
        createAPIRequest<Schema$ListBackupPlansResponse>(
          parameters,
          callback as BodyResponseCallback<unknown>
        );
      } else {
        return createAPIRequest<Schema$ListBackupPlansResponse>(parameters);
      }
    }

    /**
     * Update a BackupPlan.
     * @example
     * ```js
     * // Before running the sample:
     * // - Enable the API at:
     * //   https://console.developers.google.com/apis/api/backupdr.googleapis.com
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
     * const backupdr = google.backupdr('v1beta');
     *
     * async function main() {
     *   const auth = new google.auth.GoogleAuth({
     *     // Scopes can be specified either as an array or as a single, space-delimited string.
     *     scopes: [
     *       'https://www.googleapis.com/auth/cloud-backupdr',
     *       'https://www.googleapis.com/auth/cloud-platform',
     *     ],
     *   });
     *
     *   // Acquire an auth client, and bind it to all future calls
     *   const authClient = await auth.getClient();
     *   google.options({auth: authClient});
     *
     *   // Do the magic
     *   const res = await backupdr.projects.locations.backupPlans.patch({
     *     // Output only. Identifier. The resource name of the `BackupPlan`. Format: `projects/{project\}/locations/{location\}/backupPlans/{backup_plan\}`
     *     name: 'projects/my-project/locations/my-location/backupPlans/my-backupPlan',
     *     // Optional. An optional request ID to identify requests. Specify a unique request ID so that if you must retry your request, the server will know to ignore the request if it has already been completed. The server will guarantee that for at least 60 minutes since the first request. For example, consider a situation where you make an initial request and t he request times out. If you make the request again with the same request ID, the server can check if original operation with the same request ID was received, and if so, will ignore the second request. This prevents clients from accidentally creating duplicate commitments. The request ID must be a valid UUID with the exception that zero UUID is not supported (00000000-0000-0000-0000-000000000000).
     *     requestId: 'placeholder-value',
     *     // Required. The list of fields to update. Field mask is used to specify the fields to be overwritten in the BackupPlan resource by the update. The fields specified in the update_mask are relative to the resource, not the full request. A field will be overwritten if it is in the mask. If the user does not provide a mask then the request will fail. Currently, these fields are supported in update: description, schedules, retention period, adding and removing Backup Rules.
     *     updateMask: 'placeholder-value',
     *
     *     // Request body metadata
     *     requestBody: {
     *       // request body parameters
     *       // {
     *       //   "backupRules": [],
     *       //   "backupVault": "my_backupVault",
     *       //   "backupVaultServiceAccount": "my_backupVaultServiceAccount",
     *       //   "computeInstanceBackupPlanProperties": {},
     *       //   "createTime": "my_createTime",
     *       //   "description": "my_description",
     *       //   "diskBackupPlanProperties": {},
     *       //   "etag": "my_etag",
     *       //   "labels": {},
     *       //   "logRetentionDays": "my_logRetentionDays",
     *       //   "maxCustomOnDemandRetentionDays": 0,
     *       //   "name": "my_name",
     *       //   "resourceType": "my_resourceType",
     *       //   "revisionId": "my_revisionId",
     *       //   "revisionName": "my_revisionName",
     *       //   "state": "my_state",
     *       //   "supportedResourceTypes": [],
     *       //   "updateTime": "my_updateTime"
     *       // }
     *     },
     *   });
     *   console.log(res.data);
     *
     *   // Example response
     *   // {
     *   //   "done": false,
     *   //   "error": {},
     *   //   "metadata": {},
     *   //   "name": "my_name",
     *   //   "response": {}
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
      params: Params$Resource$Projects$Locations$Backupplans$Patch,
      options: StreamMethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Readable>>;
    patch(
      params?: Params$Resource$Projects$Locations$Backupplans$Patch,
      options?: MethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Schema$Operation>>;
    patch(
      params: Params$Resource$Projects$Locations$Backupplans$Patch,
      options: StreamMethodOptions | BodyResponseCallback<Readable>,
      callback: BodyResponseCallback<Readable>
    ): void;
    patch(
      params: Params$Resource$Projects$Locations$Backupplans$Patch,
      options: MethodOptions | BodyResponseCallback<Schema$Operation>,
      callback: BodyResponseCallback<Schema$Operation>
    ): void;
    patch(
      params: Params$Resource$Projects$Locations$Backupplans$Patch,
      callback: BodyResponseCallback<Schema$Operation>
    ): void;
    patch(callback: BodyResponseCallback<Schema$Operation>): void;
    patch(
      paramsOrCallback?:
        | Params$Resource$Projects$Locations$Backupplans$Patch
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
        {}) as Params$Resource$Projects$Locations$Backupplans$Patch;
      let options = (optionsOrCallback || {}) as MethodOptions;

      if (typeof paramsOrCallback === 'function') {
        callback = paramsOrCallback;
        params = {} as Params$Resource$Projects$Locations$Backupplans$Patch;
        options = {};
      }

      if (typeof optionsOrCallback === 'function') {
        callback = optionsOrCallback;
        options = {};
      }

      const rootUrl = options.rootUrl || 'https://backupdr.googleapis.com/';
      const parameters = {
        options: Object.assign(
          {
            url: (rootUrl + '/v1beta/{+name}').replace(/([^:]\/)\/+/g, '$1'),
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

  export interface Params$Resource$Projects$Locations$Backupplans$Create extends StandardParameters {
    /**
     * Required. The name of the `BackupPlan` to create. The name must be unique for the specified project and location.The name must start with a lowercase letter followed by up to 62 lowercase letters, numbers, or hyphens. Pattern, /a-z{,62\}/.
     */
    backupPlanId?: string;
    /**
     * Required. The `BackupPlan` project and location in the format `projects/{project\}/locations/{location\}`. In Google Cloud Backup and DR locations map to Google Cloud regions, for example **us-central1**.
     */
    parent?: string;
    /**
     * Optional. An optional request ID to identify requests. Specify a unique request ID so that if you must retry your request, the server will know to ignore the request if it has already been completed. The server will guarantee that for at least 60 minutes since the first request. For example, consider a situation where you make an initial request and t he request times out. If you make the request again with the same request ID, the server can check if original operation with the same request ID was received, and if so, will ignore the second request. This prevents clients from accidentally creating duplicate commitments. The request ID must be a valid UUID with the exception that zero UUID is not supported (00000000-0000-0000-0000-000000000000).
     */
    requestId?: string;

    /**
     * Request body metadata
     */
    requestBody?: Schema$BackupPlan;
  }
  export interface Params$Resource$Projects$Locations$Backupplans$Delete extends StandardParameters {
    /**
     * Required. The resource name of the `BackupPlan` to delete. Format: `projects/{project\}/locations/{location\}/backupPlans/{backup_plan\}`
     */
    name?: string;
    /**
     * Optional. An optional request ID to identify requests. Specify a unique request ID so that if you must retry your request, the server will know to ignore the request if it has already been completed. The server will guarantee that for at least 60 minutes after the first request. For example, consider a situation where you make an initial request and the request times out. If you make the request again with the same request ID, the server can check if original operation with the same request ID was received, and if so, will ignore the second request. This prevents clients from accidentally creating duplicate commitments. The request ID must be a valid UUID with the exception that zero UUID is not supported (00000000-0000-0000-0000-000000000000).
     */
    requestId?: string;
  }
  export interface Params$Resource$Projects$Locations$Backupplans$Get extends StandardParameters {
    /**
     * Required. The resource name of the `BackupPlan` to retrieve. Format: `projects/{project\}/locations/{location\}/backupPlans/{backup_plan\}`
     */
    name?: string;
  }
  export interface Params$Resource$Projects$Locations$Backupplans$List extends StandardParameters {
    /**
     * Optional. Field match expression used to filter the results.
     */
    filter?: string;
    /**
     * Optional. Field by which to sort the results.
     */
    orderBy?: string;
    /**
     * Optional. The maximum number of `BackupPlans` to return in a single response. If not specified, a default value will be chosen by the service. Note that the response may include a partial list and a caller should only rely on the response's next_page_token to determine if there are more instances left to be queried.
     */
    pageSize?: number;
    /**
     * Optional. The value of next_page_token received from a previous `ListBackupPlans` call. Provide this to retrieve the subsequent page in a multi-page list of results. When paginating, all other parameters provided to `ListBackupPlans` must match the call that provided the page token.
     */
    pageToken?: string;
    /**
     * Required. The project and location for which to retrieve `BackupPlans` information. Format: `projects/{project\}/locations/{location\}`. In Google Cloud Backup and DR, locations map to Google Cloud regions, for e.g. **us-central1**. To retrieve backup plans for all locations, use "-" for the `{location\}` value.
     */
    parent?: string;
  }
  export interface Params$Resource$Projects$Locations$Backupplans$Patch extends StandardParameters {
    /**
     * Output only. Identifier. The resource name of the `BackupPlan`. Format: `projects/{project\}/locations/{location\}/backupPlans/{backup_plan\}`
     */
    name?: string;
    /**
     * Optional. An optional request ID to identify requests. Specify a unique request ID so that if you must retry your request, the server will know to ignore the request if it has already been completed. The server will guarantee that for at least 60 minutes since the first request. For example, consider a situation where you make an initial request and t he request times out. If you make the request again with the same request ID, the server can check if original operation with the same request ID was received, and if so, will ignore the second request. This prevents clients from accidentally creating duplicate commitments. The request ID must be a valid UUID with the exception that zero UUID is not supported (00000000-0000-0000-0000-000000000000).
     */
    requestId?: string;
    /**
     * Required. The list of fields to update. Field mask is used to specify the fields to be overwritten in the BackupPlan resource by the update. The fields specified in the update_mask are relative to the resource, not the full request. A field will be overwritten if it is in the mask. If the user does not provide a mask then the request will fail. Currently, these fields are supported in update: description, schedules, retention period, adding and removing Backup Rules.
     */
    updateMask?: string;

    /**
     * Request body metadata
     */
    requestBody?: Schema$BackupPlan;
  }

  export class Resource$Projects$Locations$Backupplans$Revisions {
    context: APIRequestContext;
    constructor(context: APIRequestContext) {
      this.context = context;
    }

    /**
     * Gets details of a single BackupPlanRevision.
     * @example
     * ```js
     * // Before running the sample:
     * // - Enable the API at:
     * //   https://console.developers.google.com/apis/api/backupdr.googleapis.com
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
     * const backupdr = google.backupdr('v1beta');
     *
     * async function main() {
     *   const auth = new google.auth.GoogleAuth({
     *     // Scopes can be specified either as an array or as a single, space-delimited string.
     *     scopes: [
     *       'https://www.googleapis.com/auth/cloud-backupdr',
     *       'https://www.googleapis.com/auth/cloud-platform',
     *     ],
     *   });
     *
     *   // Acquire an auth client, and bind it to all future calls
     *   const authClient = await auth.getClient();
     *   google.options({auth: authClient});
     *
     *   // Do the magic
     *   const res = await backupdr.projects.locations.backupPlans.revisions.get({
     *     // Required. The resource name of the `BackupPlanRevision` to retrieve. Format: `projects/{project\}/locations/{location\}/backupPlans/{backup_plan\}/revisions/{revision\}`
     *     name: 'projects/my-project/locations/my-location/backupPlans/my-backupPlan/revisions/my-revision',
     *   });
     *   console.log(res.data);
     *
     *   // Example response
     *   // {
     *   //   "backupPlanSnapshot": {},
     *   //   "createTime": "my_createTime",
     *   //   "name": "my_name",
     *   //   "revisionId": "my_revisionId",
     *   //   "state": "my_state"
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
      params: Params$Resource$Projects$Locations$Backupplans$Revisions$Get,
      options: StreamMethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Readable>>;
    get(
      params?: Params$Resource$Projects$Locations$Backupplans$Revisions$Get,
      options?: MethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Schema$BackupPlanRevision>>;
    get(
      params: Params$Resource$Projects$Locations$Backupplans$Revisions$Get,
      options: StreamMethodOptions | BodyResponseCallback<Readable>,
      callback: BodyResponseCallback<Readable>
    ): void;
    get(
      params: Params$Resource$Projects$Locations$Backupplans$Revisions$Get,
      options: MethodOptions | BodyResponseCallback<Schema$BackupPlanRevision>,
      callback: BodyResponseCallback<Schema$BackupPlanRevision>
    ): void;
    get(
      params: Params$Resource$Projects$Locations$Backupplans$Revisions$Get,
      callback: BodyResponseCallback<Schema$BackupPlanRevision>
    ): void;
    get(callback: BodyResponseCallback<Schema$BackupPlanRevision>): void;
    get(
      paramsOrCallback?:
        | Params$Resource$Projects$Locations$Backupplans$Revisions$Get
        | BodyResponseCallback<Schema$BackupPlanRevision>
        | BodyResponseCallback<Readable>,
      optionsOrCallback?:
        | MethodOptions
        | StreamMethodOptions
        | BodyResponseCallback<Schema$BackupPlanRevision>
        | BodyResponseCallback<Readable>,
      callback?:
        | BodyResponseCallback<Schema$BackupPlanRevision>
        | BodyResponseCallback<Readable>
    ):
      | void
      | Promise<GaxiosResponseWithHTTP2<Schema$BackupPlanRevision>>
      | Promise<GaxiosResponseWithHTTP2<Readable>> {
      let params = (paramsOrCallback ||
        {}) as Params$Resource$Projects$Locations$Backupplans$Revisions$Get;
      let options = (optionsOrCallback || {}) as MethodOptions;

      if (typeof paramsOrCallback === 'function') {
        callback = paramsOrCallback;
        params =
          {} as Params$Resource$Projects$Locations$Backupplans$Revisions$Get;
        options = {};
      }

      if (typeof optionsOrCallback === 'function') {
        callback = optionsOrCallback;
        options = {};
      }

      const rootUrl = options.rootUrl || 'https://backupdr.googleapis.com/';
      const parameters = {
        options: Object.assign(
          {
            url: (rootUrl + '/v1beta/{+name}').replace(/([^:]\/)\/+/g, '$1'),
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
        createAPIRequest<Schema$BackupPlanRevision>(
          parameters,
          callback as BodyResponseCallback<unknown>
        );
      } else {
        return createAPIRequest<Schema$BackupPlanRevision>(parameters);
      }
    }

    /**
     * Lists BackupPlanRevisions in a given project and location.
     * @example
     * ```js
     * // Before running the sample:
     * // - Enable the API at:
     * //   https://console.developers.google.com/apis/api/backupdr.googleapis.com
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
     * const backupdr = google.backupdr('v1beta');
     *
     * async function main() {
     *   const auth = new google.auth.GoogleAuth({
     *     // Scopes can be specified either as an array or as a single, space-delimited string.
     *     scopes: [
     *       'https://www.googleapis.com/auth/cloud-backupdr',
     *       'https://www.googleapis.com/auth/cloud-platform',
     *     ],
     *   });
     *
     *   // Acquire an auth client, and bind it to all future calls
     *   const authClient = await auth.getClient();
     *   google.options({auth: authClient});
     *
     *   // Do the magic
     *   const res = await backupdr.projects.locations.backupPlans.revisions.list({
     *     // Optional. The maximum number of `BackupPlans` to return in a single response. If not specified, a default value will be chosen by the service. Note that the response may include a partial list and a caller should only rely on the response's next_page_token to determine if there are more instances left to be queried.
     *     pageSize: 'placeholder-value',
     *     // Optional. The value of next_page_token received from a previous `ListBackupPlans` call. Provide this to retrieve the subsequent page in a multi-page list of results. When paginating, all other parameters provided to `ListBackupPlans` must match the call that provided the page token.
     *     pageToken: 'placeholder-value',
     *     // Required. The project and location for which to retrieve `BackupPlanRevisions` information. Format: `projects/{project\}/locations/{location\}/backupPlans/{backup_plan\}`. In Google Cloud Backup and DR, locations map to Google Cloud regions, for e.g. **us-central1**.
     *     parent:
     *       'projects/my-project/locations/my-location/backupPlans/my-backupPlan',
     *   });
     *   console.log(res.data);
     *
     *   // Example response
     *   // {
     *   //   "backupPlanRevisions": [],
     *   //   "nextPageToken": "my_nextPageToken",
     *   //   "unreachable": []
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
      params: Params$Resource$Projects$Locations$Backupplans$Revisions$List,
      options: StreamMethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Readable>>;
    list(
      params?: Params$Resource$Projects$Locations$Backupplans$Revisions$List,
      options?: MethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Schema$ListBackupPlanRevisionsResponse>>;
    list(
      params: Params$Resource$Projects$Locations$Backupplans$Revisions$List,
      options: StreamMethodOptions | BodyResponseCallback<Readable>,
      callback: BodyResponseCallback<Readable>
    ): void;
    list(
      params: Params$Resource$Projects$Locations$Backupplans$Revisions$List,
      options:
        | MethodOptions
        | BodyResponseCallback<Schema$ListBackupPlanRevisionsResponse>,
      callback: BodyResponseCallback<Schema$ListBackupPlanRevisionsResponse>
    ): void;
    list(
      params: Params$Resource$Projects$Locations$Backupplans$Revisions$List,
      callback: BodyResponseCallback<Schema$ListBackupPlanRevisionsResponse>
    ): void;
    list(
      callback: BodyResponseCallback<Schema$ListBackupPlanRevisionsResponse>
    ): void;
    list(
      paramsOrCallback?:
        | Params$Resource$Projects$Locations$Backupplans$Revisions$List
        | BodyResponseCallback<Schema$ListBackupPlanRevisionsResponse>
        | BodyResponseCallback<Readable>,
      optionsOrCallback?:
        | MethodOptions
        | StreamMethodOptions
        | BodyResponseCallback<Schema$ListBackupPlanRevisionsResponse>
        | BodyResponseCallback<Readable>,
      callback?:
        | BodyResponseCallback<Schema$ListBackupPlanRevisionsResponse>
        | BodyResponseCallback<Readable>
    ):
      | void
      | Promise<GaxiosResponseWithHTTP2<Schema$ListBackupPlanRevisionsResponse>>
      | Promise<GaxiosResponseWithHTTP2<Readable>> {
      let params = (paramsOrCallback ||
        {}) as Params$Resource$Projects$Locations$Backupplans$Revisions$List;
      let options = (optionsOrCallback || {}) as MethodOptions;

      if (typeof paramsOrCallback === 'function') {
        callback = paramsOrCallback;
        params =
          {} as Params$Resource$Projects$Locations$Backupplans$Revisions$List;
        options = {};
      }

      if (typeof optionsOrCallback === 'function') {
        callback = optionsOrCallback;
        options = {};
      }

      const rootUrl = options.rootUrl || 'https://backupdr.googleapis.com/';
      const parameters = {
        options: Object.assign(
          {
            url: (rootUrl + '/v1beta/{+parent}/revisions').replace(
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
        createAPIRequest<Schema$ListBackupPlanRevisionsResponse>(
          parameters,
          callback as BodyResponseCallback<unknown>
        );
      } else {
        return createAPIRequest<Schema$ListBackupPlanRevisionsResponse>(
          parameters
        );
      }
    }
  }

  export interface Params$Resource$Projects$Locations$Backupplans$Revisions$Get extends StandardParameters {
    /**
     * Required. The resource name of the `BackupPlanRevision` to retrieve. Format: `projects/{project\}/locations/{location\}/backupPlans/{backup_plan\}/revisions/{revision\}`
     */
    name?: string;
  }
  export interface Params$Resource$Projects$Locations$Backupplans$Revisions$List extends StandardParameters {
    /**
     * Optional. The maximum number of `BackupPlans` to return in a single response. If not specified, a default value will be chosen by the service. Note that the response may include a partial list and a caller should only rely on the response's next_page_token to determine if there are more instances left to be queried.
     */
    pageSize?: number;
    /**
     * Optional. The value of next_page_token received from a previous `ListBackupPlans` call. Provide this to retrieve the subsequent page in a multi-page list of results. When paginating, all other parameters provided to `ListBackupPlans` must match the call that provided the page token.
     */
    pageToken?: string;
    /**
     * Required. The project and location for which to retrieve `BackupPlanRevisions` information. Format: `projects/{project\}/locations/{location\}/backupPlans/{backup_plan\}`. In Google Cloud Backup and DR, locations map to Google Cloud regions, for e.g. **us-central1**.
     */
    parent?: string;
  }

  export class Resource$Projects$Locations$Backupvaults {
    context: APIRequestContext;
    dataSources: Resource$Projects$Locations$Backupvaults$Datasources;
    constructor(context: APIRequestContext) {
      this.context = context;
      this.dataSources =
        new Resource$Projects$Locations$Backupvaults$Datasources(this.context);
    }

    /**
     * Creates a new BackupVault in a given project and location.
     * @example
     * ```js
     * // Before running the sample:
     * // - Enable the API at:
     * //   https://console.developers.google.com/apis/api/backupdr.googleapis.com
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
     * const backupdr = google.backupdr('v1beta');
     *
     * async function main() {
     *   const auth = new google.auth.GoogleAuth({
     *     // Scopes can be specified either as an array or as a single, space-delimited string.
     *     scopes: [
     *       'https://www.googleapis.com/auth/cloud-backupdr',
     *       'https://www.googleapis.com/auth/cloud-platform',
     *     ],
     *   });
     *
     *   // Acquire an auth client, and bind it to all future calls
     *   const authClient = await auth.getClient();
     *   google.options({auth: authClient});
     *
     *   // Do the magic
     *   const res = await backupdr.projects.locations.backupVaults.create({
     *     // Required. ID of the requesting object If auto-generating ID server-side, remove this field and backup_vault_id from the method_signature of Create RPC
     *     backupVaultId: 'placeholder-value',
     *     // Required. Value for parent.
     *     parent: 'projects/my-project/locations/my-location',
     *     // Optional. An optional request ID to identify requests. Specify a unique request ID so that if you must retry your request, the server will know to ignore the request if it has already been completed. The server will guarantee that for at least 60 minutes since the first request. For example, consider a situation where you make an initial request and the request times out. If you make the request again with the same request ID, the server can check if original operation with the same request ID was received, and if so, will ignore the second request. This prevents clients from accidentally creating duplicate commitments. The request ID must be a valid UUID with the exception that zero UUID is not supported (00000000-0000-0000-0000-000000000000).
     *     requestId: 'placeholder-value',
     *     // Optional. Only validate the request, but do not perform mutations. The default is 'false'.
     *     validateOnly: 'placeholder-value',
     *
     *     // Request body metadata
     *     requestBody: {
     *       // request body parameters
     *       // {
     *       //   "accessRestriction": "my_accessRestriction",
     *       //   "annotations": {},
     *       //   "backupCount": "my_backupCount",
     *       //   "backupMinimumEnforcedRetentionDuration": "my_backupMinimumEnforcedRetentionDuration",
     *       //   "backupRetentionInheritance": "my_backupRetentionInheritance",
     *       //   "createTime": "my_createTime",
     *       //   "deletable": false,
     *       //   "description": "my_description",
     *       //   "effectiveTime": "my_effectiveTime",
     *       //   "encryptionConfig": {},
     *       //   "etag": "my_etag",
     *       //   "labels": {},
     *       //   "name": "my_name",
     *       //   "serviceAccount": "my_serviceAccount",
     *       //   "state": "my_state",
     *       //   "totalStoredBytes": "my_totalStoredBytes",
     *       //   "uid": "my_uid",
     *       //   "updateTime": "my_updateTime"
     *       // }
     *     },
     *   });
     *   console.log(res.data);
     *
     *   // Example response
     *   // {
     *   //   "done": false,
     *   //   "error": {},
     *   //   "metadata": {},
     *   //   "name": "my_name",
     *   //   "response": {}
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
      params: Params$Resource$Projects$Locations$Backupvaults$Create,
      options: StreamMethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Readable>>;
    create(
      params?: Params$Resource$Projects$Locations$Backupvaults$Create,
      options?: MethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Schema$Operation>>;
    create(
      params: Params$Resource$Projects$Locations$Backupvaults$Create,
      options: StreamMethodOptions | BodyResponseCallback<Readable>,
      callback: BodyResponseCallback<Readable>
    ): void;
    create(
      params: Params$Resource$Projects$Locations$Backupvaults$Create,
      options: MethodOptions | BodyResponseCallback<Schema$Operation>,
      callback: BodyResponseCallback<Schema$Operation>
    ): void;
    create(
      params: Params$Resource$Projects$Locations$Backupvaults$Create,
      callback: BodyResponseCallback<Schema$Operation>
    ): void;
    create(callback: BodyResponseCallback<Schema$Operation>): void;
    create(
      paramsOrCallback?:
        | Params$Resource$Projects$Locations$Backupvaults$Create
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
        {}) as Params$Resource$Projects$Locations$Backupvaults$Create;
      let options = (optionsOrCallback || {}) as MethodOptions;

      if (typeof paramsOrCallback === 'function') {
        callback = paramsOrCallback;
        params = {} as Params$Resource$Projects$Locations$Backupvaults$Create;
        options = {};
      }

      if (typeof optionsOrCallback === 'function') {
        callback = optionsOrCallback;
        options = {};
      }

      const rootUrl = options.rootUrl || 'https://backupdr.googleapis.com/';
      const parameters = {
        options: Object.assign(
          {
            url: (rootUrl + '/v1beta/{+parent}/backupVaults').replace(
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
     * Deletes a BackupVault.
     * @example
     * ```js
     * // Before running the sample:
     * // - Enable the API at:
     * //   https://console.developers.google.com/apis/api/backupdr.googleapis.com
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
     * const backupdr = google.backupdr('v1beta');
     *
     * async function main() {
     *   const auth = new google.auth.GoogleAuth({
     *     // Scopes can be specified either as an array or as a single, space-delimited string.
     *     scopes: [
     *       'https://www.googleapis.com/auth/cloud-backupdr',
     *       'https://www.googleapis.com/auth/cloud-platform',
     *     ],
     *   });
     *
     *   // Acquire an auth client, and bind it to all future calls
     *   const authClient = await auth.getClient();
     *   google.options({auth: authClient});
     *
     *   // Do the magic
     *   const res = await backupdr.projects.locations.backupVaults.delete({
     *     // Optional. If true and the BackupVault is not found, the request will succeed but no action will be taken.
     *     allowMissing: 'placeholder-value',
     *     // The current etag of the backup vault. If an etag is provided and does not match the current etag of the connection, deletion will be blocked.
     *     etag: 'placeholder-value',
     *     // Optional. If set to true, any data source from this backup vault will also be deleted.
     *     force: 'placeholder-value',
     *     // Optional. If set to true, backupvault deletion will proceed even if there are backup plans referencing the backupvault. The default is 'false'.
     *     ignoreBackupPlanReferences: 'placeholder-value',
     *     // Required. Name of the resource.
     *     name: 'projects/my-project/locations/my-location/backupVaults/my-backupVault',
     *     // Optional. An optional request ID to identify requests. Specify a unique request ID so that if you must retry your request, the server will know to ignore the request if it has already been completed. The server will guarantee that for at least 60 minutes after the first request. For example, consider a situation where you make an initial request and the request times out. If you make the request again with the same request ID, the server can check if original operation with the same request ID was received, and if so, will ignore the second request. This prevents clients from accidentally creating duplicate commitments. The request ID must be a valid UUID with the exception that zero UUID is not supported (00000000-0000-0000-0000-000000000000).
     *     requestId: 'placeholder-value',
     *     // Optional. Only validate the request, but do not perform mutations. The default is 'false'.
     *     validateOnly: 'placeholder-value',
     *   });
     *   console.log(res.data);
     *
     *   // Example response
     *   // {
     *   //   "done": false,
     *   //   "error": {},
     *   //   "metadata": {},
     *   //   "name": "my_name",
     *   //   "response": {}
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
      params: Params$Resource$Projects$Locations$Backupvaults$Delete,
      options: StreamMethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Readable>>;
    delete(
      params?: Params$Resource$Projects$Locations$Backupvaults$Delete,
      options?: MethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Schema$Operation>>;
    delete(
      params: Params$Resource$Projects$Locations$Backupvaults$Delete,
      options: StreamMethodOptions | BodyResponseCallback<Readable>,
      callback: BodyResponseCallback<Readable>
    ): void;
    delete(
      params: Params$Resource$Projects$Locations$Backupvaults$Delete,
      options: MethodOptions | BodyResponseCallback<Schema$Operation>,
      callback: BodyResponseCallback<Schema$Operation>
    ): void;
    delete(
      params: Params$Resource$Projects$Locations$Backupvaults$Delete,
      callback: BodyResponseCallback<Schema$Operation>
    ): void;
    delete(callback: BodyResponseCallback<Schema$Operation>): void;
    delete(
      paramsOrCallback?:
        | Params$Resource$Projects$Locations$Backupvaults$Delete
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
        {}) as Params$Resource$Projects$Locations$Backupvaults$Delete;
      let options = (optionsOrCallback || {}) as MethodOptions;

      if (typeof paramsOrCallback === 'function') {
        callback = paramsOrCallback;
        params = {} as Params$Resource$Projects$Locations$Backupvaults$Delete;
        options = {};
      }

      if (typeof optionsOrCallback === 'function') {
        callback = optionsOrCallback;
        options = {};
      }

      const rootUrl = options.rootUrl || 'https://backupdr.googleapis.com/';
      const parameters = {
        options: Object.assign(
          {
            url: (rootUrl + '/v1beta/{+name}').replace(/([^:]\/)\/+/g, '$1'),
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
     * FetchUsableBackupVaults lists usable BackupVaults in a given project and location. Usable BackupVault are the ones that user has backupdr.backupVaults.get permission.
     * @example
     * ```js
     * // Before running the sample:
     * // - Enable the API at:
     * //   https://console.developers.google.com/apis/api/backupdr.googleapis.com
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
     * const backupdr = google.backupdr('v1beta');
     *
     * async function main() {
     *   const auth = new google.auth.GoogleAuth({
     *     // Scopes can be specified either as an array or as a single, space-delimited string.
     *     scopes: [
     *       'https://www.googleapis.com/auth/cloud-backupdr',
     *       'https://www.googleapis.com/auth/cloud-platform',
     *     ],
     *   });
     *
     *   // Acquire an auth client, and bind it to all future calls
     *   const authClient = await auth.getClient();
     *   google.options({auth: authClient});
     *
     *   // Do the magic
     *   const res = await backupdr.projects.locations.backupVaults.fetchUsable({
     *     // Optional. Filtering results.
     *     filter: 'placeholder-value',
     *     // Optional. Hint for how to order the results.
     *     orderBy: 'placeholder-value',
     *     // Optional. Requested page size. Server may return fewer items than requested. If unspecified, server will pick an appropriate default.
     *     pageSize: 'placeholder-value',
     *     // Optional. A token identifying a page of results the server should return.
     *     pageToken: 'placeholder-value',
     *     // Required. The project and location for which to retrieve backupvault stores information, in the format 'projects/{project_id\}/locations/{location\}'. In Google Cloud Backup and DR, locations map to Google Cloud regions, for example **us-central1**. To retrieve backupvault stores for all locations, use "-" for the '{location\}' value.
     *     parent: 'projects/my-project/locations/my-location',
     *   });
     *   console.log(res.data);
     *
     *   // Example response
     *   // {
     *   //   "backupVaults": [],
     *   //   "nextPageToken": "my_nextPageToken",
     *   //   "unreachable": []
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
    fetchUsable(
      params: Params$Resource$Projects$Locations$Backupvaults$Fetchusable,
      options: StreamMethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Readable>>;
    fetchUsable(
      params?: Params$Resource$Projects$Locations$Backupvaults$Fetchusable,
      options?: MethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Schema$FetchUsableBackupVaultsResponse>>;
    fetchUsable(
      params: Params$Resource$Projects$Locations$Backupvaults$Fetchusable,
      options: StreamMethodOptions | BodyResponseCallback<Readable>,
      callback: BodyResponseCallback<Readable>
    ): void;
    fetchUsable(
      params: Params$Resource$Projects$Locations$Backupvaults$Fetchusable,
      options:
        | MethodOptions
        | BodyResponseCallback<Schema$FetchUsableBackupVaultsResponse>,
      callback: BodyResponseCallback<Schema$FetchUsableBackupVaultsResponse>
    ): void;
    fetchUsable(
      params: Params$Resource$Projects$Locations$Backupvaults$Fetchusable,
      callback: BodyResponseCallback<Schema$FetchUsableBackupVaultsResponse>
    ): void;
    fetchUsable(
      callback: BodyResponseCallback<Schema$FetchUsableBackupVaultsResponse>
    ): void;
    fetchUsable(
      paramsOrCallback?:
        | Params$Resource$Projects$Locations$Backupvaults$Fetchusable
        | BodyResponseCallback<Schema$FetchUsableBackupVaultsResponse>
        | BodyResponseCallback<Readable>,
      optionsOrCallback?:
        | MethodOptions
        | StreamMethodOptions
        | BodyResponseCallback<Schema$FetchUsableBackupVaultsResponse>
        | BodyResponseCallback<Readable>,
      callback?:
        | BodyResponseCallback<Schema$FetchUsableBackupVaultsResponse>
        | BodyResponseCallback<Readable>
    ):
      | void
      | Promise<GaxiosResponseWithHTTP2<Schema$FetchUsableBackupVaultsResponse>>
      | Promise<GaxiosResponseWithHTTP2<Readable>> {
      let params = (paramsOrCallback ||
        {}) as Params$Resource$Projects$Locations$Backupvaults$Fetchusable;
      let options = (optionsOrCallback || {}) as MethodOptions;

      if (typeof paramsOrCallback === 'function') {
        callback = paramsOrCallback;
        params =
          {} as Params$Resource$Projects$Locations$Backupvaults$Fetchusable;
        options = {};
      }

      if (typeof optionsOrCallback === 'function') {
        callback = optionsOrCallback;
        options = {};
      }

      const rootUrl = options.rootUrl || 'https://backupdr.googleapis.com/';
      const parameters = {
        options: Object.assign(
          {
            url: (
              rootUrl + '/v1beta/{+parent}/backupVaults:fetchUsable'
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
        createAPIRequest<Schema$FetchUsableBackupVaultsResponse>(
          parameters,
          callback as BodyResponseCallback<unknown>
        );
      } else {
        return createAPIRequest<Schema$FetchUsableBackupVaultsResponse>(
          parameters
        );
      }
    }

    /**
     * Gets details of a BackupVault.
     * @example
     * ```js
     * // Before running the sample:
     * // - Enable the API at:
     * //   https://console.developers.google.com/apis/api/backupdr.googleapis.com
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
     * const backupdr = google.backupdr('v1beta');
     *
     * async function main() {
     *   const auth = new google.auth.GoogleAuth({
     *     // Scopes can be specified either as an array or as a single, space-delimited string.
     *     scopes: [
     *       'https://www.googleapis.com/auth/cloud-backupdr',
     *       'https://www.googleapis.com/auth/cloud-platform',
     *     ],
     *   });
     *
     *   // Acquire an auth client, and bind it to all future calls
     *   const authClient = await auth.getClient();
     *   google.options({auth: authClient});
     *
     *   // Do the magic
     *   const res = await backupdr.projects.locations.backupVaults.get({
     *     // Required. Name of the backupvault store resource name, in the format 'projects/{project_id\}/locations/{location\}/backupVaults/{resource_name\}'
     *     name: 'projects/my-project/locations/my-location/backupVaults/my-backupVault',
     *     // Optional. Reserved for future use to provide a BASIC & FULL view of Backup Vault
     *     view: 'placeholder-value',
     *   });
     *   console.log(res.data);
     *
     *   // Example response
     *   // {
     *   //   "accessRestriction": "my_accessRestriction",
     *   //   "annotations": {},
     *   //   "backupCount": "my_backupCount",
     *   //   "backupMinimumEnforcedRetentionDuration": "my_backupMinimumEnforcedRetentionDuration",
     *   //   "backupRetentionInheritance": "my_backupRetentionInheritance",
     *   //   "createTime": "my_createTime",
     *   //   "deletable": false,
     *   //   "description": "my_description",
     *   //   "effectiveTime": "my_effectiveTime",
     *   //   "encryptionConfig": {},
     *   //   "etag": "my_etag",
     *   //   "labels": {},
     *   //   "name": "my_name",
     *   //   "serviceAccount": "my_serviceAccount",
     *   //   "state": "my_state",
     *   //   "totalStoredBytes": "my_totalStoredBytes",
     *   //   "uid": "my_uid",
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
      params: Params$Resource$Projects$Locations$Backupvaults$Get,
      options: StreamMethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Readable>>;
    get(
      params?: Params$Resource$Projects$Locations$Backupvaults$Get,
      options?: MethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Schema$BackupVault>>;
    get(
      params: Params$Resource$Projects$Locations$Backupvaults$Get,
      options: StreamMethodOptions | BodyResponseCallback<Readable>,
      callback: BodyResponseCallback<Readable>
    ): void;
    get(
      params: Params$Resource$Projects$Locations$Backupvaults$Get,
      options: MethodOptions | BodyResponseCallback<Schema$BackupVault>,
      callback: BodyResponseCallback<Schema$BackupVault>
    ): void;
    get(
      params: Params$Resource$Projects$Locations$Backupvaults$Get,
      callback: BodyResponseCallback<Schema$BackupVault>
    ): void;
    get(callback: BodyResponseCallback<Schema$BackupVault>): void;
    get(
      paramsOrCallback?:
        | Params$Resource$Projects$Locations$Backupvaults$Get
        | BodyResponseCallback<Schema$BackupVault>
        | BodyResponseCallback<Readable>,
      optionsOrCallback?:
        | MethodOptions
        | StreamMethodOptions
        | BodyResponseCallback<Schema$BackupVault>
        | BodyResponseCallback<Readable>,
      callback?:
        | BodyResponseCallback<Schema$BackupVault>
        | BodyResponseCallback<Readable>
    ):
      | void
      | Promise<GaxiosResponseWithHTTP2<Schema$BackupVault>>
      | Promise<GaxiosResponseWithHTTP2<Readable>> {
      let params = (paramsOrCallback ||
        {}) as Params$Resource$Projects$Locations$Backupvaults$Get;
      let options = (optionsOrCallback || {}) as MethodOptions;

      if (typeof paramsOrCallback === 'function') {
        callback = paramsOrCallback;
        params = {} as Params$Resource$Projects$Locations$Backupvaults$Get;
        options = {};
      }

      if (typeof optionsOrCallback === 'function') {
        callback = optionsOrCallback;
        options = {};
      }

      const rootUrl = options.rootUrl || 'https://backupdr.googleapis.com/';
      const parameters = {
        options: Object.assign(
          {
            url: (rootUrl + '/v1beta/{+name}').replace(/([^:]\/)\/+/g, '$1'),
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
        createAPIRequest<Schema$BackupVault>(
          parameters,
          callback as BodyResponseCallback<unknown>
        );
      } else {
        return createAPIRequest<Schema$BackupVault>(parameters);
      }
    }

    /**
     * Lists BackupVaults in a given project and location.
     * @example
     * ```js
     * // Before running the sample:
     * // - Enable the API at:
     * //   https://console.developers.google.com/apis/api/backupdr.googleapis.com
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
     * const backupdr = google.backupdr('v1beta');
     *
     * async function main() {
     *   const auth = new google.auth.GoogleAuth({
     *     // Scopes can be specified either as an array or as a single, space-delimited string.
     *     scopes: [
     *       'https://www.googleapis.com/auth/cloud-backupdr',
     *       'https://www.googleapis.com/auth/cloud-platform',
     *     ],
     *   });
     *
     *   // Acquire an auth client, and bind it to all future calls
     *   const authClient = await auth.getClient();
     *   google.options({auth: authClient});
     *
     *   // Do the magic
     *   const res = await backupdr.projects.locations.backupVaults.list({
     *     // Optional. Filtering results.
     *     filter: 'placeholder-value',
     *     // Optional. Hint for how to order the results.
     *     orderBy: 'placeholder-value',
     *     // Optional. Requested page size. Server may return fewer items than requested. If unspecified, server will pick an appropriate default.
     *     pageSize: 'placeholder-value',
     *     // Optional. A token identifying a page of results the server should return.
     *     pageToken: 'placeholder-value',
     *     // Required. The project and location for which to retrieve backupvault stores information, in the format 'projects/{project_id\}/locations/{location\}'. In Google Cloud Backup and DR, locations map to Google Cloud regions, for example **us-central1**. To retrieve backupvault stores for all locations, use "-" for the '{location\}' value.
     *     parent: 'projects/my-project/locations/my-location',
     *     // Optional. Reserved for future use to provide a BASIC & FULL view of Backup Vault.
     *     view: 'placeholder-value',
     *   });
     *   console.log(res.data);
     *
     *   // Example response
     *   // {
     *   //   "backupVaults": [],
     *   //   "nextPageToken": "my_nextPageToken",
     *   //   "unreachable": []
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
      params: Params$Resource$Projects$Locations$Backupvaults$List,
      options: StreamMethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Readable>>;
    list(
      params?: Params$Resource$Projects$Locations$Backupvaults$List,
      options?: MethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Schema$ListBackupVaultsResponse>>;
    list(
      params: Params$Resource$Projects$Locations$Backupvaults$List,
      options: StreamMethodOptions | BodyResponseCallback<Readable>,
      callback: BodyResponseCallback<Readable>
    ): void;
    list(
      params: Params$Resource$Projects$Locations$Backupvaults$List,
      options:
        MethodOptions | BodyResponseCallback<Schema$ListBackupVaultsResponse>,
      callback: BodyResponseCallback<Schema$ListBackupVaultsResponse>
    ): void;
    list(
      params: Params$Resource$Projects$Locations$Backupvaults$List,
      callback: BodyResponseCallback<Schema$ListBackupVaultsResponse>
    ): void;
    list(callback: BodyResponseCallback<Schema$ListBackupVaultsResponse>): void;
    list(
      paramsOrCallback?:
        | Params$Resource$Projects$Locations$Backupvaults$List
        | BodyResponseCallback<Schema$ListBackupVaultsResponse>
        | BodyResponseCallback<Readable>,
      optionsOrCallback?:
        | MethodOptions
        | StreamMethodOptions
        | BodyResponseCallback<Schema$ListBackupVaultsResponse>
        | BodyResponseCallback<Readable>,
      callback?:
        | BodyResponseCallback<Schema$ListBackupVaultsResponse>
        | BodyResponseCallback<Readable>
    ):
      | void
      | Promise<GaxiosResponseWithHTTP2<Schema$ListBackupVaultsResponse>>
      | Promise<GaxiosResponseWithHTTP2<Readable>> {
      let params = (paramsOrCallback ||
        {}) as Params$Resource$Projects$Locations$Backupvaults$List;
      let options = (optionsOrCallback || {}) as MethodOptions;

      if (typeof paramsOrCallback === 'function') {
        callback = paramsOrCallback;
        params = {} as Params$Resource$Projects$Locations$Backupvaults$List;
        options = {};
      }

      if (typeof optionsOrCallback === 'function') {
        callback = optionsOrCallback;
        options = {};
      }

      const rootUrl = options.rootUrl || 'https://backupdr.googleapis.com/';
      const parameters = {
        options: Object.assign(
          {
            url: (rootUrl + '/v1beta/{+parent}/backupVaults').replace(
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
        createAPIRequest<Schema$ListBackupVaultsResponse>(
          parameters,
          callback as BodyResponseCallback<unknown>
        );
      } else {
        return createAPIRequest<Schema$ListBackupVaultsResponse>(parameters);
      }
    }

    /**
     * Updates the settings of a BackupVault.
     * @example
     * ```js
     * // Before running the sample:
     * // - Enable the API at:
     * //   https://console.developers.google.com/apis/api/backupdr.googleapis.com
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
     * const backupdr = google.backupdr('v1beta');
     *
     * async function main() {
     *   const auth = new google.auth.GoogleAuth({
     *     // Scopes can be specified either as an array or as a single, space-delimited string.
     *     scopes: [
     *       'https://www.googleapis.com/auth/cloud-backupdr',
     *       'https://www.googleapis.com/auth/cloud-platform',
     *     ],
     *   });
     *
     *   // Acquire an auth client, and bind it to all future calls
     *   const authClient = await auth.getClient();
     *   google.options({auth: authClient});
     *
     *   // Do the magic
     *   const res = await backupdr.projects.locations.backupVaults.patch({
     *     // Optional. If set to true, will not check plan duration against backup vault enforcement duration.
     *     force: 'placeholder-value',
     *     // Optional. If set to true, we will force update access restriction even if some non compliant data sources are present. The default is 'false'.
     *     forceUpdateAccessRestriction: 'placeholder-value',
     *     // Output only. Identifier. Name of the backup vault to create. It must have the format`"projects/{project\}/locations/{location\}/backupVaults/{backupvault\}"`. `{backupvault\}` cannot be changed after creation. It must be between 3-63 characters long and must be unique within the project and location.
     *     name: 'projects/my-project/locations/my-location/backupVaults/my-backupVault',
     *     // Optional. An optional request ID to identify requests. Specify a unique request ID so that if you must retry your request, the server will know to ignore the request if it has already been completed. The server will guarantee that for at least 60 minutes since the first request. For example, consider a situation where you make an initial request and the request times out. If you make the request again with the same request ID, the server can check if original operation with the same request ID was received, and if so, will ignore the second request. This prevents clients from accidentally creating duplicate commitments. The request ID must be a valid UUID with the exception that zero UUID is not supported (00000000-0000-0000-0000-000000000000).
     *     requestId: 'placeholder-value',
     *     // Required. Field mask is used to specify the fields to be overwritten in the BackupVault resource by the update. The fields specified in the update_mask are relative to the resource, not the full request. A field will be overwritten if it is in the mask. If the user does not provide a mask then the request will fail.
     *     updateMask: 'placeholder-value',
     *     // Optional. Only validate the request, but do not perform mutations. The default is 'false'.
     *     validateOnly: 'placeholder-value',
     *
     *     // Request body metadata
     *     requestBody: {
     *       // request body parameters
     *       // {
     *       //   "accessRestriction": "my_accessRestriction",
     *       //   "annotations": {},
     *       //   "backupCount": "my_backupCount",
     *       //   "backupMinimumEnforcedRetentionDuration": "my_backupMinimumEnforcedRetentionDuration",
     *       //   "backupRetentionInheritance": "my_backupRetentionInheritance",
     *       //   "createTime": "my_createTime",
     *       //   "deletable": false,
     *       //   "description": "my_description",
     *       //   "effectiveTime": "my_effectiveTime",
     *       //   "encryptionConfig": {},
     *       //   "etag": "my_etag",
     *       //   "labels": {},
     *       //   "name": "my_name",
     *       //   "serviceAccount": "my_serviceAccount",
     *       //   "state": "my_state",
     *       //   "totalStoredBytes": "my_totalStoredBytes",
     *       //   "uid": "my_uid",
     *       //   "updateTime": "my_updateTime"
     *       // }
     *     },
     *   });
     *   console.log(res.data);
     *
     *   // Example response
     *   // {
     *   //   "done": false,
     *   //   "error": {},
     *   //   "metadata": {},
     *   //   "name": "my_name",
     *   //   "response": {}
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
      params: Params$Resource$Projects$Locations$Backupvaults$Patch,
      options: StreamMethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Readable>>;
    patch(
      params?: Params$Resource$Projects$Locations$Backupvaults$Patch,
      options?: MethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Schema$Operation>>;
    patch(
      params: Params$Resource$Projects$Locations$Backupvaults$Patch,
      options: StreamMethodOptions | BodyResponseCallback<Readable>,
      callback: BodyResponseCallback<Readable>
    ): void;
    patch(
      params: Params$Resource$Projects$Locations$Backupvaults$Patch,
      options: MethodOptions | BodyResponseCallback<Schema$Operation>,
      callback: BodyResponseCallback<Schema$Operation>
    ): void;
    patch(
      params: Params$Resource$Projects$Locations$Backupvaults$Patch,
      callback: BodyResponseCallback<Schema$Operation>
    ): void;
    patch(callback: BodyResponseCallback<Schema$Operation>): void;
    patch(
      paramsOrCallback?:
        | Params$Resource$Projects$Locations$Backupvaults$Patch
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
        {}) as Params$Resource$Projects$Locations$Backupvaults$Patch;
      let options = (optionsOrCallback || {}) as MethodOptions;

      if (typeof paramsOrCallback === 'function') {
        callback = paramsOrCallback;
        params = {} as Params$Resource$Projects$Locations$Backupvaults$Patch;
        options = {};
      }

      if (typeof optionsOrCallback === 'function') {
        callback = optionsOrCallback;
        options = {};
      }

      const rootUrl = options.rootUrl || 'https://backupdr.googleapis.com/';
      const parameters = {
        options: Object.assign(
          {
            url: (rootUrl + '/v1beta/{+name}').replace(/([^:]\/)\/+/g, '$1'),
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

    /**
     * Returns the caller's permissions on a BackupVault resource. A caller is not required to have Google IAM permission to make this request.
     * @example
     * ```js
     * // Before running the sample:
     * // - Enable the API at:
     * //   https://console.developers.google.com/apis/api/backupdr.googleapis.com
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
     * const backupdr = google.backupdr('v1beta');
     *
     * async function main() {
     *   const auth = new google.auth.GoogleAuth({
     *     // Scopes can be specified either as an array or as a single, space-delimited string.
     *     scopes: [
     *       'https://www.googleapis.com/auth/cloud-backupdr',
     *       'https://www.googleapis.com/auth/cloud-platform',
     *     ],
     *   });
     *
     *   // Acquire an auth client, and bind it to all future calls
     *   const authClient = await auth.getClient();
     *   google.options({auth: authClient});
     *
     *   // Do the magic
     *   const res = await backupdr.projects.locations.backupVaults.testIamPermissions(
     *     {
     *       // REQUIRED: The resource for which the policy detail is being requested. See [Resource names](https://cloud.google.com/apis/design/resource_names) for the appropriate value for this field.
     *       resource:
     *         'projects/my-project/locations/my-location/backupVaults/my-backupVault',
     *
     *       // Request body metadata
     *       requestBody: {
     *         // request body parameters
     *         // {
     *         //   "permissions": []
     *         // }
     *       },
     *     },
     *   );
     *   console.log(res.data);
     *
     *   // Example response
     *   // {
     *   //   "permissions": []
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
    testIamPermissions(
      params: Params$Resource$Projects$Locations$Backupvaults$Testiampermissions,
      options: StreamMethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Readable>>;
    testIamPermissions(
      params?: Params$Resource$Projects$Locations$Backupvaults$Testiampermissions,
      options?: MethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Schema$TestIamPermissionsResponse>>;
    testIamPermissions(
      params: Params$Resource$Projects$Locations$Backupvaults$Testiampermissions,
      options: StreamMethodOptions | BodyResponseCallback<Readable>,
      callback: BodyResponseCallback<Readable>
    ): void;
    testIamPermissions(
      params: Params$Resource$Projects$Locations$Backupvaults$Testiampermissions,
      options:
        MethodOptions | BodyResponseCallback<Schema$TestIamPermissionsResponse>,
      callback: BodyResponseCallback<Schema$TestIamPermissionsResponse>
    ): void;
    testIamPermissions(
      params: Params$Resource$Projects$Locations$Backupvaults$Testiampermissions,
      callback: BodyResponseCallback<Schema$TestIamPermissionsResponse>
    ): void;
    testIamPermissions(
      callback: BodyResponseCallback<Schema$TestIamPermissionsResponse>
    ): void;
    testIamPermissions(
      paramsOrCallback?:
        | Params$Resource$Projects$Locations$Backupvaults$Testiampermissions
        | BodyResponseCallback<Schema$TestIamPermissionsResponse>
        | BodyResponseCallback<Readable>,
      optionsOrCallback?:
        | MethodOptions
        | StreamMethodOptions
        | BodyResponseCallback<Schema$TestIamPermissionsResponse>
        | BodyResponseCallback<Readable>,
      callback?:
        | BodyResponseCallback<Schema$TestIamPermissionsResponse>
        | BodyResponseCallback<Readable>
    ):
      | void
      | Promise<GaxiosResponseWithHTTP2<Schema$TestIamPermissionsResponse>>
      | Promise<GaxiosResponseWithHTTP2<Readable>> {
      let params = (paramsOrCallback ||
        {}) as Params$Resource$Projects$Locations$Backupvaults$Testiampermissions;
      let options = (optionsOrCallback || {}) as MethodOptions;

      if (typeof paramsOrCallback === 'function') {
        callback = paramsOrCallback;
        params =
          {} as Params$Resource$Projects$Locations$Backupvaults$Testiampermissions;
        options = {};
      }

      if (typeof optionsOrCallback === 'function') {
        callback = optionsOrCallback;
        options = {};
      }

      const rootUrl = options.rootUrl || 'https://backupdr.googleapis.com/';
      const parameters = {
        options: Object.assign(
          {
            url: (rootUrl + '/v1beta/{+resource}:testIamPermissions').replace(
              /([^:]\/)\/+/g,
              '$1'
            ),
            method: 'POST',
            apiVersion: '',
          },
          options
        ),
        params,
        requiredParams: ['resource'],
        pathParams: ['resource'],
        context: this.context,
      };
      if (callback) {
        createAPIRequest<Schema$TestIamPermissionsResponse>(
          parameters,
          callback as BodyResponseCallback<unknown>
        );
      } else {
        return createAPIRequest<Schema$TestIamPermissionsResponse>(parameters);
      }
    }
  }

  export interface Params$Resource$Projects$Locations$Backupvaults$Create extends StandardParameters {
    /**
     * Required. ID of the requesting object If auto-generating ID server-side, remove this field and backup_vault_id from the method_signature of Create RPC
     */
    backupVaultId?: string;
    /**
     * Required. Value for parent.
     */
    parent?: string;
    /**
     * Optional. An optional request ID to identify requests. Specify a unique request ID so that if you must retry your request, the server will know to ignore the request if it has already been completed. The server will guarantee that for at least 60 minutes since the first request. For example, consider a situation where you make an initial request and the request times out. If you make the request again with the same request ID, the server can check if original operation with the same request ID was received, and if so, will ignore the second request. This prevents clients from accidentally creating duplicate commitments. The request ID must be a valid UUID with the exception that zero UUID is not supported (00000000-0000-0000-0000-000000000000).
     */
    requestId?: string;
    /**
     * Optional. Only validate the request, but do not perform mutations. The default is 'false'.
     */
    validateOnly?: boolean;

    /**
     * Request body metadata
     */
    requestBody?: Schema$BackupVault;
  }
  export interface Params$Resource$Projects$Locations$Backupvaults$Delete extends StandardParameters {
    /**
     * Optional. If true and the BackupVault is not found, the request will succeed but no action will be taken.
     */
    allowMissing?: boolean;
    /**
     * The current etag of the backup vault. If an etag is provided and does not match the current etag of the connection, deletion will be blocked.
     */
    etag?: string;
    /**
     * Optional. If set to true, any data source from this backup vault will also be deleted.
     */
    force?: boolean;
    /**
     * Optional. If set to true, backupvault deletion will proceed even if there are backup plans referencing the backupvault. The default is 'false'.
     */
    ignoreBackupPlanReferences?: boolean;
    /**
     * Required. Name of the resource.
     */
    name?: string;
    /**
     * Optional. An optional request ID to identify requests. Specify a unique request ID so that if you must retry your request, the server will know to ignore the request if it has already been completed. The server will guarantee that for at least 60 minutes after the first request. For example, consider a situation where you make an initial request and the request times out. If you make the request again with the same request ID, the server can check if original operation with the same request ID was received, and if so, will ignore the second request. This prevents clients from accidentally creating duplicate commitments. The request ID must be a valid UUID with the exception that zero UUID is not supported (00000000-0000-0000-0000-000000000000).
     */
    requestId?: string;
    /**
     * Optional. Only validate the request, but do not perform mutations. The default is 'false'.
     */
    validateOnly?: boolean;
  }
  export interface Params$Resource$Projects$Locations$Backupvaults$Fetchusable extends StandardParameters {
    /**
     * Optional. Filtering results.
     */
    filter?: string;
    /**
     * Optional. Hint for how to order the results.
     */
    orderBy?: string;
    /**
     * Optional. Requested page size. Server may return fewer items than requested. If unspecified, server will pick an appropriate default.
     */
    pageSize?: number;
    /**
     * Optional. A token identifying a page of results the server should return.
     */
    pageToken?: string;
    /**
     * Required. The project and location for which to retrieve backupvault stores information, in the format 'projects/{project_id\}/locations/{location\}'. In Google Cloud Backup and DR, locations map to Google Cloud regions, for example **us-central1**. To retrieve backupvault stores for all locations, use "-" for the '{location\}' value.
     */
    parent?: string;
  }
  export interface Params$Resource$Projects$Locations$Backupvaults$Get extends StandardParameters {
    /**
     * Required. Name of the backupvault store resource name, in the format 'projects/{project_id\}/locations/{location\}/backupVaults/{resource_name\}'
     */
    name?: string;
    /**
     * Optional. Reserved for future use to provide a BASIC & FULL view of Backup Vault
     */
    view?: string;
  }
  export interface Params$Resource$Projects$Locations$Backupvaults$List extends StandardParameters {
    /**
     * Optional. Filtering results.
     */
    filter?: string;
    /**
     * Optional. Hint for how to order the results.
     */
    orderBy?: string;
    /**
     * Optional. Requested page size. Server may return fewer items than requested. If unspecified, server will pick an appropriate default.
     */
    pageSize?: number;
    /**
     * Optional. A token identifying a page of results the server should return.
     */
    pageToken?: string;
    /**
     * Required. The project and location for which to retrieve backupvault stores information, in the format 'projects/{project_id\}/locations/{location\}'. In Google Cloud Backup and DR, locations map to Google Cloud regions, for example **us-central1**. To retrieve backupvault stores for all locations, use "-" for the '{location\}' value.
     */
    parent?: string;
    /**
     * Optional. Reserved for future use to provide a BASIC & FULL view of Backup Vault.
     */
    view?: string;
  }
  export interface Params$Resource$Projects$Locations$Backupvaults$Patch extends StandardParameters {
    /**
     * Optional. If set to true, will not check plan duration against backup vault enforcement duration.
     */
    force?: boolean;
    /**
     * Optional. If set to true, we will force update access restriction even if some non compliant data sources are present. The default is 'false'.
     */
    forceUpdateAccessRestriction?: boolean;
    /**
     * Output only. Identifier. Name of the backup vault to create. It must have the format`"projects/{project\}/locations/{location\}/backupVaults/{backupvault\}"`. `{backupvault\}` cannot be changed after creation. It must be between 3-63 characters long and must be unique within the project and location.
     */
    name?: string;
    /**
     * Optional. An optional request ID to identify requests. Specify a unique request ID so that if you must retry your request, the server will know to ignore the request if it has already been completed. The server will guarantee that for at least 60 minutes since the first request. For example, consider a situation where you make an initial request and the request times out. If you make the request again with the same request ID, the server can check if original operation with the same request ID was received, and if so, will ignore the second request. This prevents clients from accidentally creating duplicate commitments. The request ID must be a valid UUID with the exception that zero UUID is not supported (00000000-0000-0000-0000-000000000000).
     */
    requestId?: string;
    /**
     * Required. Field mask is used to specify the fields to be overwritten in the BackupVault resource by the update. The fields specified in the update_mask are relative to the resource, not the full request. A field will be overwritten if it is in the mask. If the user does not provide a mask then the request will fail.
     */
    updateMask?: string;
    /**
     * Optional. Only validate the request, but do not perform mutations. The default is 'false'.
     */
    validateOnly?: boolean;

    /**
     * Request body metadata
     */
    requestBody?: Schema$BackupVault;
  }
  export interface Params$Resource$Projects$Locations$Backupvaults$Testiampermissions extends StandardParameters {
    /**
     * REQUIRED: The resource for which the policy detail is being requested. See [Resource names](https://cloud.google.com/apis/design/resource_names) for the appropriate value for this field.
     */
    resource?: string;

    /**
     * Request body metadata
     */
    requestBody?: Schema$TestIamPermissionsRequest;
  }

  export class Resource$Projects$Locations$Backupvaults$Datasources {
    context: APIRequestContext;
    backups: Resource$Projects$Locations$Backupvaults$Datasources$Backups;
    constructor(context: APIRequestContext) {
      this.context = context;
      this.backups =
        new Resource$Projects$Locations$Backupvaults$Datasources$Backups(
          this.context
        );
    }

    /**
     * Internal only. Abandons a backup.
     * @example
     * ```js
     * // Before running the sample:
     * // - Enable the API at:
     * //   https://console.developers.google.com/apis/api/backupdr.googleapis.com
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
     * const backupdr = google.backupdr('v1beta');
     *
     * async function main() {
     *   const auth = new google.auth.GoogleAuth({
     *     // Scopes can be specified either as an array or as a single, space-delimited string.
     *     scopes: [
     *       'https://www.googleapis.com/auth/cloud-backupdr',
     *       'https://www.googleapis.com/auth/cloud-platform',
     *     ],
     *   });
     *
     *   // Acquire an auth client, and bind it to all future calls
     *   const authClient = await auth.getClient();
     *   google.options({auth: authClient});
     *
     *   // Do the magic
     *   const res =
     *     await backupdr.projects.locations.backupVaults.dataSources.abandonBackup({
     *       // Required. The resource name of the instance, in the format 'projects/x/locations/x/backupVaults/x/dataSources/'.
     *       dataSource:
     *         'projects/my-project/locations/my-location/backupVaults/my-backupVault/dataSources/my-dataSource',
     *
     *       // Request body metadata
     *       requestBody: {
     *         // request body parameters
     *         // {
     *         //   "requestId": "my_requestId"
     *         // }
     *       },
     *     });
     *   console.log(res.data);
     *
     *   // Example response
     *   // {
     *   //   "done": false,
     *   //   "error": {},
     *   //   "metadata": {},
     *   //   "name": "my_name",
     *   //   "response": {}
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
    abandonBackup(
      params: Params$Resource$Projects$Locations$Backupvaults$Datasources$Abandonbackup,
      options: StreamMethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Readable>>;
    abandonBackup(
      params?: Params$Resource$Projects$Locations$Backupvaults$Datasources$Abandonbackup,
      options?: MethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Schema$Operation>>;
    abandonBackup(
      params: Params$Resource$Projects$Locations$Backupvaults$Datasources$Abandonbackup,
      options: StreamMethodOptions | BodyResponseCallback<Readable>,
      callback: BodyResponseCallback<Readable>
    ): void;
    abandonBackup(
      params: Params$Resource$Projects$Locations$Backupvaults$Datasources$Abandonbackup,
      options: MethodOptions | BodyResponseCallback<Schema$Operation>,
      callback: BodyResponseCallback<Schema$Operation>
    ): void;
    abandonBackup(
      params: Params$Resource$Projects$Locations$Backupvaults$Datasources$Abandonbackup,
      callback: BodyResponseCallback<Schema$Operation>
    ): void;
    abandonBackup(callback: BodyResponseCallback<Schema$Operation>): void;
    abandonBackup(
      paramsOrCallback?:
        | Params$Resource$Projects$Locations$Backupvaults$Datasources$Abandonbackup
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
        {}) as Params$Resource$Projects$Locations$Backupvaults$Datasources$Abandonbackup;
      let options = (optionsOrCallback || {}) as MethodOptions;

      if (typeof paramsOrCallback === 'function') {
        callback = paramsOrCallback;
        params =
          {} as Params$Resource$Projects$Locations$Backupvaults$Datasources$Abandonbackup;
        options = {};
      }

      if (typeof optionsOrCallback === 'function') {
        callback = optionsOrCallback;
        options = {};
      }

      const rootUrl = options.rootUrl || 'https://backupdr.googleapis.com/';
      const parameters = {
        options: Object.assign(
          {
            url: (rootUrl + '/v1beta/{+dataSource}:abandonBackup').replace(
              /([^:]\/)\/+/g,
              '$1'
            ),
            method: 'POST',
            apiVersion: '',
          },
          options
        ),
        params,
        requiredParams: ['dataSource'],
        pathParams: ['dataSource'],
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
     * Internal only. Fetch access token for a given data source.
     * @example
     * ```js
     * // Before running the sample:
     * // - Enable the API at:
     * //   https://console.developers.google.com/apis/api/backupdr.googleapis.com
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
     * const backupdr = google.backupdr('v1beta');
     *
     * async function main() {
     *   const auth = new google.auth.GoogleAuth({
     *     // Scopes can be specified either as an array or as a single, space-delimited string.
     *     scopes: [
     *       'https://www.googleapis.com/auth/cloud-backupdr',
     *       'https://www.googleapis.com/auth/cloud-platform',
     *     ],
     *   });
     *
     *   // Acquire an auth client, and bind it to all future calls
     *   const authClient = await auth.getClient();
     *   google.options({auth: authClient});
     *
     *   // Do the magic
     *   const res =
     *     await backupdr.projects.locations.backupVaults.dataSources.fetchAccessToken(
     *       {
     *         // Required. The resource name for the location for which static IPs should be returned. Must be in the format 'projects/x/locations/x/backupVaults/x/dataSources'.
     *         name: 'projects/my-project/locations/my-location/backupVaults/my-backupVault/dataSources/my-dataSource',
     *
     *         // Request body metadata
     *         requestBody: {
     *           // request body parameters
     *           // {
     *           //   "generationId": 0
     *           // }
     *         },
     *       },
     *     );
     *   console.log(res.data);
     *
     *   // Example response
     *   // {
     *   //   "expireTime": "my_expireTime",
     *   //   "readLocation": "my_readLocation",
     *   //   "token": "my_token",
     *   //   "writeLocation": "my_writeLocation"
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
    fetchAccessToken(
      params: Params$Resource$Projects$Locations$Backupvaults$Datasources$Fetchaccesstoken,
      options: StreamMethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Readable>>;
    fetchAccessToken(
      params?: Params$Resource$Projects$Locations$Backupvaults$Datasources$Fetchaccesstoken,
      options?: MethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Schema$FetchAccessTokenResponse>>;
    fetchAccessToken(
      params: Params$Resource$Projects$Locations$Backupvaults$Datasources$Fetchaccesstoken,
      options: StreamMethodOptions | BodyResponseCallback<Readable>,
      callback: BodyResponseCallback<Readable>
    ): void;
    fetchAccessToken(
      params: Params$Resource$Projects$Locations$Backupvaults$Datasources$Fetchaccesstoken,
      options:
        MethodOptions | BodyResponseCallback<Schema$FetchAccessTokenResponse>,
      callback: BodyResponseCallback<Schema$FetchAccessTokenResponse>
    ): void;
    fetchAccessToken(
      params: Params$Resource$Projects$Locations$Backupvaults$Datasources$Fetchaccesstoken,
      callback: BodyResponseCallback<Schema$FetchAccessTokenResponse>
    ): void;
    fetchAccessToken(
      callback: BodyResponseCallback<Schema$FetchAccessTokenResponse>
    ): void;
    fetchAccessToken(
      paramsOrCallback?:
        | Params$Resource$Projects$Locations$Backupvaults$Datasources$Fetchaccesstoken
        | BodyResponseCallback<Schema$FetchAccessTokenResponse>
        | BodyResponseCallback<Readable>,
      optionsOrCallback?:
        | MethodOptions
        | StreamMethodOptions
        | BodyResponseCallback<Schema$FetchAccessTokenResponse>
        | BodyResponseCallback<Readable>,
      callback?:
        | BodyResponseCallback<Schema$FetchAccessTokenResponse>
        | BodyResponseCallback<Readable>
    ):
      | void
      | Promise<GaxiosResponseWithHTTP2<Schema$FetchAccessTokenResponse>>
      | Promise<GaxiosResponseWithHTTP2<Readable>> {
      let params = (paramsOrCallback ||
        {}) as Params$Resource$Projects$Locations$Backupvaults$Datasources$Fetchaccesstoken;
      let options = (optionsOrCallback || {}) as MethodOptions;

      if (typeof paramsOrCallback === 'function') {
        callback = paramsOrCallback;
        params =
          {} as Params$Resource$Projects$Locations$Backupvaults$Datasources$Fetchaccesstoken;
        options = {};
      }

      if (typeof optionsOrCallback === 'function') {
        callback = optionsOrCallback;
        options = {};
      }

      const rootUrl = options.rootUrl || 'https://backupdr.googleapis.com/';
      const parameters = {
        options: Object.assign(
          {
            url: (rootUrl + '/v1beta/{+name}:fetchAccessToken').replace(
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
        createAPIRequest<Schema$FetchAccessTokenResponse>(
          parameters,
          callback as BodyResponseCallback<unknown>
        );
      } else {
        return createAPIRequest<Schema$FetchAccessTokenResponse>(parameters);
      }
    }

    /**
     * Internal only. Finalize a backup that was started by a call to InitiateBackup.
     * @example
     * ```js
     * // Before running the sample:
     * // - Enable the API at:
     * //   https://console.developers.google.com/apis/api/backupdr.googleapis.com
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
     * const backupdr = google.backupdr('v1beta');
     *
     * async function main() {
     *   const auth = new google.auth.GoogleAuth({
     *     // Scopes can be specified either as an array or as a single, space-delimited string.
     *     scopes: [
     *       'https://www.googleapis.com/auth/cloud-backupdr',
     *       'https://www.googleapis.com/auth/cloud-platform',
     *     ],
     *   });
     *
     *   // Acquire an auth client, and bind it to all future calls
     *   const authClient = await auth.getClient();
     *   google.options({auth: authClient});
     *
     *   // Do the magic
     *   const res =
     *     await backupdr.projects.locations.backupVaults.dataSources.finalizeBackup({
     *       // Required. The resource name of the instance, in the format 'projects/x/locations/x/backupVaults/x/dataSources/'.
     *       dataSource:
     *         'projects/my-project/locations/my-location/backupVaults/my-backupVault/dataSources/my-dataSource',
     *
     *       // Request body metadata
     *       requestBody: {
     *         // request body parameters
     *         // {
     *         //   "backupId": "my_backupId",
     *         //   "consistencyTime": "my_consistencyTime",
     *         //   "description": "my_description",
     *         //   "recoveryRangeEndTime": "my_recoveryRangeEndTime",
     *         //   "recoveryRangeStartTime": "my_recoveryRangeStartTime",
     *         //   "requestId": "my_requestId",
     *         //   "retentionDuration": "my_retentionDuration"
     *         // }
     *       },
     *     });
     *   console.log(res.data);
     *
     *   // Example response
     *   // {
     *   //   "done": false,
     *   //   "error": {},
     *   //   "metadata": {},
     *   //   "name": "my_name",
     *   //   "response": {}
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
    finalizeBackup(
      params: Params$Resource$Projects$Locations$Backupvaults$Datasources$Finalizebackup,
      options: StreamMethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Readable>>;
    finalizeBackup(
      params?: Params$Resource$Projects$Locations$Backupvaults$Datasources$Finalizebackup,
      options?: MethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Schema$Operation>>;
    finalizeBackup(
      params: Params$Resource$Projects$Locations$Backupvaults$Datasources$Finalizebackup,
      options: StreamMethodOptions | BodyResponseCallback<Readable>,
      callback: BodyResponseCallback<Readable>
    ): void;
    finalizeBackup(
      params: Params$Resource$Projects$Locations$Backupvaults$Datasources$Finalizebackup,
      options: MethodOptions | BodyResponseCallback<Schema$Operation>,
      callback: BodyResponseCallback<Schema$Operation>
    ): void;
    finalizeBackup(
      params: Params$Resource$Projects$Locations$Backupvaults$Datasources$Finalizebackup,
      callback: BodyResponseCallback<Schema$Operation>
    ): void;
    finalizeBackup(callback: BodyResponseCallback<Schema$Operation>): void;
    finalizeBackup(
      paramsOrCallback?:
        | Params$Resource$Projects$Locations$Backupvaults$Datasources$Finalizebackup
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
        {}) as Params$Resource$Projects$Locations$Backupvaults$Datasources$Finalizebackup;
      let options = (optionsOrCallback || {}) as MethodOptions;

      if (typeof paramsOrCallback === 'function') {
        callback = paramsOrCallback;
        params =
          {} as Params$Resource$Projects$Locations$Backupvaults$Datasources$Finalizebackup;
        options = {};
      }

      if (typeof optionsOrCallback === 'function') {
        callback = optionsOrCallback;
        options = {};
      }

      const rootUrl = options.rootUrl || 'https://backupdr.googleapis.com/';
      const parameters = {
        options: Object.assign(
          {
            url: (rootUrl + '/v1beta/{+dataSource}:finalizeBackup').replace(
              /([^:]\/)\/+/g,
              '$1'
            ),
            method: 'POST',
            apiVersion: '',
          },
          options
        ),
        params,
        requiredParams: ['dataSource'],
        pathParams: ['dataSource'],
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
     * Gets details of a DataSource.
     * @example
     * ```js
     * // Before running the sample:
     * // - Enable the API at:
     * //   https://console.developers.google.com/apis/api/backupdr.googleapis.com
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
     * const backupdr = google.backupdr('v1beta');
     *
     * async function main() {
     *   const auth = new google.auth.GoogleAuth({
     *     // Scopes can be specified either as an array or as a single, space-delimited string.
     *     scopes: [
     *       'https://www.googleapis.com/auth/cloud-backupdr',
     *       'https://www.googleapis.com/auth/cloud-platform',
     *     ],
     *   });
     *
     *   // Acquire an auth client, and bind it to all future calls
     *   const authClient = await auth.getClient();
     *   google.options({auth: authClient});
     *
     *   // Do the magic
     *   const res = await backupdr.projects.locations.backupVaults.dataSources.get({
     *     // Required. Name of the data source resource name, in the format 'projects/{project_id\}/locations/{location\}/backupVaults/{resource_name\}/dataSource/{resource_name\}'
     *     name: 'projects/my-project/locations/my-location/backupVaults/my-backupVault/dataSources/my-dataSource',
     *   });
     *   console.log(res.data);
     *
     *   // Example response
     *   // {
     *   //   "backupBlockedByVaultAccessRestriction": false,
     *   //   "backupConfigInfo": {},
     *   //   "backupCount": "my_backupCount",
     *   //   "configState": "my_configState",
     *   //   "createTime": "my_createTime",
     *   //   "dataSourceBackupApplianceApplication": {},
     *   //   "dataSourceGcpResource": {},
     *   //   "etag": "my_etag",
     *   //   "labels": {},
     *   //   "name": "my_name",
     *   //   "state": "my_state",
     *   //   "totalStoredBytes": "my_totalStoredBytes",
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
      params: Params$Resource$Projects$Locations$Backupvaults$Datasources$Get,
      options: StreamMethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Readable>>;
    get(
      params?: Params$Resource$Projects$Locations$Backupvaults$Datasources$Get,
      options?: MethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Schema$DataSource>>;
    get(
      params: Params$Resource$Projects$Locations$Backupvaults$Datasources$Get,
      options: StreamMethodOptions | BodyResponseCallback<Readable>,
      callback: BodyResponseCallback<Readable>
    ): void;
    get(
      params: Params$Resource$Projects$Locations$Backupvaults$Datasources$Get,
      options: MethodOptions | BodyResponseCallback<Schema$DataSource>,
      callback: BodyResponseCallback<Schema$DataSource>
    ): void;
    get(
      params: Params$Resource$Projects$Locations$Backupvaults$Datasources$Get,
      callback: BodyResponseCallback<Schema$DataSource>
    ): void;
    get(callback: BodyResponseCallback<Schema$DataSource>): void;
    get(
      paramsOrCallback?:
        | Params$Resource$Projects$Locations$Backupvaults$Datasources$Get
        | BodyResponseCallback<Schema$DataSource>
        | BodyResponseCallback<Readable>,
      optionsOrCallback?:
        | MethodOptions
        | StreamMethodOptions
        | BodyResponseCallback<Schema$DataSource>
        | BodyResponseCallback<Readable>,
      callback?:
        BodyResponseCallback<Schema$DataSource> | BodyResponseCallback<Readable>
    ):
      | void
      | Promise<GaxiosResponseWithHTTP2<Schema$DataSource>>
      | Promise<GaxiosResponseWithHTTP2<Readable>> {
      let params = (paramsOrCallback ||
        {}) as Params$Resource$Projects$Locations$Backupvaults$Datasources$Get;
      let options = (optionsOrCallback || {}) as MethodOptions;

      if (typeof paramsOrCallback === 'function') {
        callback = paramsOrCallback;
        params =
          {} as Params$Resource$Projects$Locations$Backupvaults$Datasources$Get;
        options = {};
      }

      if (typeof optionsOrCallback === 'function') {
        callback = optionsOrCallback;
        options = {};
      }

      const rootUrl = options.rootUrl || 'https://backupdr.googleapis.com/';
      const parameters = {
        options: Object.assign(
          {
            url: (rootUrl + '/v1beta/{+name}').replace(/([^:]\/)\/+/g, '$1'),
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
        createAPIRequest<Schema$DataSource>(
          parameters,
          callback as BodyResponseCallback<unknown>
        );
      } else {
        return createAPIRequest<Schema$DataSource>(parameters);
      }
    }

    /**
     * Internal only. Initiates a backup.
     * @example
     * ```js
     * // Before running the sample:
     * // - Enable the API at:
     * //   https://console.developers.google.com/apis/api/backupdr.googleapis.com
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
     * const backupdr = google.backupdr('v1beta');
     *
     * async function main() {
     *   const auth = new google.auth.GoogleAuth({
     *     // Scopes can be specified either as an array or as a single, space-delimited string.
     *     scopes: [
     *       'https://www.googleapis.com/auth/cloud-backupdr',
     *       'https://www.googleapis.com/auth/cloud-platform',
     *     ],
     *   });
     *
     *   // Acquire an auth client, and bind it to all future calls
     *   const authClient = await auth.getClient();
     *   google.options({auth: authClient});
     *
     *   // Do the magic
     *   const res =
     *     await backupdr.projects.locations.backupVaults.dataSources.initiateBackup({
     *       // Required. The resource name of the instance, in the format 'projects/x/locations/x/backupVaults/x/dataSources/'.
     *       dataSource:
     *         'projects/my-project/locations/my-location/backupVaults/my-backupVault/dataSources/my-dataSource',
     *
     *       // Request body metadata
     *       requestBody: {
     *         // request body parameters
     *         // {
     *         //   "backupId": "my_backupId",
     *         //   "requestId": "my_requestId"
     *         // }
     *       },
     *     });
     *   console.log(res.data);
     *
     *   // Example response
     *   // {
     *   //   "backup": "my_backup",
     *   //   "baseBackupGenerationId": 0,
     *   //   "newBackupGenerationId": 0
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
    initiateBackup(
      params: Params$Resource$Projects$Locations$Backupvaults$Datasources$Initiatebackup,
      options: StreamMethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Readable>>;
    initiateBackup(
      params?: Params$Resource$Projects$Locations$Backupvaults$Datasources$Initiatebackup,
      options?: MethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Schema$InitiateBackupResponse>>;
    initiateBackup(
      params: Params$Resource$Projects$Locations$Backupvaults$Datasources$Initiatebackup,
      options: StreamMethodOptions | BodyResponseCallback<Readable>,
      callback: BodyResponseCallback<Readable>
    ): void;
    initiateBackup(
      params: Params$Resource$Projects$Locations$Backupvaults$Datasources$Initiatebackup,
      options:
        MethodOptions | BodyResponseCallback<Schema$InitiateBackupResponse>,
      callback: BodyResponseCallback<Schema$InitiateBackupResponse>
    ): void;
    initiateBackup(
      params: Params$Resource$Projects$Locations$Backupvaults$Datasources$Initiatebackup,
      callback: BodyResponseCallback<Schema$InitiateBackupResponse>
    ): void;
    initiateBackup(
      callback: BodyResponseCallback<Schema$InitiateBackupResponse>
    ): void;
    initiateBackup(
      paramsOrCallback?:
        | Params$Resource$Projects$Locations$Backupvaults$Datasources$Initiatebackup
        | BodyResponseCallback<Schema$InitiateBackupResponse>
        | BodyResponseCallback<Readable>,
      optionsOrCallback?:
        | MethodOptions
        | StreamMethodOptions
        | BodyResponseCallback<Schema$InitiateBackupResponse>
        | BodyResponseCallback<Readable>,
      callback?:
        | BodyResponseCallback<Schema$InitiateBackupResponse>
        | BodyResponseCallback<Readable>
    ):
      | void
      | Promise<GaxiosResponseWithHTTP2<Schema$InitiateBackupResponse>>
      | Promise<GaxiosResponseWithHTTP2<Readable>> {
      let params = (paramsOrCallback ||
        {}) as Params$Resource$Projects$Locations$Backupvaults$Datasources$Initiatebackup;
      let options = (optionsOrCallback || {}) as MethodOptions;

      if (typeof paramsOrCallback === 'function') {
        callback = paramsOrCallback;
        params =
          {} as Params$Resource$Projects$Locations$Backupvaults$Datasources$Initiatebackup;
        options = {};
      }

      if (typeof optionsOrCallback === 'function') {
        callback = optionsOrCallback;
        options = {};
      }

      const rootUrl = options.rootUrl || 'https://backupdr.googleapis.com/';
      const parameters = {
        options: Object.assign(
          {
            url: (rootUrl + '/v1beta/{+dataSource}:initiateBackup').replace(
              /([^:]\/)\/+/g,
              '$1'
            ),
            method: 'POST',
            apiVersion: '',
          },
          options
        ),
        params,
        requiredParams: ['dataSource'],
        pathParams: ['dataSource'],
        context: this.context,
      };
      if (callback) {
        createAPIRequest<Schema$InitiateBackupResponse>(
          parameters,
          callback as BodyResponseCallback<unknown>
        );
      } else {
        return createAPIRequest<Schema$InitiateBackupResponse>(parameters);
      }
    }

    /**
     * Lists DataSources in a given project and location.
     * @example
     * ```js
     * // Before running the sample:
     * // - Enable the API at:
     * //   https://console.developers.google.com/apis/api/backupdr.googleapis.com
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
     * const backupdr = google.backupdr('v1beta');
     *
     * async function main() {
     *   const auth = new google.auth.GoogleAuth({
     *     // Scopes can be specified either as an array or as a single, space-delimited string.
     *     scopes: [
     *       'https://www.googleapis.com/auth/cloud-backupdr',
     *       'https://www.googleapis.com/auth/cloud-platform',
     *     ],
     *   });
     *
     *   // Acquire an auth client, and bind it to all future calls
     *   const authClient = await auth.getClient();
     *   google.options({auth: authClient});
     *
     *   // Do the magic
     *   const res = await backupdr.projects.locations.backupVaults.dataSources.list({
     *     // Optional. Filtering results.
     *     filter: 'placeholder-value',
     *     // Optional. Hint for how to order the results.
     *     orderBy: 'placeholder-value',
     *     // Optional. Requested page size. Server may return fewer items than requested. If unspecified, server will pick an appropriate default.
     *     pageSize: 'placeholder-value',
     *     // Optional. A token identifying a page of results the server should return.
     *     pageToken: 'placeholder-value',
     *     // Required. The project and location for which to retrieve data sources information, in the format 'projects/{project_id\}/locations/{location\}'. In Google Cloud Backup and DR, locations map to Google Cloud regions, for example **us-central1**. To retrieve data sources for all locations, use "-" for the '{location\}' value.
     *     parent:
     *       'projects/my-project/locations/my-location/backupVaults/my-backupVault',
     *   });
     *   console.log(res.data);
     *
     *   // Example response
     *   // {
     *   //   "dataSources": [],
     *   //   "nextPageToken": "my_nextPageToken",
     *   //   "unreachable": []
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
      params: Params$Resource$Projects$Locations$Backupvaults$Datasources$List,
      options: StreamMethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Readable>>;
    list(
      params?: Params$Resource$Projects$Locations$Backupvaults$Datasources$List,
      options?: MethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Schema$ListDataSourcesResponse>>;
    list(
      params: Params$Resource$Projects$Locations$Backupvaults$Datasources$List,
      options: StreamMethodOptions | BodyResponseCallback<Readable>,
      callback: BodyResponseCallback<Readable>
    ): void;
    list(
      params: Params$Resource$Projects$Locations$Backupvaults$Datasources$List,
      options:
        MethodOptions | BodyResponseCallback<Schema$ListDataSourcesResponse>,
      callback: BodyResponseCallback<Schema$ListDataSourcesResponse>
    ): void;
    list(
      params: Params$Resource$Projects$Locations$Backupvaults$Datasources$List,
      callback: BodyResponseCallback<Schema$ListDataSourcesResponse>
    ): void;
    list(callback: BodyResponseCallback<Schema$ListDataSourcesResponse>): void;
    list(
      paramsOrCallback?:
        | Params$Resource$Projects$Locations$Backupvaults$Datasources$List
        | BodyResponseCallback<Schema$ListDataSourcesResponse>
        | BodyResponseCallback<Readable>,
      optionsOrCallback?:
        | MethodOptions
        | StreamMethodOptions
        | BodyResponseCallback<Schema$ListDataSourcesResponse>
        | BodyResponseCallback<Readable>,
      callback?:
        | BodyResponseCallback<Schema$ListDataSourcesResponse>
        | BodyResponseCallback<Readable>
    ):
      | void
      | Promise<GaxiosResponseWithHTTP2<Schema$ListDataSourcesResponse>>
      | Promise<GaxiosResponseWithHTTP2<Readable>> {
      let params = (paramsOrCallback ||
        {}) as Params$Resource$Projects$Locations$Backupvaults$Datasources$List;
      let options = (optionsOrCallback || {}) as MethodOptions;

      if (typeof paramsOrCallback === 'function') {
        callback = paramsOrCallback;
        params =
          {} as Params$Resource$Projects$Locations$Backupvaults$Datasources$List;
        options = {};
      }

      if (typeof optionsOrCallback === 'function') {
        callback = optionsOrCallback;
        options = {};
      }

      const rootUrl = options.rootUrl || 'https://backupdr.googleapis.com/';
      const parameters = {
        options: Object.assign(
          {
            url: (rootUrl + '/v1beta/{+parent}/dataSources').replace(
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
        createAPIRequest<Schema$ListDataSourcesResponse>(
          parameters,
          callback as BodyResponseCallback<unknown>
        );
      } else {
        return createAPIRequest<Schema$ListDataSourcesResponse>(parameters);
      }
    }

    /**
     * Updates the settings of a DataSource.
     * @example
     * ```js
     * // Before running the sample:
     * // - Enable the API at:
     * //   https://console.developers.google.com/apis/api/backupdr.googleapis.com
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
     * const backupdr = google.backupdr('v1beta');
     *
     * async function main() {
     *   const auth = new google.auth.GoogleAuth({
     *     // Scopes can be specified either as an array or as a single, space-delimited string.
     *     scopes: [
     *       'https://www.googleapis.com/auth/cloud-backupdr',
     *       'https://www.googleapis.com/auth/cloud-platform',
     *     ],
     *   });
     *
     *   // Acquire an auth client, and bind it to all future calls
     *   const authClient = await auth.getClient();
     *   google.options({auth: authClient});
     *
     *   // Do the magic
     *   const res = await backupdr.projects.locations.backupVaults.dataSources.patch({
     *     // Optional. Enable upsert.
     *     allowMissing: 'placeholder-value',
     *     // Output only. Identifier. Name of the datasource to create. It must have the format`"projects/{project\}/locations/{location\}/backupVaults/{backupvault\}/dataSources/{datasource\}"`. `{datasource\}` cannot be changed after creation. It must be between 3-63 characters long and must be unique within the backup vault.
     *     name: 'projects/my-project/locations/my-location/backupVaults/my-backupVault/dataSources/my-dataSource',
     *     // Optional. An optional request ID to identify requests. Specify a unique request ID so that if you must retry your request, the server will know to ignore the request if it has already been completed. The server will guarantee that for at least 60 minutes since the first request. For example, consider a situation where you make an initial request and the request times out. If you make the request again with the same request ID, the server can check if original operation with the same request ID was received, and if so, will ignore the second request. This prevents clients from accidentally creating duplicate commitments. The request ID must be a valid UUID with the exception that zero UUID is not supported (00000000-0000-0000-0000-000000000000).
     *     requestId: 'placeholder-value',
     *     // Required. Field mask is used to specify the fields to be overwritten in the DataSource resource by the update. The fields specified in the update_mask are relative to the resource, not the full request. A field will be overwritten if it is in the mask. If the user does not provide a mask then the request will fail.
     *     updateMask: 'placeholder-value',
     *
     *     // Request body metadata
     *     requestBody: {
     *       // request body parameters
     *       // {
     *       //   "backupBlockedByVaultAccessRestriction": false,
     *       //   "backupConfigInfo": {},
     *       //   "backupCount": "my_backupCount",
     *       //   "configState": "my_configState",
     *       //   "createTime": "my_createTime",
     *       //   "dataSourceBackupApplianceApplication": {},
     *       //   "dataSourceGcpResource": {},
     *       //   "etag": "my_etag",
     *       //   "labels": {},
     *       //   "name": "my_name",
     *       //   "state": "my_state",
     *       //   "totalStoredBytes": "my_totalStoredBytes",
     *       //   "updateTime": "my_updateTime"
     *       // }
     *     },
     *   });
     *   console.log(res.data);
     *
     *   // Example response
     *   // {
     *   //   "done": false,
     *   //   "error": {},
     *   //   "metadata": {},
     *   //   "name": "my_name",
     *   //   "response": {}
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
      params: Params$Resource$Projects$Locations$Backupvaults$Datasources$Patch,
      options: StreamMethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Readable>>;
    patch(
      params?: Params$Resource$Projects$Locations$Backupvaults$Datasources$Patch,
      options?: MethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Schema$Operation>>;
    patch(
      params: Params$Resource$Projects$Locations$Backupvaults$Datasources$Patch,
      options: StreamMethodOptions | BodyResponseCallback<Readable>,
      callback: BodyResponseCallback<Readable>
    ): void;
    patch(
      params: Params$Resource$Projects$Locations$Backupvaults$Datasources$Patch,
      options: MethodOptions | BodyResponseCallback<Schema$Operation>,
      callback: BodyResponseCallback<Schema$Operation>
    ): void;
    patch(
      params: Params$Resource$Projects$Locations$Backupvaults$Datasources$Patch,
      callback: BodyResponseCallback<Schema$Operation>
    ): void;
    patch(callback: BodyResponseCallback<Schema$Operation>): void;
    patch(
      paramsOrCallback?:
        | Params$Resource$Projects$Locations$Backupvaults$Datasources$Patch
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
        {}) as Params$Resource$Projects$Locations$Backupvaults$Datasources$Patch;
      let options = (optionsOrCallback || {}) as MethodOptions;

      if (typeof paramsOrCallback === 'function') {
        callback = paramsOrCallback;
        params =
          {} as Params$Resource$Projects$Locations$Backupvaults$Datasources$Patch;
        options = {};
      }

      if (typeof optionsOrCallback === 'function') {
        callback = optionsOrCallback;
        options = {};
      }

      const rootUrl = options.rootUrl || 'https://backupdr.googleapis.com/';
      const parameters = {
        options: Object.assign(
          {
            url: (rootUrl + '/v1beta/{+name}').replace(/([^:]\/)\/+/g, '$1'),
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

    /**
     * Deletes a DataSource. This is a custom method instead of a standard delete method because external clients will not delete DataSources except for BackupDR backup appliances.
     * @example
     * ```js
     * // Before running the sample:
     * // - Enable the API at:
     * //   https://console.developers.google.com/apis/api/backupdr.googleapis.com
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
     * const backupdr = google.backupdr('v1beta');
     *
     * async function main() {
     *   const auth = new google.auth.GoogleAuth({
     *     // Scopes can be specified either as an array or as a single, space-delimited string.
     *     scopes: [
     *       'https://www.googleapis.com/auth/cloud-backupdr',
     *       'https://www.googleapis.com/auth/cloud-platform',
     *     ],
     *   });
     *
     *   // Acquire an auth client, and bind it to all future calls
     *   const authClient = await auth.getClient();
     *   google.options({auth: authClient});
     *
     *   // Do the magic
     *   const res = await backupdr.projects.locations.backupVaults.dataSources.remove(
     *     {
     *       // Required. Name of the resource.
     *       name: 'projects/my-project/locations/my-location/backupVaults/my-backupVault/dataSources/my-dataSource',
     *
     *       // Request body metadata
     *       requestBody: {
     *         // request body parameters
     *         // {
     *         //   "requestId": "my_requestId"
     *         // }
     *       },
     *     },
     *   );
     *   console.log(res.data);
     *
     *   // Example response
     *   // {
     *   //   "done": false,
     *   //   "error": {},
     *   //   "metadata": {},
     *   //   "name": "my_name",
     *   //   "response": {}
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
    remove(
      params: Params$Resource$Projects$Locations$Backupvaults$Datasources$Remove,
      options: StreamMethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Readable>>;
    remove(
      params?: Params$Resource$Projects$Locations$Backupvaults$Datasources$Remove,
      options?: MethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Schema$Operation>>;
    remove(
      params: Params$Resource$Projects$Locations$Backupvaults$Datasources$Remove,
      options: StreamMethodOptions | BodyResponseCallback<Readable>,
      callback: BodyResponseCallback<Readable>
    ): void;
    remove(
      params: Params$Resource$Projects$Locations$Backupvaults$Datasources$Remove,
      options: MethodOptions | BodyResponseCallback<Schema$Operation>,
      callback: BodyResponseCallback<Schema$Operation>
    ): void;
    remove(
      params: Params$Resource$Projects$Locations$Backupvaults$Datasources$Remove,
      callback: BodyResponseCallback<Schema$Operation>
    ): void;
    remove(callback: BodyResponseCallback<Schema$Operation>): void;
    remove(
      paramsOrCallback?:
        | Params$Resource$Projects$Locations$Backupvaults$Datasources$Remove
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
        {}) as Params$Resource$Projects$Locations$Backupvaults$Datasources$Remove;
      let options = (optionsOrCallback || {}) as MethodOptions;

      if (typeof paramsOrCallback === 'function') {
        callback = paramsOrCallback;
        params =
          {} as Params$Resource$Projects$Locations$Backupvaults$Datasources$Remove;
        options = {};
      }

      if (typeof optionsOrCallback === 'function') {
        callback = optionsOrCallback;
        options = {};
      }

      const rootUrl = options.rootUrl || 'https://backupdr.googleapis.com/';
      const parameters = {
        options: Object.assign(
          {
            url: (rootUrl + '/v1beta/{+name}:remove').replace(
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

    /**
     * Sets the internal status of a DataSource.
     * @example
     * ```js
     * // Before running the sample:
     * // - Enable the API at:
     * //   https://console.developers.google.com/apis/api/backupdr.googleapis.com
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
     * const backupdr = google.backupdr('v1beta');
     *
     * async function main() {
     *   const auth = new google.auth.GoogleAuth({
     *     // Scopes can be specified either as an array or as a single, space-delimited string.
     *     scopes: [
     *       'https://www.googleapis.com/auth/cloud-backupdr',
     *       'https://www.googleapis.com/auth/cloud-platform',
     *     ],
     *   });
     *
     *   // Acquire an auth client, and bind it to all future calls
     *   const authClient = await auth.getClient();
     *   google.options({auth: authClient});
     *
     *   // Do the magic
     *   const res =
     *     await backupdr.projects.locations.backupVaults.dataSources.setInternalStatus(
     *       {
     *         // Required. The resource name of the instance, in the format 'projects/x/locations/x/backupVaults/x/dataSources/'.
     *         dataSource:
     *           'projects/my-project/locations/my-location/backupVaults/my-backupVault/dataSources/my-dataSource',
     *
     *         // Request body metadata
     *         requestBody: {
     *           // request body parameters
     *           // {
     *           //   "backupConfigState": "my_backupConfigState",
     *           //   "requestId": "my_requestId",
     *           //   "value": "my_value"
     *           // }
     *         },
     *       },
     *     );
     *   console.log(res.data);
     *
     *   // Example response
     *   // {
     *   //   "done": false,
     *   //   "error": {},
     *   //   "metadata": {},
     *   //   "name": "my_name",
     *   //   "response": {}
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
    setInternalStatus(
      params: Params$Resource$Projects$Locations$Backupvaults$Datasources$Setinternalstatus,
      options: StreamMethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Readable>>;
    setInternalStatus(
      params?: Params$Resource$Projects$Locations$Backupvaults$Datasources$Setinternalstatus,
      options?: MethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Schema$Operation>>;
    setInternalStatus(
      params: Params$Resource$Projects$Locations$Backupvaults$Datasources$Setinternalstatus,
      options: StreamMethodOptions | BodyResponseCallback<Readable>,
      callback: BodyResponseCallback<Readable>
    ): void;
    setInternalStatus(
      params: Params$Resource$Projects$Locations$Backupvaults$Datasources$Setinternalstatus,
      options: MethodOptions | BodyResponseCallback<Schema$Operation>,
      callback: BodyResponseCallback<Schema$Operation>
    ): void;
    setInternalStatus(
      params: Params$Resource$Projects$Locations$Backupvaults$Datasources$Setinternalstatus,
      callback: BodyResponseCallback<Schema$Operation>
    ): void;
    setInternalStatus(callback: BodyResponseCallback<Schema$Operation>): void;
    setInternalStatus(
      paramsOrCallback?:
        | Params$Resource$Projects$Locations$Backupvaults$Datasources$Setinternalstatus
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
        {}) as Params$Resource$Projects$Locations$Backupvaults$Datasources$Setinternalstatus;
      let options = (optionsOrCallback || {}) as MethodOptions;

      if (typeof paramsOrCallback === 'function') {
        callback = paramsOrCallback;
        params =
          {} as Params$Resource$Projects$Locations$Backupvaults$Datasources$Setinternalstatus;
        options = {};
      }

      if (typeof optionsOrCallback === 'function') {
        callback = optionsOrCallback;
        options = {};
      }

      const rootUrl = options.rootUrl || 'https://backupdr.googleapis.com/';
      const parameters = {
        options: Object.assign(
          {
            url: (rootUrl + '/v1beta/{+dataSource}:setInternalStatus').replace(
              /([^:]\/)\/+/g,
              '$1'
            ),
            method: 'POST',
            apiVersion: '',
          },
          options
        ),
        params,
        requiredParams: ['dataSource'],
        pathParams: ['dataSource'],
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

  export interface Params$Resource$Projects$Locations$Backupvaults$Datasources$Abandonbackup extends StandardParameters {
    /**
     * Required. The resource name of the instance, in the format 'projects/x/locations/x/backupVaults/x/dataSources/'.
     */
    dataSource?: string;

    /**
     * Request body metadata
     */
    requestBody?: Schema$AbandonBackupRequest;
  }
  export interface Params$Resource$Projects$Locations$Backupvaults$Datasources$Fetchaccesstoken extends StandardParameters {
    /**
     * Required. The resource name for the location for which static IPs should be returned. Must be in the format 'projects/x/locations/x/backupVaults/x/dataSources'.
     */
    name?: string;

    /**
     * Request body metadata
     */
    requestBody?: Schema$FetchAccessTokenRequest;
  }
  export interface Params$Resource$Projects$Locations$Backupvaults$Datasources$Finalizebackup extends StandardParameters {
    /**
     * Required. The resource name of the instance, in the format 'projects/x/locations/x/backupVaults/x/dataSources/'.
     */
    dataSource?: string;

    /**
     * Request body metadata
     */
    requestBody?: Schema$FinalizeBackupRequest;
  }
  export interface Params$Resource$Projects$Locations$Backupvaults$Datasources$Get extends StandardParameters {
    /**
     * Required. Name of the data source resource name, in the format 'projects/{project_id\}/locations/{location\}/backupVaults/{resource_name\}/dataSource/{resource_name\}'
     */
    name?: string;
  }
  export interface Params$Resource$Projects$Locations$Backupvaults$Datasources$Initiatebackup extends StandardParameters {
    /**
     * Required. The resource name of the instance, in the format 'projects/x/locations/x/backupVaults/x/dataSources/'.
     */
    dataSource?: string;

    /**
     * Request body metadata
     */
    requestBody?: Schema$InitiateBackupRequest;
  }
  export interface Params$Resource$Projects$Locations$Backupvaults$Datasources$List extends StandardParameters {
    /**
     * Optional. Filtering results.
     */
    filter?: string;
    /**
     * Optional. Hint for how to order the results.
     */
    orderBy?: string;
    /**
     * Optional. Requested page size. Server may return fewer items than requested. If unspecified, server will pick an appropriate default.
     */
    pageSize?: number;
    /**
     * Optional. A token identifying a page of results the server should return.
     */
    pageToken?: string;
    /**
     * Required. The project and location for which to retrieve data sources information, in the format 'projects/{project_id\}/locations/{location\}'. In Google Cloud Backup and DR, locations map to Google Cloud regions, for example **us-central1**. To retrieve data sources for all locations, use "-" for the '{location\}' value.
     */
    parent?: string;
  }
  export interface Params$Resource$Projects$Locations$Backupvaults$Datasources$Patch extends StandardParameters {
    /**
     * Optional. Enable upsert.
     */
    allowMissing?: boolean;
    /**
     * Output only. Identifier. Name of the datasource to create. It must have the format`"projects/{project\}/locations/{location\}/backupVaults/{backupvault\}/dataSources/{datasource\}"`. `{datasource\}` cannot be changed after creation. It must be between 3-63 characters long and must be unique within the backup vault.
     */
    name?: string;
    /**
     * Optional. An optional request ID to identify requests. Specify a unique request ID so that if you must retry your request, the server will know to ignore the request if it has already been completed. The server will guarantee that for at least 60 minutes since the first request. For example, consider a situation where you make an initial request and the request times out. If you make the request again with the same request ID, the server can check if original operation with the same request ID was received, and if so, will ignore the second request. This prevents clients from accidentally creating duplicate commitments. The request ID must be a valid UUID with the exception that zero UUID is not supported (00000000-0000-0000-0000-000000000000).
     */
    requestId?: string;
    /**
     * Required. Field mask is used to specify the fields to be overwritten in the DataSource resource by the update. The fields specified in the update_mask are relative to the resource, not the full request. A field will be overwritten if it is in the mask. If the user does not provide a mask then the request will fail.
     */
    updateMask?: string;

    /**
     * Request body metadata
     */
    requestBody?: Schema$DataSource;
  }
  export interface Params$Resource$Projects$Locations$Backupvaults$Datasources$Remove extends StandardParameters {
    /**
     * Required. Name of the resource.
     */
    name?: string;

    /**
     * Request body metadata
     */
    requestBody?: Schema$RemoveDataSourceRequest;
  }
  export interface Params$Resource$Projects$Locations$Backupvaults$Datasources$Setinternalstatus extends StandardParameters {
    /**
     * Required. The resource name of the instance, in the format 'projects/x/locations/x/backupVaults/x/dataSources/'.
     */
    dataSource?: string;

    /**
     * Request body metadata
     */
    requestBody?: Schema$SetInternalStatusRequest;
  }

  export class Resource$Projects$Locations$Backupvaults$Datasources$Backups {
    context: APIRequestContext;
    constructor(context: APIRequestContext) {
      this.context = context;
    }

    /**
     * Deletes a Backup.
     * @example
     * ```js
     * // Before running the sample:
     * // - Enable the API at:
     * //   https://console.developers.google.com/apis/api/backupdr.googleapis.com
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
     * const backupdr = google.backupdr('v1beta');
     *
     * async function main() {
     *   const auth = new google.auth.GoogleAuth({
     *     // Scopes can be specified either as an array or as a single, space-delimited string.
     *     scopes: [
     *       'https://www.googleapis.com/auth/cloud-backupdr',
     *       'https://www.googleapis.com/auth/cloud-platform',
     *     ],
     *   });
     *
     *   // Acquire an auth client, and bind it to all future calls
     *   const authClient = await auth.getClient();
     *   google.options({auth: authClient});
     *
     *   // Do the magic
     *   const res =
     *     await backupdr.projects.locations.backupVaults.dataSources.backups.delete({
     *       // Required. Name of the resource.
     *       name: 'projects/my-project/locations/my-location/backupVaults/my-backupVault/dataSources/my-dataSource/backups/my-backup',
     *       // Optional. An optional request ID to identify requests. Specify a unique request ID so that if you must retry your request, the server will know to ignore the request if it has already been completed. The server will guarantee that for at least 60 minutes after the first request. For example, consider a situation where you make an initial request and the request times out. If you make the request again with the same request ID, the server can check if original operation with the same request ID was received, and if so, will ignore the second request. This prevents clients from accidentally creating duplicate commitments. The request ID must be a valid UUID with the exception that zero UUID is not supported (00000000-0000-0000-0000-000000000000).
     *       requestId: 'placeholder-value',
     *     });
     *   console.log(res.data);
     *
     *   // Example response
     *   // {
     *   //   "done": false,
     *   //   "error": {},
     *   //   "metadata": {},
     *   //   "name": "my_name",
     *   //   "response": {}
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
      params: Params$Resource$Projects$Locations$Backupvaults$Datasources$Backups$Delete,
      options: StreamMethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Readable>>;
    delete(
      params?: Params$Resource$Projects$Locations$Backupvaults$Datasources$Backups$Delete,
      options?: MethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Schema$Operation>>;
    delete(
      params: Params$Resource$Projects$Locations$Backupvaults$Datasources$Backups$Delete,
      options: StreamMethodOptions | BodyResponseCallback<Readable>,
      callback: BodyResponseCallback<Readable>
    ): void;
    delete(
      params: Params$Resource$Projects$Locations$Backupvaults$Datasources$Backups$Delete,
      options: MethodOptions | BodyResponseCallback<Schema$Operation>,
      callback: BodyResponseCallback<Schema$Operation>
    ): void;
    delete(
      params: Params$Resource$Projects$Locations$Backupvaults$Datasources$Backups$Delete,
      callback: BodyResponseCallback<Schema$Operation>
    ): void;
    delete(callback: BodyResponseCallback<Schema$Operation>): void;
    delete(
      paramsOrCallback?:
        | Params$Resource$Projects$Locations$Backupvaults$Datasources$Backups$Delete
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
        {}) as Params$Resource$Projects$Locations$Backupvaults$Datasources$Backups$Delete;
      let options = (optionsOrCallback || {}) as MethodOptions;

      if (typeof paramsOrCallback === 'function') {
        callback = paramsOrCallback;
        params =
          {} as Params$Resource$Projects$Locations$Backupvaults$Datasources$Backups$Delete;
        options = {};
      }

      if (typeof optionsOrCallback === 'function') {
        callback = optionsOrCallback;
        options = {};
      }

      const rootUrl = options.rootUrl || 'https://backupdr.googleapis.com/';
      const parameters = {
        options: Object.assign(
          {
            url: (rootUrl + '/v1beta/{+name}').replace(/([^:]\/)\/+/g, '$1'),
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
     * Fetch Backups for a given resource type.
     * @example
     * ```js
     * // Before running the sample:
     * // - Enable the API at:
     * //   https://console.developers.google.com/apis/api/backupdr.googleapis.com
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
     * const backupdr = google.backupdr('v1beta');
     *
     * async function main() {
     *   const auth = new google.auth.GoogleAuth({
     *     // Scopes can be specified either as an array or as a single, space-delimited string.
     *     scopes: [
     *       'https://www.googleapis.com/auth/cloud-backupdr',
     *       'https://www.googleapis.com/auth/cloud-platform',
     *     ],
     *   });
     *
     *   // Acquire an auth client, and bind it to all future calls
     *   const authClient = await auth.getClient();
     *   google.options({auth: authClient});
     *
     *   // Do the magic
     *   const res =
     *     await backupdr.projects.locations.backupVaults.dataSources.backups.fetchForResourceType(
     *       {
     *         // Optional. A filter expression that filters the results fetched in the response. The expression must specify the field name, a comparison operator, and the value that you want to use for filtering. Supported fields: * name * state * backup_type * create_time * expire_time * enforced_retention_end_time * gcp_backup_plan_info.backup_plan * cloud_sql_instance_backup_properties.instance_tier * cloud_sql_instance_backup_properties.database_installed_version
     *         filter: 'placeholder-value',
     *         // Optional. A comma-separated list of fields to order by, sorted in ascending order. Use "desc" after a field name for descending. Supported fields: * name
     *         orderBy: 'placeholder-value',
     *         // Optional. The maximum number of Backups to return. The service may return fewer than this value. If unspecified, at most 50 Backups will be returned. The maximum value is 100; values above 100 will be coerced to 100.
     *         pageSize: 'placeholder-value',
     *         // Optional. A page token, received from a previous call of `FetchBackupsForResourceType`. Provide this to retrieve the subsequent page. When paginating, all other parameters provided to `FetchBackupsForResourceType` must match the call that provided the page token.
     *         pageToken: 'placeholder-value',
     *         // Required. Datasources are the parent resource for the backups. Format: projects/{project\}/locations/{location\}/backupVaults/{backupVaultId\}/dataSources/{datasourceId\}
     *         parent:
     *           'projects/my-project/locations/my-location/backupVaults/my-backupVault/dataSources/my-dataSource',
     *         // Required. The type of the GCP resource. Ex: sqladmin.googleapis.com/Instance
     *         resourceType: 'placeholder-value',
     *         // Optional. This parameter is used to specify the view of the backup. If not specified, the default view is BASIC.
     *         view: 'placeholder-value',
     *       },
     *     );
     *   console.log(res.data);
     *
     *   // Example response
     *   // {
     *   //   "backups": [],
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
    fetchForResourceType(
      params: Params$Resource$Projects$Locations$Backupvaults$Datasources$Backups$Fetchforresourcetype,
      options: StreamMethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Readable>>;
    fetchForResourceType(
      params?: Params$Resource$Projects$Locations$Backupvaults$Datasources$Backups$Fetchforresourcetype,
      options?: MethodOptions
    ): Promise<
      GaxiosResponseWithHTTP2<Schema$FetchBackupsForResourceTypeResponse>
    >;
    fetchForResourceType(
      params: Params$Resource$Projects$Locations$Backupvaults$Datasources$Backups$Fetchforresourcetype,
      options: StreamMethodOptions | BodyResponseCallback<Readable>,
      callback: BodyResponseCallback<Readable>
    ): void;
    fetchForResourceType(
      params: Params$Resource$Projects$Locations$Backupvaults$Datasources$Backups$Fetchforresourcetype,
      options:
        | MethodOptions
        | BodyResponseCallback<Schema$FetchBackupsForResourceTypeResponse>,
      callback: BodyResponseCallback<Schema$FetchBackupsForResourceTypeResponse>
    ): void;
    fetchForResourceType(
      params: Params$Resource$Projects$Locations$Backupvaults$Datasources$Backups$Fetchforresourcetype,
      callback: BodyResponseCallback<Schema$FetchBackupsForResourceTypeResponse>
    ): void;
    fetchForResourceType(
      callback: BodyResponseCallback<Schema$FetchBackupsForResourceTypeResponse>
    ): void;
    fetchForResourceType(
      paramsOrCallback?:
        | Params$Resource$Projects$Locations$Backupvaults$Datasources$Backups$Fetchforresourcetype
        | BodyResponseCallback<Schema$FetchBackupsForResourceTypeResponse>
        | BodyResponseCallback<Readable>,
      optionsOrCallback?:
        | MethodOptions
        | StreamMethodOptions
        | BodyResponseCallback<Schema$FetchBackupsForResourceTypeResponse>
        | BodyResponseCallback<Readable>,
      callback?:
        | BodyResponseCallback<Schema$FetchBackupsForResourceTypeResponse>
        | BodyResponseCallback<Readable>
    ):
      | void
      | Promise<
          GaxiosResponseWithHTTP2<Schema$FetchBackupsForResourceTypeResponse>
        >
      | Promise<GaxiosResponseWithHTTP2<Readable>> {
      let params = (paramsOrCallback ||
        {}) as Params$Resource$Projects$Locations$Backupvaults$Datasources$Backups$Fetchforresourcetype;
      let options = (optionsOrCallback || {}) as MethodOptions;

      if (typeof paramsOrCallback === 'function') {
        callback = paramsOrCallback;
        params =
          {} as Params$Resource$Projects$Locations$Backupvaults$Datasources$Backups$Fetchforresourcetype;
        options = {};
      }

      if (typeof optionsOrCallback === 'function') {
        callback = optionsOrCallback;
        options = {};
      }

      const rootUrl = options.rootUrl || 'https://backupdr.googleapis.com/';
      const parameters = {
        options: Object.assign(
          {
            url: (
              rootUrl + '/v1beta/{+parent}/backups:fetchForResourceType'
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
        createAPIRequest<Schema$FetchBackupsForResourceTypeResponse>(
          parameters,
          callback as BodyResponseCallback<unknown>
        );
      } else {
        return createAPIRequest<Schema$FetchBackupsForResourceTypeResponse>(
          parameters
        );
      }
    }

    /**
     * Gets details of a Backup.
     * @example
     * ```js
     * // Before running the sample:
     * // - Enable the API at:
     * //   https://console.developers.google.com/apis/api/backupdr.googleapis.com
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
     * const backupdr = google.backupdr('v1beta');
     *
     * async function main() {
     *   const auth = new google.auth.GoogleAuth({
     *     // Scopes can be specified either as an array or as a single, space-delimited string.
     *     scopes: [
     *       'https://www.googleapis.com/auth/cloud-backupdr',
     *       'https://www.googleapis.com/auth/cloud-platform',
     *     ],
     *   });
     *
     *   // Acquire an auth client, and bind it to all future calls
     *   const authClient = await auth.getClient();
     *   google.options({auth: authClient});
     *
     *   // Do the magic
     *   const res =
     *     await backupdr.projects.locations.backupVaults.dataSources.backups.get({
     *       // Required. Name of the data source resource name, in the format 'projects/{project_id\}/locations/{location\}/backupVaults/{backupVault\}/dataSources/{datasource\}/backups/{backup\}'
     *       name: 'projects/my-project/locations/my-location/backupVaults/my-backupVault/dataSources/my-dataSource/backups/my-backup',
     *       // Optional. Reserved for future use to provide a BASIC & FULL view of Backup resource.
     *       view: 'placeholder-value',
     *     });
     *   console.log(res.data);
     *
     *   // Example response
     *   // {
     *   //   "alloyDbBackupProperties": {},
     *   //   "backupApplianceBackupProperties": {},
     *   //   "backupApplianceLocks": [],
     *   //   "backupRetentionInheritance": "my_backupRetentionInheritance",
     *   //   "backupType": "my_backupType",
     *   //   "cloudSqlInstanceBackupProperties": {},
     *   //   "computeInstanceBackupProperties": {},
     *   //   "consistencyTime": "my_consistencyTime",
     *   //   "createTime": "my_createTime",
     *   //   "description": "my_description",
     *   //   "diskBackupProperties": {},
     *   //   "enforcedRetentionEndTime": "my_enforcedRetentionEndTime",
     *   //   "etag": "my_etag",
     *   //   "expireTime": "my_expireTime",
     *   //   "filestoreInstanceBackupProperties": {},
     *   //   "gcpBackupPlanInfo": {},
     *   //   "gcpResource": {},
     *   //   "kmsKeyVersions": [],
     *   //   "labels": {},
     *   //   "name": "my_name",
     *   //   "netappVolumeBackupProperties": {},
     *   //   "resourceSizeBytes": "my_resourceSizeBytes",
     *   //   "satisfiesPzi": false,
     *   //   "satisfiesPzs": false,
     *   //   "serviceLocks": [],
     *   //   "state": "my_state",
     *   //   "updateTime": "my_updateTime",
     *   //   "verificationSummary": {}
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
      params: Params$Resource$Projects$Locations$Backupvaults$Datasources$Backups$Get,
      options: StreamMethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Readable>>;
    get(
      params?: Params$Resource$Projects$Locations$Backupvaults$Datasources$Backups$Get,
      options?: MethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Schema$Backup>>;
    get(
      params: Params$Resource$Projects$Locations$Backupvaults$Datasources$Backups$Get,
      options: StreamMethodOptions | BodyResponseCallback<Readable>,
      callback: BodyResponseCallback<Readable>
    ): void;
    get(
      params: Params$Resource$Projects$Locations$Backupvaults$Datasources$Backups$Get,
      options: MethodOptions | BodyResponseCallback<Schema$Backup>,
      callback: BodyResponseCallback<Schema$Backup>
    ): void;
    get(
      params: Params$Resource$Projects$Locations$Backupvaults$Datasources$Backups$Get,
      callback: BodyResponseCallback<Schema$Backup>
    ): void;
    get(callback: BodyResponseCallback<Schema$Backup>): void;
    get(
      paramsOrCallback?:
        | Params$Resource$Projects$Locations$Backupvaults$Datasources$Backups$Get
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
        {}) as Params$Resource$Projects$Locations$Backupvaults$Datasources$Backups$Get;
      let options = (optionsOrCallback || {}) as MethodOptions;

      if (typeof paramsOrCallback === 'function') {
        callback = paramsOrCallback;
        params =
          {} as Params$Resource$Projects$Locations$Backupvaults$Datasources$Backups$Get;
        options = {};
      }

      if (typeof optionsOrCallback === 'function') {
        callback = optionsOrCallback;
        options = {};
      }

      const rootUrl = options.rootUrl || 'https://backupdr.googleapis.com/';
      const parameters = {
        options: Object.assign(
          {
            url: (rootUrl + '/v1beta/{+name}').replace(/([^:]\/)\/+/g, '$1'),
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
     * Lists Backups in a given project and location.
     * @example
     * ```js
     * // Before running the sample:
     * // - Enable the API at:
     * //   https://console.developers.google.com/apis/api/backupdr.googleapis.com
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
     * const backupdr = google.backupdr('v1beta');
     *
     * async function main() {
     *   const auth = new google.auth.GoogleAuth({
     *     // Scopes can be specified either as an array or as a single, space-delimited string.
     *     scopes: [
     *       'https://www.googleapis.com/auth/cloud-backupdr',
     *       'https://www.googleapis.com/auth/cloud-platform',
     *     ],
     *   });
     *
     *   // Acquire an auth client, and bind it to all future calls
     *   const authClient = await auth.getClient();
     *   google.options({auth: authClient});
     *
     *   // Do the magic
     *   const res =
     *     await backupdr.projects.locations.backupVaults.dataSources.backups.list({
     *       // Optional. Filtering results.
     *       filter: 'placeholder-value',
     *       // Optional. Hint for how to order the results.
     *       orderBy: 'placeholder-value',
     *       // Optional. Requested page size. Server may return fewer items than requested. If unspecified, server will pick an appropriate default.
     *       pageSize: 'placeholder-value',
     *       // Optional. A token identifying a page of results the server should return.
     *       pageToken: 'placeholder-value',
     *       // Required. The project and location for which to retrieve backup information, in the format 'projects/{project_id\}/locations/{location\}'. In Google Cloud Backup and DR, locations map to Google Cloud regions, for example **us-central1**. To retrieve data sources for all locations, use "-" for the '{location\}' value.
     *       parent:
     *         'projects/my-project/locations/my-location/backupVaults/my-backupVault/dataSources/my-dataSource',
     *       // Optional. Reserved for future use to provide a BASIC & FULL view of Backup resource.
     *       view: 'placeholder-value',
     *     });
     *   console.log(res.data);
     *
     *   // Example response
     *   // {
     *   //   "backups": [],
     *   //   "nextPageToken": "my_nextPageToken",
     *   //   "unreachable": []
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
      params: Params$Resource$Projects$Locations$Backupvaults$Datasources$Backups$List,
      options: StreamMethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Readable>>;
    list(
      params?: Params$Resource$Projects$Locations$Backupvaults$Datasources$Backups$List,
      options?: MethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Schema$ListBackupsResponse>>;
    list(
      params: Params$Resource$Projects$Locations$Backupvaults$Datasources$Backups$List,
      options: StreamMethodOptions | BodyResponseCallback<Readable>,
      callback: BodyResponseCallback<Readable>
    ): void;
    list(
      params: Params$Resource$Projects$Locations$Backupvaults$Datasources$Backups$List,
      options: MethodOptions | BodyResponseCallback<Schema$ListBackupsResponse>,
      callback: BodyResponseCallback<Schema$ListBackupsResponse>
    ): void;
    list(
      params: Params$Resource$Projects$Locations$Backupvaults$Datasources$Backups$List,
      callback: BodyResponseCallback<Schema$ListBackupsResponse>
    ): void;
    list(callback: BodyResponseCallback<Schema$ListBackupsResponse>): void;
    list(
      paramsOrCallback?:
        | Params$Resource$Projects$Locations$Backupvaults$Datasources$Backups$List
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
        {}) as Params$Resource$Projects$Locations$Backupvaults$Datasources$Backups$List;
      let options = (optionsOrCallback || {}) as MethodOptions;

      if (typeof paramsOrCallback === 'function') {
        callback = paramsOrCallback;
        params =
          {} as Params$Resource$Projects$Locations$Backupvaults$Datasources$Backups$List;
        options = {};
      }

      if (typeof optionsOrCallback === 'function') {
        callback = optionsOrCallback;
        options = {};
      }

      const rootUrl = options.rootUrl || 'https://backupdr.googleapis.com/';
      const parameters = {
        options: Object.assign(
          {
            url: (rootUrl + '/v1beta/{+parent}/backups').replace(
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
     * Updates the settings of a Backup.
     * @example
     * ```js
     * // Before running the sample:
     * // - Enable the API at:
     * //   https://console.developers.google.com/apis/api/backupdr.googleapis.com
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
     * const backupdr = google.backupdr('v1beta');
     *
     * async function main() {
     *   const auth = new google.auth.GoogleAuth({
     *     // Scopes can be specified either as an array or as a single, space-delimited string.
     *     scopes: [
     *       'https://www.googleapis.com/auth/cloud-backupdr',
     *       'https://www.googleapis.com/auth/cloud-platform',
     *     ],
     *   });
     *
     *   // Acquire an auth client, and bind it to all future calls
     *   const authClient = await auth.getClient();
     *   google.options({auth: authClient});
     *
     *   // Do the magic
     *   const res =
     *     await backupdr.projects.locations.backupVaults.dataSources.backups.patch({
     *       // Output only. Identifier. Name of the backup to create. It must have the format`"projects//locations//backupVaults//dataSources/{datasource\}/backups/{backup\}"`. `{backup\}` cannot be changed after creation. It must be between 3-63 characters long and must be unique within the datasource.
     *       name: 'projects/my-project/locations/my-location/backupVaults/my-backupVault/dataSources/my-dataSource/backups/my-backup',
     *       // Optional. An optional request ID to identify requests. Specify a unique request ID so that if you must retry your request, the server will know to ignore the request if it has already been completed. The server will guarantee that for at least 60 minutes since the first request. For example, consider a situation where you make an initial request and the request times out. If you make the request again with the same request ID, the server can check if original operation with the same request ID was received, and if so, will ignore the second request. This prevents clients from accidentally creating duplicate commitments. The request ID must be a valid UUID with the exception that zero UUID is not supported (00000000-0000-0000-0000-000000000000).
     *       requestId: 'placeholder-value',
     *       // Required. Field mask is used to specify the fields to be overwritten in the Backup resource by the update. The fields specified in the update_mask are relative to the resource, not the full request. A field will be overwritten if it is in the mask. If the user does not provide a mask then the request will fail.
     *       updateMask: 'placeholder-value',
     *
     *       // Request body metadata
     *       requestBody: {
     *         // request body parameters
     *         // {
     *         //   "alloyDbBackupProperties": {},
     *         //   "backupApplianceBackupProperties": {},
     *         //   "backupApplianceLocks": [],
     *         //   "backupRetentionInheritance": "my_backupRetentionInheritance",
     *         //   "backupType": "my_backupType",
     *         //   "cloudSqlInstanceBackupProperties": {},
     *         //   "computeInstanceBackupProperties": {},
     *         //   "consistencyTime": "my_consistencyTime",
     *         //   "createTime": "my_createTime",
     *         //   "description": "my_description",
     *         //   "diskBackupProperties": {},
     *         //   "enforcedRetentionEndTime": "my_enforcedRetentionEndTime",
     *         //   "etag": "my_etag",
     *         //   "expireTime": "my_expireTime",
     *         //   "filestoreInstanceBackupProperties": {},
     *         //   "gcpBackupPlanInfo": {},
     *         //   "gcpResource": {},
     *         //   "kmsKeyVersions": [],
     *         //   "labels": {},
     *         //   "name": "my_name",
     *         //   "netappVolumeBackupProperties": {},
     *         //   "resourceSizeBytes": "my_resourceSizeBytes",
     *         //   "satisfiesPzi": false,
     *         //   "satisfiesPzs": false,
     *         //   "serviceLocks": [],
     *         //   "state": "my_state",
     *         //   "updateTime": "my_updateTime",
     *         //   "verificationSummary": {}
     *         // }
     *       },
     *     });
     *   console.log(res.data);
     *
     *   // Example response
     *   // {
     *   //   "done": false,
     *   //   "error": {},
     *   //   "metadata": {},
     *   //   "name": "my_name",
     *   //   "response": {}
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
      params: Params$Resource$Projects$Locations$Backupvaults$Datasources$Backups$Patch,
      options: StreamMethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Readable>>;
    patch(
      params?: Params$Resource$Projects$Locations$Backupvaults$Datasources$Backups$Patch,
      options?: MethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Schema$Operation>>;
    patch(
      params: Params$Resource$Projects$Locations$Backupvaults$Datasources$Backups$Patch,
      options: StreamMethodOptions | BodyResponseCallback<Readable>,
      callback: BodyResponseCallback<Readable>
    ): void;
    patch(
      params: Params$Resource$Projects$Locations$Backupvaults$Datasources$Backups$Patch,
      options: MethodOptions | BodyResponseCallback<Schema$Operation>,
      callback: BodyResponseCallback<Schema$Operation>
    ): void;
    patch(
      params: Params$Resource$Projects$Locations$Backupvaults$Datasources$Backups$Patch,
      callback: BodyResponseCallback<Schema$Operation>
    ): void;
    patch(callback: BodyResponseCallback<Schema$Operation>): void;
    patch(
      paramsOrCallback?:
        | Params$Resource$Projects$Locations$Backupvaults$Datasources$Backups$Patch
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
        {}) as Params$Resource$Projects$Locations$Backupvaults$Datasources$Backups$Patch;
      let options = (optionsOrCallback || {}) as MethodOptions;

      if (typeof paramsOrCallback === 'function') {
        callback = paramsOrCallback;
        params =
          {} as Params$Resource$Projects$Locations$Backupvaults$Datasources$Backups$Patch;
        options = {};
      }

      if (typeof optionsOrCallback === 'function') {
        callback = optionsOrCallback;
        options = {};
      }

      const rootUrl = options.rootUrl || 'https://backupdr.googleapis.com/';
      const parameters = {
        options: Object.assign(
          {
            url: (rootUrl + '/v1beta/{+name}').replace(/([^:]\/)\/+/g, '$1'),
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

    /**
     * Restore from a Backup
     * @example
     * ```js
     * // Before running the sample:
     * // - Enable the API at:
     * //   https://console.developers.google.com/apis/api/backupdr.googleapis.com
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
     * const backupdr = google.backupdr('v1beta');
     *
     * async function main() {
     *   const auth = new google.auth.GoogleAuth({
     *     // Scopes can be specified either as an array or as a single, space-delimited string.
     *     scopes: [
     *       'https://www.googleapis.com/auth/cloud-backupdr',
     *       'https://www.googleapis.com/auth/cloud-platform',
     *     ],
     *   });
     *
     *   // Acquire an auth client, and bind it to all future calls
     *   const authClient = await auth.getClient();
     *   google.options({auth: authClient});
     *
     *   // Do the magic
     *   const res =
     *     await backupdr.projects.locations.backupVaults.dataSources.backups.restore({
     *       // Required. The resource name of the Backup instance, in the format 'projects/x/locations/x/backupVaults/x/dataSources/x/backups/'.
     *       name: 'projects/my-project/locations/my-location/backupVaults/my-backupVault/dataSources/my-dataSource/backups/my-backup',
     *
     *       // Request body metadata
     *       requestBody: {
     *         // request body parameters
     *         // {
     *         //   "clearOverridesFieldMask": "my_clearOverridesFieldMask",
     *         //   "computeInstanceRestoreProperties": {},
     *         //   "computeInstanceTargetEnvironment": {},
     *         //   "diskRestoreProperties": {},
     *         //   "diskTargetEnvironment": {},
     *         //   "regionDiskTargetEnvironment": {},
     *         //   "requestId": "my_requestId"
     *         // }
     *       },
     *     });
     *   console.log(res.data);
     *
     *   // Example response
     *   // {
     *   //   "done": false,
     *   //   "error": {},
     *   //   "metadata": {},
     *   //   "name": "my_name",
     *   //   "response": {}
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
    restore(
      params: Params$Resource$Projects$Locations$Backupvaults$Datasources$Backups$Restore,
      options: StreamMethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Readable>>;
    restore(
      params?: Params$Resource$Projects$Locations$Backupvaults$Datasources$Backups$Restore,
      options?: MethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Schema$Operation>>;
    restore(
      params: Params$Resource$Projects$Locations$Backupvaults$Datasources$Backups$Restore,
      options: StreamMethodOptions | BodyResponseCallback<Readable>,
      callback: BodyResponseCallback<Readable>
    ): void;
    restore(
      params: Params$Resource$Projects$Locations$Backupvaults$Datasources$Backups$Restore,
      options: MethodOptions | BodyResponseCallback<Schema$Operation>,
      callback: BodyResponseCallback<Schema$Operation>
    ): void;
    restore(
      params: Params$Resource$Projects$Locations$Backupvaults$Datasources$Backups$Restore,
      callback: BodyResponseCallback<Schema$Operation>
    ): void;
    restore(callback: BodyResponseCallback<Schema$Operation>): void;
    restore(
      paramsOrCallback?:
        | Params$Resource$Projects$Locations$Backupvaults$Datasources$Backups$Restore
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
        {}) as Params$Resource$Projects$Locations$Backupvaults$Datasources$Backups$Restore;
      let options = (optionsOrCallback || {}) as MethodOptions;

      if (typeof paramsOrCallback === 'function') {
        callback = paramsOrCallback;
        params =
          {} as Params$Resource$Projects$Locations$Backupvaults$Datasources$Backups$Restore;
        options = {};
      }

      if (typeof optionsOrCallback === 'function') {
        callback = optionsOrCallback;
        options = {};
      }

      const rootUrl = options.rootUrl || 'https://backupdr.googleapis.com/';
      const parameters = {
        options: Object.assign(
          {
            url: (rootUrl + '/v1beta/{+name}:restore').replace(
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

  export interface Params$Resource$Projects$Locations$Backupvaults$Datasources$Backups$Delete extends StandardParameters {
    /**
     * Required. Name of the resource.
     */
    name?: string;
    /**
     * Optional. An optional request ID to identify requests. Specify a unique request ID so that if you must retry your request, the server will know to ignore the request if it has already been completed. The server will guarantee that for at least 60 minutes after the first request. For example, consider a situation where you make an initial request and the request times out. If you make the request again with the same request ID, the server can check if original operation with the same request ID was received, and if so, will ignore the second request. This prevents clients from accidentally creating duplicate commitments. The request ID must be a valid UUID with the exception that zero UUID is not supported (00000000-0000-0000-0000-000000000000).
     */
    requestId?: string;
  }
  export interface Params$Resource$Projects$Locations$Backupvaults$Datasources$Backups$Fetchforresourcetype extends StandardParameters {
    /**
     * Optional. A filter expression that filters the results fetched in the response. The expression must specify the field name, a comparison operator, and the value that you want to use for filtering. Supported fields: * name * state * backup_type * create_time * expire_time * enforced_retention_end_time * gcp_backup_plan_info.backup_plan * cloud_sql_instance_backup_properties.instance_tier * cloud_sql_instance_backup_properties.database_installed_version
     */
    filter?: string;
    /**
     * Optional. A comma-separated list of fields to order by, sorted in ascending order. Use "desc" after a field name for descending. Supported fields: * name
     */
    orderBy?: string;
    /**
     * Optional. The maximum number of Backups to return. The service may return fewer than this value. If unspecified, at most 50 Backups will be returned. The maximum value is 100; values above 100 will be coerced to 100.
     */
    pageSize?: number;
    /**
     * Optional. A page token, received from a previous call of `FetchBackupsForResourceType`. Provide this to retrieve the subsequent page. When paginating, all other parameters provided to `FetchBackupsForResourceType` must match the call that provided the page token.
     */
    pageToken?: string;
    /**
     * Required. Datasources are the parent resource for the backups. Format: projects/{project\}/locations/{location\}/backupVaults/{backupVaultId\}/dataSources/{datasourceId\}
     */
    parent?: string;
    /**
     * Required. The type of the GCP resource. Ex: sqladmin.googleapis.com/Instance
     */
    resourceType?: string;
    /**
     * Optional. This parameter is used to specify the view of the backup. If not specified, the default view is BASIC.
     */
    view?: string;
  }
  export interface Params$Resource$Projects$Locations$Backupvaults$Datasources$Backups$Get extends StandardParameters {
    /**
     * Required. Name of the data source resource name, in the format 'projects/{project_id\}/locations/{location\}/backupVaults/{backupVault\}/dataSources/{datasource\}/backups/{backup\}'
     */
    name?: string;
    /**
     * Optional. Reserved for future use to provide a BASIC & FULL view of Backup resource.
     */
    view?: string;
  }
  export interface Params$Resource$Projects$Locations$Backupvaults$Datasources$Backups$List extends StandardParameters {
    /**
     * Optional. Filtering results.
     */
    filter?: string;
    /**
     * Optional. Hint for how to order the results.
     */
    orderBy?: string;
    /**
     * Optional. Requested page size. Server may return fewer items than requested. If unspecified, server will pick an appropriate default.
     */
    pageSize?: number;
    /**
     * Optional. A token identifying a page of results the server should return.
     */
    pageToken?: string;
    /**
     * Required. The project and location for which to retrieve backup information, in the format 'projects/{project_id\}/locations/{location\}'. In Google Cloud Backup and DR, locations map to Google Cloud regions, for example **us-central1**. To retrieve data sources for all locations, use "-" for the '{location\}' value.
     */
    parent?: string;
    /**
     * Optional. Reserved for future use to provide a BASIC & FULL view of Backup resource.
     */
    view?: string;
  }
  export interface Params$Resource$Projects$Locations$Backupvaults$Datasources$Backups$Patch extends StandardParameters {
    /**
     * Output only. Identifier. Name of the backup to create. It must have the format`"projects//locations//backupVaults//dataSources/{datasource\}/backups/{backup\}"`. `{backup\}` cannot be changed after creation. It must be between 3-63 characters long and must be unique within the datasource.
     */
    name?: string;
    /**
     * Optional. An optional request ID to identify requests. Specify a unique request ID so that if you must retry your request, the server will know to ignore the request if it has already been completed. The server will guarantee that for at least 60 minutes since the first request. For example, consider a situation where you make an initial request and the request times out. If you make the request again with the same request ID, the server can check if original operation with the same request ID was received, and if so, will ignore the second request. This prevents clients from accidentally creating duplicate commitments. The request ID must be a valid UUID with the exception that zero UUID is not supported (00000000-0000-0000-0000-000000000000).
     */
    requestId?: string;
    /**
     * Required. Field mask is used to specify the fields to be overwritten in the Backup resource by the update. The fields specified in the update_mask are relative to the resource, not the full request. A field will be overwritten if it is in the mask. If the user does not provide a mask then the request will fail.
     */
    updateMask?: string;

    /**
     * Request body metadata
     */
    requestBody?: Schema$Backup;
  }
  export interface Params$Resource$Projects$Locations$Backupvaults$Datasources$Backups$Restore extends StandardParameters {
    /**
     * Required. The resource name of the Backup instance, in the format 'projects/x/locations/x/backupVaults/x/dataSources/x/backups/'.
     */
    name?: string;

    /**
     * Request body metadata
     */
    requestBody?: Schema$RestoreBackupRequest;
  }

  export class Resource$Projects$Locations$Datasourcereferences {
    context: APIRequestContext;
    constructor(context: APIRequestContext) {
      this.context = context;
    }

    /**
     * Fetch DataSourceReferences for a given project, location and resource type.
     * @example
     * ```js
     * // Before running the sample:
     * // - Enable the API at:
     * //   https://console.developers.google.com/apis/api/backupdr.googleapis.com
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
     * const backupdr = google.backupdr('v1beta');
     *
     * async function main() {
     *   const auth = new google.auth.GoogleAuth({
     *     // Scopes can be specified either as an array or as a single, space-delimited string.
     *     scopes: [
     *       'https://www.googleapis.com/auth/cloud-backupdr',
     *       'https://www.googleapis.com/auth/cloud-platform',
     *     ],
     *   });
     *
     *   // Acquire an auth client, and bind it to all future calls
     *   const authClient = await auth.getClient();
     *   google.options({auth: authClient});
     *
     *   // Do the magic
     *   const res =
     *     await backupdr.projects.locations.dataSourceReferences.fetchForResourceType(
     *       {
     *         // Optional. A filter expression that filters the results fetched in the response. The expression must specify the field name, a comparison operator, and the value that you want to use for filtering. Supported fields: * data_source * data_source_gcp_resource_info.gcp_resourcename * data_source_backup_config_state * data_source_backup_count * data_source_backup_config_info.last_backup_state * data_source_gcp_resource_info.gcp_resourcename * data_source_gcp_resource_info.type * data_source_gcp_resource_info.location * data_source_gcp_resource_info.cloud_sql_instance_properties.instance_create_time
     *         filter: 'placeholder-value',
     *         // Optional. A comma-separated list of fields to order by, sorted in ascending order. Use "desc" after a field name for descending. Supported fields: * name
     *         orderBy: 'placeholder-value',
     *         // Optional. The maximum number of DataSourceReferences to return. The service may return fewer than this value. If unspecified, at most 50 DataSourceReferences will be returned. The maximum value is 100; values above 100 will be coerced to 100.
     *         pageSize: 'placeholder-value',
     *         // Optional. A page token, received from a previous call of `FetchDataSourceReferencesForResourceType`. Provide this to retrieve the subsequent page. When paginating, all other parameters provided to `FetchDataSourceReferencesForResourceType` must match the call that provided the page token.
     *         pageToken: 'placeholder-value',
     *         // Required. The parent resource name. Format: projects/{project\}/locations/{location\}
     *         parent: 'projects/my-project/locations/my-location',
     *         // Required. The type of the Google Cloud resource. Ex: sql.googleapis.com/Instance
     *         resourceType: 'placeholder-value',
     *       },
     *     );
     *   console.log(res.data);
     *
     *   // Example response
     *   // {
     *   //   "dataSourceReferences": [],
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
    fetchForResourceType(
      params: Params$Resource$Projects$Locations$Datasourcereferences$Fetchforresourcetype,
      options: StreamMethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Readable>>;
    fetchForResourceType(
      params?: Params$Resource$Projects$Locations$Datasourcereferences$Fetchforresourcetype,
      options?: MethodOptions
    ): Promise<
      GaxiosResponseWithHTTP2<Schema$FetchDataSourceReferencesForResourceTypeResponse>
    >;
    fetchForResourceType(
      params: Params$Resource$Projects$Locations$Datasourcereferences$Fetchforresourcetype,
      options: StreamMethodOptions | BodyResponseCallback<Readable>,
      callback: BodyResponseCallback<Readable>
    ): void;
    fetchForResourceType(
      params: Params$Resource$Projects$Locations$Datasourcereferences$Fetchforresourcetype,
      options:
        | MethodOptions
        | BodyResponseCallback<Schema$FetchDataSourceReferencesForResourceTypeResponse>,
      callback: BodyResponseCallback<Schema$FetchDataSourceReferencesForResourceTypeResponse>
    ): void;
    fetchForResourceType(
      params: Params$Resource$Projects$Locations$Datasourcereferences$Fetchforresourcetype,
      callback: BodyResponseCallback<Schema$FetchDataSourceReferencesForResourceTypeResponse>
    ): void;
    fetchForResourceType(
      callback: BodyResponseCallback<Schema$FetchDataSourceReferencesForResourceTypeResponse>
    ): void;
    fetchForResourceType(
      paramsOrCallback?:
        | Params$Resource$Projects$Locations$Datasourcereferences$Fetchforresourcetype
        | BodyResponseCallback<Schema$FetchDataSourceReferencesForResourceTypeResponse>
        | BodyResponseCallback<Readable>,
      optionsOrCallback?:
        | MethodOptions
        | StreamMethodOptions
        | BodyResponseCallback<Schema$FetchDataSourceReferencesForResourceTypeResponse>
        | BodyResponseCallback<Readable>,
      callback?:
        | BodyResponseCallback<Schema$FetchDataSourceReferencesForResourceTypeResponse>
        | BodyResponseCallback<Readable>
    ):
      | void
      | Promise<
          GaxiosResponseWithHTTP2<Schema$FetchDataSourceReferencesForResourceTypeResponse>
        >
      | Promise<GaxiosResponseWithHTTP2<Readable>> {
      let params = (paramsOrCallback ||
        {}) as Params$Resource$Projects$Locations$Datasourcereferences$Fetchforresourcetype;
      let options = (optionsOrCallback || {}) as MethodOptions;

      if (typeof paramsOrCallback === 'function') {
        callback = paramsOrCallback;
        params =
          {} as Params$Resource$Projects$Locations$Datasourcereferences$Fetchforresourcetype;
        options = {};
      }

      if (typeof optionsOrCallback === 'function') {
        callback = optionsOrCallback;
        options = {};
      }

      const rootUrl = options.rootUrl || 'https://backupdr.googleapis.com/';
      const parameters = {
        options: Object.assign(
          {
            url: (
              rootUrl +
              '/v1beta/{+parent}/dataSourceReferences:fetchForResourceType'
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
        createAPIRequest<Schema$FetchDataSourceReferencesForResourceTypeResponse>(
          parameters,
          callback as BodyResponseCallback<unknown>
        );
      } else {
        return createAPIRequest<Schema$FetchDataSourceReferencesForResourceTypeResponse>(
          parameters
        );
      }
    }

    /**
     * Gets details of a single DataSourceReference.
     * @example
     * ```js
     * // Before running the sample:
     * // - Enable the API at:
     * //   https://console.developers.google.com/apis/api/backupdr.googleapis.com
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
     * const backupdr = google.backupdr('v1beta');
     *
     * async function main() {
     *   const auth = new google.auth.GoogleAuth({
     *     // Scopes can be specified either as an array or as a single, space-delimited string.
     *     scopes: [
     *       'https://www.googleapis.com/auth/cloud-backupdr',
     *       'https://www.googleapis.com/auth/cloud-platform',
     *     ],
     *   });
     *
     *   // Acquire an auth client, and bind it to all future calls
     *   const authClient = await auth.getClient();
     *   google.options({auth: authClient});
     *
     *   // Do the magic
     *   const res = await backupdr.projects.locations.dataSourceReferences.get({
     *     // Required. The name of the DataSourceReference to retrieve. Format: projects/{project\}/locations/{location\}/dataSourceReferences/{data_source_reference\}
     *     name: 'projects/my-project/locations/my-location/dataSourceReferences/my-dataSourceReference',
     *   });
     *   console.log(res.data);
     *
     *   // Example response
     *   // {
     *   //   "createTime": "my_createTime",
     *   //   "dataSource": "my_dataSource",
     *   //   "dataSourceBackupConfigInfo": {},
     *   //   "dataSourceBackupConfigState": "my_dataSourceBackupConfigState",
     *   //   "dataSourceBackupCount": "my_dataSourceBackupCount",
     *   //   "dataSourceGcpResourceInfo": {},
     *   //   "name": "my_name",
     *   //   "totalStoredBytes": "my_totalStoredBytes"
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
      params: Params$Resource$Projects$Locations$Datasourcereferences$Get,
      options: StreamMethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Readable>>;
    get(
      params?: Params$Resource$Projects$Locations$Datasourcereferences$Get,
      options?: MethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Schema$DataSourceReference>>;
    get(
      params: Params$Resource$Projects$Locations$Datasourcereferences$Get,
      options: StreamMethodOptions | BodyResponseCallback<Readable>,
      callback: BodyResponseCallback<Readable>
    ): void;
    get(
      params: Params$Resource$Projects$Locations$Datasourcereferences$Get,
      options: MethodOptions | BodyResponseCallback<Schema$DataSourceReference>,
      callback: BodyResponseCallback<Schema$DataSourceReference>
    ): void;
    get(
      params: Params$Resource$Projects$Locations$Datasourcereferences$Get,
      callback: BodyResponseCallback<Schema$DataSourceReference>
    ): void;
    get(callback: BodyResponseCallback<Schema$DataSourceReference>): void;
    get(
      paramsOrCallback?:
        | Params$Resource$Projects$Locations$Datasourcereferences$Get
        | BodyResponseCallback<Schema$DataSourceReference>
        | BodyResponseCallback<Readable>,
      optionsOrCallback?:
        | MethodOptions
        | StreamMethodOptions
        | BodyResponseCallback<Schema$DataSourceReference>
        | BodyResponseCallback<Readable>,
      callback?:
        | BodyResponseCallback<Schema$DataSourceReference>
        | BodyResponseCallback<Readable>
    ):
      | void
      | Promise<GaxiosResponseWithHTTP2<Schema$DataSourceReference>>
      | Promise<GaxiosResponseWithHTTP2<Readable>> {
      let params = (paramsOrCallback ||
        {}) as Params$Resource$Projects$Locations$Datasourcereferences$Get;
      let options = (optionsOrCallback || {}) as MethodOptions;

      if (typeof paramsOrCallback === 'function') {
        callback = paramsOrCallback;
        params =
          {} as Params$Resource$Projects$Locations$Datasourcereferences$Get;
        options = {};
      }

      if (typeof optionsOrCallback === 'function') {
        callback = optionsOrCallback;
        options = {};
      }

      const rootUrl = options.rootUrl || 'https://backupdr.googleapis.com/';
      const parameters = {
        options: Object.assign(
          {
            url: (rootUrl + '/v1beta/{+name}').replace(/([^:]\/)\/+/g, '$1'),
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
        createAPIRequest<Schema$DataSourceReference>(
          parameters,
          callback as BodyResponseCallback<unknown>
        );
      } else {
        return createAPIRequest<Schema$DataSourceReference>(parameters);
      }
    }

    /**
     * Lists DataSourceReferences for a given project and location.
     * @example
     * ```js
     * // Before running the sample:
     * // - Enable the API at:
     * //   https://console.developers.google.com/apis/api/backupdr.googleapis.com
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
     * const backupdr = google.backupdr('v1beta');
     *
     * async function main() {
     *   const auth = new google.auth.GoogleAuth({
     *     // Scopes can be specified either as an array or as a single, space-delimited string.
     *     scopes: [
     *       'https://www.googleapis.com/auth/cloud-backupdr',
     *       'https://www.googleapis.com/auth/cloud-platform',
     *     ],
     *   });
     *
     *   // Acquire an auth client, and bind it to all future calls
     *   const authClient = await auth.getClient();
     *   google.options({auth: authClient});
     *
     *   // Do the magic
     *   const res = await backupdr.projects.locations.dataSourceReferences.list({
     *     // Optional. A filter expression that filters the results listed in the response. The expression must specify the field name, a comparison operator, and the value that you want to use for filtering. The following field and operator combinations are supported: * data_source_gcp_resource_info.gcp_resourcename with `=`, `!=` * data_source_gcp_resource_info.type with `=`, `!=`
     *     filter: 'placeholder-value',
     *     // Optional. A comma-separated list of fields to order by, sorted in ascending order. Use "desc" after a field name for descending. Supported fields: * data_source * data_source_gcp_resource_info.gcp_resourcename
     *     orderBy: 'placeholder-value',
     *     // Optional. The maximum number of DataSourceReferences to return. The service may return fewer than this value. If unspecified, at most 50 DataSourceReferences will be returned. The maximum value is 100; values above 100 will be coerced to 100.
     *     pageSize: 'placeholder-value',
     *     // Optional. A page token, received from a previous `ListDataSourceReferences` call. Provide this to retrieve the subsequent page. When paginating, all other parameters provided to `ListDataSourceReferences` must match the call that provided the page token.
     *     pageToken: 'placeholder-value',
     *     // Required. The parent resource name. Format: projects/{project\}/locations/{location\}
     *     parent: 'projects/my-project/locations/my-location',
     *   });
     *   console.log(res.data);
     *
     *   // Example response
     *   // {
     *   //   "dataSourceReferences": [],
     *   //   "nextPageToken": "my_nextPageToken",
     *   //   "unreachable": []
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
      params: Params$Resource$Projects$Locations$Datasourcereferences$List,
      options: StreamMethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Readable>>;
    list(
      params?: Params$Resource$Projects$Locations$Datasourcereferences$List,
      options?: MethodOptions
    ): Promise<
      GaxiosResponseWithHTTP2<Schema$ListDataSourceReferencesResponse>
    >;
    list(
      params: Params$Resource$Projects$Locations$Datasourcereferences$List,
      options: StreamMethodOptions | BodyResponseCallback<Readable>,
      callback: BodyResponseCallback<Readable>
    ): void;
    list(
      params: Params$Resource$Projects$Locations$Datasourcereferences$List,
      options:
        | MethodOptions
        | BodyResponseCallback<Schema$ListDataSourceReferencesResponse>,
      callback: BodyResponseCallback<Schema$ListDataSourceReferencesResponse>
    ): void;
    list(
      params: Params$Resource$Projects$Locations$Datasourcereferences$List,
      callback: BodyResponseCallback<Schema$ListDataSourceReferencesResponse>
    ): void;
    list(
      callback: BodyResponseCallback<Schema$ListDataSourceReferencesResponse>
    ): void;
    list(
      paramsOrCallback?:
        | Params$Resource$Projects$Locations$Datasourcereferences$List
        | BodyResponseCallback<Schema$ListDataSourceReferencesResponse>
        | BodyResponseCallback<Readable>,
      optionsOrCallback?:
        | MethodOptions
        | StreamMethodOptions
        | BodyResponseCallback<Schema$ListDataSourceReferencesResponse>
        | BodyResponseCallback<Readable>,
      callback?:
        | BodyResponseCallback<Schema$ListDataSourceReferencesResponse>
        | BodyResponseCallback<Readable>
    ):
      | void
      | Promise<
          GaxiosResponseWithHTTP2<Schema$ListDataSourceReferencesResponse>
        >
      | Promise<GaxiosResponseWithHTTP2<Readable>> {
      let params = (paramsOrCallback ||
        {}) as Params$Resource$Projects$Locations$Datasourcereferences$List;
      let options = (optionsOrCallback || {}) as MethodOptions;

      if (typeof paramsOrCallback === 'function') {
        callback = paramsOrCallback;
        params =
          {} as Params$Resource$Projects$Locations$Datasourcereferences$List;
        options = {};
      }

      if (typeof optionsOrCallback === 'function') {
        callback = optionsOrCallback;
        options = {};
      }

      const rootUrl = options.rootUrl || 'https://backupdr.googleapis.com/';
      const parameters = {
        options: Object.assign(
          {
            url: (rootUrl + '/v1beta/{+parent}/dataSourceReferences').replace(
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
        createAPIRequest<Schema$ListDataSourceReferencesResponse>(
          parameters,
          callback as BodyResponseCallback<unknown>
        );
      } else {
        return createAPIRequest<Schema$ListDataSourceReferencesResponse>(
          parameters
        );
      }
    }
  }

  export interface Params$Resource$Projects$Locations$Datasourcereferences$Fetchforresourcetype extends StandardParameters {
    /**
     * Optional. A filter expression that filters the results fetched in the response. The expression must specify the field name, a comparison operator, and the value that you want to use for filtering. Supported fields: * data_source * data_source_gcp_resource_info.gcp_resourcename * data_source_backup_config_state * data_source_backup_count * data_source_backup_config_info.last_backup_state * data_source_gcp_resource_info.gcp_resourcename * data_source_gcp_resource_info.type * data_source_gcp_resource_info.location * data_source_gcp_resource_info.cloud_sql_instance_properties.instance_create_time
     */
    filter?: string;
    /**
     * Optional. A comma-separated list of fields to order by, sorted in ascending order. Use "desc" after a field name for descending. Supported fields: * name
     */
    orderBy?: string;
    /**
     * Optional. The maximum number of DataSourceReferences to return. The service may return fewer than this value. If unspecified, at most 50 DataSourceReferences will be returned. The maximum value is 100; values above 100 will be coerced to 100.
     */
    pageSize?: number;
    /**
     * Optional. A page token, received from a previous call of `FetchDataSourceReferencesForResourceType`. Provide this to retrieve the subsequent page. When paginating, all other parameters provided to `FetchDataSourceReferencesForResourceType` must match the call that provided the page token.
     */
    pageToken?: string;
    /**
     * Required. The parent resource name. Format: projects/{project\}/locations/{location\}
     */
    parent?: string;
    /**
     * Required. The type of the Google Cloud resource. Ex: sql.googleapis.com/Instance
     */
    resourceType?: string;
  }
  export interface Params$Resource$Projects$Locations$Datasourcereferences$Get extends StandardParameters {
    /**
     * Required. The name of the DataSourceReference to retrieve. Format: projects/{project\}/locations/{location\}/dataSourceReferences/{data_source_reference\}
     */
    name?: string;
  }
  export interface Params$Resource$Projects$Locations$Datasourcereferences$List extends StandardParameters {
    /**
     * Optional. A filter expression that filters the results listed in the response. The expression must specify the field name, a comparison operator, and the value that you want to use for filtering. The following field and operator combinations are supported: * data_source_gcp_resource_info.gcp_resourcename with `=`, `!=` * data_source_gcp_resource_info.type with `=`, `!=`
     */
    filter?: string;
    /**
     * Optional. A comma-separated list of fields to order by, sorted in ascending order. Use "desc" after a field name for descending. Supported fields: * data_source * data_source_gcp_resource_info.gcp_resourcename
     */
    orderBy?: string;
    /**
     * Optional. The maximum number of DataSourceReferences to return. The service may return fewer than this value. If unspecified, at most 50 DataSourceReferences will be returned. The maximum value is 100; values above 100 will be coerced to 100.
     */
    pageSize?: number;
    /**
     * Optional. A page token, received from a previous `ListDataSourceReferences` call. Provide this to retrieve the subsequent page. When paginating, all other parameters provided to `ListDataSourceReferences` must match the call that provided the page token.
     */
    pageToken?: string;
    /**
     * Required. The parent resource name. Format: projects/{project\}/locations/{location\}
     */
    parent?: string;
  }

  export class Resource$Projects$Locations$Managementservers {
    context: APIRequestContext;
    constructor(context: APIRequestContext) {
      this.context = context;
    }

    /**
     * Creates a new ManagementServer in a given project and location.
     * @example
     * ```js
     * // Before running the sample:
     * // - Enable the API at:
     * //   https://console.developers.google.com/apis/api/backupdr.googleapis.com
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
     * const backupdr = google.backupdr('v1beta');
     *
     * async function main() {
     *   const auth = new google.auth.GoogleAuth({
     *     // Scopes can be specified either as an array or as a single, space-delimited string.
     *     scopes: [
     *       'https://www.googleapis.com/auth/cloud-backupdr',
     *       'https://www.googleapis.com/auth/cloud-platform',
     *     ],
     *   });
     *
     *   // Acquire an auth client, and bind it to all future calls
     *   const authClient = await auth.getClient();
     *   google.options({auth: authClient});
     *
     *   // Do the magic
     *   const res = await backupdr.projects.locations.managementServers.create({
     *     // Required. The name of the management server to create. The name must be unique for the specified project and location.
     *     managementServerId: 'placeholder-value',
     *     // Required. The management server project and location in the format 'projects/{project_id\}/locations/{location\}'. In Google Cloud Backup and DR locations map to Google Cloud regions, for example **us-central1**.
     *     parent: 'projects/my-project/locations/my-location',
     *     // Optional. An optional request ID to identify requests. Specify a unique request ID so that if you must retry your request, the server will know to ignore the request if it has already been completed. The server will guarantee that for at least 60 minutes since the first request. For example, consider a situation where you make an initial request and the request times out. If you make the request again with the same request ID, the server can check if original operation with the same request ID was received, and if so, will ignore the second request. This prevents clients from accidentally creating duplicate commitments. The request ID must be a valid UUID with the exception that zero UUID is not supported (00000000-0000-0000-0000-000000000000).
     *     requestId: 'placeholder-value',
     *
     *     // Request body metadata
     *     requestBody: {
     *       // request body parameters
     *       // {
     *       //   "baProxyUri": [],
     *       //   "createTime": "my_createTime",
     *       //   "description": "my_description",
     *       //   "etag": "my_etag",
     *       //   "labels": {},
     *       //   "managementUri": {},
     *       //   "name": "my_name",
     *       //   "networks": [],
     *       //   "oauth2ClientId": "my_oauth2ClientId",
     *       //   "satisfiesPzi": false,
     *       //   "satisfiesPzs": false,
     *       //   "state": "my_state",
     *       //   "type": "my_type",
     *       //   "updateTime": "my_updateTime",
     *       //   "workforceIdentityBasedManagementUri": {},
     *       //   "workforceIdentityBasedOauth2ClientId": {}
     *       // }
     *     },
     *   });
     *   console.log(res.data);
     *
     *   // Example response
     *   // {
     *   //   "done": false,
     *   //   "error": {},
     *   //   "metadata": {},
     *   //   "name": "my_name",
     *   //   "response": {}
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
      params: Params$Resource$Projects$Locations$Managementservers$Create,
      options: StreamMethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Readable>>;
    create(
      params?: Params$Resource$Projects$Locations$Managementservers$Create,
      options?: MethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Schema$Operation>>;
    create(
      params: Params$Resource$Projects$Locations$Managementservers$Create,
      options: StreamMethodOptions | BodyResponseCallback<Readable>,
      callback: BodyResponseCallback<Readable>
    ): void;
    create(
      params: Params$Resource$Projects$Locations$Managementservers$Create,
      options: MethodOptions | BodyResponseCallback<Schema$Operation>,
      callback: BodyResponseCallback<Schema$Operation>
    ): void;
    create(
      params: Params$Resource$Projects$Locations$Managementservers$Create,
      callback: BodyResponseCallback<Schema$Operation>
    ): void;
    create(callback: BodyResponseCallback<Schema$Operation>): void;
    create(
      paramsOrCallback?:
        | Params$Resource$Projects$Locations$Managementservers$Create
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
        {}) as Params$Resource$Projects$Locations$Managementservers$Create;
      let options = (optionsOrCallback || {}) as MethodOptions;

      if (typeof paramsOrCallback === 'function') {
        callback = paramsOrCallback;
        params =
          {} as Params$Resource$Projects$Locations$Managementservers$Create;
        options = {};
      }

      if (typeof optionsOrCallback === 'function') {
        callback = optionsOrCallback;
        options = {};
      }

      const rootUrl = options.rootUrl || 'https://backupdr.googleapis.com/';
      const parameters = {
        options: Object.assign(
          {
            url: (rootUrl + '/v1beta/{+parent}/managementServers').replace(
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
     * Deletes a single ManagementServer.
     * @example
     * ```js
     * // Before running the sample:
     * // - Enable the API at:
     * //   https://console.developers.google.com/apis/api/backupdr.googleapis.com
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
     * const backupdr = google.backupdr('v1beta');
     *
     * async function main() {
     *   const auth = new google.auth.GoogleAuth({
     *     // Scopes can be specified either as an array or as a single, space-delimited string.
     *     scopes: [
     *       'https://www.googleapis.com/auth/cloud-backupdr',
     *       'https://www.googleapis.com/auth/cloud-platform',
     *     ],
     *   });
     *
     *   // Acquire an auth client, and bind it to all future calls
     *   const authClient = await auth.getClient();
     *   google.options({auth: authClient});
     *
     *   // Do the magic
     *   const res = await backupdr.projects.locations.managementServers.delete({
     *     // Required. Name of the resource
     *     name: 'projects/my-project/locations/my-location/managementServers/my-managementServer',
     *     // Optional. An optional request ID to identify requests. Specify a unique request ID so that if you must retry your request, the server will know to ignore the request if it has already been completed. The server will guarantee that for at least 60 minutes after the first request. For example, consider a situation where you make an initial request and the request times out. If you make the request again with the same request ID, the server can check if original operation with the same request ID was received, and if so, will ignore the second request. This prevents clients from accidentally creating duplicate commitments. The request ID must be a valid UUID with the exception that zero UUID is not supported (00000000-0000-0000-0000-000000000000).
     *     requestId: 'placeholder-value',
     *   });
     *   console.log(res.data);
     *
     *   // Example response
     *   // {
     *   //   "done": false,
     *   //   "error": {},
     *   //   "metadata": {},
     *   //   "name": "my_name",
     *   //   "response": {}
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
      params: Params$Resource$Projects$Locations$Managementservers$Delete,
      options: StreamMethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Readable>>;
    delete(
      params?: Params$Resource$Projects$Locations$Managementservers$Delete,
      options?: MethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Schema$Operation>>;
    delete(
      params: Params$Resource$Projects$Locations$Managementservers$Delete,
      options: StreamMethodOptions | BodyResponseCallback<Readable>,
      callback: BodyResponseCallback<Readable>
    ): void;
    delete(
      params: Params$Resource$Projects$Locations$Managementservers$Delete,
      options: MethodOptions | BodyResponseCallback<Schema$Operation>,
      callback: BodyResponseCallback<Schema$Operation>
    ): void;
    delete(
      params: Params$Resource$Projects$Locations$Managementservers$Delete,
      callback: BodyResponseCallback<Schema$Operation>
    ): void;
    delete(callback: BodyResponseCallback<Schema$Operation>): void;
    delete(
      paramsOrCallback?:
        | Params$Resource$Projects$Locations$Managementservers$Delete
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
        {}) as Params$Resource$Projects$Locations$Managementservers$Delete;
      let options = (optionsOrCallback || {}) as MethodOptions;

      if (typeof paramsOrCallback === 'function') {
        callback = paramsOrCallback;
        params =
          {} as Params$Resource$Projects$Locations$Managementservers$Delete;
        options = {};
      }

      if (typeof optionsOrCallback === 'function') {
        callback = optionsOrCallback;
        options = {};
      }

      const rootUrl = options.rootUrl || 'https://backupdr.googleapis.com/';
      const parameters = {
        options: Object.assign(
          {
            url: (rootUrl + '/v1beta/{+name}').replace(/([^:]\/)\/+/g, '$1'),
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
     * Gets details of a single ManagementServer.
     * @example
     * ```js
     * // Before running the sample:
     * // - Enable the API at:
     * //   https://console.developers.google.com/apis/api/backupdr.googleapis.com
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
     * const backupdr = google.backupdr('v1beta');
     *
     * async function main() {
     *   const auth = new google.auth.GoogleAuth({
     *     // Scopes can be specified either as an array or as a single, space-delimited string.
     *     scopes: [
     *       'https://www.googleapis.com/auth/cloud-backupdr',
     *       'https://www.googleapis.com/auth/cloud-platform',
     *     ],
     *   });
     *
     *   // Acquire an auth client, and bind it to all future calls
     *   const authClient = await auth.getClient();
     *   google.options({auth: authClient});
     *
     *   // Do the magic
     *   const res = await backupdr.projects.locations.managementServers.get({
     *     // Required. Name of the management server resource name, in the format 'projects/{project_id\}/locations/{location\}/managementServers/{resource_name\}'
     *     name: 'projects/my-project/locations/my-location/managementServers/my-managementServer',
     *   });
     *   console.log(res.data);
     *
     *   // Example response
     *   // {
     *   //   "baProxyUri": [],
     *   //   "createTime": "my_createTime",
     *   //   "description": "my_description",
     *   //   "etag": "my_etag",
     *   //   "labels": {},
     *   //   "managementUri": {},
     *   //   "name": "my_name",
     *   //   "networks": [],
     *   //   "oauth2ClientId": "my_oauth2ClientId",
     *   //   "satisfiesPzi": false,
     *   //   "satisfiesPzs": false,
     *   //   "state": "my_state",
     *   //   "type": "my_type",
     *   //   "updateTime": "my_updateTime",
     *   //   "workforceIdentityBasedManagementUri": {},
     *   //   "workforceIdentityBasedOauth2ClientId": {}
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
      params: Params$Resource$Projects$Locations$Managementservers$Get,
      options: StreamMethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Readable>>;
    get(
      params?: Params$Resource$Projects$Locations$Managementservers$Get,
      options?: MethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Schema$ManagementServer>>;
    get(
      params: Params$Resource$Projects$Locations$Managementservers$Get,
      options: StreamMethodOptions | BodyResponseCallback<Readable>,
      callback: BodyResponseCallback<Readable>
    ): void;
    get(
      params: Params$Resource$Projects$Locations$Managementservers$Get,
      options: MethodOptions | BodyResponseCallback<Schema$ManagementServer>,
      callback: BodyResponseCallback<Schema$ManagementServer>
    ): void;
    get(
      params: Params$Resource$Projects$Locations$Managementservers$Get,
      callback: BodyResponseCallback<Schema$ManagementServer>
    ): void;
    get(callback: BodyResponseCallback<Schema$ManagementServer>): void;
    get(
      paramsOrCallback?:
        | Params$Resource$Projects$Locations$Managementservers$Get
        | BodyResponseCallback<Schema$ManagementServer>
        | BodyResponseCallback<Readable>,
      optionsOrCallback?:
        | MethodOptions
        | StreamMethodOptions
        | BodyResponseCallback<Schema$ManagementServer>
        | BodyResponseCallback<Readable>,
      callback?:
        | BodyResponseCallback<Schema$ManagementServer>
        | BodyResponseCallback<Readable>
    ):
      | void
      | Promise<GaxiosResponseWithHTTP2<Schema$ManagementServer>>
      | Promise<GaxiosResponseWithHTTP2<Readable>> {
      let params = (paramsOrCallback ||
        {}) as Params$Resource$Projects$Locations$Managementservers$Get;
      let options = (optionsOrCallback || {}) as MethodOptions;

      if (typeof paramsOrCallback === 'function') {
        callback = paramsOrCallback;
        params = {} as Params$Resource$Projects$Locations$Managementservers$Get;
        options = {};
      }

      if (typeof optionsOrCallback === 'function') {
        callback = optionsOrCallback;
        options = {};
      }

      const rootUrl = options.rootUrl || 'https://backupdr.googleapis.com/';
      const parameters = {
        options: Object.assign(
          {
            url: (rootUrl + '/v1beta/{+name}').replace(/([^:]\/)\/+/g, '$1'),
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
        createAPIRequest<Schema$ManagementServer>(
          parameters,
          callback as BodyResponseCallback<unknown>
        );
      } else {
        return createAPIRequest<Schema$ManagementServer>(parameters);
      }
    }

    /**
     * Gets the access control policy for a resource. Returns an empty policy if the resource exists and does not have a policy set.
     * @example
     * ```js
     * // Before running the sample:
     * // - Enable the API at:
     * //   https://console.developers.google.com/apis/api/backupdr.googleapis.com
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
     * const backupdr = google.backupdr('v1beta');
     *
     * async function main() {
     *   const auth = new google.auth.GoogleAuth({
     *     // Scopes can be specified either as an array or as a single, space-delimited string.
     *     scopes: [
     *       'https://www.googleapis.com/auth/cloud-backupdr',
     *       'https://www.googleapis.com/auth/cloud-platform',
     *     ],
     *   });
     *
     *   // Acquire an auth client, and bind it to all future calls
     *   const authClient = await auth.getClient();
     *   google.options({auth: authClient});
     *
     *   // Do the magic
     *   const res = await backupdr.projects.locations.managementServers.getIamPolicy({
     *     // Optional. The maximum policy version that will be used to format the policy. Valid values are 0, 1, and 3. Requests specifying an invalid value will be rejected. Requests for policies with any conditional role bindings must specify version 3. Policies with no conditional role bindings may specify any valid value or leave the field unset. The policy in the response might use the policy version that you specified, or it might use a lower policy version. For example, if you specify version 3, but the policy has no conditional role bindings, the response uses version 1. To learn which resources support conditions in their IAM policies, see the [IAM documentation](https://cloud.google.com/iam/help/conditions/resource-policies).
     *     'options.requestedPolicyVersion': 'placeholder-value',
     *     // REQUIRED: The resource for which the policy is being requested. See [Resource names](https://cloud.google.com/apis/design/resource_names) for the appropriate value for this field.
     *     resource:
     *       'projects/my-project/locations/my-location/managementServers/my-managementServer',
     *   });
     *   console.log(res.data);
     *
     *   // Example response
     *   // {
     *   //   "auditConfigs": [],
     *   //   "bindings": [],
     *   //   "etag": "my_etag",
     *   //   "version": 0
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
    getIamPolicy(
      params: Params$Resource$Projects$Locations$Managementservers$Getiampolicy,
      options: StreamMethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Readable>>;
    getIamPolicy(
      params?: Params$Resource$Projects$Locations$Managementservers$Getiampolicy,
      options?: MethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Schema$Policy>>;
    getIamPolicy(
      params: Params$Resource$Projects$Locations$Managementservers$Getiampolicy,
      options: StreamMethodOptions | BodyResponseCallback<Readable>,
      callback: BodyResponseCallback<Readable>
    ): void;
    getIamPolicy(
      params: Params$Resource$Projects$Locations$Managementservers$Getiampolicy,
      options: MethodOptions | BodyResponseCallback<Schema$Policy>,
      callback: BodyResponseCallback<Schema$Policy>
    ): void;
    getIamPolicy(
      params: Params$Resource$Projects$Locations$Managementservers$Getiampolicy,
      callback: BodyResponseCallback<Schema$Policy>
    ): void;
    getIamPolicy(callback: BodyResponseCallback<Schema$Policy>): void;
    getIamPolicy(
      paramsOrCallback?:
        | Params$Resource$Projects$Locations$Managementservers$Getiampolicy
        | BodyResponseCallback<Schema$Policy>
        | BodyResponseCallback<Readable>,
      optionsOrCallback?:
        | MethodOptions
        | StreamMethodOptions
        | BodyResponseCallback<Schema$Policy>
        | BodyResponseCallback<Readable>,
      callback?:
        BodyResponseCallback<Schema$Policy> | BodyResponseCallback<Readable>
    ):
      | void
      | Promise<GaxiosResponseWithHTTP2<Schema$Policy>>
      | Promise<GaxiosResponseWithHTTP2<Readable>> {
      let params = (paramsOrCallback ||
        {}) as Params$Resource$Projects$Locations$Managementservers$Getiampolicy;
      let options = (optionsOrCallback || {}) as MethodOptions;

      if (typeof paramsOrCallback === 'function') {
        callback = paramsOrCallback;
        params =
          {} as Params$Resource$Projects$Locations$Managementservers$Getiampolicy;
        options = {};
      }

      if (typeof optionsOrCallback === 'function') {
        callback = optionsOrCallback;
        options = {};
      }

      const rootUrl = options.rootUrl || 'https://backupdr.googleapis.com/';
      const parameters = {
        options: Object.assign(
          {
            url: (rootUrl + '/v1beta/{+resource}:getIamPolicy').replace(
              /([^:]\/)\/+/g,
              '$1'
            ),
            method: 'GET',
            apiVersion: '',
          },
          options
        ),
        params,
        requiredParams: ['resource'],
        pathParams: ['resource'],
        context: this.context,
      };
      if (callback) {
        createAPIRequest<Schema$Policy>(
          parameters,
          callback as BodyResponseCallback<unknown>
        );
      } else {
        return createAPIRequest<Schema$Policy>(parameters);
      }
    }

    /**
     * Lists ManagementServers in a given project and location.
     * @example
     * ```js
     * // Before running the sample:
     * // - Enable the API at:
     * //   https://console.developers.google.com/apis/api/backupdr.googleapis.com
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
     * const backupdr = google.backupdr('v1beta');
     *
     * async function main() {
     *   const auth = new google.auth.GoogleAuth({
     *     // Scopes can be specified either as an array or as a single, space-delimited string.
     *     scopes: [
     *       'https://www.googleapis.com/auth/cloud-backupdr',
     *       'https://www.googleapis.com/auth/cloud-platform',
     *     ],
     *   });
     *
     *   // Acquire an auth client, and bind it to all future calls
     *   const authClient = await auth.getClient();
     *   google.options({auth: authClient});
     *
     *   // Do the magic
     *   const res = await backupdr.projects.locations.managementServers.list({
     *     // Optional. Filtering results.
     *     filter: 'placeholder-value',
     *     // Optional. Hint for how to order the results.
     *     orderBy: 'placeholder-value',
     *     // Optional. Requested page size. Server may return fewer items than requested. If unspecified, server will pick an appropriate default.
     *     pageSize: 'placeholder-value',
     *     // Optional. A token identifying a page of results the server should return.
     *     pageToken: 'placeholder-value',
     *     // Required. The project and location for which to retrieve management servers information, in the format 'projects/{project_id\}/locations/{location\}'. In Google Cloud Backup and DR, locations map to Google Cloud regions, for example **us-central1**. To retrieve management servers for all locations, use "-" for the '{location\}' value.
     *     parent: 'projects/my-project/locations/my-location',
     *   });
     *   console.log(res.data);
     *
     *   // Example response
     *   // {
     *   //   "managementServers": [],
     *   //   "nextPageToken": "my_nextPageToken",
     *   //   "unreachable": []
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
      params: Params$Resource$Projects$Locations$Managementservers$List,
      options: StreamMethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Readable>>;
    list(
      params?: Params$Resource$Projects$Locations$Managementservers$List,
      options?: MethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Schema$ListManagementServersResponse>>;
    list(
      params: Params$Resource$Projects$Locations$Managementservers$List,
      options: StreamMethodOptions | BodyResponseCallback<Readable>,
      callback: BodyResponseCallback<Readable>
    ): void;
    list(
      params: Params$Resource$Projects$Locations$Managementservers$List,
      options:
        | MethodOptions
        | BodyResponseCallback<Schema$ListManagementServersResponse>,
      callback: BodyResponseCallback<Schema$ListManagementServersResponse>
    ): void;
    list(
      params: Params$Resource$Projects$Locations$Managementservers$List,
      callback: BodyResponseCallback<Schema$ListManagementServersResponse>
    ): void;
    list(
      callback: BodyResponseCallback<Schema$ListManagementServersResponse>
    ): void;
    list(
      paramsOrCallback?:
        | Params$Resource$Projects$Locations$Managementservers$List
        | BodyResponseCallback<Schema$ListManagementServersResponse>
        | BodyResponseCallback<Readable>,
      optionsOrCallback?:
        | MethodOptions
        | StreamMethodOptions
        | BodyResponseCallback<Schema$ListManagementServersResponse>
        | BodyResponseCallback<Readable>,
      callback?:
        | BodyResponseCallback<Schema$ListManagementServersResponse>
        | BodyResponseCallback<Readable>
    ):
      | void
      | Promise<GaxiosResponseWithHTTP2<Schema$ListManagementServersResponse>>
      | Promise<GaxiosResponseWithHTTP2<Readable>> {
      let params = (paramsOrCallback ||
        {}) as Params$Resource$Projects$Locations$Managementservers$List;
      let options = (optionsOrCallback || {}) as MethodOptions;

      if (typeof paramsOrCallback === 'function') {
        callback = paramsOrCallback;
        params =
          {} as Params$Resource$Projects$Locations$Managementservers$List;
        options = {};
      }

      if (typeof optionsOrCallback === 'function') {
        callback = optionsOrCallback;
        options = {};
      }

      const rootUrl = options.rootUrl || 'https://backupdr.googleapis.com/';
      const parameters = {
        options: Object.assign(
          {
            url: (rootUrl + '/v1beta/{+parent}/managementServers').replace(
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
        createAPIRequest<Schema$ListManagementServersResponse>(
          parameters,
          callback as BodyResponseCallback<unknown>
        );
      } else {
        return createAPIRequest<Schema$ListManagementServersResponse>(
          parameters
        );
      }
    }

    /**
     * Returns the Assured Workloads compliance metadata for a given project.
     * @example
     * ```js
     * // Before running the sample:
     * // - Enable the API at:
     * //   https://console.developers.google.com/apis/api/backupdr.googleapis.com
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
     * const backupdr = google.backupdr('v1beta');
     *
     * async function main() {
     *   const auth = new google.auth.GoogleAuth({
     *     // Scopes can be specified either as an array or as a single, space-delimited string.
     *     scopes: [
     *       'https://www.googleapis.com/auth/cloud-backupdr',
     *       'https://www.googleapis.com/auth/cloud-platform',
     *     ],
     *   });
     *
     *   // Acquire an auth client, and bind it to all future calls
     *   const authClient = await auth.getClient();
     *   google.options({auth: authClient});
     *
     *   // Do the magic
     *   const res =
     *     await backupdr.projects.locations.managementServers.msComplianceMetadata({
     *       // Required. The project and location to be used to check CSS metadata for target project information, in the format 'projects/{project_id\}/locations/{location\}'. In Google Cloud Backup and DR, locations map to Google Cloud regions, for example **us-central1**.
     *       parent: 'projects/my-project/locations/my-location/managementServers',
     *
     *       // Request body metadata
     *       requestBody: {
     *         // request body parameters
     *         // {
     *         //   "projectId": "my_projectId"
     *         // }
     *       },
     *     });
     *   console.log(res.data);
     *
     *   // Example response
     *   // {
     *   //   "isAssuredWorkload": false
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
    msComplianceMetadata(
      params: Params$Resource$Projects$Locations$Managementservers$Mscompliancemetadata,
      options: StreamMethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Readable>>;
    msComplianceMetadata(
      params?: Params$Resource$Projects$Locations$Managementservers$Mscompliancemetadata,
      options?: MethodOptions
    ): Promise<
      GaxiosResponseWithHTTP2<Schema$FetchMsComplianceMetadataResponse>
    >;
    msComplianceMetadata(
      params: Params$Resource$Projects$Locations$Managementservers$Mscompliancemetadata,
      options: StreamMethodOptions | BodyResponseCallback<Readable>,
      callback: BodyResponseCallback<Readable>
    ): void;
    msComplianceMetadata(
      params: Params$Resource$Projects$Locations$Managementservers$Mscompliancemetadata,
      options:
        | MethodOptions
        | BodyResponseCallback<Schema$FetchMsComplianceMetadataResponse>,
      callback: BodyResponseCallback<Schema$FetchMsComplianceMetadataResponse>
    ): void;
    msComplianceMetadata(
      params: Params$Resource$Projects$Locations$Managementservers$Mscompliancemetadata,
      callback: BodyResponseCallback<Schema$FetchMsComplianceMetadataResponse>
    ): void;
    msComplianceMetadata(
      callback: BodyResponseCallback<Schema$FetchMsComplianceMetadataResponse>
    ): void;
    msComplianceMetadata(
      paramsOrCallback?:
        | Params$Resource$Projects$Locations$Managementservers$Mscompliancemetadata
        | BodyResponseCallback<Schema$FetchMsComplianceMetadataResponse>
        | BodyResponseCallback<Readable>,
      optionsOrCallback?:
        | MethodOptions
        | StreamMethodOptions
        | BodyResponseCallback<Schema$FetchMsComplianceMetadataResponse>
        | BodyResponseCallback<Readable>,
      callback?:
        | BodyResponseCallback<Schema$FetchMsComplianceMetadataResponse>
        | BodyResponseCallback<Readable>
    ):
      | void
      | Promise<
          GaxiosResponseWithHTTP2<Schema$FetchMsComplianceMetadataResponse>
        >
      | Promise<GaxiosResponseWithHTTP2<Readable>> {
      let params = (paramsOrCallback ||
        {}) as Params$Resource$Projects$Locations$Managementservers$Mscompliancemetadata;
      let options = (optionsOrCallback || {}) as MethodOptions;

      if (typeof paramsOrCallback === 'function') {
        callback = paramsOrCallback;
        params =
          {} as Params$Resource$Projects$Locations$Managementservers$Mscompliancemetadata;
        options = {};
      }

      if (typeof optionsOrCallback === 'function') {
        callback = optionsOrCallback;
        options = {};
      }

      const rootUrl = options.rootUrl || 'https://backupdr.googleapis.com/';
      const parameters = {
        options: Object.assign(
          {
            url: (rootUrl + '/v1beta/{+parent}:msComplianceMetadata').replace(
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
        createAPIRequest<Schema$FetchMsComplianceMetadataResponse>(
          parameters,
          callback as BodyResponseCallback<unknown>
        );
      } else {
        return createAPIRequest<Schema$FetchMsComplianceMetadataResponse>(
          parameters
        );
      }
    }

    /**
     * Sets the access control policy on the specified resource. Replaces any existing policy. Can return `NOT_FOUND`, `INVALID_ARGUMENT`, and `PERMISSION_DENIED` errors.
     * @example
     * ```js
     * // Before running the sample:
     * // - Enable the API at:
     * //   https://console.developers.google.com/apis/api/backupdr.googleapis.com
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
     * const backupdr = google.backupdr('v1beta');
     *
     * async function main() {
     *   const auth = new google.auth.GoogleAuth({
     *     // Scopes can be specified either as an array or as a single, space-delimited string.
     *     scopes: [
     *       'https://www.googleapis.com/auth/cloud-backupdr',
     *       'https://www.googleapis.com/auth/cloud-platform',
     *     ],
     *   });
     *
     *   // Acquire an auth client, and bind it to all future calls
     *   const authClient = await auth.getClient();
     *   google.options({auth: authClient});
     *
     *   // Do the magic
     *   const res = await backupdr.projects.locations.managementServers.setIamPolicy({
     *     // REQUIRED: The resource for which the policy is being specified. See [Resource names](https://cloud.google.com/apis/design/resource_names) for the appropriate value for this field.
     *     resource:
     *       'projects/my-project/locations/my-location/managementServers/my-managementServer',
     *
     *     // Request body metadata
     *     requestBody: {
     *       // request body parameters
     *       // {
     *       //   "policy": {},
     *       //   "updateMask": "my_updateMask"
     *       // }
     *     },
     *   });
     *   console.log(res.data);
     *
     *   // Example response
     *   // {
     *   //   "auditConfigs": [],
     *   //   "bindings": [],
     *   //   "etag": "my_etag",
     *   //   "version": 0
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
    setIamPolicy(
      params: Params$Resource$Projects$Locations$Managementservers$Setiampolicy,
      options: StreamMethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Readable>>;
    setIamPolicy(
      params?: Params$Resource$Projects$Locations$Managementservers$Setiampolicy,
      options?: MethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Schema$Policy>>;
    setIamPolicy(
      params: Params$Resource$Projects$Locations$Managementservers$Setiampolicy,
      options: StreamMethodOptions | BodyResponseCallback<Readable>,
      callback: BodyResponseCallback<Readable>
    ): void;
    setIamPolicy(
      params: Params$Resource$Projects$Locations$Managementservers$Setiampolicy,
      options: MethodOptions | BodyResponseCallback<Schema$Policy>,
      callback: BodyResponseCallback<Schema$Policy>
    ): void;
    setIamPolicy(
      params: Params$Resource$Projects$Locations$Managementservers$Setiampolicy,
      callback: BodyResponseCallback<Schema$Policy>
    ): void;
    setIamPolicy(callback: BodyResponseCallback<Schema$Policy>): void;
    setIamPolicy(
      paramsOrCallback?:
        | Params$Resource$Projects$Locations$Managementservers$Setiampolicy
        | BodyResponseCallback<Schema$Policy>
        | BodyResponseCallback<Readable>,
      optionsOrCallback?:
        | MethodOptions
        | StreamMethodOptions
        | BodyResponseCallback<Schema$Policy>
        | BodyResponseCallback<Readable>,
      callback?:
        BodyResponseCallback<Schema$Policy> | BodyResponseCallback<Readable>
    ):
      | void
      | Promise<GaxiosResponseWithHTTP2<Schema$Policy>>
      | Promise<GaxiosResponseWithHTTP2<Readable>> {
      let params = (paramsOrCallback ||
        {}) as Params$Resource$Projects$Locations$Managementservers$Setiampolicy;
      let options = (optionsOrCallback || {}) as MethodOptions;

      if (typeof paramsOrCallback === 'function') {
        callback = paramsOrCallback;
        params =
          {} as Params$Resource$Projects$Locations$Managementservers$Setiampolicy;
        options = {};
      }

      if (typeof optionsOrCallback === 'function') {
        callback = optionsOrCallback;
        options = {};
      }

      const rootUrl = options.rootUrl || 'https://backupdr.googleapis.com/';
      const parameters = {
        options: Object.assign(
          {
            url: (rootUrl + '/v1beta/{+resource}:setIamPolicy').replace(
              /([^:]\/)\/+/g,
              '$1'
            ),
            method: 'POST',
            apiVersion: '',
          },
          options
        ),
        params,
        requiredParams: ['resource'],
        pathParams: ['resource'],
        context: this.context,
      };
      if (callback) {
        createAPIRequest<Schema$Policy>(
          parameters,
          callback as BodyResponseCallback<unknown>
        );
      } else {
        return createAPIRequest<Schema$Policy>(parameters);
      }
    }

    /**
     * Returns permissions that a caller has on the specified resource. If the resource does not exist, this will return an empty set of permissions, not a `NOT_FOUND` error. Note: This operation is designed to be used for building permission-aware UIs and command-line tools, not for authorization checking. This operation may "fail open" without warning.
     * @example
     * ```js
     * // Before running the sample:
     * // - Enable the API at:
     * //   https://console.developers.google.com/apis/api/backupdr.googleapis.com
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
     * const backupdr = google.backupdr('v1beta');
     *
     * async function main() {
     *   const auth = new google.auth.GoogleAuth({
     *     // Scopes can be specified either as an array or as a single, space-delimited string.
     *     scopes: [
     *       'https://www.googleapis.com/auth/cloud-backupdr',
     *       'https://www.googleapis.com/auth/cloud-platform',
     *     ],
     *   });
     *
     *   // Acquire an auth client, and bind it to all future calls
     *   const authClient = await auth.getClient();
     *   google.options({auth: authClient});
     *
     *   // Do the magic
     *   const res =
     *     await backupdr.projects.locations.managementServers.testIamPermissions({
     *       // REQUIRED: The resource for which the policy detail is being requested. See [Resource names](https://cloud.google.com/apis/design/resource_names) for the appropriate value for this field.
     *       resource:
     *         'projects/my-project/locations/my-location/managementServers/my-managementServer',
     *
     *       // Request body metadata
     *       requestBody: {
     *         // request body parameters
     *         // {
     *         //   "permissions": []
     *         // }
     *       },
     *     });
     *   console.log(res.data);
     *
     *   // Example response
     *   // {
     *   //   "permissions": []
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
    testIamPermissions(
      params: Params$Resource$Projects$Locations$Managementservers$Testiampermissions,
      options: StreamMethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Readable>>;
    testIamPermissions(
      params?: Params$Resource$Projects$Locations$Managementservers$Testiampermissions,
      options?: MethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Schema$TestIamPermissionsResponse>>;
    testIamPermissions(
      params: Params$Resource$Projects$Locations$Managementservers$Testiampermissions,
      options: StreamMethodOptions | BodyResponseCallback<Readable>,
      callback: BodyResponseCallback<Readable>
    ): void;
    testIamPermissions(
      params: Params$Resource$Projects$Locations$Managementservers$Testiampermissions,
      options:
        MethodOptions | BodyResponseCallback<Schema$TestIamPermissionsResponse>,
      callback: BodyResponseCallback<Schema$TestIamPermissionsResponse>
    ): void;
    testIamPermissions(
      params: Params$Resource$Projects$Locations$Managementservers$Testiampermissions,
      callback: BodyResponseCallback<Schema$TestIamPermissionsResponse>
    ): void;
    testIamPermissions(
      callback: BodyResponseCallback<Schema$TestIamPermissionsResponse>
    ): void;
    testIamPermissions(
      paramsOrCallback?:
        | Params$Resource$Projects$Locations$Managementservers$Testiampermissions
        | BodyResponseCallback<Schema$TestIamPermissionsResponse>
        | BodyResponseCallback<Readable>,
      optionsOrCallback?:
        | MethodOptions
        | StreamMethodOptions
        | BodyResponseCallback<Schema$TestIamPermissionsResponse>
        | BodyResponseCallback<Readable>,
      callback?:
        | BodyResponseCallback<Schema$TestIamPermissionsResponse>
        | BodyResponseCallback<Readable>
    ):
      | void
      | Promise<GaxiosResponseWithHTTP2<Schema$TestIamPermissionsResponse>>
      | Promise<GaxiosResponseWithHTTP2<Readable>> {
      let params = (paramsOrCallback ||
        {}) as Params$Resource$Projects$Locations$Managementservers$Testiampermissions;
      let options = (optionsOrCallback || {}) as MethodOptions;

      if (typeof paramsOrCallback === 'function') {
        callback = paramsOrCallback;
        params =
          {} as Params$Resource$Projects$Locations$Managementservers$Testiampermissions;
        options = {};
      }

      if (typeof optionsOrCallback === 'function') {
        callback = optionsOrCallback;
        options = {};
      }

      const rootUrl = options.rootUrl || 'https://backupdr.googleapis.com/';
      const parameters = {
        options: Object.assign(
          {
            url: (rootUrl + '/v1beta/{+resource}:testIamPermissions').replace(
              /([^:]\/)\/+/g,
              '$1'
            ),
            method: 'POST',
            apiVersion: '',
          },
          options
        ),
        params,
        requiredParams: ['resource'],
        pathParams: ['resource'],
        context: this.context,
      };
      if (callback) {
        createAPIRequest<Schema$TestIamPermissionsResponse>(
          parameters,
          callback as BodyResponseCallback<unknown>
        );
      } else {
        return createAPIRequest<Schema$TestIamPermissionsResponse>(parameters);
      }
    }
  }

  export interface Params$Resource$Projects$Locations$Managementservers$Create extends StandardParameters {
    /**
     * Required. The name of the management server to create. The name must be unique for the specified project and location.
     */
    managementServerId?: string;
    /**
     * Required. The management server project and location in the format 'projects/{project_id\}/locations/{location\}'. In Google Cloud Backup and DR locations map to Google Cloud regions, for example **us-central1**.
     */
    parent?: string;
    /**
     * Optional. An optional request ID to identify requests. Specify a unique request ID so that if you must retry your request, the server will know to ignore the request if it has already been completed. The server will guarantee that for at least 60 minutes since the first request. For example, consider a situation where you make an initial request and the request times out. If you make the request again with the same request ID, the server can check if original operation with the same request ID was received, and if so, will ignore the second request. This prevents clients from accidentally creating duplicate commitments. The request ID must be a valid UUID with the exception that zero UUID is not supported (00000000-0000-0000-0000-000000000000).
     */
    requestId?: string;

    /**
     * Request body metadata
     */
    requestBody?: Schema$ManagementServer;
  }
  export interface Params$Resource$Projects$Locations$Managementservers$Delete extends StandardParameters {
    /**
     * Required. Name of the resource
     */
    name?: string;
    /**
     * Optional. An optional request ID to identify requests. Specify a unique request ID so that if you must retry your request, the server will know to ignore the request if it has already been completed. The server will guarantee that for at least 60 minutes after the first request. For example, consider a situation where you make an initial request and the request times out. If you make the request again with the same request ID, the server can check if original operation with the same request ID was received, and if so, will ignore the second request. This prevents clients from accidentally creating duplicate commitments. The request ID must be a valid UUID with the exception that zero UUID is not supported (00000000-0000-0000-0000-000000000000).
     */
    requestId?: string;
  }
  export interface Params$Resource$Projects$Locations$Managementservers$Get extends StandardParameters {
    /**
     * Required. Name of the management server resource name, in the format 'projects/{project_id\}/locations/{location\}/managementServers/{resource_name\}'
     */
    name?: string;
  }
  export interface Params$Resource$Projects$Locations$Managementservers$Getiampolicy extends StandardParameters {
    /**
     * Optional. The maximum policy version that will be used to format the policy. Valid values are 0, 1, and 3. Requests specifying an invalid value will be rejected. Requests for policies with any conditional role bindings must specify version 3. Policies with no conditional role bindings may specify any valid value or leave the field unset. The policy in the response might use the policy version that you specified, or it might use a lower policy version. For example, if you specify version 3, but the policy has no conditional role bindings, the response uses version 1. To learn which resources support conditions in their IAM policies, see the [IAM documentation](https://cloud.google.com/iam/help/conditions/resource-policies).
     */
    'options.requestedPolicyVersion'?: number;
    /**
     * REQUIRED: The resource for which the policy is being requested. See [Resource names](https://cloud.google.com/apis/design/resource_names) for the appropriate value for this field.
     */
    resource?: string;
  }
  export interface Params$Resource$Projects$Locations$Managementservers$List extends StandardParameters {
    /**
     * Optional. Filtering results.
     */
    filter?: string;
    /**
     * Optional. Hint for how to order the results.
     */
    orderBy?: string;
    /**
     * Optional. Requested page size. Server may return fewer items than requested. If unspecified, server will pick an appropriate default.
     */
    pageSize?: number;
    /**
     * Optional. A token identifying a page of results the server should return.
     */
    pageToken?: string;
    /**
     * Required. The project and location for which to retrieve management servers information, in the format 'projects/{project_id\}/locations/{location\}'. In Google Cloud Backup and DR, locations map to Google Cloud regions, for example **us-central1**. To retrieve management servers for all locations, use "-" for the '{location\}' value.
     */
    parent?: string;
  }
  export interface Params$Resource$Projects$Locations$Managementservers$Mscompliancemetadata extends StandardParameters {
    /**
     * Required. The project and location to be used to check CSS metadata for target project information, in the format 'projects/{project_id\}/locations/{location\}'. In Google Cloud Backup and DR, locations map to Google Cloud regions, for example **us-central1**.
     */
    parent?: string;

    /**
     * Request body metadata
     */
    requestBody?: Schema$FetchMsComplianceMetadataRequest;
  }
  export interface Params$Resource$Projects$Locations$Managementservers$Setiampolicy extends StandardParameters {
    /**
     * REQUIRED: The resource for which the policy is being specified. See [Resource names](https://cloud.google.com/apis/design/resource_names) for the appropriate value for this field.
     */
    resource?: string;

    /**
     * Request body metadata
     */
    requestBody?: Schema$SetIamPolicyRequest;
  }
  export interface Params$Resource$Projects$Locations$Managementservers$Testiampermissions extends StandardParameters {
    /**
     * REQUIRED: The resource for which the policy detail is being requested. See [Resource names](https://cloud.google.com/apis/design/resource_names) for the appropriate value for this field.
     */
    resource?: string;

    /**
     * Request body metadata
     */
    requestBody?: Schema$TestIamPermissionsRequest;
  }

  export class Resource$Projects$Locations$Operations {
    context: APIRequestContext;
    constructor(context: APIRequestContext) {
      this.context = context;
    }

    /**
     * Starts asynchronous cancellation on a long-running operation. The server makes a best effort to cancel the operation, but success is not guaranteed. If the server doesn't support this method, it returns `google.rpc.Code.UNIMPLEMENTED`. Clients can use Operations.GetOperation or other methods to check whether the cancellation succeeded or whether the operation completed despite cancellation. On successful cancellation, the operation is not deleted; instead, it becomes an operation with an Operation.error value with a google.rpc.Status.code of `1`, corresponding to `Code.CANCELLED`.
     * @example
     * ```js
     * // Before running the sample:
     * // - Enable the API at:
     * //   https://console.developers.google.com/apis/api/backupdr.googleapis.com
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
     * const backupdr = google.backupdr('v1beta');
     *
     * async function main() {
     *   const auth = new google.auth.GoogleAuth({
     *     // Scopes can be specified either as an array or as a single, space-delimited string.
     *     scopes: [
     *       'https://www.googleapis.com/auth/cloud-backupdr',
     *       'https://www.googleapis.com/auth/cloud-platform',
     *     ],
     *   });
     *
     *   // Acquire an auth client, and bind it to all future calls
     *   const authClient = await auth.getClient();
     *   google.options({auth: authClient});
     *
     *   // Do the magic
     *   const res = await backupdr.projects.locations.operations.cancel({
     *     // The name of the operation resource to be cancelled.
     *     name: 'projects/my-project/locations/my-location/operations/my-operation',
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
      params: Params$Resource$Projects$Locations$Operations$Cancel,
      options: StreamMethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Readable>>;
    cancel(
      params?: Params$Resource$Projects$Locations$Operations$Cancel,
      options?: MethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Schema$Empty>>;
    cancel(
      params: Params$Resource$Projects$Locations$Operations$Cancel,
      options: StreamMethodOptions | BodyResponseCallback<Readable>,
      callback: BodyResponseCallback<Readable>
    ): void;
    cancel(
      params: Params$Resource$Projects$Locations$Operations$Cancel,
      options: MethodOptions | BodyResponseCallback<Schema$Empty>,
      callback: BodyResponseCallback<Schema$Empty>
    ): void;
    cancel(
      params: Params$Resource$Projects$Locations$Operations$Cancel,
      callback: BodyResponseCallback<Schema$Empty>
    ): void;
    cancel(callback: BodyResponseCallback<Schema$Empty>): void;
    cancel(
      paramsOrCallback?:
        | Params$Resource$Projects$Locations$Operations$Cancel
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
        {}) as Params$Resource$Projects$Locations$Operations$Cancel;
      let options = (optionsOrCallback || {}) as MethodOptions;

      if (typeof paramsOrCallback === 'function') {
        callback = paramsOrCallback;
        params = {} as Params$Resource$Projects$Locations$Operations$Cancel;
        options = {};
      }

      if (typeof optionsOrCallback === 'function') {
        callback = optionsOrCallback;
        options = {};
      }

      const rootUrl = options.rootUrl || 'https://backupdr.googleapis.com/';
      const parameters = {
        options: Object.assign(
          {
            url: (rootUrl + '/v1beta/{+name}:cancel').replace(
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
        createAPIRequest<Schema$Empty>(
          parameters,
          callback as BodyResponseCallback<unknown>
        );
      } else {
        return createAPIRequest<Schema$Empty>(parameters);
      }
    }

    /**
     * Deletes a long-running operation. This method indicates that the client is no longer interested in the operation result. It does not cancel the operation. If the server doesn't support this method, it returns `google.rpc.Code.UNIMPLEMENTED`.
     * @example
     * ```js
     * // Before running the sample:
     * // - Enable the API at:
     * //   https://console.developers.google.com/apis/api/backupdr.googleapis.com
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
     * const backupdr = google.backupdr('v1beta');
     *
     * async function main() {
     *   const auth = new google.auth.GoogleAuth({
     *     // Scopes can be specified either as an array or as a single, space-delimited string.
     *     scopes: [
     *       'https://www.googleapis.com/auth/cloud-backupdr',
     *       'https://www.googleapis.com/auth/cloud-platform',
     *     ],
     *   });
     *
     *   // Acquire an auth client, and bind it to all future calls
     *   const authClient = await auth.getClient();
     *   google.options({auth: authClient});
     *
     *   // Do the magic
     *   const res = await backupdr.projects.locations.operations.delete({
     *     // The name of the operation resource to be deleted.
     *     name: 'projects/my-project/locations/my-location/operations/my-operation',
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
    delete(
      params: Params$Resource$Projects$Locations$Operations$Delete,
      options: StreamMethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Readable>>;
    delete(
      params?: Params$Resource$Projects$Locations$Operations$Delete,
      options?: MethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Schema$Empty>>;
    delete(
      params: Params$Resource$Projects$Locations$Operations$Delete,
      options: StreamMethodOptions | BodyResponseCallback<Readable>,
      callback: BodyResponseCallback<Readable>
    ): void;
    delete(
      params: Params$Resource$Projects$Locations$Operations$Delete,
      options: MethodOptions | BodyResponseCallback<Schema$Empty>,
      callback: BodyResponseCallback<Schema$Empty>
    ): void;
    delete(
      params: Params$Resource$Projects$Locations$Operations$Delete,
      callback: BodyResponseCallback<Schema$Empty>
    ): void;
    delete(callback: BodyResponseCallback<Schema$Empty>): void;
    delete(
      paramsOrCallback?:
        | Params$Resource$Projects$Locations$Operations$Delete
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
        {}) as Params$Resource$Projects$Locations$Operations$Delete;
      let options = (optionsOrCallback || {}) as MethodOptions;

      if (typeof paramsOrCallback === 'function') {
        callback = paramsOrCallback;
        params = {} as Params$Resource$Projects$Locations$Operations$Delete;
        options = {};
      }

      if (typeof optionsOrCallback === 'function') {
        callback = optionsOrCallback;
        options = {};
      }

      const rootUrl = options.rootUrl || 'https://backupdr.googleapis.com/';
      const parameters = {
        options: Object.assign(
          {
            url: (rootUrl + '/v1beta/{+name}').replace(/([^:]\/)\/+/g, '$1'),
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
     * Gets the latest state of a long-running operation. Clients can use this method to poll the operation result at intervals as recommended by the API service.
     * @example
     * ```js
     * // Before running the sample:
     * // - Enable the API at:
     * //   https://console.developers.google.com/apis/api/backupdr.googleapis.com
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
     * const backupdr = google.backupdr('v1beta');
     *
     * async function main() {
     *   const auth = new google.auth.GoogleAuth({
     *     // Scopes can be specified either as an array or as a single, space-delimited string.
     *     scopes: [
     *       'https://www.googleapis.com/auth/cloud-backupdr',
     *       'https://www.googleapis.com/auth/cloud-platform',
     *     ],
     *   });
     *
     *   // Acquire an auth client, and bind it to all future calls
     *   const authClient = await auth.getClient();
     *   google.options({auth: authClient});
     *
     *   // Do the magic
     *   const res = await backupdr.projects.locations.operations.get({
     *     // The name of the operation resource.
     *     name: 'projects/my-project/locations/my-location/operations/my-operation',
     *   });
     *   console.log(res.data);
     *
     *   // Example response
     *   // {
     *   //   "done": false,
     *   //   "error": {},
     *   //   "metadata": {},
     *   //   "name": "my_name",
     *   //   "response": {}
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
      params: Params$Resource$Projects$Locations$Operations$Get,
      options: StreamMethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Readable>>;
    get(
      params?: Params$Resource$Projects$Locations$Operations$Get,
      options?: MethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Schema$Operation>>;
    get(
      params: Params$Resource$Projects$Locations$Operations$Get,
      options: StreamMethodOptions | BodyResponseCallback<Readable>,
      callback: BodyResponseCallback<Readable>
    ): void;
    get(
      params: Params$Resource$Projects$Locations$Operations$Get,
      options: MethodOptions | BodyResponseCallback<Schema$Operation>,
      callback: BodyResponseCallback<Schema$Operation>
    ): void;
    get(
      params: Params$Resource$Projects$Locations$Operations$Get,
      callback: BodyResponseCallback<Schema$Operation>
    ): void;
    get(callback: BodyResponseCallback<Schema$Operation>): void;
    get(
      paramsOrCallback?:
        | Params$Resource$Projects$Locations$Operations$Get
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
        {}) as Params$Resource$Projects$Locations$Operations$Get;
      let options = (optionsOrCallback || {}) as MethodOptions;

      if (typeof paramsOrCallback === 'function') {
        callback = paramsOrCallback;
        params = {} as Params$Resource$Projects$Locations$Operations$Get;
        options = {};
      }

      if (typeof optionsOrCallback === 'function') {
        callback = optionsOrCallback;
        options = {};
      }

      const rootUrl = options.rootUrl || 'https://backupdr.googleapis.com/';
      const parameters = {
        options: Object.assign(
          {
            url: (rootUrl + '/v1beta/{+name}').replace(/([^:]\/)\/+/g, '$1'),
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
        createAPIRequest<Schema$Operation>(
          parameters,
          callback as BodyResponseCallback<unknown>
        );
      } else {
        return createAPIRequest<Schema$Operation>(parameters);
      }
    }

    /**
     * Lists operations that match the specified filter in the request. If the server doesn't support this method, it returns `UNIMPLEMENTED`.
     * @example
     * ```js
     * // Before running the sample:
     * // - Enable the API at:
     * //   https://console.developers.google.com/apis/api/backupdr.googleapis.com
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
     * const backupdr = google.backupdr('v1beta');
     *
     * async function main() {
     *   const auth = new google.auth.GoogleAuth({
     *     // Scopes can be specified either as an array or as a single, space-delimited string.
     *     scopes: [
     *       'https://www.googleapis.com/auth/cloud-backupdr',
     *       'https://www.googleapis.com/auth/cloud-platform',
     *     ],
     *   });
     *
     *   // Acquire an auth client, and bind it to all future calls
     *   const authClient = await auth.getClient();
     *   google.options({auth: authClient});
     *
     *   // Do the magic
     *   const res = await backupdr.projects.locations.operations.list({
     *     // The standard list filter.
     *     filter: 'placeholder-value',
     *     // The name of the operation's parent resource.
     *     name: 'projects/my-project/locations/my-location',
     *     // The standard list page size.
     *     pageSize: 'placeholder-value',
     *     // The standard list page token.
     *     pageToken: 'placeholder-value',
     *     // When set to `true`, operations that are reachable are returned as normal, and those that are unreachable are returned in the ListOperationsResponse.unreachable field. This can only be `true` when reading across collections. For example, when `parent` is set to `"projects/example/locations/-"`. This field is not supported by default and will result in an `UNIMPLEMENTED` error if set unless explicitly documented otherwise in service or product specific documentation.
     *     returnPartialSuccess: 'placeholder-value',
     *   });
     *   console.log(res.data);
     *
     *   // Example response
     *   // {
     *   //   "nextPageToken": "my_nextPageToken",
     *   //   "operations": [],
     *   //   "unreachable": []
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
      params: Params$Resource$Projects$Locations$Operations$List,
      options: StreamMethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Readable>>;
    list(
      params?: Params$Resource$Projects$Locations$Operations$List,
      options?: MethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Schema$ListOperationsResponse>>;
    list(
      params: Params$Resource$Projects$Locations$Operations$List,
      options: StreamMethodOptions | BodyResponseCallback<Readable>,
      callback: BodyResponseCallback<Readable>
    ): void;
    list(
      params: Params$Resource$Projects$Locations$Operations$List,
      options:
        MethodOptions | BodyResponseCallback<Schema$ListOperationsResponse>,
      callback: BodyResponseCallback<Schema$ListOperationsResponse>
    ): void;
    list(
      params: Params$Resource$Projects$Locations$Operations$List,
      callback: BodyResponseCallback<Schema$ListOperationsResponse>
    ): void;
    list(callback: BodyResponseCallback<Schema$ListOperationsResponse>): void;
    list(
      paramsOrCallback?:
        | Params$Resource$Projects$Locations$Operations$List
        | BodyResponseCallback<Schema$ListOperationsResponse>
        | BodyResponseCallback<Readable>,
      optionsOrCallback?:
        | MethodOptions
        | StreamMethodOptions
        | BodyResponseCallback<Schema$ListOperationsResponse>
        | BodyResponseCallback<Readable>,
      callback?:
        | BodyResponseCallback<Schema$ListOperationsResponse>
        | BodyResponseCallback<Readable>
    ):
      | void
      | Promise<GaxiosResponseWithHTTP2<Schema$ListOperationsResponse>>
      | Promise<GaxiosResponseWithHTTP2<Readable>> {
      let params = (paramsOrCallback ||
        {}) as Params$Resource$Projects$Locations$Operations$List;
      let options = (optionsOrCallback || {}) as MethodOptions;

      if (typeof paramsOrCallback === 'function') {
        callback = paramsOrCallback;
        params = {} as Params$Resource$Projects$Locations$Operations$List;
        options = {};
      }

      if (typeof optionsOrCallback === 'function') {
        callback = optionsOrCallback;
        options = {};
      }

      const rootUrl = options.rootUrl || 'https://backupdr.googleapis.com/';
      const parameters = {
        options: Object.assign(
          {
            url: (rootUrl + '/v1beta/{+name}/operations').replace(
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
        createAPIRequest<Schema$ListOperationsResponse>(
          parameters,
          callback as BodyResponseCallback<unknown>
        );
      } else {
        return createAPIRequest<Schema$ListOperationsResponse>(parameters);
      }
    }
  }

  export interface Params$Resource$Projects$Locations$Operations$Cancel extends StandardParameters {
    /**
     * The name of the operation resource to be cancelled.
     */
    name?: string;

    /**
     * Request body metadata
     */
    requestBody?: Schema$CancelOperationRequest;
  }
  export interface Params$Resource$Projects$Locations$Operations$Delete extends StandardParameters {
    /**
     * The name of the operation resource to be deleted.
     */
    name?: string;
  }
  export interface Params$Resource$Projects$Locations$Operations$Get extends StandardParameters {
    /**
     * The name of the operation resource.
     */
    name?: string;
  }
  export interface Params$Resource$Projects$Locations$Operations$List extends StandardParameters {
    /**
     * The standard list filter.
     */
    filter?: string;
    /**
     * The name of the operation's parent resource.
     */
    name?: string;
    /**
     * The standard list page size.
     */
    pageSize?: number;
    /**
     * The standard list page token.
     */
    pageToken?: string;
    /**
     * When set to `true`, operations that are reachable are returned as normal, and those that are unreachable are returned in the ListOperationsResponse.unreachable field. This can only be `true` when reading across collections. For example, when `parent` is set to `"projects/example/locations/-"`. This field is not supported by default and will result in an `UNIMPLEMENTED` error if set unless explicitly documented otherwise in service or product specific documentation.
     */
    returnPartialSuccess?: boolean;
  }

  export class Resource$Projects$Locations$Resourcebackupconfigs {
    context: APIRequestContext;
    constructor(context: APIRequestContext) {
      this.context = context;
    }

    /**
     * Fetches ResourceBackupConfigs.
     * @example
     * ```js
     * // Before running the sample:
     * // - Enable the API at:
     * //   https://console.developers.google.com/apis/api/backupdr.googleapis.com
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
     * const backupdr = google.backupdr('v1beta');
     *
     * async function main() {
     *   const auth = new google.auth.GoogleAuth({
     *     // Scopes can be specified either as an array or as a single, space-delimited string.
     *     scopes: [
     *       'https://www.googleapis.com/auth/cloud-backupdr',
     *       'https://www.googleapis.com/auth/cloud-platform',
     *     ],
     *   });
     *
     *   // Acquire an auth client, and bind it to all future calls
     *   const authClient = await auth.getClient();
     *   google.options({auth: authClient});
     *
     *   // Do the magic
     *   const res = await backupdr.projects.locations.resourceBackupConfigs.fetch({
     *     // Optional. Filtering results.
     *     filter: 'placeholder-value',
     *     // Optional. Hint for how to order the results.
     *     orderBy: 'placeholder-value',
     *     // Optional. Requested page size. Server may return fewer items than requested. If unspecified, server will use 100 as default. Maximum value is 500 and values above 500 will be coerced to 500.
     *     pageSize: 'placeholder-value',
     *     // Optional. A token identifying a page of results the server should return.
     *     pageToken: 'placeholder-value',
     *     // Required. The project, folder or organization and location for which to retrieve resource backup configs. Format: 'projects/{project_id\}/locations/{location\}', 'folders/{folder_id\}/locations/{location\}', or 'organizations/{organization_id\}/locations/{location\}'.
     *     parent: 'projects/my-project/locations/my-location',
     *   });
     *   console.log(res.data);
     *
     *   // Example response
     *   // {
     *   //   "nextPageToken": "my_nextPageToken",
     *   //   "resourceBackupConfigs": []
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
    fetch(
      params: Params$Resource$Projects$Locations$Resourcebackupconfigs$Fetch,
      options: StreamMethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Readable>>;
    fetch(
      params?: Params$Resource$Projects$Locations$Resourcebackupconfigs$Fetch,
      options?: MethodOptions
    ): Promise<
      GaxiosResponseWithHTTP2<Schema$FetchResourceBackupConfigsResponse>
    >;
    fetch(
      params: Params$Resource$Projects$Locations$Resourcebackupconfigs$Fetch,
      options: StreamMethodOptions | BodyResponseCallback<Readable>,
      callback: BodyResponseCallback<Readable>
    ): void;
    fetch(
      params: Params$Resource$Projects$Locations$Resourcebackupconfigs$Fetch,
      options:
        | MethodOptions
        | BodyResponseCallback<Schema$FetchResourceBackupConfigsResponse>,
      callback: BodyResponseCallback<Schema$FetchResourceBackupConfigsResponse>
    ): void;
    fetch(
      params: Params$Resource$Projects$Locations$Resourcebackupconfigs$Fetch,
      callback: BodyResponseCallback<Schema$FetchResourceBackupConfigsResponse>
    ): void;
    fetch(
      callback: BodyResponseCallback<Schema$FetchResourceBackupConfigsResponse>
    ): void;
    fetch(
      paramsOrCallback?:
        | Params$Resource$Projects$Locations$Resourcebackupconfigs$Fetch
        | BodyResponseCallback<Schema$FetchResourceBackupConfigsResponse>
        | BodyResponseCallback<Readable>,
      optionsOrCallback?:
        | MethodOptions
        | StreamMethodOptions
        | BodyResponseCallback<Schema$FetchResourceBackupConfigsResponse>
        | BodyResponseCallback<Readable>,
      callback?:
        | BodyResponseCallback<Schema$FetchResourceBackupConfigsResponse>
        | BodyResponseCallback<Readable>
    ):
      | void
      | Promise<
          GaxiosResponseWithHTTP2<Schema$FetchResourceBackupConfigsResponse>
        >
      | Promise<GaxiosResponseWithHTTP2<Readable>> {
      let params = (paramsOrCallback ||
        {}) as Params$Resource$Projects$Locations$Resourcebackupconfigs$Fetch;
      let options = (optionsOrCallback || {}) as MethodOptions;

      if (typeof paramsOrCallback === 'function') {
        callback = paramsOrCallback;
        params =
          {} as Params$Resource$Projects$Locations$Resourcebackupconfigs$Fetch;
        options = {};
      }

      if (typeof optionsOrCallback === 'function') {
        callback = optionsOrCallback;
        options = {};
      }

      const rootUrl = options.rootUrl || 'https://backupdr.googleapis.com/';
      const parameters = {
        options: Object.assign(
          {
            url: (
              rootUrl + '/v1beta/{+parent}/resourceBackupConfigs:fetch'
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
        createAPIRequest<Schema$FetchResourceBackupConfigsResponse>(
          parameters,
          callback as BodyResponseCallback<unknown>
        );
      } else {
        return createAPIRequest<Schema$FetchResourceBackupConfigsResponse>(
          parameters
        );
      }
    }

    /**
     * Lists ResourceBackupConfigs.
     * @example
     * ```js
     * // Before running the sample:
     * // - Enable the API at:
     * //   https://console.developers.google.com/apis/api/backupdr.googleapis.com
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
     * const backupdr = google.backupdr('v1beta');
     *
     * async function main() {
     *   const auth = new google.auth.GoogleAuth({
     *     // Scopes can be specified either as an array or as a single, space-delimited string.
     *     scopes: [
     *       'https://www.googleapis.com/auth/cloud-backupdr',
     *       'https://www.googleapis.com/auth/cloud-platform',
     *     ],
     *   });
     *
     *   // Acquire an auth client, and bind it to all future calls
     *   const authClient = await auth.getClient();
     *   google.options({auth: authClient});
     *
     *   // Do the magic
     *   const res = await backupdr.projects.locations.resourceBackupConfigs.list({
     *     // Optional. Filtering results.
     *     filter: 'placeholder-value',
     *     // Optional. Hint for how to order the results.
     *     orderBy: 'placeholder-value',
     *     // Optional. Requested page size. Server may return fewer items than requested. If unspecified, server will use 100 as default. Maximum value is 500 and values above 500 will be coerced to 500.
     *     pageSize: 'placeholder-value',
     *     // Optional. A token identifying a page of results the server should return.
     *     pageToken: 'placeholder-value',
     *     // Required. The project and location for which to retrieve resource backup configs. Format: 'projects/{project_id\}/locations/{location\}'. In Google Cloud Backup and DR, locations map to Google Cloud regions, for example **us-central1**.
     *     parent: 'projects/my-project/locations/my-location',
     *   });
     *   console.log(res.data);
     *
     *   // Example response
     *   // {
     *   //   "nextPageToken": "my_nextPageToken",
     *   //   "resourceBackupConfigs": []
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
      params: Params$Resource$Projects$Locations$Resourcebackupconfigs$List,
      options: StreamMethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Readable>>;
    list(
      params?: Params$Resource$Projects$Locations$Resourcebackupconfigs$List,
      options?: MethodOptions
    ): Promise<
      GaxiosResponseWithHTTP2<Schema$ListResourceBackupConfigsResponse>
    >;
    list(
      params: Params$Resource$Projects$Locations$Resourcebackupconfigs$List,
      options: StreamMethodOptions | BodyResponseCallback<Readable>,
      callback: BodyResponseCallback<Readable>
    ): void;
    list(
      params: Params$Resource$Projects$Locations$Resourcebackupconfigs$List,
      options:
        | MethodOptions
        | BodyResponseCallback<Schema$ListResourceBackupConfigsResponse>,
      callback: BodyResponseCallback<Schema$ListResourceBackupConfigsResponse>
    ): void;
    list(
      params: Params$Resource$Projects$Locations$Resourcebackupconfigs$List,
      callback: BodyResponseCallback<Schema$ListResourceBackupConfigsResponse>
    ): void;
    list(
      callback: BodyResponseCallback<Schema$ListResourceBackupConfigsResponse>
    ): void;
    list(
      paramsOrCallback?:
        | Params$Resource$Projects$Locations$Resourcebackupconfigs$List
        | BodyResponseCallback<Schema$ListResourceBackupConfigsResponse>
        | BodyResponseCallback<Readable>,
      optionsOrCallback?:
        | MethodOptions
        | StreamMethodOptions
        | BodyResponseCallback<Schema$ListResourceBackupConfigsResponse>
        | BodyResponseCallback<Readable>,
      callback?:
        | BodyResponseCallback<Schema$ListResourceBackupConfigsResponse>
        | BodyResponseCallback<Readable>
    ):
      | void
      | Promise<
          GaxiosResponseWithHTTP2<Schema$ListResourceBackupConfigsResponse>
        >
      | Promise<GaxiosResponseWithHTTP2<Readable>> {
      let params = (paramsOrCallback ||
        {}) as Params$Resource$Projects$Locations$Resourcebackupconfigs$List;
      let options = (optionsOrCallback || {}) as MethodOptions;

      if (typeof paramsOrCallback === 'function') {
        callback = paramsOrCallback;
        params =
          {} as Params$Resource$Projects$Locations$Resourcebackupconfigs$List;
        options = {};
      }

      if (typeof optionsOrCallback === 'function') {
        callback = optionsOrCallback;
        options = {};
      }

      const rootUrl = options.rootUrl || 'https://backupdr.googleapis.com/';
      const parameters = {
        options: Object.assign(
          {
            url: (rootUrl + '/v1beta/{+parent}/resourceBackupConfigs').replace(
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
        createAPIRequest<Schema$ListResourceBackupConfigsResponse>(
          parameters,
          callback as BodyResponseCallback<unknown>
        );
      } else {
        return createAPIRequest<Schema$ListResourceBackupConfigsResponse>(
          parameters
        );
      }
    }
  }

  export interface Params$Resource$Projects$Locations$Resourcebackupconfigs$Fetch extends StandardParameters {
    /**
     * Optional. Filtering results.
     */
    filter?: string;
    /**
     * Optional. Hint for how to order the results.
     */
    orderBy?: string;
    /**
     * Optional. Requested page size. Server may return fewer items than requested. If unspecified, server will use 100 as default. Maximum value is 500 and values above 500 will be coerced to 500.
     */
    pageSize?: number;
    /**
     * Optional. A token identifying a page of results the server should return.
     */
    pageToken?: string;
    /**
     * Required. The project, folder or organization and location for which to retrieve resource backup configs. Format: 'projects/{project_id\}/locations/{location\}', 'folders/{folder_id\}/locations/{location\}', or 'organizations/{organization_id\}/locations/{location\}'.
     */
    parent?: string;
  }
  export interface Params$Resource$Projects$Locations$Resourcebackupconfigs$List extends StandardParameters {
    /**
     * Optional. Filtering results.
     */
    filter?: string;
    /**
     * Optional. Hint for how to order the results.
     */
    orderBy?: string;
    /**
     * Optional. Requested page size. Server may return fewer items than requested. If unspecified, server will use 100 as default. Maximum value is 500 and values above 500 will be coerced to 500.
     */
    pageSize?: number;
    /**
     * Optional. A token identifying a page of results the server should return.
     */
    pageToken?: string;
    /**
     * Required. The project and location for which to retrieve resource backup configs. Format: 'projects/{project_id\}/locations/{location\}'. In Google Cloud Backup and DR, locations map to Google Cloud regions, for example **us-central1**.
     */
    parent?: string;
  }

  export class Resource$Projects$Locations$Restoretemplates {
    context: APIRequestContext;
    executions: Resource$Projects$Locations$Restoretemplates$Executions;
    constructor(context: APIRequestContext) {
      this.context = context;
      this.executions =
        new Resource$Projects$Locations$Restoretemplates$Executions(
          this.context
        );
    }

    /**
     * Creates a new RestoreTemplate in a given project and location.
     * @example
     * ```js
     * // Before running the sample:
     * // - Enable the API at:
     * //   https://console.developers.google.com/apis/api/backupdr.googleapis.com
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
     * const backupdr = google.backupdr('v1beta');
     *
     * async function main() {
     *   const auth = new google.auth.GoogleAuth({
     *     // Scopes can be specified either as an array or as a single, space-delimited string.
     *     scopes: [
     *       'https://www.googleapis.com/auth/cloud-backupdr',
     *       'https://www.googleapis.com/auth/cloud-platform',
     *     ],
     *   });
     *
     *   // Acquire an auth client, and bind it to all future calls
     *   const authClient = await auth.getClient();
     *   google.options({auth: authClient});
     *
     *   // Do the magic
     *   const res = await backupdr.projects.locations.restoreTemplates.create({
     *     // Required. The restore template project and location in the format 'projects/{project_id\}/locations/{location\}'.
     *     parent: 'projects/my-project/locations/my-location',
     *     // Optional. An optional request ID to identify requests. Specify a unique request ID so that if you must retry your request, the server will know to ignore the request if it has already been completed. The request ID must be a valid UUID with the exception that zero UUID is not supported (00000000-0000-0000-0000-000000000000).
     *     requestId: 'placeholder-value',
     *     // Required. The ID of the restore template to create. The ID must be unique for the specified project and location.
     *     restoreTemplateId: 'placeholder-value',
     *
     *     // Request body metadata
     *     requestBody: {
     *       // request body parameters
     *       // {
     *       //   "backupSelectionConfig": {},
     *       //   "createTime": "my_createTime",
     *       //   "description": "my_description",
     *       //   "etag": "my_etag",
     *       //   "executionSummary": {},
     *       //   "labels": {},
     *       //   "name": "my_name",
     *       //   "postRestoreConfig": {},
     *       //   "preRestoreConfig": {},
     *       //   "resourceType": "my_resourceType",
     *       //   "restoreProperties": {},
     *       //   "state": "my_state",
     *       //   "updateTime": "my_updateTime",
     *       //   "verificationConfig": {}
     *       // }
     *     },
     *   });
     *   console.log(res.data);
     *
     *   // Example response
     *   // {
     *   //   "done": false,
     *   //   "error": {},
     *   //   "metadata": {},
     *   //   "name": "my_name",
     *   //   "response": {}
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
      params: Params$Resource$Projects$Locations$Restoretemplates$Create,
      options: StreamMethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Readable>>;
    create(
      params?: Params$Resource$Projects$Locations$Restoretemplates$Create,
      options?: MethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Schema$Operation>>;
    create(
      params: Params$Resource$Projects$Locations$Restoretemplates$Create,
      options: StreamMethodOptions | BodyResponseCallback<Readable>,
      callback: BodyResponseCallback<Readable>
    ): void;
    create(
      params: Params$Resource$Projects$Locations$Restoretemplates$Create,
      options: MethodOptions | BodyResponseCallback<Schema$Operation>,
      callback: BodyResponseCallback<Schema$Operation>
    ): void;
    create(
      params: Params$Resource$Projects$Locations$Restoretemplates$Create,
      callback: BodyResponseCallback<Schema$Operation>
    ): void;
    create(callback: BodyResponseCallback<Schema$Operation>): void;
    create(
      paramsOrCallback?:
        | Params$Resource$Projects$Locations$Restoretemplates$Create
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
        {}) as Params$Resource$Projects$Locations$Restoretemplates$Create;
      let options = (optionsOrCallback || {}) as MethodOptions;

      if (typeof paramsOrCallback === 'function') {
        callback = paramsOrCallback;
        params =
          {} as Params$Resource$Projects$Locations$Restoretemplates$Create;
        options = {};
      }

      if (typeof optionsOrCallback === 'function') {
        callback = optionsOrCallback;
        options = {};
      }

      const rootUrl = options.rootUrl || 'https://backupdr.googleapis.com/';
      const parameters = {
        options: Object.assign(
          {
            url: (rootUrl + '/v1beta/{+parent}/restoreTemplates').replace(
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
     * Deletes a RestoreTemplate.
     * @example
     * ```js
     * // Before running the sample:
     * // - Enable the API at:
     * //   https://console.developers.google.com/apis/api/backupdr.googleapis.com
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
     * const backupdr = google.backupdr('v1beta');
     *
     * async function main() {
     *   const auth = new google.auth.GoogleAuth({
     *     // Scopes can be specified either as an array or as a single, space-delimited string.
     *     scopes: [
     *       'https://www.googleapis.com/auth/cloud-backupdr',
     *       'https://www.googleapis.com/auth/cloud-platform',
     *     ],
     *   });
     *
     *   // Acquire an auth client, and bind it to all future calls
     *   const authClient = await auth.getClient();
     *   google.options({auth: authClient});
     *
     *   // Do the magic
     *   const res = await backupdr.projects.locations.restoreTemplates.delete({
     *     // Optional. If set to true, any child RestoreTemplateExecutions will also be deleted. If false and the RestoreTemplate has any child executions, the request will fail.
     *     force: 'placeholder-value',
     *     // Required. The name of the restore template to delete. Format: 'projects/{project_id\}/locations/{location\}/restoreTemplates/{restore_template_id\}'
     *     name: 'projects/my-project/locations/my-location/restoreTemplates/my-restoreTemplate',
     *     // Optional. An optional request ID to identify requests. Specify a unique request ID so that if you must retry your request, the server will know to ignore the request if it has already been completed. The request ID must be a valid UUID with the exception that zero UUID is not supported (00000000-0000-0000-0000-000000000000).
     *     requestId: 'placeholder-value',
     *   });
     *   console.log(res.data);
     *
     *   // Example response
     *   // {
     *   //   "done": false,
     *   //   "error": {},
     *   //   "metadata": {},
     *   //   "name": "my_name",
     *   //   "response": {}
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
      params: Params$Resource$Projects$Locations$Restoretemplates$Delete,
      options: StreamMethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Readable>>;
    delete(
      params?: Params$Resource$Projects$Locations$Restoretemplates$Delete,
      options?: MethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Schema$Operation>>;
    delete(
      params: Params$Resource$Projects$Locations$Restoretemplates$Delete,
      options: StreamMethodOptions | BodyResponseCallback<Readable>,
      callback: BodyResponseCallback<Readable>
    ): void;
    delete(
      params: Params$Resource$Projects$Locations$Restoretemplates$Delete,
      options: MethodOptions | BodyResponseCallback<Schema$Operation>,
      callback: BodyResponseCallback<Schema$Operation>
    ): void;
    delete(
      params: Params$Resource$Projects$Locations$Restoretemplates$Delete,
      callback: BodyResponseCallback<Schema$Operation>
    ): void;
    delete(callback: BodyResponseCallback<Schema$Operation>): void;
    delete(
      paramsOrCallback?:
        | Params$Resource$Projects$Locations$Restoretemplates$Delete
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
        {}) as Params$Resource$Projects$Locations$Restoretemplates$Delete;
      let options = (optionsOrCallback || {}) as MethodOptions;

      if (typeof paramsOrCallback === 'function') {
        callback = paramsOrCallback;
        params =
          {} as Params$Resource$Projects$Locations$Restoretemplates$Delete;
        options = {};
      }

      if (typeof optionsOrCallback === 'function') {
        callback = optionsOrCallback;
        options = {};
      }

      const rootUrl = options.rootUrl || 'https://backupdr.googleapis.com/';
      const parameters = {
        options: Object.assign(
          {
            url: (rootUrl + '/v1beta/{+name}').replace(/([^:]\/)\/+/g, '$1'),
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
     * Gets details of a RestoreTemplate.
     * @example
     * ```js
     * // Before running the sample:
     * // - Enable the API at:
     * //   https://console.developers.google.com/apis/api/backupdr.googleapis.com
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
     * const backupdr = google.backupdr('v1beta');
     *
     * async function main() {
     *   const auth = new google.auth.GoogleAuth({
     *     // Scopes can be specified either as an array or as a single, space-delimited string.
     *     scopes: [
     *       'https://www.googleapis.com/auth/cloud-backupdr',
     *       'https://www.googleapis.com/auth/cloud-platform',
     *     ],
     *   });
     *
     *   // Acquire an auth client, and bind it to all future calls
     *   const authClient = await auth.getClient();
     *   google.options({auth: authClient});
     *
     *   // Do the magic
     *   const res = await backupdr.projects.locations.restoreTemplates.get({
     *     // Required. The name of the restore template to retrieve. Format: 'projects/{project_id\}/locations/{location\}/restoreTemplates/{restore_template_id\}'
     *     name: 'projects/my-project/locations/my-location/restoreTemplates/my-restoreTemplate',
     *   });
     *   console.log(res.data);
     *
     *   // Example response
     *   // {
     *   //   "backupSelectionConfig": {},
     *   //   "createTime": "my_createTime",
     *   //   "description": "my_description",
     *   //   "etag": "my_etag",
     *   //   "executionSummary": {},
     *   //   "labels": {},
     *   //   "name": "my_name",
     *   //   "postRestoreConfig": {},
     *   //   "preRestoreConfig": {},
     *   //   "resourceType": "my_resourceType",
     *   //   "restoreProperties": {},
     *   //   "state": "my_state",
     *   //   "updateTime": "my_updateTime",
     *   //   "verificationConfig": {}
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
      params: Params$Resource$Projects$Locations$Restoretemplates$Get,
      options: StreamMethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Readable>>;
    get(
      params?: Params$Resource$Projects$Locations$Restoretemplates$Get,
      options?: MethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Schema$RestoreTemplate>>;
    get(
      params: Params$Resource$Projects$Locations$Restoretemplates$Get,
      options: StreamMethodOptions | BodyResponseCallback<Readable>,
      callback: BodyResponseCallback<Readable>
    ): void;
    get(
      params: Params$Resource$Projects$Locations$Restoretemplates$Get,
      options: MethodOptions | BodyResponseCallback<Schema$RestoreTemplate>,
      callback: BodyResponseCallback<Schema$RestoreTemplate>
    ): void;
    get(
      params: Params$Resource$Projects$Locations$Restoretemplates$Get,
      callback: BodyResponseCallback<Schema$RestoreTemplate>
    ): void;
    get(callback: BodyResponseCallback<Schema$RestoreTemplate>): void;
    get(
      paramsOrCallback?:
        | Params$Resource$Projects$Locations$Restoretemplates$Get
        | BodyResponseCallback<Schema$RestoreTemplate>
        | BodyResponseCallback<Readable>,
      optionsOrCallback?:
        | MethodOptions
        | StreamMethodOptions
        | BodyResponseCallback<Schema$RestoreTemplate>
        | BodyResponseCallback<Readable>,
      callback?:
        | BodyResponseCallback<Schema$RestoreTemplate>
        | BodyResponseCallback<Readable>
    ):
      | void
      | Promise<GaxiosResponseWithHTTP2<Schema$RestoreTemplate>>
      | Promise<GaxiosResponseWithHTTP2<Readable>> {
      let params = (paramsOrCallback ||
        {}) as Params$Resource$Projects$Locations$Restoretemplates$Get;
      let options = (optionsOrCallback || {}) as MethodOptions;

      if (typeof paramsOrCallback === 'function') {
        callback = paramsOrCallback;
        params = {} as Params$Resource$Projects$Locations$Restoretemplates$Get;
        options = {};
      }

      if (typeof optionsOrCallback === 'function') {
        callback = optionsOrCallback;
        options = {};
      }

      const rootUrl = options.rootUrl || 'https://backupdr.googleapis.com/';
      const parameters = {
        options: Object.assign(
          {
            url: (rootUrl + '/v1beta/{+name}').replace(/([^:]\/)\/+/g, '$1'),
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
        createAPIRequest<Schema$RestoreTemplate>(
          parameters,
          callback as BodyResponseCallback<unknown>
        );
      } else {
        return createAPIRequest<Schema$RestoreTemplate>(parameters);
      }
    }

    /**
     * Lists RestoreTemplates in a given project and location.
     * @example
     * ```js
     * // Before running the sample:
     * // - Enable the API at:
     * //   https://console.developers.google.com/apis/api/backupdr.googleapis.com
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
     * const backupdr = google.backupdr('v1beta');
     *
     * async function main() {
     *   const auth = new google.auth.GoogleAuth({
     *     // Scopes can be specified either as an array or as a single, space-delimited string.
     *     scopes: [
     *       'https://www.googleapis.com/auth/cloud-backupdr',
     *       'https://www.googleapis.com/auth/cloud-platform',
     *     ],
     *   });
     *
     *   // Acquire an auth client, and bind it to all future calls
     *   const authClient = await auth.getClient();
     *   google.options({auth: authClient});
     *
     *   // Do the magic
     *   const res = await backupdr.projects.locations.restoreTemplates.list({
     *     // Optional. Field match expression used to filter the results.
     *     filter: 'placeholder-value',
     *     // Optional. Field by which to sort the results.
     *     orderBy: 'placeholder-value',
     *     // Optional. The maximum number of items to return.
     *     pageSize: 'placeholder-value',
     *     // Optional. A page token, received from a previous `ListRestoreTemplates` call.
     *     pageToken: 'placeholder-value',
     *     // Required. The project and location from which to list the restore templates. Format: `projects/{project\}/locations/{location\}`.
     *     parent: 'projects/my-project/locations/my-location',
     *   });
     *   console.log(res.data);
     *
     *   // Example response
     *   // {
     *   //   "nextPageToken": "my_nextPageToken",
     *   //   "restoreTemplates": [],
     *   //   "unreachable": []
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
      params: Params$Resource$Projects$Locations$Restoretemplates$List,
      options: StreamMethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Readable>>;
    list(
      params?: Params$Resource$Projects$Locations$Restoretemplates$List,
      options?: MethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Schema$ListRestoreTemplatesResponse>>;
    list(
      params: Params$Resource$Projects$Locations$Restoretemplates$List,
      options: StreamMethodOptions | BodyResponseCallback<Readable>,
      callback: BodyResponseCallback<Readable>
    ): void;
    list(
      params: Params$Resource$Projects$Locations$Restoretemplates$List,
      options:
        | MethodOptions
        | BodyResponseCallback<Schema$ListRestoreTemplatesResponse>,
      callback: BodyResponseCallback<Schema$ListRestoreTemplatesResponse>
    ): void;
    list(
      params: Params$Resource$Projects$Locations$Restoretemplates$List,
      callback: BodyResponseCallback<Schema$ListRestoreTemplatesResponse>
    ): void;
    list(
      callback: BodyResponseCallback<Schema$ListRestoreTemplatesResponse>
    ): void;
    list(
      paramsOrCallback?:
        | Params$Resource$Projects$Locations$Restoretemplates$List
        | BodyResponseCallback<Schema$ListRestoreTemplatesResponse>
        | BodyResponseCallback<Readable>,
      optionsOrCallback?:
        | MethodOptions
        | StreamMethodOptions
        | BodyResponseCallback<Schema$ListRestoreTemplatesResponse>
        | BodyResponseCallback<Readable>,
      callback?:
        | BodyResponseCallback<Schema$ListRestoreTemplatesResponse>
        | BodyResponseCallback<Readable>
    ):
      | void
      | Promise<GaxiosResponseWithHTTP2<Schema$ListRestoreTemplatesResponse>>
      | Promise<GaxiosResponseWithHTTP2<Readable>> {
      let params = (paramsOrCallback ||
        {}) as Params$Resource$Projects$Locations$Restoretemplates$List;
      let options = (optionsOrCallback || {}) as MethodOptions;

      if (typeof paramsOrCallback === 'function') {
        callback = paramsOrCallback;
        params = {} as Params$Resource$Projects$Locations$Restoretemplates$List;
        options = {};
      }

      if (typeof optionsOrCallback === 'function') {
        callback = optionsOrCallback;
        options = {};
      }

      const rootUrl = options.rootUrl || 'https://backupdr.googleapis.com/';
      const parameters = {
        options: Object.assign(
          {
            url: (rootUrl + '/v1beta/{+parent}/restoreTemplates').replace(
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
        createAPIRequest<Schema$ListRestoreTemplatesResponse>(
          parameters,
          callback as BodyResponseCallback<unknown>
        );
      } else {
        return createAPIRequest<Schema$ListRestoreTemplatesResponse>(
          parameters
        );
      }
    }

    /**
     * Updates the settings of a RestoreTemplate.
     * @example
     * ```js
     * // Before running the sample:
     * // - Enable the API at:
     * //   https://console.developers.google.com/apis/api/backupdr.googleapis.com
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
     * const backupdr = google.backupdr('v1beta');
     *
     * async function main() {
     *   const auth = new google.auth.GoogleAuth({
     *     // Scopes can be specified either as an array or as a single, space-delimited string.
     *     scopes: [
     *       'https://www.googleapis.com/auth/cloud-backupdr',
     *       'https://www.googleapis.com/auth/cloud-platform',
     *     ],
     *   });
     *
     *   // Acquire an auth client, and bind it to all future calls
     *   const authClient = await auth.getClient();
     *   google.options({auth: authClient});
     *
     *   // Do the magic
     *   const res = await backupdr.projects.locations.restoreTemplates.patch({
     *     // Identifier. The resource name of the RestoreTemplate.
     *     name: 'projects/my-project/locations/my-location/restoreTemplates/my-restoreTemplate',
     *     // Optional. An optional request ID to identify requests. Specify a unique request ID so that if you must retry your request, the server will know to ignore the request if it has already been completed. The request ID must be a valid UUID with the exception that zero UUID is not supported (00000000-0000-0000-0000-000000000000).
     *     requestId: 'placeholder-value',
     *     // Optional. The list of fields to update. Field mask is used to specify the fields to be overwritten in the RestoreTemplate resource by the update. The fields specified in the update_mask are relative to the resource, not the full request. A field will be overwritten if it is in the mask.
     *     updateMask: 'placeholder-value',
     *     // Optional. Only validate the request, but do not perform mutations. The default is 'false'.
     *     validateOnly: 'placeholder-value',
     *
     *     // Request body metadata
     *     requestBody: {
     *       // request body parameters
     *       // {
     *       //   "backupSelectionConfig": {},
     *       //   "createTime": "my_createTime",
     *       //   "description": "my_description",
     *       //   "etag": "my_etag",
     *       //   "executionSummary": {},
     *       //   "labels": {},
     *       //   "name": "my_name",
     *       //   "postRestoreConfig": {},
     *       //   "preRestoreConfig": {},
     *       //   "resourceType": "my_resourceType",
     *       //   "restoreProperties": {},
     *       //   "state": "my_state",
     *       //   "updateTime": "my_updateTime",
     *       //   "verificationConfig": {}
     *       // }
     *     },
     *   });
     *   console.log(res.data);
     *
     *   // Example response
     *   // {
     *   //   "done": false,
     *   //   "error": {},
     *   //   "metadata": {},
     *   //   "name": "my_name",
     *   //   "response": {}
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
      params: Params$Resource$Projects$Locations$Restoretemplates$Patch,
      options: StreamMethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Readable>>;
    patch(
      params?: Params$Resource$Projects$Locations$Restoretemplates$Patch,
      options?: MethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Schema$Operation>>;
    patch(
      params: Params$Resource$Projects$Locations$Restoretemplates$Patch,
      options: StreamMethodOptions | BodyResponseCallback<Readable>,
      callback: BodyResponseCallback<Readable>
    ): void;
    patch(
      params: Params$Resource$Projects$Locations$Restoretemplates$Patch,
      options: MethodOptions | BodyResponseCallback<Schema$Operation>,
      callback: BodyResponseCallback<Schema$Operation>
    ): void;
    patch(
      params: Params$Resource$Projects$Locations$Restoretemplates$Patch,
      callback: BodyResponseCallback<Schema$Operation>
    ): void;
    patch(callback: BodyResponseCallback<Schema$Operation>): void;
    patch(
      paramsOrCallback?:
        | Params$Resource$Projects$Locations$Restoretemplates$Patch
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
        {}) as Params$Resource$Projects$Locations$Restoretemplates$Patch;
      let options = (optionsOrCallback || {}) as MethodOptions;

      if (typeof paramsOrCallback === 'function') {
        callback = paramsOrCallback;
        params =
          {} as Params$Resource$Projects$Locations$Restoretemplates$Patch;
        options = {};
      }

      if (typeof optionsOrCallback === 'function') {
        callback = optionsOrCallback;
        options = {};
      }

      const rootUrl = options.rootUrl || 'https://backupdr.googleapis.com/';
      const parameters = {
        options: Object.assign(
          {
            url: (rootUrl + '/v1beta/{+name}').replace(/([^:]\/)\/+/g, '$1'),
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

    /**
     * Runs a RestoreTemplate.
     * @example
     * ```js
     * // Before running the sample:
     * // - Enable the API at:
     * //   https://console.developers.google.com/apis/api/backupdr.googleapis.com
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
     * const backupdr = google.backupdr('v1beta');
     *
     * async function main() {
     *   const auth = new google.auth.GoogleAuth({
     *     // Scopes can be specified either as an array or as a single, space-delimited string.
     *     scopes: [
     *       'https://www.googleapis.com/auth/cloud-backupdr',
     *       'https://www.googleapis.com/auth/cloud-platform',
     *     ],
     *   });
     *
     *   // Acquire an auth client, and bind it to all future calls
     *   const authClient = await auth.getClient();
     *   google.options({auth: authClient});
     *
     *   // Do the magic
     *   const res = await backupdr.projects.locations.restoreTemplates.run({
     *     // Required. The name of the restore template to run. Format: 'projects/{project_id\}/locations/{location\}/restoreTemplates/{restore_template_id\}'
     *     name: 'projects/my-project/locations/my-location/restoreTemplates/my-restoreTemplate',
     *
     *     // Request body metadata
     *     requestBody: {
     *       // request body parameters
     *       // {
     *       //   "backup": "my_backup",
     *       //   "requestId": "my_requestId"
     *       // }
     *     },
     *   });
     *   console.log(res.data);
     *
     *   // Example response
     *   // {
     *   //   "done": false,
     *   //   "error": {},
     *   //   "metadata": {},
     *   //   "name": "my_name",
     *   //   "response": {}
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
    run(
      params: Params$Resource$Projects$Locations$Restoretemplates$Run,
      options: StreamMethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Readable>>;
    run(
      params?: Params$Resource$Projects$Locations$Restoretemplates$Run,
      options?: MethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Schema$Operation>>;
    run(
      params: Params$Resource$Projects$Locations$Restoretemplates$Run,
      options: StreamMethodOptions | BodyResponseCallback<Readable>,
      callback: BodyResponseCallback<Readable>
    ): void;
    run(
      params: Params$Resource$Projects$Locations$Restoretemplates$Run,
      options: MethodOptions | BodyResponseCallback<Schema$Operation>,
      callback: BodyResponseCallback<Schema$Operation>
    ): void;
    run(
      params: Params$Resource$Projects$Locations$Restoretemplates$Run,
      callback: BodyResponseCallback<Schema$Operation>
    ): void;
    run(callback: BodyResponseCallback<Schema$Operation>): void;
    run(
      paramsOrCallback?:
        | Params$Resource$Projects$Locations$Restoretemplates$Run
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
        {}) as Params$Resource$Projects$Locations$Restoretemplates$Run;
      let options = (optionsOrCallback || {}) as MethodOptions;

      if (typeof paramsOrCallback === 'function') {
        callback = paramsOrCallback;
        params = {} as Params$Resource$Projects$Locations$Restoretemplates$Run;
        options = {};
      }

      if (typeof optionsOrCallback === 'function') {
        callback = optionsOrCallback;
        options = {};
      }

      const rootUrl = options.rootUrl || 'https://backupdr.googleapis.com/';
      const parameters = {
        options: Object.assign(
          {
            url: (rootUrl + '/v1beta/{+name}:run').replace(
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

  export interface Params$Resource$Projects$Locations$Restoretemplates$Create extends StandardParameters {
    /**
     * Required. The restore template project and location in the format 'projects/{project_id\}/locations/{location\}'.
     */
    parent?: string;
    /**
     * Optional. An optional request ID to identify requests. Specify a unique request ID so that if you must retry your request, the server will know to ignore the request if it has already been completed. The request ID must be a valid UUID with the exception that zero UUID is not supported (00000000-0000-0000-0000-000000000000).
     */
    requestId?: string;
    /**
     * Required. The ID of the restore template to create. The ID must be unique for the specified project and location.
     */
    restoreTemplateId?: string;

    /**
     * Request body metadata
     */
    requestBody?: Schema$RestoreTemplate;
  }
  export interface Params$Resource$Projects$Locations$Restoretemplates$Delete extends StandardParameters {
    /**
     * Optional. If set to true, any child RestoreTemplateExecutions will also be deleted. If false and the RestoreTemplate has any child executions, the request will fail.
     */
    force?: boolean;
    /**
     * Required. The name of the restore template to delete. Format: 'projects/{project_id\}/locations/{location\}/restoreTemplates/{restore_template_id\}'
     */
    name?: string;
    /**
     * Optional. An optional request ID to identify requests. Specify a unique request ID so that if you must retry your request, the server will know to ignore the request if it has already been completed. The request ID must be a valid UUID with the exception that zero UUID is not supported (00000000-0000-0000-0000-000000000000).
     */
    requestId?: string;
  }
  export interface Params$Resource$Projects$Locations$Restoretemplates$Get extends StandardParameters {
    /**
     * Required. The name of the restore template to retrieve. Format: 'projects/{project_id\}/locations/{location\}/restoreTemplates/{restore_template_id\}'
     */
    name?: string;
  }
  export interface Params$Resource$Projects$Locations$Restoretemplates$List extends StandardParameters {
    /**
     * Optional. Field match expression used to filter the results.
     */
    filter?: string;
    /**
     * Optional. Field by which to sort the results.
     */
    orderBy?: string;
    /**
     * Optional. The maximum number of items to return.
     */
    pageSize?: number;
    /**
     * Optional. A page token, received from a previous `ListRestoreTemplates` call.
     */
    pageToken?: string;
    /**
     * Required. The project and location from which to list the restore templates. Format: `projects/{project\}/locations/{location\}`.
     */
    parent?: string;
  }
  export interface Params$Resource$Projects$Locations$Restoretemplates$Patch extends StandardParameters {
    /**
     * Identifier. The resource name of the RestoreTemplate.
     */
    name?: string;
    /**
     * Optional. An optional request ID to identify requests. Specify a unique request ID so that if you must retry your request, the server will know to ignore the request if it has already been completed. The request ID must be a valid UUID with the exception that zero UUID is not supported (00000000-0000-0000-0000-000000000000).
     */
    requestId?: string;
    /**
     * Optional. The list of fields to update. Field mask is used to specify the fields to be overwritten in the RestoreTemplate resource by the update. The fields specified in the update_mask are relative to the resource, not the full request. A field will be overwritten if it is in the mask.
     */
    updateMask?: string;
    /**
     * Optional. Only validate the request, but do not perform mutations. The default is 'false'.
     */
    validateOnly?: boolean;

    /**
     * Request body metadata
     */
    requestBody?: Schema$RestoreTemplate;
  }
  export interface Params$Resource$Projects$Locations$Restoretemplates$Run extends StandardParameters {
    /**
     * Required. The name of the restore template to run. Format: 'projects/{project_id\}/locations/{location\}/restoreTemplates/{restore_template_id\}'
     */
    name?: string;

    /**
     * Request body metadata
     */
    requestBody?: Schema$RunRestoreTemplateRequest;
  }

  export class Resource$Projects$Locations$Restoretemplates$Executions {
    context: APIRequestContext;
    constructor(context: APIRequestContext) {
      this.context = context;
    }

    /**
     * Gets details of a RestoreTemplateExecution.
     * @example
     * ```js
     * // Before running the sample:
     * // - Enable the API at:
     * //   https://console.developers.google.com/apis/api/backupdr.googleapis.com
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
     * const backupdr = google.backupdr('v1beta');
     *
     * async function main() {
     *   const auth = new google.auth.GoogleAuth({
     *     // Scopes can be specified either as an array or as a single, space-delimited string.
     *     scopes: [
     *       'https://www.googleapis.com/auth/cloud-backupdr',
     *       'https://www.googleapis.com/auth/cloud-platform',
     *     ],
     *   });
     *
     *   // Acquire an auth client, and bind it to all future calls
     *   const authClient = await auth.getClient();
     *   google.options({auth: authClient});
     *
     *   // Do the magic
     *   const res = await backupdr.projects.locations.restoreTemplates.executions.get(
     *     {
     *       // Required. The name of the restore template execution to retrieve. Format: 'projects/{project_id\}/locations/{location\}/restoreTemplates/{restore_template_id\}/executions/{execution_id\}'
     *       name: 'projects/my-project/locations/my-location/restoreTemplates/my-restoreTemplate/executions/my-execution',
     *     },
     *   );
     *   console.log(res.data);
     *
     *   // Example response
     *   // {
     *   //   "cleanupPhaseInfo": {},
     *   //   "createTime": "my_createTime",
     *   //   "name": "my_name",
     *   //   "phase": "my_phase",
     *   //   "postRestorePhaseInfo": {},
     *   //   "preRestorePhaseInfo": {},
     *   //   "preparePhaseInfo": {},
     *   //   "resourceType": "my_resourceType",
     *   //   "restorePhaseInfo": {},
     *   //   "state": "my_state",
     *   //   "type": "my_type",
     *   //   "updateTime": "my_updateTime",
     *   //   "verificationPhaseInfo": {}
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
      params: Params$Resource$Projects$Locations$Restoretemplates$Executions$Get,
      options: StreamMethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Readable>>;
    get(
      params?: Params$Resource$Projects$Locations$Restoretemplates$Executions$Get,
      options?: MethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Schema$RestoreTemplateExecution>>;
    get(
      params: Params$Resource$Projects$Locations$Restoretemplates$Executions$Get,
      options: StreamMethodOptions | BodyResponseCallback<Readable>,
      callback: BodyResponseCallback<Readable>
    ): void;
    get(
      params: Params$Resource$Projects$Locations$Restoretemplates$Executions$Get,
      options:
        MethodOptions | BodyResponseCallback<Schema$RestoreTemplateExecution>,
      callback: BodyResponseCallback<Schema$RestoreTemplateExecution>
    ): void;
    get(
      params: Params$Resource$Projects$Locations$Restoretemplates$Executions$Get,
      callback: BodyResponseCallback<Schema$RestoreTemplateExecution>
    ): void;
    get(callback: BodyResponseCallback<Schema$RestoreTemplateExecution>): void;
    get(
      paramsOrCallback?:
        | Params$Resource$Projects$Locations$Restoretemplates$Executions$Get
        | BodyResponseCallback<Schema$RestoreTemplateExecution>
        | BodyResponseCallback<Readable>,
      optionsOrCallback?:
        | MethodOptions
        | StreamMethodOptions
        | BodyResponseCallback<Schema$RestoreTemplateExecution>
        | BodyResponseCallback<Readable>,
      callback?:
        | BodyResponseCallback<Schema$RestoreTemplateExecution>
        | BodyResponseCallback<Readable>
    ):
      | void
      | Promise<GaxiosResponseWithHTTP2<Schema$RestoreTemplateExecution>>
      | Promise<GaxiosResponseWithHTTP2<Readable>> {
      let params = (paramsOrCallback ||
        {}) as Params$Resource$Projects$Locations$Restoretemplates$Executions$Get;
      let options = (optionsOrCallback || {}) as MethodOptions;

      if (typeof paramsOrCallback === 'function') {
        callback = paramsOrCallback;
        params =
          {} as Params$Resource$Projects$Locations$Restoretemplates$Executions$Get;
        options = {};
      }

      if (typeof optionsOrCallback === 'function') {
        callback = optionsOrCallback;
        options = {};
      }

      const rootUrl = options.rootUrl || 'https://backupdr.googleapis.com/';
      const parameters = {
        options: Object.assign(
          {
            url: (rootUrl + '/v1beta/{+name}').replace(/([^:]\/)\/+/g, '$1'),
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
        createAPIRequest<Schema$RestoreTemplateExecution>(
          parameters,
          callback as BodyResponseCallback<unknown>
        );
      } else {
        return createAPIRequest<Schema$RestoreTemplateExecution>(parameters);
      }
    }

    /**
     * Lists RestoreTemplateExecutions in a given project, location and restore template.
     * @example
     * ```js
     * // Before running the sample:
     * // - Enable the API at:
     * //   https://console.developers.google.com/apis/api/backupdr.googleapis.com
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
     * const backupdr = google.backupdr('v1beta');
     *
     * async function main() {
     *   const auth = new google.auth.GoogleAuth({
     *     // Scopes can be specified either as an array or as a single, space-delimited string.
     *     scopes: [
     *       'https://www.googleapis.com/auth/cloud-backupdr',
     *       'https://www.googleapis.com/auth/cloud-platform',
     *     ],
     *   });
     *
     *   // Acquire an auth client, and bind it to all future calls
     *   const authClient = await auth.getClient();
     *   google.options({auth: authClient});
     *
     *   // Do the magic
     *   const res =
     *     await backupdr.projects.locations.restoreTemplates.executions.list({
     *       // Optional. Filtering results.
     *       filter: 'placeholder-value',
     *       // Optional. Hint for how to order the results.
     *       orderBy: 'placeholder-value',
     *       // Optional. Requested page size.
     *       pageSize: 'placeholder-value',
     *       // Optional. A token identifying a page of results.
     *       pageToken: 'placeholder-value',
     *       // Required. The project, location, and restore template for which to retrieve executions information. Format: `projects/{project\}/locations/{location\}/restoreTemplates/{restore_template\}`.
     *       parent:
     *         'projects/my-project/locations/my-location/restoreTemplates/my-restoreTemplate',
     *     });
     *   console.log(res.data);
     *
     *   // Example response
     *   // {
     *   //   "nextPageToken": "my_nextPageToken",
     *   //   "restoreTemplateExecutions": [],
     *   //   "unreachable": []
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
      params: Params$Resource$Projects$Locations$Restoretemplates$Executions$List,
      options: StreamMethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Readable>>;
    list(
      params?: Params$Resource$Projects$Locations$Restoretemplates$Executions$List,
      options?: MethodOptions
    ): Promise<
      GaxiosResponseWithHTTP2<Schema$ListRestoreTemplateExecutionsResponse>
    >;
    list(
      params: Params$Resource$Projects$Locations$Restoretemplates$Executions$List,
      options: StreamMethodOptions | BodyResponseCallback<Readable>,
      callback: BodyResponseCallback<Readable>
    ): void;
    list(
      params: Params$Resource$Projects$Locations$Restoretemplates$Executions$List,
      options:
        | MethodOptions
        | BodyResponseCallback<Schema$ListRestoreTemplateExecutionsResponse>,
      callback: BodyResponseCallback<Schema$ListRestoreTemplateExecutionsResponse>
    ): void;
    list(
      params: Params$Resource$Projects$Locations$Restoretemplates$Executions$List,
      callback: BodyResponseCallback<Schema$ListRestoreTemplateExecutionsResponse>
    ): void;
    list(
      callback: BodyResponseCallback<Schema$ListRestoreTemplateExecutionsResponse>
    ): void;
    list(
      paramsOrCallback?:
        | Params$Resource$Projects$Locations$Restoretemplates$Executions$List
        | BodyResponseCallback<Schema$ListRestoreTemplateExecutionsResponse>
        | BodyResponseCallback<Readable>,
      optionsOrCallback?:
        | MethodOptions
        | StreamMethodOptions
        | BodyResponseCallback<Schema$ListRestoreTemplateExecutionsResponse>
        | BodyResponseCallback<Readable>,
      callback?:
        | BodyResponseCallback<Schema$ListRestoreTemplateExecutionsResponse>
        | BodyResponseCallback<Readable>
    ):
      | void
      | Promise<
          GaxiosResponseWithHTTP2<Schema$ListRestoreTemplateExecutionsResponse>
        >
      | Promise<GaxiosResponseWithHTTP2<Readable>> {
      let params = (paramsOrCallback ||
        {}) as Params$Resource$Projects$Locations$Restoretemplates$Executions$List;
      let options = (optionsOrCallback || {}) as MethodOptions;

      if (typeof paramsOrCallback === 'function') {
        callback = paramsOrCallback;
        params =
          {} as Params$Resource$Projects$Locations$Restoretemplates$Executions$List;
        options = {};
      }

      if (typeof optionsOrCallback === 'function') {
        callback = optionsOrCallback;
        options = {};
      }

      const rootUrl = options.rootUrl || 'https://backupdr.googleapis.com/';
      const parameters = {
        options: Object.assign(
          {
            url: (rootUrl + '/v1beta/{+parent}/executions').replace(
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
        createAPIRequest<Schema$ListRestoreTemplateExecutionsResponse>(
          parameters,
          callback as BodyResponseCallback<unknown>
        );
      } else {
        return createAPIRequest<Schema$ListRestoreTemplateExecutionsResponse>(
          parameters
        );
      }
    }

    /**
     * Triggers cleanup of restored resources created during execution.
     * @example
     * ```js
     * // Before running the sample:
     * // - Enable the API at:
     * //   https://console.developers.google.com/apis/api/backupdr.googleapis.com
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
     * const backupdr = google.backupdr('v1beta');
     *
     * async function main() {
     *   const auth = new google.auth.GoogleAuth({
     *     // Scopes can be specified either as an array or as a single, space-delimited string.
     *     scopes: [
     *       'https://www.googleapis.com/auth/cloud-backupdr',
     *       'https://www.googleapis.com/auth/cloud-platform',
     *     ],
     *   });
     *
     *   // Acquire an auth client, and bind it to all future calls
     *   const authClient = await auth.getClient();
     *   google.options({auth: authClient});
     *
     *   // Do the magic
     *   const res =
     *     await backupdr.projects.locations.restoreTemplates.executions.triggerRestoreCleanup(
     *       {
     *         // Required. Name of the restore template execution. Format: 'projects/{project_id\}/locations/{location\}/restoreTemplates/{restore_template_id\}/executions/{execution_id\}'
     *         name: 'projects/my-project/locations/my-location/restoreTemplates/my-restoreTemplate/executions/my-execution',
     *
     *         // Request body metadata
     *         requestBody: {
     *           // request body parameters
     *           // {
     *           //   "requestId": "my_requestId"
     *           // }
     *         },
     *       },
     *     );
     *   console.log(res.data);
     *
     *   // Example response
     *   // {
     *   //   "done": false,
     *   //   "error": {},
     *   //   "metadata": {},
     *   //   "name": "my_name",
     *   //   "response": {}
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
    triggerRestoreCleanup(
      params: Params$Resource$Projects$Locations$Restoretemplates$Executions$Triggerrestorecleanup,
      options: StreamMethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Readable>>;
    triggerRestoreCleanup(
      params?: Params$Resource$Projects$Locations$Restoretemplates$Executions$Triggerrestorecleanup,
      options?: MethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Schema$Operation>>;
    triggerRestoreCleanup(
      params: Params$Resource$Projects$Locations$Restoretemplates$Executions$Triggerrestorecleanup,
      options: StreamMethodOptions | BodyResponseCallback<Readable>,
      callback: BodyResponseCallback<Readable>
    ): void;
    triggerRestoreCleanup(
      params: Params$Resource$Projects$Locations$Restoretemplates$Executions$Triggerrestorecleanup,
      options: MethodOptions | BodyResponseCallback<Schema$Operation>,
      callback: BodyResponseCallback<Schema$Operation>
    ): void;
    triggerRestoreCleanup(
      params: Params$Resource$Projects$Locations$Restoretemplates$Executions$Triggerrestorecleanup,
      callback: BodyResponseCallback<Schema$Operation>
    ): void;
    triggerRestoreCleanup(
      callback: BodyResponseCallback<Schema$Operation>
    ): void;
    triggerRestoreCleanup(
      paramsOrCallback?:
        | Params$Resource$Projects$Locations$Restoretemplates$Executions$Triggerrestorecleanup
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
        {}) as Params$Resource$Projects$Locations$Restoretemplates$Executions$Triggerrestorecleanup;
      let options = (optionsOrCallback || {}) as MethodOptions;

      if (typeof paramsOrCallback === 'function') {
        callback = paramsOrCallback;
        params =
          {} as Params$Resource$Projects$Locations$Restoretemplates$Executions$Triggerrestorecleanup;
        options = {};
      }

      if (typeof optionsOrCallback === 'function') {
        callback = optionsOrCallback;
        options = {};
      }

      const rootUrl = options.rootUrl || 'https://backupdr.googleapis.com/';
      const parameters = {
        options: Object.assign(
          {
            url: (rootUrl + '/v1beta/{+name}:triggerRestoreCleanup').replace(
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

  export interface Params$Resource$Projects$Locations$Restoretemplates$Executions$Get extends StandardParameters {
    /**
     * Required. The name of the restore template execution to retrieve. Format: 'projects/{project_id\}/locations/{location\}/restoreTemplates/{restore_template_id\}/executions/{execution_id\}'
     */
    name?: string;
  }
  export interface Params$Resource$Projects$Locations$Restoretemplates$Executions$List extends StandardParameters {
    /**
     * Optional. Filtering results.
     */
    filter?: string;
    /**
     * Optional. Hint for how to order the results.
     */
    orderBy?: string;
    /**
     * Optional. Requested page size.
     */
    pageSize?: number;
    /**
     * Optional. A token identifying a page of results.
     */
    pageToken?: string;
    /**
     * Required. The project, location, and restore template for which to retrieve executions information. Format: `projects/{project\}/locations/{location\}/restoreTemplates/{restore_template\}`.
     */
    parent?: string;
  }
  export interface Params$Resource$Projects$Locations$Restoretemplates$Executions$Triggerrestorecleanup extends StandardParameters {
    /**
     * Required. Name of the restore template execution. Format: 'projects/{project_id\}/locations/{location\}/restoreTemplates/{restore_template_id\}/executions/{execution_id\}'
     */
    name?: string;

    /**
     * Request body metadata
     */
    requestBody?: Schema$TriggerRestoreCleanupRequest;
  }

  export class Resource$Projects$Locations$Restoreverificationplans {
    context: APIRequestContext;
    associations: Resource$Projects$Locations$Restoreverificationplans$Associations;
    constructor(context: APIRequestContext) {
      this.context = context;
      this.associations =
        new Resource$Projects$Locations$Restoreverificationplans$Associations(
          this.context
        );
    }

    /**
     * Creates a new RestoreVerificationPlan in a given project and location.
     * @example
     * ```js
     * // Before running the sample:
     * // - Enable the API at:
     * //   https://console.developers.google.com/apis/api/backupdr.googleapis.com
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
     * const backupdr = google.backupdr('v1beta');
     *
     * async function main() {
     *   const auth = new google.auth.GoogleAuth({
     *     // Scopes can be specified either as an array or as a single, space-delimited string.
     *     scopes: [
     *       'https://www.googleapis.com/auth/cloud-backupdr',
     *       'https://www.googleapis.com/auth/cloud-platform',
     *     ],
     *   });
     *
     *   // Acquire an auth client, and bind it to all future calls
     *   const authClient = await auth.getClient();
     *   google.options({auth: authClient});
     *
     *   // Do the magic
     *   const res = await backupdr.projects.locations.restoreVerificationPlans.create(
     *     {
     *       // Required. The `RestoreVerificationPlan` project and location in the format `projects/{project\}/locations/{location\}`. In Google Cloud Backup and DR locations map to Google Cloud regions, for example **us-central1**.
     *       parent: 'projects/my-project/locations/my-location',
     *       // Optional. An optional request ID to identify requests. Specify a unique request ID so that if you must retry your request, the server will know to ignore the request if it has already been completed. The server will guarantee that for at least 60 minutes since the first request. For example, consider a situation where you make an initial request and the request times out. If you make the request again with the same request ID, the server can check if original operation with the same request ID was received, and if so, will ignore the second request. This prevents clients from accidentally creating duplicate commitments. The request ID must be a valid UUID with the exception that zero UUID is not supported (00000000-0000-0000-0000-000000000000).
     *       requestId: 'placeholder-value',
     *       // Required. The name of the `RestoreVerificationPlan` to create. The name must be unique for the specified project and location. The name must start with a lowercase letter followed by up to 62 lowercase letters, numbers, or hyphens. Pattern, `^[a-z]([-a-z0-9]*[a-z0-9])?$`.
     *       restoreVerificationPlanId: 'placeholder-value',
     *
     *       // Request body metadata
     *       requestBody: {
     *         // request body parameters
     *         // {
     *         //   "createTime": "my_createTime",
     *         //   "description": "my_description",
     *         //   "failureCleanupRule": {},
     *         //   "labels": {},
     *         //   "name": "my_name",
     *         //   "schedule": "my_schedule",
     *         //   "state": "my_state",
     *         //   "successCleanupRule": {},
     *         //   "timeZone": "my_timeZone",
     *         //   "updateTime": "my_updateTime"
     *         // }
     *       },
     *     },
     *   );
     *   console.log(res.data);
     *
     *   // Example response
     *   // {
     *   //   "done": false,
     *   //   "error": {},
     *   //   "metadata": {},
     *   //   "name": "my_name",
     *   //   "response": {}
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
      params: Params$Resource$Projects$Locations$Restoreverificationplans$Create,
      options: StreamMethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Readable>>;
    create(
      params?: Params$Resource$Projects$Locations$Restoreverificationplans$Create,
      options?: MethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Schema$Operation>>;
    create(
      params: Params$Resource$Projects$Locations$Restoreverificationplans$Create,
      options: StreamMethodOptions | BodyResponseCallback<Readable>,
      callback: BodyResponseCallback<Readable>
    ): void;
    create(
      params: Params$Resource$Projects$Locations$Restoreverificationplans$Create,
      options: MethodOptions | BodyResponseCallback<Schema$Operation>,
      callback: BodyResponseCallback<Schema$Operation>
    ): void;
    create(
      params: Params$Resource$Projects$Locations$Restoreverificationplans$Create,
      callback: BodyResponseCallback<Schema$Operation>
    ): void;
    create(callback: BodyResponseCallback<Schema$Operation>): void;
    create(
      paramsOrCallback?:
        | Params$Resource$Projects$Locations$Restoreverificationplans$Create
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
        {}) as Params$Resource$Projects$Locations$Restoreverificationplans$Create;
      let options = (optionsOrCallback || {}) as MethodOptions;

      if (typeof paramsOrCallback === 'function') {
        callback = paramsOrCallback;
        params =
          {} as Params$Resource$Projects$Locations$Restoreverificationplans$Create;
        options = {};
      }

      if (typeof optionsOrCallback === 'function') {
        callback = optionsOrCallback;
        options = {};
      }

      const rootUrl = options.rootUrl || 'https://backupdr.googleapis.com/';
      const parameters = {
        options: Object.assign(
          {
            url: (
              rootUrl + '/v1beta/{+parent}/restoreVerificationPlans'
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
     * Deletes a single RestoreVerificationPlan. If the `force` flag is set to `true`, any RestoreVerificationPlanAssociations linked to this RestoreVerificationPlan will also be deleted.
     * @example
     * ```js
     * // Before running the sample:
     * // - Enable the API at:
     * //   https://console.developers.google.com/apis/api/backupdr.googleapis.com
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
     * const backupdr = google.backupdr('v1beta');
     *
     * async function main() {
     *   const auth = new google.auth.GoogleAuth({
     *     // Scopes can be specified either as an array or as a single, space-delimited string.
     *     scopes: [
     *       'https://www.googleapis.com/auth/cloud-backupdr',
     *       'https://www.googleapis.com/auth/cloud-platform',
     *     ],
     *   });
     *
     *   // Acquire an auth client, and bind it to all future calls
     *   const authClient = await auth.getClient();
     *   google.options({auth: authClient});
     *
     *   // Do the magic
     *   const res = await backupdr.projects.locations.restoreVerificationPlans.delete(
     *     {
     *       // Optional. If set to true, any RestoreVerificationPlanAssociations linked to this RestoreVerificationPlan will also be deleted.
     *       force: 'placeholder-value',
     *       // Required. The resource name of the `RestoreVerificationPlan` to delete. Format: `projects/{project\}/locations/{location\}/restoreVerificationPlans/{restoreVerificationPlan\}`
     *       name: 'projects/my-project/locations/my-location/restoreVerificationPlans/my-restoreVerificationPlan',
     *       // Optional. An optional request ID to identify requests. Specify a unique request ID so that if you must retry your request, the server will know to ignore the request if it has already been completed. The server will guarantee that for at least 60 minutes after the first request. For example, consider a situation where you make an initial request and the request times out. If you make the request again with the same request ID, the server can check if original operation with the same request ID was received, and if so, will ignore the second request. This prevents clients from accidentally creating duplicate commitments. The request ID must be a valid UUID with the exception that zero UUID is not supported (00000000-0000-0000-0000-000000000000).
     *       requestId: 'placeholder-value',
     *     },
     *   );
     *   console.log(res.data);
     *
     *   // Example response
     *   // {
     *   //   "done": false,
     *   //   "error": {},
     *   //   "metadata": {},
     *   //   "name": "my_name",
     *   //   "response": {}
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
      params: Params$Resource$Projects$Locations$Restoreverificationplans$Delete,
      options: StreamMethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Readable>>;
    delete(
      params?: Params$Resource$Projects$Locations$Restoreverificationplans$Delete,
      options?: MethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Schema$Operation>>;
    delete(
      params: Params$Resource$Projects$Locations$Restoreverificationplans$Delete,
      options: StreamMethodOptions | BodyResponseCallback<Readable>,
      callback: BodyResponseCallback<Readable>
    ): void;
    delete(
      params: Params$Resource$Projects$Locations$Restoreverificationplans$Delete,
      options: MethodOptions | BodyResponseCallback<Schema$Operation>,
      callback: BodyResponseCallback<Schema$Operation>
    ): void;
    delete(
      params: Params$Resource$Projects$Locations$Restoreverificationplans$Delete,
      callback: BodyResponseCallback<Schema$Operation>
    ): void;
    delete(callback: BodyResponseCallback<Schema$Operation>): void;
    delete(
      paramsOrCallback?:
        | Params$Resource$Projects$Locations$Restoreverificationplans$Delete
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
        {}) as Params$Resource$Projects$Locations$Restoreverificationplans$Delete;
      let options = (optionsOrCallback || {}) as MethodOptions;

      if (typeof paramsOrCallback === 'function') {
        callback = paramsOrCallback;
        params =
          {} as Params$Resource$Projects$Locations$Restoreverificationplans$Delete;
        options = {};
      }

      if (typeof optionsOrCallback === 'function') {
        callback = optionsOrCallback;
        options = {};
      }

      const rootUrl = options.rootUrl || 'https://backupdr.googleapis.com/';
      const parameters = {
        options: Object.assign(
          {
            url: (rootUrl + '/v1beta/{+name}').replace(/([^:]\/)\/+/g, '$1'),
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
     * Gets details of a single RestoreVerificationPlan. Returns the requested RestoreVerificationPlan.
     * @example
     * ```js
     * // Before running the sample:
     * // - Enable the API at:
     * //   https://console.developers.google.com/apis/api/backupdr.googleapis.com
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
     * const backupdr = google.backupdr('v1beta');
     *
     * async function main() {
     *   const auth = new google.auth.GoogleAuth({
     *     // Scopes can be specified either as an array or as a single, space-delimited string.
     *     scopes: [
     *       'https://www.googleapis.com/auth/cloud-backupdr',
     *       'https://www.googleapis.com/auth/cloud-platform',
     *     ],
     *   });
     *
     *   // Acquire an auth client, and bind it to all future calls
     *   const authClient = await auth.getClient();
     *   google.options({auth: authClient});
     *
     *   // Do the magic
     *   const res = await backupdr.projects.locations.restoreVerificationPlans.get({
     *     // Required. The resource name of the `RestoreVerificationPlan` to retrieve. Format: `projects/{project\}/locations/{location\}/restoreVerificationPlans/{restoreVerificationPlan\}`
     *     name: 'projects/my-project/locations/my-location/restoreVerificationPlans/my-restoreVerificationPlan',
     *   });
     *   console.log(res.data);
     *
     *   // Example response
     *   // {
     *   //   "createTime": "my_createTime",
     *   //   "description": "my_description",
     *   //   "failureCleanupRule": {},
     *   //   "labels": {},
     *   //   "name": "my_name",
     *   //   "schedule": "my_schedule",
     *   //   "state": "my_state",
     *   //   "successCleanupRule": {},
     *   //   "timeZone": "my_timeZone",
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
      params: Params$Resource$Projects$Locations$Restoreverificationplans$Get,
      options: StreamMethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Readable>>;
    get(
      params?: Params$Resource$Projects$Locations$Restoreverificationplans$Get,
      options?: MethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Schema$RestoreVerificationPlan>>;
    get(
      params: Params$Resource$Projects$Locations$Restoreverificationplans$Get,
      options: StreamMethodOptions | BodyResponseCallback<Readable>,
      callback: BodyResponseCallback<Readable>
    ): void;
    get(
      params: Params$Resource$Projects$Locations$Restoreverificationplans$Get,
      options:
        MethodOptions | BodyResponseCallback<Schema$RestoreVerificationPlan>,
      callback: BodyResponseCallback<Schema$RestoreVerificationPlan>
    ): void;
    get(
      params: Params$Resource$Projects$Locations$Restoreverificationplans$Get,
      callback: BodyResponseCallback<Schema$RestoreVerificationPlan>
    ): void;
    get(callback: BodyResponseCallback<Schema$RestoreVerificationPlan>): void;
    get(
      paramsOrCallback?:
        | Params$Resource$Projects$Locations$Restoreverificationplans$Get
        | BodyResponseCallback<Schema$RestoreVerificationPlan>
        | BodyResponseCallback<Readable>,
      optionsOrCallback?:
        | MethodOptions
        | StreamMethodOptions
        | BodyResponseCallback<Schema$RestoreVerificationPlan>
        | BodyResponseCallback<Readable>,
      callback?:
        | BodyResponseCallback<Schema$RestoreVerificationPlan>
        | BodyResponseCallback<Readable>
    ):
      | void
      | Promise<GaxiosResponseWithHTTP2<Schema$RestoreVerificationPlan>>
      | Promise<GaxiosResponseWithHTTP2<Readable>> {
      let params = (paramsOrCallback ||
        {}) as Params$Resource$Projects$Locations$Restoreverificationplans$Get;
      let options = (optionsOrCallback || {}) as MethodOptions;

      if (typeof paramsOrCallback === 'function') {
        callback = paramsOrCallback;
        params =
          {} as Params$Resource$Projects$Locations$Restoreverificationplans$Get;
        options = {};
      }

      if (typeof optionsOrCallback === 'function') {
        callback = optionsOrCallback;
        options = {};
      }

      const rootUrl = options.rootUrl || 'https://backupdr.googleapis.com/';
      const parameters = {
        options: Object.assign(
          {
            url: (rootUrl + '/v1beta/{+name}').replace(/([^:]\/)\/+/g, '$1'),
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
        createAPIRequest<Schema$RestoreVerificationPlan>(
          parameters,
          callback as BodyResponseCallback<unknown>
        );
      } else {
        return createAPIRequest<Schema$RestoreVerificationPlan>(parameters);
      }
    }

    /**
     * Lists RestoreVerificationPlans in a given project and location.
     * @example
     * ```js
     * // Before running the sample:
     * // - Enable the API at:
     * //   https://console.developers.google.com/apis/api/backupdr.googleapis.com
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
     * const backupdr = google.backupdr('v1beta');
     *
     * async function main() {
     *   const auth = new google.auth.GoogleAuth({
     *     // Scopes can be specified either as an array or as a single, space-delimited string.
     *     scopes: [
     *       'https://www.googleapis.com/auth/cloud-backupdr',
     *       'https://www.googleapis.com/auth/cloud-platform',
     *     ],
     *   });
     *
     *   // Acquire an auth client, and bind it to all future calls
     *   const authClient = await auth.getClient();
     *   google.options({auth: authClient});
     *
     *   // Do the magic
     *   const res = await backupdr.projects.locations.restoreVerificationPlans.list({
     *     // Optional. Field match expression used to filter the results.
     *     filter: 'placeholder-value',
     *     // Optional. Field by which to sort the results.
     *     orderBy: 'placeholder-value',
     *     // Optional. The maximum number of `RestoreVerificationPlans` to return in a single response. If not specified, a default value will be chosen by the service. Note that the response may include a partial list and a caller should only rely on the response's next_page_token to determine if there are more instances left to be queried.
     *     pageSize: 'placeholder-value',
     *     // Optional. The value of next_page_token received from a previous `ListRestoreVerificationPlans` call. Provide this to retrieve the subsequent page in a multi-page list of results. When paginating, all other parameters provided to `ListRestoreVerificationPlans` must match the call that provided the page token.
     *     pageToken: 'placeholder-value',
     *     // Required. The project and location for which to retrieve `RestoreVerificationPlans` information. Format: `projects/{project\}/locations/{location\}`. In Google Cloud Backup and DR, locations map to Google Cloud regions, for example **us-central1**. To retrieve restore verification plans for all locations, use "-" for the `{location\}` value.
     *     parent: 'projects/my-project/locations/my-location',
     *   });
     *   console.log(res.data);
     *
     *   // Example response
     *   // {
     *   //   "nextPageToken": "my_nextPageToken",
     *   //   "restoreVerificationPlans": [],
     *   //   "unreachable": []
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
      params: Params$Resource$Projects$Locations$Restoreverificationplans$List,
      options: StreamMethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Readable>>;
    list(
      params?: Params$Resource$Projects$Locations$Restoreverificationplans$List,
      options?: MethodOptions
    ): Promise<
      GaxiosResponseWithHTTP2<Schema$ListRestoreVerificationPlansResponse>
    >;
    list(
      params: Params$Resource$Projects$Locations$Restoreverificationplans$List,
      options: StreamMethodOptions | BodyResponseCallback<Readable>,
      callback: BodyResponseCallback<Readable>
    ): void;
    list(
      params: Params$Resource$Projects$Locations$Restoreverificationplans$List,
      options:
        | MethodOptions
        | BodyResponseCallback<Schema$ListRestoreVerificationPlansResponse>,
      callback: BodyResponseCallback<Schema$ListRestoreVerificationPlansResponse>
    ): void;
    list(
      params: Params$Resource$Projects$Locations$Restoreverificationplans$List,
      callback: BodyResponseCallback<Schema$ListRestoreVerificationPlansResponse>
    ): void;
    list(
      callback: BodyResponseCallback<Schema$ListRestoreVerificationPlansResponse>
    ): void;
    list(
      paramsOrCallback?:
        | Params$Resource$Projects$Locations$Restoreverificationplans$List
        | BodyResponseCallback<Schema$ListRestoreVerificationPlansResponse>
        | BodyResponseCallback<Readable>,
      optionsOrCallback?:
        | MethodOptions
        | StreamMethodOptions
        | BodyResponseCallback<Schema$ListRestoreVerificationPlansResponse>
        | BodyResponseCallback<Readable>,
      callback?:
        | BodyResponseCallback<Schema$ListRestoreVerificationPlansResponse>
        | BodyResponseCallback<Readable>
    ):
      | void
      | Promise<
          GaxiosResponseWithHTTP2<Schema$ListRestoreVerificationPlansResponse>
        >
      | Promise<GaxiosResponseWithHTTP2<Readable>> {
      let params = (paramsOrCallback ||
        {}) as Params$Resource$Projects$Locations$Restoreverificationplans$List;
      let options = (optionsOrCallback || {}) as MethodOptions;

      if (typeof paramsOrCallback === 'function') {
        callback = paramsOrCallback;
        params =
          {} as Params$Resource$Projects$Locations$Restoreverificationplans$List;
        options = {};
      }

      if (typeof optionsOrCallback === 'function') {
        callback = optionsOrCallback;
        options = {};
      }

      const rootUrl = options.rootUrl || 'https://backupdr.googleapis.com/';
      const parameters = {
        options: Object.assign(
          {
            url: (
              rootUrl + '/v1beta/{+parent}/restoreVerificationPlans'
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
        createAPIRequest<Schema$ListRestoreVerificationPlansResponse>(
          parameters,
          callback as BodyResponseCallback<unknown>
        );
      } else {
        return createAPIRequest<Schema$ListRestoreVerificationPlansResponse>(
          parameters
        );
      }
    }
  }

  export interface Params$Resource$Projects$Locations$Restoreverificationplans$Create extends StandardParameters {
    /**
     * Required. The `RestoreVerificationPlan` project and location in the format `projects/{project\}/locations/{location\}`. In Google Cloud Backup and DR locations map to Google Cloud regions, for example **us-central1**.
     */
    parent?: string;
    /**
     * Optional. An optional request ID to identify requests. Specify a unique request ID so that if you must retry your request, the server will know to ignore the request if it has already been completed. The server will guarantee that for at least 60 minutes since the first request. For example, consider a situation where you make an initial request and the request times out. If you make the request again with the same request ID, the server can check if original operation with the same request ID was received, and if so, will ignore the second request. This prevents clients from accidentally creating duplicate commitments. The request ID must be a valid UUID with the exception that zero UUID is not supported (00000000-0000-0000-0000-000000000000).
     */
    requestId?: string;
    /**
     * Required. The name of the `RestoreVerificationPlan` to create. The name must be unique for the specified project and location. The name must start with a lowercase letter followed by up to 62 lowercase letters, numbers, or hyphens. Pattern, `^[a-z]([-a-z0-9]*[a-z0-9])?$`.
     */
    restoreVerificationPlanId?: string;

    /**
     * Request body metadata
     */
    requestBody?: Schema$RestoreVerificationPlan;
  }
  export interface Params$Resource$Projects$Locations$Restoreverificationplans$Delete extends StandardParameters {
    /**
     * Optional. If set to true, any RestoreVerificationPlanAssociations linked to this RestoreVerificationPlan will also be deleted.
     */
    force?: boolean;
    /**
     * Required. The resource name of the `RestoreVerificationPlan` to delete. Format: `projects/{project\}/locations/{location\}/restoreVerificationPlans/{restoreVerificationPlan\}`
     */
    name?: string;
    /**
     * Optional. An optional request ID to identify requests. Specify a unique request ID so that if you must retry your request, the server will know to ignore the request if it has already been completed. The server will guarantee that for at least 60 minutes after the first request. For example, consider a situation where you make an initial request and the request times out. If you make the request again with the same request ID, the server can check if original operation with the same request ID was received, and if so, will ignore the second request. This prevents clients from accidentally creating duplicate commitments. The request ID must be a valid UUID with the exception that zero UUID is not supported (00000000-0000-0000-0000-000000000000).
     */
    requestId?: string;
  }
  export interface Params$Resource$Projects$Locations$Restoreverificationplans$Get extends StandardParameters {
    /**
     * Required. The resource name of the `RestoreVerificationPlan` to retrieve. Format: `projects/{project\}/locations/{location\}/restoreVerificationPlans/{restoreVerificationPlan\}`
     */
    name?: string;
  }
  export interface Params$Resource$Projects$Locations$Restoreverificationplans$List extends StandardParameters {
    /**
     * Optional. Field match expression used to filter the results.
     */
    filter?: string;
    /**
     * Optional. Field by which to sort the results.
     */
    orderBy?: string;
    /**
     * Optional. The maximum number of `RestoreVerificationPlans` to return in a single response. If not specified, a default value will be chosen by the service. Note that the response may include a partial list and a caller should only rely on the response's next_page_token to determine if there are more instances left to be queried.
     */
    pageSize?: number;
    /**
     * Optional. The value of next_page_token received from a previous `ListRestoreVerificationPlans` call. Provide this to retrieve the subsequent page in a multi-page list of results. When paginating, all other parameters provided to `ListRestoreVerificationPlans` must match the call that provided the page token.
     */
    pageToken?: string;
    /**
     * Required. The project and location for which to retrieve `RestoreVerificationPlans` information. Format: `projects/{project\}/locations/{location\}`. In Google Cloud Backup and DR, locations map to Google Cloud regions, for example **us-central1**. To retrieve restore verification plans for all locations, use "-" for the `{location\}` value.
     */
    parent?: string;
  }

  export class Resource$Projects$Locations$Restoreverificationplans$Associations {
    context: APIRequestContext;
    constructor(context: APIRequestContext) {
      this.context = context;
    }

    /**
     * Creates a new RestoreVerificationPlanAssociation in a given RestoreVerificationPlan.
     * @example
     * ```js
     * // Before running the sample:
     * // - Enable the API at:
     * //   https://console.developers.google.com/apis/api/backupdr.googleapis.com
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
     * const backupdr = google.backupdr('v1beta');
     *
     * async function main() {
     *   const auth = new google.auth.GoogleAuth({
     *     // Scopes can be specified either as an array or as a single, space-delimited string.
     *     scopes: [
     *       'https://www.googleapis.com/auth/cloud-backupdr',
     *       'https://www.googleapis.com/auth/cloud-platform',
     *     ],
     *   });
     *
     *   // Acquire an auth client, and bind it to all future calls
     *   const authClient = await auth.getClient();
     *   google.options({auth: authClient});
     *
     *   // Do the magic
     *   const res =
     *     await backupdr.projects.locations.restoreVerificationPlans.associations.create(
     *       {
     *         // Required. The parent resource where this association will be created. Format: `projects/{project\}/locations/{location\}/restoreVerificationPlans/{restore_verification_plan\}`
     *         parent:
     *           'projects/my-project/locations/my-location/restoreVerificationPlans/my-restoreVerificationPlan',
     *         // Optional. An optional request ID to identify requests. Specify a unique request ID so that if you must retry your request, the server will know that the server has already received the duplicate request and can avoid responding with an error. The request ID must be a valid UUID with the exception that zero UUID is not supported (00000000-0000-0000-0000-000000000000).
     *         requestId: 'placeholder-value',
     *         // Required. The ID to use for the association, which will become the final component of the association's resource name. This value should be 1-63 characters, and valid characters are /[a-z0-9_-]/.
     *         restoreVerificationPlanAssociationId: 'placeholder-value',
     *
     *         // Request body metadata
     *         requestBody: {
     *           // request body parameters
     *           // {
     *           //   "createTime": "my_createTime",
     *           //   "description": "my_description",
     *           //   "labels": {},
     *           //   "name": "my_name",
     *           //   "resourceType": "my_resourceType",
     *           //   "restoreTemplate": "my_restoreTemplate",
     *           //   "state": "my_state",
     *           //   "triggerSummary": {},
     *           //   "updateTime": "my_updateTime"
     *           // }
     *         },
     *       },
     *     );
     *   console.log(res.data);
     *
     *   // Example response
     *   // {
     *   //   "done": false,
     *   //   "error": {},
     *   //   "metadata": {},
     *   //   "name": "my_name",
     *   //   "response": {}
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
      params: Params$Resource$Projects$Locations$Restoreverificationplans$Associations$Create,
      options: StreamMethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Readable>>;
    create(
      params?: Params$Resource$Projects$Locations$Restoreverificationplans$Associations$Create,
      options?: MethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Schema$Operation>>;
    create(
      params: Params$Resource$Projects$Locations$Restoreverificationplans$Associations$Create,
      options: StreamMethodOptions | BodyResponseCallback<Readable>,
      callback: BodyResponseCallback<Readable>
    ): void;
    create(
      params: Params$Resource$Projects$Locations$Restoreverificationplans$Associations$Create,
      options: MethodOptions | BodyResponseCallback<Schema$Operation>,
      callback: BodyResponseCallback<Schema$Operation>
    ): void;
    create(
      params: Params$Resource$Projects$Locations$Restoreverificationplans$Associations$Create,
      callback: BodyResponseCallback<Schema$Operation>
    ): void;
    create(callback: BodyResponseCallback<Schema$Operation>): void;
    create(
      paramsOrCallback?:
        | Params$Resource$Projects$Locations$Restoreverificationplans$Associations$Create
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
        {}) as Params$Resource$Projects$Locations$Restoreverificationplans$Associations$Create;
      let options = (optionsOrCallback || {}) as MethodOptions;

      if (typeof paramsOrCallback === 'function') {
        callback = paramsOrCallback;
        params =
          {} as Params$Resource$Projects$Locations$Restoreverificationplans$Associations$Create;
        options = {};
      }

      if (typeof optionsOrCallback === 'function') {
        callback = optionsOrCallback;
        options = {};
      }

      const rootUrl = options.rootUrl || 'https://backupdr.googleapis.com/';
      const parameters = {
        options: Object.assign(
          {
            url: (rootUrl + '/v1beta/{+parent}/associations').replace(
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
     * Deletes a single RestoreVerificationPlanAssociation in a given RestoreVerificationPlan.
     * @example
     * ```js
     * // Before running the sample:
     * // - Enable the API at:
     * //   https://console.developers.google.com/apis/api/backupdr.googleapis.com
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
     * const backupdr = google.backupdr('v1beta');
     *
     * async function main() {
     *   const auth = new google.auth.GoogleAuth({
     *     // Scopes can be specified either as an array or as a single, space-delimited string.
     *     scopes: [
     *       'https://www.googleapis.com/auth/cloud-backupdr',
     *       'https://www.googleapis.com/auth/cloud-platform',
     *     ],
     *   });
     *
     *   // Acquire an auth client, and bind it to all future calls
     *   const authClient = await auth.getClient();
     *   google.options({auth: authClient});
     *
     *   // Do the magic
     *   const res =
     *     await backupdr.projects.locations.restoreVerificationPlans.associations.delete(
     *       {
     *         // Required. The resource name of the RestoreVerificationPlanAssociation to delete. Format: `projects/{project\}/locations/{location\}/restoreVerificationPlans/{restore_verification_plan\}/associations/{association\}`
     *         name: 'projects/my-project/locations/my-location/restoreVerificationPlans/my-restoreVerificationPlan/associations/my-association',
     *         // Optional. An optional request ID to identify requests. Specify a unique request ID so that if you must retry your request, the server will know that the server has already received the duplicate request and can avoid responding with an error. The request ID must be a valid UUID with the exception that zero UUID is not supported (00000000-0000-0000-0000-000000000000).
     *         requestId: 'placeholder-value',
     *       },
     *     );
     *   console.log(res.data);
     *
     *   // Example response
     *   // {
     *   //   "done": false,
     *   //   "error": {},
     *   //   "metadata": {},
     *   //   "name": "my_name",
     *   //   "response": {}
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
      params: Params$Resource$Projects$Locations$Restoreverificationplans$Associations$Delete,
      options: StreamMethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Readable>>;
    delete(
      params?: Params$Resource$Projects$Locations$Restoreverificationplans$Associations$Delete,
      options?: MethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Schema$Operation>>;
    delete(
      params: Params$Resource$Projects$Locations$Restoreverificationplans$Associations$Delete,
      options: StreamMethodOptions | BodyResponseCallback<Readable>,
      callback: BodyResponseCallback<Readable>
    ): void;
    delete(
      params: Params$Resource$Projects$Locations$Restoreverificationplans$Associations$Delete,
      options: MethodOptions | BodyResponseCallback<Schema$Operation>,
      callback: BodyResponseCallback<Schema$Operation>
    ): void;
    delete(
      params: Params$Resource$Projects$Locations$Restoreverificationplans$Associations$Delete,
      callback: BodyResponseCallback<Schema$Operation>
    ): void;
    delete(callback: BodyResponseCallback<Schema$Operation>): void;
    delete(
      paramsOrCallback?:
        | Params$Resource$Projects$Locations$Restoreverificationplans$Associations$Delete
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
        {}) as Params$Resource$Projects$Locations$Restoreverificationplans$Associations$Delete;
      let options = (optionsOrCallback || {}) as MethodOptions;

      if (typeof paramsOrCallback === 'function') {
        callback = paramsOrCallback;
        params =
          {} as Params$Resource$Projects$Locations$Restoreverificationplans$Associations$Delete;
        options = {};
      }

      if (typeof optionsOrCallback === 'function') {
        callback = optionsOrCallback;
        options = {};
      }

      const rootUrl = options.rootUrl || 'https://backupdr.googleapis.com/';
      const parameters = {
        options: Object.assign(
          {
            url: (rootUrl + '/v1beta/{+name}').replace(/([^:]\/)\/+/g, '$1'),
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
     * Gets details of a single RestoreVerificationPlanAssociation in a given RestoreVerificationPlan.
     * @example
     * ```js
     * // Before running the sample:
     * // - Enable the API at:
     * //   https://console.developers.google.com/apis/api/backupdr.googleapis.com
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
     * const backupdr = google.backupdr('v1beta');
     *
     * async function main() {
     *   const auth = new google.auth.GoogleAuth({
     *     // Scopes can be specified either as an array or as a single, space-delimited string.
     *     scopes: [
     *       'https://www.googleapis.com/auth/cloud-backupdr',
     *       'https://www.googleapis.com/auth/cloud-platform',
     *     ],
     *   });
     *
     *   // Acquire an auth client, and bind it to all future calls
     *   const authClient = await auth.getClient();
     *   google.options({auth: authClient});
     *
     *   // Do the magic
     *   const res =
     *     await backupdr.projects.locations.restoreVerificationPlans.associations.get(
     *       {
     *         // Required. The resource name of the RestoreVerificationPlanAssociation to retrieve. Format: `projects/{project\}/locations/{location\}/restoreVerificationPlans/{restore_verification_plan\}/associations/{association\}`
     *         name: 'projects/my-project/locations/my-location/restoreVerificationPlans/my-restoreVerificationPlan/associations/my-association',
     *       },
     *     );
     *   console.log(res.data);
     *
     *   // Example response
     *   // {
     *   //   "createTime": "my_createTime",
     *   //   "description": "my_description",
     *   //   "labels": {},
     *   //   "name": "my_name",
     *   //   "resourceType": "my_resourceType",
     *   //   "restoreTemplate": "my_restoreTemplate",
     *   //   "state": "my_state",
     *   //   "triggerSummary": {},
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
      params: Params$Resource$Projects$Locations$Restoreverificationplans$Associations$Get,
      options: StreamMethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Readable>>;
    get(
      params?: Params$Resource$Projects$Locations$Restoreverificationplans$Associations$Get,
      options?: MethodOptions
    ): Promise<
      GaxiosResponseWithHTTP2<Schema$RestoreVerificationPlanAssociation>
    >;
    get(
      params: Params$Resource$Projects$Locations$Restoreverificationplans$Associations$Get,
      options: StreamMethodOptions | BodyResponseCallback<Readable>,
      callback: BodyResponseCallback<Readable>
    ): void;
    get(
      params: Params$Resource$Projects$Locations$Restoreverificationplans$Associations$Get,
      options:
        | MethodOptions
        | BodyResponseCallback<Schema$RestoreVerificationPlanAssociation>,
      callback: BodyResponseCallback<Schema$RestoreVerificationPlanAssociation>
    ): void;
    get(
      params: Params$Resource$Projects$Locations$Restoreverificationplans$Associations$Get,
      callback: BodyResponseCallback<Schema$RestoreVerificationPlanAssociation>
    ): void;
    get(
      callback: BodyResponseCallback<Schema$RestoreVerificationPlanAssociation>
    ): void;
    get(
      paramsOrCallback?:
        | Params$Resource$Projects$Locations$Restoreverificationplans$Associations$Get
        | BodyResponseCallback<Schema$RestoreVerificationPlanAssociation>
        | BodyResponseCallback<Readable>,
      optionsOrCallback?:
        | MethodOptions
        | StreamMethodOptions
        | BodyResponseCallback<Schema$RestoreVerificationPlanAssociation>
        | BodyResponseCallback<Readable>,
      callback?:
        | BodyResponseCallback<Schema$RestoreVerificationPlanAssociation>
        | BodyResponseCallback<Readable>
    ):
      | void
      | Promise<
          GaxiosResponseWithHTTP2<Schema$RestoreVerificationPlanAssociation>
        >
      | Promise<GaxiosResponseWithHTTP2<Readable>> {
      let params = (paramsOrCallback ||
        {}) as Params$Resource$Projects$Locations$Restoreverificationplans$Associations$Get;
      let options = (optionsOrCallback || {}) as MethodOptions;

      if (typeof paramsOrCallback === 'function') {
        callback = paramsOrCallback;
        params =
          {} as Params$Resource$Projects$Locations$Restoreverificationplans$Associations$Get;
        options = {};
      }

      if (typeof optionsOrCallback === 'function') {
        callback = optionsOrCallback;
        options = {};
      }

      const rootUrl = options.rootUrl || 'https://backupdr.googleapis.com/';
      const parameters = {
        options: Object.assign(
          {
            url: (rootUrl + '/v1beta/{+name}').replace(/([^:]\/)\/+/g, '$1'),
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
        createAPIRequest<Schema$RestoreVerificationPlanAssociation>(
          parameters,
          callback as BodyResponseCallback<unknown>
        );
      } else {
        return createAPIRequest<Schema$RestoreVerificationPlanAssociation>(
          parameters
        );
      }
    }

    /**
     * Lists RestoreVerificationPlanAssociations in a given RestoreVerificationPlan.
     * @example
     * ```js
     * // Before running the sample:
     * // - Enable the API at:
     * //   https://console.developers.google.com/apis/api/backupdr.googleapis.com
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
     * const backupdr = google.backupdr('v1beta');
     *
     * async function main() {
     *   const auth = new google.auth.GoogleAuth({
     *     // Scopes can be specified either as an array or as a single, space-delimited string.
     *     scopes: [
     *       'https://www.googleapis.com/auth/cloud-backupdr',
     *       'https://www.googleapis.com/auth/cloud-platform',
     *     ],
     *   });
     *
     *   // Acquire an auth client, and bind it to all future calls
     *   const authClient = await auth.getClient();
     *   google.options({auth: authClient});
     *
     *   // Do the magic
     *   const res =
     *     await backupdr.projects.locations.restoreVerificationPlans.associations.list(
     *       {
     *         // Optional. Filtering results.
     *         filter: 'placeholder-value',
     *         // Optional. Hint for how to order the results.
     *         orderBy: 'placeholder-value',
     *         // Optional. The maximum number of associations to return. The service may return fewer than this value. If unspecified, at most 500 associations will be returned. The maximum value is 1000; values above 1000 will be coerced to 1000.
     *         pageSize: 'placeholder-value',
     *         // Optional. A page token, received from a previous `ListRestoreVerificationPlanAssociations` call. Provide this to retrieve the subsequent page. When paginating, all other parameters provided to `ListRestoreVerificationPlanAssociations` must match the call that provided the page token.
     *         pageToken: 'placeholder-value',
     *         // Required. The parent RestoreVerificationPlan name. Format: `projects/{project\}/locations/{location\}/restoreVerificationPlans/{restore_verification_plan\}`
     *         parent:
     *           'projects/my-project/locations/my-location/restoreVerificationPlans/my-restoreVerificationPlan',
     *       },
     *     );
     *   console.log(res.data);
     *
     *   // Example response
     *   // {
     *   //   "nextPageToken": "my_nextPageToken",
     *   //   "restoreVerificationPlanAssociations": [],
     *   //   "unreachable": []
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
      params: Params$Resource$Projects$Locations$Restoreverificationplans$Associations$List,
      options: StreamMethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Readable>>;
    list(
      params?: Params$Resource$Projects$Locations$Restoreverificationplans$Associations$List,
      options?: MethodOptions
    ): Promise<
      GaxiosResponseWithHTTP2<Schema$ListRestoreVerificationPlanAssociationsResponse>
    >;
    list(
      params: Params$Resource$Projects$Locations$Restoreverificationplans$Associations$List,
      options: StreamMethodOptions | BodyResponseCallback<Readable>,
      callback: BodyResponseCallback<Readable>
    ): void;
    list(
      params: Params$Resource$Projects$Locations$Restoreverificationplans$Associations$List,
      options:
        | MethodOptions
        | BodyResponseCallback<Schema$ListRestoreVerificationPlanAssociationsResponse>,
      callback: BodyResponseCallback<Schema$ListRestoreVerificationPlanAssociationsResponse>
    ): void;
    list(
      params: Params$Resource$Projects$Locations$Restoreverificationplans$Associations$List,
      callback: BodyResponseCallback<Schema$ListRestoreVerificationPlanAssociationsResponse>
    ): void;
    list(
      callback: BodyResponseCallback<Schema$ListRestoreVerificationPlanAssociationsResponse>
    ): void;
    list(
      paramsOrCallback?:
        | Params$Resource$Projects$Locations$Restoreverificationplans$Associations$List
        | BodyResponseCallback<Schema$ListRestoreVerificationPlanAssociationsResponse>
        | BodyResponseCallback<Readable>,
      optionsOrCallback?:
        | MethodOptions
        | StreamMethodOptions
        | BodyResponseCallback<Schema$ListRestoreVerificationPlanAssociationsResponse>
        | BodyResponseCallback<Readable>,
      callback?:
        | BodyResponseCallback<Schema$ListRestoreVerificationPlanAssociationsResponse>
        | BodyResponseCallback<Readable>
    ):
      | void
      | Promise<
          GaxiosResponseWithHTTP2<Schema$ListRestoreVerificationPlanAssociationsResponse>
        >
      | Promise<GaxiosResponseWithHTTP2<Readable>> {
      let params = (paramsOrCallback ||
        {}) as Params$Resource$Projects$Locations$Restoreverificationplans$Associations$List;
      let options = (optionsOrCallback || {}) as MethodOptions;

      if (typeof paramsOrCallback === 'function') {
        callback = paramsOrCallback;
        params =
          {} as Params$Resource$Projects$Locations$Restoreverificationplans$Associations$List;
        options = {};
      }

      if (typeof optionsOrCallback === 'function') {
        callback = optionsOrCallback;
        options = {};
      }

      const rootUrl = options.rootUrl || 'https://backupdr.googleapis.com/';
      const parameters = {
        options: Object.assign(
          {
            url: (rootUrl + '/v1beta/{+parent}/associations').replace(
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
        createAPIRequest<Schema$ListRestoreVerificationPlanAssociationsResponse>(
          parameters,
          callback as BodyResponseCallback<unknown>
        );
      } else {
        return createAPIRequest<Schema$ListRestoreVerificationPlanAssociationsResponse>(
          parameters
        );
      }
    }

    /**
     * Triggers a new Restore Verification for the association in a given RestoreVerificationPlan.
     * @example
     * ```js
     * // Before running the sample:
     * // - Enable the API at:
     * //   https://console.developers.google.com/apis/api/backupdr.googleapis.com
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
     * const backupdr = google.backupdr('v1beta');
     *
     * async function main() {
     *   const auth = new google.auth.GoogleAuth({
     *     // Scopes can be specified either as an array or as a single, space-delimited string.
     *     scopes: [
     *       'https://www.googleapis.com/auth/cloud-backupdr',
     *       'https://www.googleapis.com/auth/cloud-platform',
     *     ],
     *   });
     *
     *   // Acquire an auth client, and bind it to all future calls
     *   const authClient = await auth.getClient();
     *   google.options({auth: authClient});
     *
     *   // Do the magic
     *   const res =
     *     await backupdr.projects.locations.restoreVerificationPlans.associations.triggerRestoreVerification(
     *       {
     *         // Required. The resource name of the RestoreVerificationPlanAssociation to trigger. Format: `projects/{project\}/locations/{location\}/restoreVerificationPlans/{restore_verification_plan\}/associations/{association\}`
     *         name: 'projects/my-project/locations/my-location/restoreVerificationPlans/my-restoreVerificationPlan/associations/my-association',
     *
     *         // Request body metadata
     *         requestBody: {
     *           // request body parameters
     *           // {
     *           //   "requestId": "my_requestId"
     *           // }
     *         },
     *       },
     *     );
     *   console.log(res.data);
     *
     *   // Example response
     *   // {
     *   //   "done": false,
     *   //   "error": {},
     *   //   "metadata": {},
     *   //   "name": "my_name",
     *   //   "response": {}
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
    triggerRestoreVerification(
      params: Params$Resource$Projects$Locations$Restoreverificationplans$Associations$Triggerrestoreverification,
      options: StreamMethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Readable>>;
    triggerRestoreVerification(
      params?: Params$Resource$Projects$Locations$Restoreverificationplans$Associations$Triggerrestoreverification,
      options?: MethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Schema$Operation>>;
    triggerRestoreVerification(
      params: Params$Resource$Projects$Locations$Restoreverificationplans$Associations$Triggerrestoreverification,
      options: StreamMethodOptions | BodyResponseCallback<Readable>,
      callback: BodyResponseCallback<Readable>
    ): void;
    triggerRestoreVerification(
      params: Params$Resource$Projects$Locations$Restoreverificationplans$Associations$Triggerrestoreverification,
      options: MethodOptions | BodyResponseCallback<Schema$Operation>,
      callback: BodyResponseCallback<Schema$Operation>
    ): void;
    triggerRestoreVerification(
      params: Params$Resource$Projects$Locations$Restoreverificationplans$Associations$Triggerrestoreverification,
      callback: BodyResponseCallback<Schema$Operation>
    ): void;
    triggerRestoreVerification(
      callback: BodyResponseCallback<Schema$Operation>
    ): void;
    triggerRestoreVerification(
      paramsOrCallback?:
        | Params$Resource$Projects$Locations$Restoreverificationplans$Associations$Triggerrestoreverification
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
        {}) as Params$Resource$Projects$Locations$Restoreverificationplans$Associations$Triggerrestoreverification;
      let options = (optionsOrCallback || {}) as MethodOptions;

      if (typeof paramsOrCallback === 'function') {
        callback = paramsOrCallback;
        params =
          {} as Params$Resource$Projects$Locations$Restoreverificationplans$Associations$Triggerrestoreverification;
        options = {};
      }

      if (typeof optionsOrCallback === 'function') {
        callback = optionsOrCallback;
        options = {};
      }

      const rootUrl = options.rootUrl || 'https://backupdr.googleapis.com/';
      const parameters = {
        options: Object.assign(
          {
            url: (
              rootUrl + '/v1beta/{+name}:triggerRestoreVerification'
            ).replace(/([^:]\/)\/+/g, '$1'),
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

  export interface Params$Resource$Projects$Locations$Restoreverificationplans$Associations$Create extends StandardParameters {
    /**
     * Required. The parent resource where this association will be created. Format: `projects/{project\}/locations/{location\}/restoreVerificationPlans/{restore_verification_plan\}`
     */
    parent?: string;
    /**
     * Optional. An optional request ID to identify requests. Specify a unique request ID so that if you must retry your request, the server will know that the server has already received the duplicate request and can avoid responding with an error. The request ID must be a valid UUID with the exception that zero UUID is not supported (00000000-0000-0000-0000-000000000000).
     */
    requestId?: string;
    /**
     * Required. The ID to use for the association, which will become the final component of the association's resource name. This value should be 1-63 characters, and valid characters are /[a-z0-9_-]/.
     */
    restoreVerificationPlanAssociationId?: string;

    /**
     * Request body metadata
     */
    requestBody?: Schema$RestoreVerificationPlanAssociation;
  }
  export interface Params$Resource$Projects$Locations$Restoreverificationplans$Associations$Delete extends StandardParameters {
    /**
     * Required. The resource name of the RestoreVerificationPlanAssociation to delete. Format: `projects/{project\}/locations/{location\}/restoreVerificationPlans/{restore_verification_plan\}/associations/{association\}`
     */
    name?: string;
    /**
     * Optional. An optional request ID to identify requests. Specify a unique request ID so that if you must retry your request, the server will know that the server has already received the duplicate request and can avoid responding with an error. The request ID must be a valid UUID with the exception that zero UUID is not supported (00000000-0000-0000-0000-000000000000).
     */
    requestId?: string;
  }
  export interface Params$Resource$Projects$Locations$Restoreverificationplans$Associations$Get extends StandardParameters {
    /**
     * Required. The resource name of the RestoreVerificationPlanAssociation to retrieve. Format: `projects/{project\}/locations/{location\}/restoreVerificationPlans/{restore_verification_plan\}/associations/{association\}`
     */
    name?: string;
  }
  export interface Params$Resource$Projects$Locations$Restoreverificationplans$Associations$List extends StandardParameters {
    /**
     * Optional. Filtering results.
     */
    filter?: string;
    /**
     * Optional. Hint for how to order the results.
     */
    orderBy?: string;
    /**
     * Optional. The maximum number of associations to return. The service may return fewer than this value. If unspecified, at most 500 associations will be returned. The maximum value is 1000; values above 1000 will be coerced to 1000.
     */
    pageSize?: number;
    /**
     * Optional. A page token, received from a previous `ListRestoreVerificationPlanAssociations` call. Provide this to retrieve the subsequent page. When paginating, all other parameters provided to `ListRestoreVerificationPlanAssociations` must match the call that provided the page token.
     */
    pageToken?: string;
    /**
     * Required. The parent RestoreVerificationPlan name. Format: `projects/{project\}/locations/{location\}/restoreVerificationPlans/{restore_verification_plan\}`
     */
    parent?: string;
  }
  export interface Params$Resource$Projects$Locations$Restoreverificationplans$Associations$Triggerrestoreverification extends StandardParameters {
    /**
     * Required. The resource name of the RestoreVerificationPlanAssociation to trigger. Format: `projects/{project\}/locations/{location\}/restoreVerificationPlans/{restore_verification_plan\}/associations/{association\}`
     */
    name?: string;

    /**
     * Request body metadata
     */
    requestBody?: Schema$TriggerRestoreVerificationRequest;
  }

  export class Resource$Projects$Locations$Serviceconfig {
    context: APIRequestContext;
    constructor(context: APIRequestContext) {
      this.context = context;
    }

    /**
     * Initializes the service related config for a project.
     * @example
     * ```js
     * // Before running the sample:
     * // - Enable the API at:
     * //   https://console.developers.google.com/apis/api/backupdr.googleapis.com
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
     * const backupdr = google.backupdr('v1beta');
     *
     * async function main() {
     *   const auth = new google.auth.GoogleAuth({
     *     // Scopes can be specified either as an array or as a single, space-delimited string.
     *     scopes: [
     *       'https://www.googleapis.com/auth/cloud-backupdr',
     *       'https://www.googleapis.com/auth/cloud-platform',
     *     ],
     *   });
     *
     *   // Acquire an auth client, and bind it to all future calls
     *   const authClient = await auth.getClient();
     *   google.options({auth: authClient});
     *
     *   // Do the magic
     *   const res = await backupdr.projects.locations.serviceConfig.initialize({
     *     // Required. The resource name of the serviceConfig used to initialize the service. The location must be the location of the BackupVault. Format: `projects/{project_id\}/locations/{location\}/serviceConfig`.
     *     name: 'projects/my-project/locations/my-location/serviceConfig',
     *
     *     // Request body metadata
     *     requestBody: {
     *       // request body parameters
     *       // {
     *       //   "backupPlanLocation": "my_backupPlanLocation",
     *       //   "cloudSqlInstanceInitializationConfig": {},
     *       //   "requestId": "my_requestId",
     *       //   "resourceType": "my_resourceType",
     *       //   "serviceAgentOnly": false,
     *       //   "validateOnly": false
     *       // }
     *     },
     *   });
     *   console.log(res.data);
     *
     *   // Example response
     *   // {
     *   //   "done": false,
     *   //   "error": {},
     *   //   "metadata": {},
     *   //   "name": "my_name",
     *   //   "response": {}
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
    initialize(
      params: Params$Resource$Projects$Locations$Serviceconfig$Initialize,
      options: StreamMethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Readable>>;
    initialize(
      params?: Params$Resource$Projects$Locations$Serviceconfig$Initialize,
      options?: MethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Schema$Operation>>;
    initialize(
      params: Params$Resource$Projects$Locations$Serviceconfig$Initialize,
      options: StreamMethodOptions | BodyResponseCallback<Readable>,
      callback: BodyResponseCallback<Readable>
    ): void;
    initialize(
      params: Params$Resource$Projects$Locations$Serviceconfig$Initialize,
      options: MethodOptions | BodyResponseCallback<Schema$Operation>,
      callback: BodyResponseCallback<Schema$Operation>
    ): void;
    initialize(
      params: Params$Resource$Projects$Locations$Serviceconfig$Initialize,
      callback: BodyResponseCallback<Schema$Operation>
    ): void;
    initialize(callback: BodyResponseCallback<Schema$Operation>): void;
    initialize(
      paramsOrCallback?:
        | Params$Resource$Projects$Locations$Serviceconfig$Initialize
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
        {}) as Params$Resource$Projects$Locations$Serviceconfig$Initialize;
      let options = (optionsOrCallback || {}) as MethodOptions;

      if (typeof paramsOrCallback === 'function') {
        callback = paramsOrCallback;
        params =
          {} as Params$Resource$Projects$Locations$Serviceconfig$Initialize;
        options = {};
      }

      if (typeof optionsOrCallback === 'function') {
        callback = optionsOrCallback;
        options = {};
      }

      const rootUrl = options.rootUrl || 'https://backupdr.googleapis.com/';
      const parameters = {
        options: Object.assign(
          {
            url: (rootUrl + '/v1beta/{+name}:initialize').replace(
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

  export interface Params$Resource$Projects$Locations$Serviceconfig$Initialize extends StandardParameters {
    /**
     * Required. The resource name of the serviceConfig used to initialize the service. The location must be the location of the BackupVault. Format: `projects/{project_id\}/locations/{location\}/serviceConfig`.
     */
    name?: string;

    /**
     * Request body metadata
     */
    requestBody?: Schema$InitializeServiceRequest;
  }

  export class Resource$Projects$Locations$Trial {
    context: APIRequestContext;
    constructor(context: APIRequestContext) {
      this.context = context;
    }

    /**
     * Ends the trial for a project
     * @example
     * ```js
     * // Before running the sample:
     * // - Enable the API at:
     * //   https://console.developers.google.com/apis/api/backupdr.googleapis.com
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
     * const backupdr = google.backupdr('v1beta');
     *
     * async function main() {
     *   const auth = new google.auth.GoogleAuth({
     *     // Scopes can be specified either as an array or as a single, space-delimited string.
     *     scopes: [
     *       'https://www.googleapis.com/auth/cloud-backupdr',
     *       'https://www.googleapis.com/auth/cloud-platform',
     *     ],
     *   });
     *
     *   // Acquire an auth client, and bind it to all future calls
     *   const authClient = await auth.getClient();
     *   google.options({auth: authClient});
     *
     *   // Do the magic
     *   const res = await backupdr.projects.locations.trial.end({
     *     // Required. The parent resource where the trial has been created. Format: projects/{project\}/locations/{location\}
     *     parent: 'projects/my-project/locations/my-location',
     *
     *     // Request body metadata
     *     requestBody: {
     *       // request body parameters
     *       // {
     *       //   "endReason": "my_endReason"
     *       // }
     *     },
     *   });
     *   console.log(res.data);
     *
     *   // Example response
     *   // {
     *   //   "endReason": "my_endReason",
     *   //   "endTime": "my_endTime",
     *   //   "name": "my_name",
     *   //   "startTime": "my_startTime",
     *   //   "state": "my_state"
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
    end(
      params: Params$Resource$Projects$Locations$Trial$End,
      options: StreamMethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Readable>>;
    end(
      params?: Params$Resource$Projects$Locations$Trial$End,
      options?: MethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Schema$Trial>>;
    end(
      params: Params$Resource$Projects$Locations$Trial$End,
      options: StreamMethodOptions | BodyResponseCallback<Readable>,
      callback: BodyResponseCallback<Readable>
    ): void;
    end(
      params: Params$Resource$Projects$Locations$Trial$End,
      options: MethodOptions | BodyResponseCallback<Schema$Trial>,
      callback: BodyResponseCallback<Schema$Trial>
    ): void;
    end(
      params: Params$Resource$Projects$Locations$Trial$End,
      callback: BodyResponseCallback<Schema$Trial>
    ): void;
    end(callback: BodyResponseCallback<Schema$Trial>): void;
    end(
      paramsOrCallback?:
        | Params$Resource$Projects$Locations$Trial$End
        | BodyResponseCallback<Schema$Trial>
        | BodyResponseCallback<Readable>,
      optionsOrCallback?:
        | MethodOptions
        | StreamMethodOptions
        | BodyResponseCallback<Schema$Trial>
        | BodyResponseCallback<Readable>,
      callback?:
        BodyResponseCallback<Schema$Trial> | BodyResponseCallback<Readable>
    ):
      | void
      | Promise<GaxiosResponseWithHTTP2<Schema$Trial>>
      | Promise<GaxiosResponseWithHTTP2<Readable>> {
      let params = (paramsOrCallback ||
        {}) as Params$Resource$Projects$Locations$Trial$End;
      let options = (optionsOrCallback || {}) as MethodOptions;

      if (typeof paramsOrCallback === 'function') {
        callback = paramsOrCallback;
        params = {} as Params$Resource$Projects$Locations$Trial$End;
        options = {};
      }

      if (typeof optionsOrCallback === 'function') {
        callback = optionsOrCallback;
        options = {};
      }

      const rootUrl = options.rootUrl || 'https://backupdr.googleapis.com/';
      const parameters = {
        options: Object.assign(
          {
            url: (rootUrl + '/v1beta/{+parent}/trial:end').replace(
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
        createAPIRequest<Schema$Trial>(
          parameters,
          callback as BodyResponseCallback<unknown>
        );
      } else {
        return createAPIRequest<Schema$Trial>(parameters);
      }
    }

    /**
     * Subscribes to a trial for a project
     * @example
     * ```js
     * // Before running the sample:
     * // - Enable the API at:
     * //   https://console.developers.google.com/apis/api/backupdr.googleapis.com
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
     * const backupdr = google.backupdr('v1beta');
     *
     * async function main() {
     *   const auth = new google.auth.GoogleAuth({
     *     // Scopes can be specified either as an array or as a single, space-delimited string.
     *     scopes: [
     *       'https://www.googleapis.com/auth/cloud-backupdr',
     *       'https://www.googleapis.com/auth/cloud-platform',
     *     ],
     *   });
     *
     *   // Acquire an auth client, and bind it to all future calls
     *   const authClient = await auth.getClient();
     *   google.options({auth: authClient});
     *
     *   // Do the magic
     *   const res = await backupdr.projects.locations.trial.subscribe({
     *     // Required. The project where this trial will be created. Format: projects/{project\}/locations/{location\} Supported Locations are - us, eu and asia.
     *     parent: 'projects/my-project/locations/my-location',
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
     *   //   "endReason": "my_endReason",
     *   //   "endTime": "my_endTime",
     *   //   "name": "my_name",
     *   //   "startTime": "my_startTime",
     *   //   "state": "my_state"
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
    subscribe(
      params: Params$Resource$Projects$Locations$Trial$Subscribe,
      options: StreamMethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Readable>>;
    subscribe(
      params?: Params$Resource$Projects$Locations$Trial$Subscribe,
      options?: MethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Schema$Trial>>;
    subscribe(
      params: Params$Resource$Projects$Locations$Trial$Subscribe,
      options: StreamMethodOptions | BodyResponseCallback<Readable>,
      callback: BodyResponseCallback<Readable>
    ): void;
    subscribe(
      params: Params$Resource$Projects$Locations$Trial$Subscribe,
      options: MethodOptions | BodyResponseCallback<Schema$Trial>,
      callback: BodyResponseCallback<Schema$Trial>
    ): void;
    subscribe(
      params: Params$Resource$Projects$Locations$Trial$Subscribe,
      callback: BodyResponseCallback<Schema$Trial>
    ): void;
    subscribe(callback: BodyResponseCallback<Schema$Trial>): void;
    subscribe(
      paramsOrCallback?:
        | Params$Resource$Projects$Locations$Trial$Subscribe
        | BodyResponseCallback<Schema$Trial>
        | BodyResponseCallback<Readable>,
      optionsOrCallback?:
        | MethodOptions
        | StreamMethodOptions
        | BodyResponseCallback<Schema$Trial>
        | BodyResponseCallback<Readable>,
      callback?:
        BodyResponseCallback<Schema$Trial> | BodyResponseCallback<Readable>
    ):
      | void
      | Promise<GaxiosResponseWithHTTP2<Schema$Trial>>
      | Promise<GaxiosResponseWithHTTP2<Readable>> {
      let params = (paramsOrCallback ||
        {}) as Params$Resource$Projects$Locations$Trial$Subscribe;
      let options = (optionsOrCallback || {}) as MethodOptions;

      if (typeof paramsOrCallback === 'function') {
        callback = paramsOrCallback;
        params = {} as Params$Resource$Projects$Locations$Trial$Subscribe;
        options = {};
      }

      if (typeof optionsOrCallback === 'function') {
        callback = optionsOrCallback;
        options = {};
      }

      const rootUrl = options.rootUrl || 'https://backupdr.googleapis.com/';
      const parameters = {
        options: Object.assign(
          {
            url: (rootUrl + '/v1beta/{+parent}/trial:subscribe').replace(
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
        createAPIRequest<Schema$Trial>(
          parameters,
          callback as BodyResponseCallback<unknown>
        );
      } else {
        return createAPIRequest<Schema$Trial>(parameters);
      }
    }
  }

  export interface Params$Resource$Projects$Locations$Trial$End extends StandardParameters {
    /**
     * Required. The parent resource where the trial has been created. Format: projects/{project\}/locations/{location\}
     */
    parent?: string;

    /**
     * Request body metadata
     */
    requestBody?: Schema$EndTrialRequest;
  }
  export interface Params$Resource$Projects$Locations$Trial$Subscribe extends StandardParameters {
    /**
     * Required. The project where this trial will be created. Format: projects/{project\}/locations/{location\} Supported Locations are - us, eu and asia.
     */
    parent?: string;

    /**
     * Request body metadata
     */
    requestBody?: Schema$SubscribeTrialRequest;
  }
}
