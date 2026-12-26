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

export namespace auditmanager_v1 {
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
   * Audit Manager API
   *
   * The Audit Manager API allows customers to manage compliance audits.
   *
   * @example
   * ```js
   * const {google} = require('googleapis');
   * const auditmanager = google.auditmanager('v1');
   * ```
   */
  export class Auditmanager {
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
   * A cloud control in a framework.
   */
  export interface Schema$AuditCloudControlDetail {
    /**
     * Output only. The description of the cloud control.
     */
    description?: string | null;
    /**
     * Output only. The friendly name of the cloud control.
     */
    displayName?: string | null;
    /**
     * Output only. The major version of the cloud control.
     */
    majorRevisionId?: string | null;
    /**
     * Output only. The name of the cloud control, in one of the following formats: * `organizations/{organization\}/locations/{location\}/cloudControls/{cloud_control\}` * `projects/{project\}/locations/{location\}/cloudControls/{cloud_control\}` When available, this value matches the `cloud_control_resource_name` field of the `AuditObservationDetail` messages that were evaluated for this cloud control.
     */
    name?: string | null;
    /**
     * Output only. The effective parameter values, including your overrides and default values, that were used to evaluate the cloud control.
     */
    parameters?: Schema$AuditParameter[];
  }
  /**
   * A cloud control group in a framework. A cloud control group associates a set of cloud controls with a control of the framework.
   */
  export interface Schema$AuditCloudControlGroupDetail {
    /**
     * Output only. The cloud controls that are included in the cloud control group.
     */
    cloudControls?: Schema$AuditCloudControlDetail[];
    /**
     * Output only. The name of the industry-defined control that's associated with the cloud controls in this group, in one of the following formats: * `organizations/{organization\}/locations/{location\}/controls/{control\}` * `projects/{project\}/locations/{location\}/controls/{control\}` Empty if the cloud control group isn't associated with a control.
     */
    control?: string | null;
    /**
     * Output only. The identifier of the control that's associated with the cloud control group. The identifier is the same as the control report name. It isn't necessarily the same as the `{control\}` segment of the `control` resource name. Empty if the cloud control group isn't associated with a control.
     */
    controlId?: string | null;
    /**
     * Output only. The description of the cloud control group.
     */
    description?: string | null;
    /**
     * Output only. The major version of the cloud control group.
     */
    majorRevisionId?: string | null;
    /**
     * Output only. The name of the cloud control group, in one of the following formats: * `organizations/{organization\}/locations/{location\}/cloudControlGroups/{cloud_control_group\}` * `projects/{project\}/locations/{location\}/cloudControlGroups/{cloud_control_group\}`
     */
    name?: string | null;
    /**
     * Output only. The type of cloud control group.
     */
    type?: string | null;
  }
  /**
   * The compliance framework that an audit report was generated for, exported to your Cloud Storage bucket as part of the audit report. Use it to map each observation to the cloud controls, cloud control groups, and controls of the framework.
   */
  export interface Schema$AuditFrameworkDetail {
    /**
     * Output only. The cloud control groups that are included in the framework.
     */
    cloudControlGroups?: Schema$AuditCloudControlGroupDetail[];
    /**
     * Output only. The cloud controls that are directly included in the framework without a cloud control group.
     */
    cloudControls?: Schema$AuditCloudControlDetail[];
    /**
     * Output only. The description of the framework.
     */
    description?: string | null;
    /**
     * Output only. The friendly name of the framework.
     */
    displayName?: string | null;
    /**
     * Output only. The major version of the framework that was used for the audit report.
     */
    majorRevisionId?: string | null;
    /**
     * Output only. The name of the framework, in one of the following formats: * `organizations/{organization\}/locations/{location\}/frameworks/{framework\}` * `projects/{project\}/locations/{location\}/frameworks/{framework\}`
     */
    name?: string | null;
    /**
     * Output only. The type of framework.
     */
    type?: string | null;
  }
  /**
   * The detailed information for a single observation that's exported to your Cloud Storage bucket as part of an audit report.
   */
  export interface Schema$AuditObservationDetail {
    /**
     * Output only. The actual value of the measured field on the resource.
     */
    actualValue?: string | null;
    /**
     * Output only. The display name of the cloud control.
     */
    cloudControlDisplayName?: string | null;
    /**
     * Output only. The resource name of the cloud control.
     */
    cloudControlResourceName?: string | null;
    /**
     * Output only. Instructions to resolve the observation.
     */
    customerRemediationInstructions?: string | null;
    /**
     * Output only. The evaluated asset types and their instances.
     */
    evaluatedAssetTypeDetails?: Schema$EvaluatedAssetTypeDetail[];
    /**
     * Output only. The evaluation state of the observation.
     */
    evaluationState?: string | null;
    /**
     * Output only. The path to the evidence in your Cloud Storage bucket.
     */
    evidencePath?: string | null;
    /**
     * Output only. A human-readable description of the expectation. This field is set only for manual measurements and data extraction constraints.
     */
    expectationDescription?: string | null;
    /**
     * Output only. The expected value of the measured field.
     */
    expectedValue?: string | null;
    /**
     * Output only. A human-readable description of the expression that was evaluated for the observation.
     */
    expressionDescription?: string | null;
    /**
     * Output only. The hierarchy of the attribute that's measured. For example, `attribute1 -\> attribute2 -\> attribute3`.
     */
    measuredField?: string | null;
    /**
     * Output only. The unique identifier of the measurement.
     */
    measurementId?: string | null;
    /**
     * Output only. The source type of the measurement.
     */
    measurementType?: string | null;
    /**
     * Output only. The unique identifier of the observation.
     */
    observationId?: string | null;
    /**
     * Output only. The name of the audited resource.
     */
    resourceName?: string | null;
    /**
     * Output only. The type of the audited resource.
     */
    resourceType?: string | null;
    /**
     * Output only. The review state of the observation.
     */
    reviewState?: string | null;
    /**
     * Output only. The name of the Google Cloud service that the audited resource belongs to.
     */
    serviceName?: string | null;
  }
  /**
   * A list of observation details that's exported to your Cloud Storage bucket as part of an audit report.
   */
  export interface Schema$AuditObservationDetailList {
    /**
     * Output only. The observation details.
     */
    observationDetails?: Schema$AuditObservationDetail[];
  }
  /**
   * A parameter of a cloud control, as a key-value pair. For example, `{"name": "location", "parameter_value": {"string_value": "us-west1"\}\}`.
   */
  export interface Schema$AuditParameter {
    /**
     * Output only. The name or key of the parameter.
     */
    name?: string | null;
    /**
     * Output only. The value of the parameter.
     */
    parameterValue?: Schema$AuditParameterValue;
  }
  /**
   * The value of a cloud control parameter.
   */
  export interface Schema$AuditParameterValue {
    /**
     * Output only. A boolean value.
     */
    boolValue?: boolean | null;
    /**
     * Output only. A numeric value.
     */
    numberValue?: number | null;
    /**
     * Output only. A nested parameter, used when the value is one of several named options.
     */
    oneofValue?: Schema$AuditParameter;
    /**
     * Output only. A list of string values.
     */
    stringListValue?: Schema$AuditStringList;
    /**
     * Output only. A string value.
     */
    stringValue?: string | null;
  }
  /**
   * An audit report.
   */
  export interface Schema$AuditReport {
    /**
     * Output only. Parameter values provided by the user and values for tunable parameters, stored in the DB, keyed by control name.
     */
    cloudControlParameterStates?: {
      [key: string]: Schema$CloudControlParameterStates;
    } | null;
    /**
     * Output only. Compliance framework to use for the audit report. For example, `CIS_GCP_FOUNDATIONS_V1_2_0`.
     */
    complianceFramework?: string | null;
    /**
     * Output only. Deprecated. Compliance standard to be audited against. Use the `compliance_framework` field instead.
     */
    complianceStandard?: string | null;
    /**
     * Output only. Overall status of the controls.
     */
    controlDetails?: Schema$ControlDetails[];
    /**
     * Output only. Creation time of the audit report.
     */
    createTime?: string | null;
    /**
     * Output only. Cloud Storage bucket where the audit report is uploaded to.
     */
    destinationDetails?: Schema$DestinationDetails;
    /**
     * Identifier. Name of the audit report, in one of the following formats: * `projects/{project\}/locations/{location\}/auditReports/{audit_report\}` * `folders/{folder\}/locations/{location\}/auditReports/{audit_report\}` * `organizations/{organization\}/locations/{location\}/auditReports/{audit_report\}`
     */
    name?: string | null;
    /**
     * Output only. Client operation ID for the audit report.
     */
    operationId?: string | null;
    /**
     * Output only. Additional formats in which the audit report was requested to be exported.
     */
    reportExportFormats?: string[] | null;
    /**
     * Output only. State of audit report generation.
     */
    reportGenerationState?: string | null;
    /**
     * Output only. Report summary that includes information about compliance and violation counts.
     */
    reportSummary?: Schema$ReportSummary;
    /**
     * Output only. Organization, folder, or project that the report is generated for, in one of the following formats: * `projects/{project\}/locations/{location\}` * `folders/{folder\}/locations/{location\}` * `organizations/{organization\}/locations/{location\}`
     */
    scope?: string | null;
    /**
     * Output only. Project number, folder ID, or organization ID that the audit report was generated for.
     */
    scopeId?: string | null;
  }
  /**
   * An audit schedule, in one of the following formats: * `projects/{project\}/locations/{location\}/auditSchedules/{audit_schedule\}` * `folders/{folder\}/locations/{location\}/auditSchedules/{audit_schedule\}` * `organizations/{organization\}/locations/{location\}/auditSchedules/{audit_schedule\}`
   */
  export interface Schema$AuditSchedule {
    /**
     * Required. Framework (set of controls) that the audit scope report is generated against. For example, `NIST_800_53`.
     */
    complianceFramework?: string | null;
    /**
     * Output only. Timestamp when the schedule was created.
     */
    createTime?: string | null;
    /**
     * Optional. Display name for the audit schedule.
     */
    displayName?: string | null;
    /**
     * Output only. Describes the error if the schedule is in an error state.
     */
    errorMessage?: string | null;
    /**
     * Required. Cloud Storage bucket where Audit Manager can upload the audit report and evidence. The format is `gs://{bucket_name\}`.
     */
    gcsUri?: string | null;
    /**
     * Output only. Timestamp when the audit run was last triggered.
     */
    lastTriggerTime?: string | null;
    /**
     * Identifier. Unique identifier for the audit schedule. Format: projects/{project\}/locations/{location\}/auditSchedules/{audit_schedule\} folders/{folder\}/locations/{location\}/auditSchedules/{audit_schedule\} organizations/{organization\}/locations/{location\}/auditSchedules/{audit_schedule\}
     */
    name?: string | null;
    /**
     * Output only. Calculated timestamp for the next scheduled run.
     */
    nextRunTime?: string | null;
    /**
     * Optional. Maps dynamic parameter overrides by Cloud Control resource name at execution time. For example, `{"organizations/123/locations/global/cloudControls/control-1": {parameters: [...]\}\}`
     */
    parameterOverrides?: {[key: string]: Schema$ParameterOverrides} | null;
    /**
     * Optional. Formats in which to export each scheduled audit report, in addition to the ODF report. Each format can be listed only once.
     */
    reportExportFormats?: string[] | null;
    /**
     * Required. Format for the audit report.
     */
    reportFormat?: string | null;
    /**
     * Required. Configuration that defines when and how often audit runs are automatically triggered for this schedule.
     */
    scheduleConfig?: Schema$ScheduleConfig;
    /**
     * Optional. State of the audit schedule. While most states are managed by the system, you can use UpdateAuditSchedule to start, pause, or delete the schedule.
     */
    state?: string | null;
    /**
     * Output only. Timestamp when the schedule was last updated.
     */
    updateTime?: string | null;
  }
  /**
   * Audit scope report.
   */
  export interface Schema$AuditScopeReport {
    /**
     * Identifier. Name for the audit scope report, in one of the following formats: * `projects/{project\}/locations/{location\}/auditScopeReports/{audit_scope_report\}` * `folders/{folder\}/locations/{location\}/auditScopeReports/{audit_scope_report\}` * `organizations/{organization\}/locations/{location\}/auditScopeReports/{audit_scope_report\}`
     */
    name?: string | null;
    /**
     * Audit scope report content in byte format.
     */
    scopeReportContents?: string | null;
  }
  /**
   * A list of string values of a cloud control parameter.
   */
  export interface Schema$AuditStringList {
    /**
     * Output only. The string values.
     */
    values?: string[] | null;
  }
  /**
   * The request message for Operations.CancelOperation.
   */
  export interface Schema$CancelOperationRequest {}
  /**
   * Collection of parameter states for a cloud control.
   */
  export interface Schema$CloudControlParameterStates {
    /**
     * Output only. The parameter states for the cloud control.
     */
    parameterStates?: Schema$ParameterState[];
  }
  /**
   * A control.
   */
  export interface Schema$Control {
    /**
     * Output only. Regulatory family of the control.
     */
    controlFamily?: Schema$ControlFamily;
    /**
     * Output only. A description of your responsibility for this control.
     */
    customerResponsibilityDescription?: string | null;
    /**
     * Output only. A description of how you can implement your responsibility for this control.
     */
    customerResponsibilityImplementation?: string | null;
    /**
     * Output only. Description of the control.
     */
    description?: string | null;
    /**
     * Output only. Display name of the control.
     */
    displayName?: string | null;
    /**
     * Output only. Category that the control belongs to.
     */
    family?: string | null;
    /**
     * Output only. A description of Google's responsibility for this control.
     */
    googleResponsibilityDescription?: string | null;
    /**
     * Output only. A description of how Google implements its responsibility for this control.
     */
    googleResponsibilityImplementation?: string | null;
    /**
     * Output only. Control identifier that's used to fetch the findings. The identifier is the same as the control report name.
     */
    id?: string | null;
    /**
     * Output only. Who is responsible for implementing this control. Set to one of the following values: `GOOGLE`, `CUSTOMER`, or `SHARED`.
     */
    responsibilityType?: string | null;
  }
  /**
   * Evaluation details for a control.
   */
  export interface Schema$ControlDetails {
    /**
     * Output only. Overall status of the findings for the control.
     */
    complianceState?: string | null;
    /**
     * Control that the findings are being reported for.
     */
    control?: Schema$Control;
    /**
     * A control report summary that provides a high-level overview of the compliance controls and the assessment status.
     */
    controlReportSummary?: Schema$ReportSummary;
  }
  /**
   * Regulatory family of the control.
   */
  export interface Schema$ControlFamily {
    /**
     * Display name of the regulatory control family.
     */
    displayName?: string | null;
    /**
     * ID of the regulatory control family. To find the list of supported control families, use the ListControls method and review the `control_family` field in the response.
     */
    familyId?: string | null;
  }
  /**
   * Cloud Storage bucket where the audit report is uploaded to.
   */
  export interface Schema$DestinationDetails {
    /**
     * URI for the Cloud Storage bucket, in the format `gs://{bucket_name\}`.
     */
    gcsBucketUri?: string | null;
  }
  /**
   * The request message for DownloadCertifications.
   */
  export interface Schema$DownloadCertificationsRequest {
    /**
     * Required. The certification framework to download. Supported values: * `fedramp-20x-class-b` * `fedramp-cr26-google-services-certification-data` * `fedramp-cr26-workspace-certification-data` * `fedramp-cr26-emergency-test-files` Values are case-insensitive. Unsupported values return an `INVALID_ARGUMENT` error.
     */
    certificationFramework?: string | null;
  }
  /**
   * The response message for DownloadCertifications. The message includes the signed URI for the Cloud Storage bucket that the compliance documents are stored in.
   */
  export interface Schema$DownloadCertificationsResponse {
    /**
     * The URL for the ZIP file that includes the compliance documents of the selected frameworks.
     */
    signedUrl?: string | null;
  }
  /**
   * Details about the bucket where you want to upload the audit report.
   */
  export interface Schema$EligibleDestination {
    /**
     * The location of the Cloud Storage bucket where you want to upload the audit report and evidence during the GenerateAuditReport API call.
     */
    eligibleGcsBucket?: string | null;
  }
  /**
   * A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); \}
   */
  export interface Schema$Empty {}
  /**
   * Organization, folder, or project to enroll for audit reports.
   */
  export interface Schema$Enrollment {
    /**
     * Output only. Cloud Storage buckets where you want to upload the audit reports.
     */
    destinationDetails?: Schema$DestinationDetails[];
    /**
     * Identifier. Name of the enrollment, in one of the following formats: * `projects/{project\}/locations/{location\}/enrollments/{enrollment\}` * `folders/{folder\}/locations/{location\}/enrollments/{enrollment\}` * `organizations/{organization\}/locations/{location\}/enrollments/{enrollment\}`
     */
    name?: string | null;
  }
  /**
   * Request message for EnrollResource.
   */
  export interface Schema$EnrollResourceRequest {
    /**
     * Required. Cloud Storage buckets that you can upload your audit reports to during the audit process. When you enroll an organization or folder, you can choose a Cloud Storage bucket from any project in the organization or folder. If you run an audit at the project level using the service agent at the organization or folder level, all the buckets that are associated with the service agent are available.
     */
    destinations?: Schema$EligibleDestination[];
    /**
     * Optional. If `true`, only validates the request and does not enroll the resource. This executes standard request validation (such as schema, IAM, and destination checks) and skips the apply phase. Use this field for the following purposes: * **Infrastructure as Code (IaC)**: Allow tools like Terraform to run dry-run mutations (e.g., `terraform plan`) without creating real resources or incurring costs. * **User Interface Validation**: Enable real-time form and permission validation in custom UIs before submitting requests. * **CI/CD & Automation**: Test your scripts, permissions, and parameters safely without consuming resource quotas.
     */
    validateOnly?: boolean | null;
  }
  /**
   * Evaluated asset details grouped by type.
   */
  export interface Schema$EvaluatedAssetTypeDetail {
    /**
     * Output only. Unique identifier of the asset.
     */
    assetId?: string | null;
    /**
     * Output only. Type of the asset (primary or secondary).
     */
    assetType?: string | null;
    /**
     * Output only. Details of the evaluated attributes of the resource.
     */
    evaluatedAttributeDetails?: Schema$EvaluatedAttributeDetail[];
    /**
     * Output only. Filter expression applied to the asset.
     */
    filterExpression?: string | null;
    /**
     * Output only. Names of the resources.
     */
    resourceNames?: string[] | null;
    /**
     * Output only. Type of the resource.
     */
    resourceType?: string | null;
  }
  /**
   * Details of an evaluated attribute of a resource.
   */
  export interface Schema$EvaluatedAttributeDetail {
    /**
     * Output only. Unique identifier of the attribute.
     */
    attributeId?: string | null;
    /**
     * Output only. Name or hierarchy of the field that was audited.
     */
    auditedField?: string | null;
  }
  /**
   * Request message for GenerateAuditReport.
   */
  export interface Schema$GenerateAuditReportRequest {
    /**
     * Required. The framework that's used for the audit report. For example, `NIST_800_53`.
     */
    complianceFramework?: string | null;
    /**
     * Optional. Deprecated. Compliance standard for the audit report. Use the `compliance_framework` field instead.
     */
    complianceStandard?: string | null;
    /**
     * URL for the Cloud Storage bucket where the report and evidence is uploaded. You must select a bucket that was provided during the enrollment process.
     */
    gcsUri?: string | null;
    /**
     * Optional. Maps dynamic parameter overrides by Cloud Control resource name at execution time. For example, `{"organizations/123/locations/global/cloudControls/control-1": {parameters: [...]\}\}`
     */
    parameterOverrides?: {[key: string]: Schema$ParameterOverrides} | null;
    /**
     * Optional. Formats in which to export the audit report, in addition to the ODF report. Each format can be listed only once.
     */
    reportExportFormats?: string[] | null;
    /**
     * Required. Format for the audit report.
     */
    reportFormat?: string | null;
    /**
     * Optional. If `true`, only validates the request and does not generate the audit report. This executes standard request validation (such as schema, framework existence, scope, and IAM checks) and skips the apply phase. Use this field for the following purposes: * **Infrastructure as Code (IaC)**: Allow tools like Terraform to run dry-run mutations (e.g., `terraform plan`) without creating real resources or incurring costs. * **User Interface Validation**: Enable real-time form and permission validation in custom UIs before submitting requests. * **CI/CD & Automation**: Test your scripts, permissions, and parameters safely without triggering expensive Long-Running Operations (LROs) or consuming resource quotas.
     */
    validateOnly?: boolean | null;
  }
  /**
   * Request message for GenerateAuditScopeReport.
   */
  export interface Schema$GenerateAuditScopeReportRequest {
    /**
     * Required. Framework (set of controls) that the audit scope report is generated against. For example, `NIST_800_53`.
     */
    complianceFramework?: string | null;
    /**
     * Optional. Deprecated. The standard (industry or regulatory requirements) that the audit scope report is run against. Use the `compliance_framework` field instead.
     */
    complianceStandard?: string | null;
    /**
     * Optional. Maps dynamic parameter overrides by Cloud Control resource name at execution time. For example, `{"organizations/123/locations/global/cloudControls/control-1": {parameters: [...]\}\}`
     */
    parameterOverrides?: {[key: string]: Schema$ParameterOverrides} | null;
    /**
     * Required. Format for the audit scope report.
     */
    reportFormat?: string | null;
    /**
     * Optional. If `true`, only validates the request and does not generate the audit scope report. This executes standard request validation (such as schema, framework existence, scope, and IAM checks) and skips the apply phase. Use this field for the following purposes: * **Infrastructure as Code (IaC)**: Allow tools like Terraform to run dry-run mutations (e.g., `terraform plan`) without creating real resources or incurring costs. * **User Interface Validation**: Enable real-time form and permission validation in custom UIs before submitting requests. * **CI/CD & Automation**: Test your scripts, permissions, and parameters safely without consuming resource quotas.
     */
    validateOnly?: boolean | null;
  }
  /**
   * Response message for ListAuditReports.
   */
  export interface Schema$ListAuditReportsResponse {
    /**
     * Output only. Audit reports.
     */
    auditReports?: Schema$AuditReport[];
    /**
     * Output only. A token that you can send as the `page_token` in a subsequent request to retrieve the next page of results. If this field is empty, there are no subsequent pages.
     */
    nextPageToken?: string | null;
  }
  /**
   * Response message for ListAuditSchedules.
   */
  export interface Schema$ListAuditSchedulesResponse {
    /**
     * List of audit schedules.
     */
    auditSchedules?: Schema$AuditSchedule[];
    /**
     * A token that you can send as the `page_token` in a subsequent request to retrieve the next page of results. If this field is empty, there are no subsequent pages.
     */
    nextPageToken?: string | null;
    /**
     * Locations that can't be reached.
     */
    unreachable?: string[] | null;
  }
  /**
   * Response message for ListControls.
   */
  export interface Schema$ListControlsResponse {
    /**
     * Output only. Controls for a given regulatory standard.
     */
    controls?: Schema$Control[];
    /**
     * Output only. A token that you can send as the `page_token` in a subsequent request to retrieve the next page of results. If this field is empty, there are no subsequent pages.
     */
    nextPageToken?: string | null;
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
   * Response message for ListResourceEnrollmentStatuses.
   */
  export interface Schema$ListResourceEnrollmentStatusesResponse {
    /**
     * Output only. A token that you can send as the `page_token` in a subsequent request to retrieve the next page of results. If this field is empty, there are no subsequent pages.
     */
    nextPageToken?: string | null;
    /**
     * Resources with their enrollment status.
     */
    resourceEnrollmentStatuses?: Schema$ResourceEnrollmentStatus[];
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
   * Metadata for the long-running operation.
   */
  export interface Schema$OperationMetadata {
    /**
     * Output only. The API version used to start the operation. For example, `v1`.
     */
    apiVersion?: string | null;
    /**
     * Output only. Time that the operation was created.
     */
    createTime?: string | null;
    /**
     * Output only. Time that the operation finished running.
     */
    endTime?: string | null;
    /**
     * Output only. Whether you requested that the operation be cancelled. Operations that were cancelled successfully have an Operation.error value with a status code Code.CANCELLED.
     */
    requestedCancellation?: boolean | null;
    /**
     * Output only. A human-readable status of the operation, if any.
     */
    statusMessage?: string | null;
    /**
     * Output only. A server-defined resource path for the target of the operation.
     */
    target?: string | null;
    /**
     * Output only. The name of the verb that was executed by the operation.
     */
    verb?: string | null;
  }
  /**
   * Parameters are key-value pairs that let you provide your custom location requirements, environment requirements, or other settings that are relevant to the cloud control.
   */
  export interface Schema$Parameter {
    /**
     * Required. The name or key of the parameter.
     */
    name?: string | null;
    /**
     * Required. The value of the parameter.
     */
    parameterValue?: Schema$ParamValue;
  }
  /**
   * Wrapper message to associate a list of CSC internal parameter overrides with a control name.
   */
  export interface Schema$ParameterOverrides {
    /**
     * The list of parameter overrides.
     */
    parameters?: Schema$Parameter[];
  }
  /**
   * State of a parameter for a cloud control.
   */
  export interface Schema$ParameterState {
    /**
     * Output only. Whether this parameter was overridden by the user.
     */
    isOverridden?: boolean | null;
    /**
     * Output only. The parameter key and value.
     */
    parameter?: Schema$Parameter;
  }
  /**
   * The possible parameter value types.
   */
  export interface Schema$ParamValue {
    /**
     * Optional. A boolean value.
     */
    boolValue?: boolean | null;
    /**
     * Optional. A double value.
     */
    numberValue?: number | null;
    /**
     * Optional. Sub-parameter values.
     */
    oneofValue?: Schema$Parameter;
    /**
     * Optional. A repeated string.
     */
    stringListValue?: Schema$StringList;
    /**
     * Optional. A string value.
     */
    stringValue?: string | null;
  }
  /**
   * Details about the current status of the report-generation process.
   */
  export interface Schema$ReportGenerationProgress {
    /**
     * Output only. Name of the audit report.
     */
    auditReport?: string | null;
    /**
     * Output only. Cloud Storage bucket where the audit report is uploaded to after the evaluation process is completed.
     */
    destinationGcsBucket?: string | null;
    /**
     * Progress of the evaluation process. The progress is defined in terms of percentage complete.
     */
    evaluationPercentComplete?: number | null;
    /**
     * Output only. Reason for failure during the audit report generation process. This field is set only if the `OperationState` attribute is `OPERATION_STATE_FAILED`.
     */
    failureReason?: string | null;
    /**
     * Report generation progress, defined in terms of percentage complete. Until evaluation is complete, this value is always `0`.
     */
    reportGenerationPercentComplete?: number | null;
    /**
     * Report uploading progress, defined in terms of percentage complete. Until evaluation and report generation are complete, this value is always `0`.
     */
    reportUploadingPercentComplete?: number | null;
    /**
     * Output only. Current state of execution for report generation.
     */
    state?: string | null;
  }
  /**
   * Additional information about the number of checks that were made during an audit operation.
   */
  export interface Schema$ReportSummary {
    /**
     * Number of compliant checks.
     */
    compliantCount?: number | null;
    /**
     * Number of checks that can't be performed due to errors.
     */
    errorCount?: number | null;
    /**
     * Number of checks that require a manual review.
     */
    manualReviewNeededCount?: number | null;
    /**
     * Total number of evaluated checks.
     */
    totalCount?: number | null;
    /**
     * Number of checks with violations.
     */
    violationCount?: number | null;
  }
  /**
   * An organization, folder, or project with its enrollment status.
   */
  export interface Schema$ResourceEnrollmentStatus {
    /**
     * Output only. Display name for the organization, folder, or project.
     */
    displayName?: string | null;
    /**
     * Output only. Deprecated. Whether the organization, folder, or project is enrolled. Use `enrollment_state` instead.
     */
    enrolled?: boolean | null;
    /**
     * Output only. Enrolled destination details for the organization, folder, or project.
     */
    enrollment?: Schema$Enrollment;
    /**
     * Output only. Enrollment state of the organization, folder, or project.
     */
    enrollmentState?: string | null;
    /**
     * Identifier. Name of the resource enrollment status, in one of the following formats: * `folders/{folder\}/locations/{location\}/resourceEnrollmentStatuses/{resource_enrollment_status\}` * `projects/{project\}/locations/{location\}/resourceEnrollmentStatuses/{resource_enrollment_status\}` * `organizations/{organization\}/locations/{location\}/resourceEnrollmentStatuses/{resource_enrollment_status\}`
     */
    name?: string | null;
  }
  /**
   * Timing and frequency parameters for recurring audit runs.
   */
  export interface Schema$ScheduleConfig {
    /**
     * Optional. Date that the schedule stops. If not specified, the schedule runs indefinitely.
     */
    endTime?: string | null;
    /**
     * Required. Frequency of audit runs.
     */
    frequency?: string | null;
    /**
     * Required. Date and time when the first audit run is triggered. Subsequent runs are based on this time and the chosen frequency.
     */
    startTime?: string | null;
    /**
     * Optional. Time zone for the audit schedule in IANA format (for example, `America/New_York`). The time zone is used to interpret the `start_time` and the `end_time`, and to calculate subsequent run dates. If not specified, the time zone default is UTC.
     */
    timeZone?: string | null;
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
   * A list of strings for the parameter value.
   */
  export interface Schema$StringList {
    /**
     * Required. The strings in the list.
     */
    values?: string[] | null;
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
    auditReports: Resource$Folders$Locations$Auditreports;
    auditSchedules: Resource$Folders$Locations$Auditschedules;
    auditScopeReports: Resource$Folders$Locations$Auditscopereports;
    operationDetails: Resource$Folders$Locations$Operationdetails;
    operationIds: Resource$Folders$Locations$Operationids;
    resourceEnrollmentStatuses: Resource$Folders$Locations$Resourceenrollmentstatuses;
    standards: Resource$Folders$Locations$Standards;
    constructor(context: APIRequestContext) {
      this.context = context;
      this.auditReports = new Resource$Folders$Locations$Auditreports(
        this.context
      );
      this.auditSchedules = new Resource$Folders$Locations$Auditschedules(
        this.context
      );
      this.auditScopeReports = new Resource$Folders$Locations$Auditscopereports(
        this.context
      );
      this.operationDetails = new Resource$Folders$Locations$Operationdetails(
        this.context
      );
      this.operationIds = new Resource$Folders$Locations$Operationids(
        this.context
      );
      this.resourceEnrollmentStatuses =
        new Resource$Folders$Locations$Resourceenrollmentstatuses(this.context);
      this.standards = new Resource$Folders$Locations$Standards(this.context);
    }

    /**
     * Download multiple compliance documents in a single zip file.
     * @example
     * ```js
     * // Before running the sample:
     * // - Enable the API at:
     * //   https://console.developers.google.com/apis/api/auditmanager.googleapis.com
     * // - Login into gcloud by running:
     * //   ```sh
     * //   $ gcloud auth application-default login
     * //   ```
     * // - Install the npm module by running:
     * //   ```sh
     * //   $ npm install googleapis
     * //   ```
     *
     * const {google} = require('googleapis');
     * const auditmanager = google.auditmanager('v1');
     *
     * async function main() {
     *   const auth = new google.auth.GoogleAuth({
     *     // Scopes can be specified either as an array or as a single, space-delimited string.
     *     scopes: [
     *       'https://www.googleapis.com/auth/cloud-auditmanager',
     *       'https://www.googleapis.com/auth/cloud-platform',
     *     ],
     *   });
     *
     *   // Acquire an auth client, and bind it to all future calls
     *   const authClient = await auth.getClient();
     *   google.options({auth: authClient});
     *
     *   // Do the magic
     *   const res = await auditmanager.folders.locations.downloadCertifications({
     *     // Required. The name of the organization, folder, or project that you want to download compliance documents for. Supported formats include: `organizations/{organization\}/locations/global` `folders/{folder\}/locations/global` `projects/{project\}/locations/global`
     *     name: 'folders/my-folder/locations/my-location',
     *
     *     // Request body metadata
     *     requestBody: {
     *       // request body parameters
     *       // {
     *       //   "certificationFramework": "my_certificationFramework"
     *       // }
     *     },
     *   });
     *   console.log(res.data);
     *
     *   // Example response
     *   // {
     *   //   "signedUrl": "my_signedUrl"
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
    downloadCertifications(
      params: Params$Resource$Folders$Locations$Downloadcertifications,
      options: StreamMethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Readable>>;
    downloadCertifications(
      params?: Params$Resource$Folders$Locations$Downloadcertifications,
      options?: MethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Schema$DownloadCertificationsResponse>>;
    downloadCertifications(
      params: Params$Resource$Folders$Locations$Downloadcertifications,
      options: StreamMethodOptions | BodyResponseCallback<Readable>,
      callback: BodyResponseCallback<Readable>
    ): void;
    downloadCertifications(
      params: Params$Resource$Folders$Locations$Downloadcertifications,
      options:
        | MethodOptions
        | BodyResponseCallback<Schema$DownloadCertificationsResponse>,
      callback: BodyResponseCallback<Schema$DownloadCertificationsResponse>
    ): void;
    downloadCertifications(
      params: Params$Resource$Folders$Locations$Downloadcertifications,
      callback: BodyResponseCallback<Schema$DownloadCertificationsResponse>
    ): void;
    downloadCertifications(
      callback: BodyResponseCallback<Schema$DownloadCertificationsResponse>
    ): void;
    downloadCertifications(
      paramsOrCallback?:
        | Params$Resource$Folders$Locations$Downloadcertifications
        | BodyResponseCallback<Schema$DownloadCertificationsResponse>
        | BodyResponseCallback<Readable>,
      optionsOrCallback?:
        | MethodOptions
        | StreamMethodOptions
        | BodyResponseCallback<Schema$DownloadCertificationsResponse>
        | BodyResponseCallback<Readable>,
      callback?:
        | BodyResponseCallback<Schema$DownloadCertificationsResponse>
        | BodyResponseCallback<Readable>
    ):
      | void
      | Promise<GaxiosResponseWithHTTP2<Schema$DownloadCertificationsResponse>>
      | Promise<GaxiosResponseWithHTTP2<Readable>> {
      let params = (paramsOrCallback ||
        {}) as Params$Resource$Folders$Locations$Downloadcertifications;
      let options = (optionsOrCallback || {}) as MethodOptions;

      if (typeof paramsOrCallback === 'function') {
        callback = paramsOrCallback;
        params = {} as Params$Resource$Folders$Locations$Downloadcertifications;
        options = {};
      }

      if (typeof optionsOrCallback === 'function') {
        callback = optionsOrCallback;
        options = {};
      }

      const rootUrl = options.rootUrl || 'https://auditmanager.googleapis.com/';
      const parameters = {
        options: Object.assign(
          {
            url: (rootUrl + '/v1/{+name}:downloadCertifications').replace(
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
        createAPIRequest<Schema$DownloadCertificationsResponse>(
          parameters,
          callback as BodyResponseCallback<unknown>
        );
      } else {
        return createAPIRequest<Schema$DownloadCertificationsResponse>(
          parameters
        );
      }
    }

    /**
     * Adds your project, folder, or organization to Audit Manager. This method creates the Audit Manager service agent in your workload and grants required permissions to the service agent. If you make this request on a workload that's already enrolled, then this method overrides the existing set of destinations.
     * @example
     * ```js
     * // Before running the sample:
     * // - Enable the API at:
     * //   https://console.developers.google.com/apis/api/auditmanager.googleapis.com
     * // - Login into gcloud by running:
     * //   ```sh
     * //   $ gcloud auth application-default login
     * //   ```
     * // - Install the npm module by running:
     * //   ```sh
     * //   $ npm install googleapis
     * //   ```
     *
     * const {google} = require('googleapis');
     * const auditmanager = google.auditmanager('v1');
     *
     * async function main() {
     *   const auth = new google.auth.GoogleAuth({
     *     // Scopes can be specified either as an array or as a single, space-delimited string.
     *     scopes: [
     *       'https://www.googleapis.com/auth/cloud-auditmanager',
     *       'https://www.googleapis.com/auth/cloud-platform',
     *     ],
     *   });
     *
     *   // Acquire an auth client, and bind it to all future calls
     *   const authClient = await auth.getClient();
     *   google.options({auth: authClient});
     *
     *   // Do the magic
     *   const res = await auditmanager.folders.locations.enrollResource({
     *     // Required. Organization, folder, or project to enroll in Audit Manager, in one of the following formats: * `projects/{project\}/locations/{location\}` * `folders/{folder\}/locations/{location\}` * `organizations/{organization\}/locations/{location\}`
     *     scope: 'folders/my-folder/locations/my-location',
     *
     *     // Request body metadata
     *     requestBody: {
     *       // request body parameters
     *       // {
     *       //   "destinations": [],
     *       //   "validateOnly": false
     *       // }
     *     },
     *   });
     *   console.log(res.data);
     *
     *   // Example response
     *   // {
     *   //   "destinationDetails": [],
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
    enrollResource(
      params: Params$Resource$Folders$Locations$Enrollresource,
      options: StreamMethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Readable>>;
    enrollResource(
      params?: Params$Resource$Folders$Locations$Enrollresource,
      options?: MethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Schema$Enrollment>>;
    enrollResource(
      params: Params$Resource$Folders$Locations$Enrollresource,
      options: StreamMethodOptions | BodyResponseCallback<Readable>,
      callback: BodyResponseCallback<Readable>
    ): void;
    enrollResource(
      params: Params$Resource$Folders$Locations$Enrollresource,
      options: MethodOptions | BodyResponseCallback<Schema$Enrollment>,
      callback: BodyResponseCallback<Schema$Enrollment>
    ): void;
    enrollResource(
      params: Params$Resource$Folders$Locations$Enrollresource,
      callback: BodyResponseCallback<Schema$Enrollment>
    ): void;
    enrollResource(callback: BodyResponseCallback<Schema$Enrollment>): void;
    enrollResource(
      paramsOrCallback?:
        | Params$Resource$Folders$Locations$Enrollresource
        | BodyResponseCallback<Schema$Enrollment>
        | BodyResponseCallback<Readable>,
      optionsOrCallback?:
        | MethodOptions
        | StreamMethodOptions
        | BodyResponseCallback<Schema$Enrollment>
        | BodyResponseCallback<Readable>,
      callback?:
        BodyResponseCallback<Schema$Enrollment> | BodyResponseCallback<Readable>
    ):
      | void
      | Promise<GaxiosResponseWithHTTP2<Schema$Enrollment>>
      | Promise<GaxiosResponseWithHTTP2<Readable>> {
      let params = (paramsOrCallback ||
        {}) as Params$Resource$Folders$Locations$Enrollresource;
      let options = (optionsOrCallback || {}) as MethodOptions;

      if (typeof paramsOrCallback === 'function') {
        callback = paramsOrCallback;
        params = {} as Params$Resource$Folders$Locations$Enrollresource;
        options = {};
      }

      if (typeof optionsOrCallback === 'function') {
        callback = optionsOrCallback;
        options = {};
      }

      const rootUrl = options.rootUrl || 'https://auditmanager.googleapis.com/';
      const parameters = {
        options: Object.assign(
          {
            url: (rootUrl + '/v1/{+scope}:enrollResource').replace(
              /([^:]\/)\/+/g,
              '$1'
            ),
            method: 'POST',
            apiVersion: '',
          },
          options
        ),
        params,
        requiredParams: ['scope'],
        pathParams: ['scope'],
        context: this.context,
      };
      if (callback) {
        createAPIRequest<Schema$Enrollment>(
          parameters,
          callback as BodyResponseCallback<unknown>
        );
      } else {
        return createAPIRequest<Schema$Enrollment>(parameters);
      }
    }
  }

  export interface Params$Resource$Folders$Locations$Downloadcertifications extends StandardParameters {
    /**
     * Required. The name of the organization, folder, or project that you want to download compliance documents for. Supported formats include: `organizations/{organization\}/locations/global` `folders/{folder\}/locations/global` `projects/{project\}/locations/global`
     */
    name?: string;

    /**
     * Request body metadata
     */
    requestBody?: Schema$DownloadCertificationsRequest;
  }
  export interface Params$Resource$Folders$Locations$Enrollresource extends StandardParameters {
    /**
     * Required. Organization, folder, or project to enroll in Audit Manager, in one of the following formats: * `projects/{project\}/locations/{location\}` * `folders/{folder\}/locations/{location\}` * `organizations/{organization\}/locations/{location\}`
     */
    scope?: string;

    /**
     * Request body metadata
     */
    requestBody?: Schema$EnrollResourceRequest;
  }

  export class Resource$Folders$Locations$Auditreports {
    context: APIRequestContext;
    constructor(context: APIRequestContext) {
      this.context = context;
    }

    /**
     * Registers audit report generation requests. This method returns the operation identifier that you can use to track the report generation progress.
     * @example
     * ```js
     * // Before running the sample:
     * // - Enable the API at:
     * //   https://console.developers.google.com/apis/api/auditmanager.googleapis.com
     * // - Login into gcloud by running:
     * //   ```sh
     * //   $ gcloud auth application-default login
     * //   ```
     * // - Install the npm module by running:
     * //   ```sh
     * //   $ npm install googleapis
     * //   ```
     *
     * const {google} = require('googleapis');
     * const auditmanager = google.auditmanager('v1');
     *
     * async function main() {
     *   const auth = new google.auth.GoogleAuth({
     *     // Scopes can be specified either as an array or as a single, space-delimited string.
     *     scopes: [
     *       'https://www.googleapis.com/auth/cloud-auditmanager',
     *       'https://www.googleapis.com/auth/cloud-platform',
     *     ],
     *   });
     *
     *   // Acquire an auth client, and bind it to all future calls
     *   const authClient = await auth.getClient();
     *   google.options({auth: authClient});
     *
     *   // Do the magic
     *   const res = await auditmanager.folders.locations.auditReports.generate({
     *     // Required. Organization, folder, or project that the audit applies to, in one of the following formats: * `projects/{project\}/locations/{location\}` * `folders/{folder\}/locations/{location\}` * `organizations/{organization\}/locations/{location\}`
     *     scope: 'folders/my-folder/locations/my-location',
     *
     *     // Request body metadata
     *     requestBody: {
     *       // request body parameters
     *       // {
     *       //   "complianceFramework": "my_complianceFramework",
     *       //   "complianceStandard": "my_complianceStandard",
     *       //   "gcsUri": "my_gcsUri",
     *       //   "parameterOverrides": {},
     *       //   "reportExportFormats": [],
     *       //   "reportFormat": "my_reportFormat",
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
    generate(
      params: Params$Resource$Folders$Locations$Auditreports$Generate,
      options: StreamMethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Readable>>;
    generate(
      params?: Params$Resource$Folders$Locations$Auditreports$Generate,
      options?: MethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Schema$Operation>>;
    generate(
      params: Params$Resource$Folders$Locations$Auditreports$Generate,
      options: StreamMethodOptions | BodyResponseCallback<Readable>,
      callback: BodyResponseCallback<Readable>
    ): void;
    generate(
      params: Params$Resource$Folders$Locations$Auditreports$Generate,
      options: MethodOptions | BodyResponseCallback<Schema$Operation>,
      callback: BodyResponseCallback<Schema$Operation>
    ): void;
    generate(
      params: Params$Resource$Folders$Locations$Auditreports$Generate,
      callback: BodyResponseCallback<Schema$Operation>
    ): void;
    generate(callback: BodyResponseCallback<Schema$Operation>): void;
    generate(
      paramsOrCallback?:
        | Params$Resource$Folders$Locations$Auditreports$Generate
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
        {}) as Params$Resource$Folders$Locations$Auditreports$Generate;
      let options = (optionsOrCallback || {}) as MethodOptions;

      if (typeof paramsOrCallback === 'function') {
        callback = paramsOrCallback;
        params = {} as Params$Resource$Folders$Locations$Auditreports$Generate;
        options = {};
      }

      if (typeof optionsOrCallback === 'function') {
        callback = optionsOrCallback;
        options = {};
      }

      const rootUrl = options.rootUrl || 'https://auditmanager.googleapis.com/';
      const parameters = {
        options: Object.assign(
          {
            url: (rootUrl + '/v1/{+scope}/auditReports:generate').replace(
              /([^:]\/)\/+/g,
              '$1'
            ),
            method: 'POST',
            apiVersion: '',
          },
          options
        ),
        params,
        requiredParams: ['scope'],
        pathParams: ['scope'],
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
     * Gets the full metadata and findings for an audit report.
     * @example
     * ```js
     * // Before running the sample:
     * // - Enable the API at:
     * //   https://console.developers.google.com/apis/api/auditmanager.googleapis.com
     * // - Login into gcloud by running:
     * //   ```sh
     * //   $ gcloud auth application-default login
     * //   ```
     * // - Install the npm module by running:
     * //   ```sh
     * //   $ npm install googleapis
     * //   ```
     *
     * const {google} = require('googleapis');
     * const auditmanager = google.auditmanager('v1');
     *
     * async function main() {
     *   const auth = new google.auth.GoogleAuth({
     *     // Scopes can be specified either as an array or as a single, space-delimited string.
     *     scopes: [
     *       'https://www.googleapis.com/auth/cloud-auditmanager',
     *       'https://www.googleapis.com/auth/cloud-platform',
     *     ],
     *   });
     *
     *   // Acquire an auth client, and bind it to all future calls
     *   const authClient = await auth.getClient();
     *   google.options({auth: authClient});
     *
     *   // Do the magic
     *   const res = await auditmanager.folders.locations.auditReports.get({
     *     // Required. Name of the audit report, in one of the following formats: * `projects/{project\}/locations/{location\}/auditReports/{audit_report\}` * `folders/{folder\}/locations/{location\}/auditReports/{audit_report\}` * `organizations/{organization\}/locations/{location\}/auditReports/{audit_report\}`
     *     name: 'folders/my-folder/locations/my-location/auditReports/my-auditReport',
     *   });
     *   console.log(res.data);
     *
     *   // Example response
     *   // {
     *   //   "cloudControlParameterStates": {},
     *   //   "complianceFramework": "my_complianceFramework",
     *   //   "complianceStandard": "my_complianceStandard",
     *   //   "controlDetails": [],
     *   //   "createTime": "my_createTime",
     *   //   "destinationDetails": {},
     *   //   "name": "my_name",
     *   //   "operationId": "my_operationId",
     *   //   "reportExportFormats": [],
     *   //   "reportGenerationState": "my_reportGenerationState",
     *   //   "reportSummary": {},
     *   //   "scope": "my_scope",
     *   //   "scopeId": "my_scopeId"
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
      params: Params$Resource$Folders$Locations$Auditreports$Get,
      options: StreamMethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Readable>>;
    get(
      params?: Params$Resource$Folders$Locations$Auditreports$Get,
      options?: MethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Schema$AuditReport>>;
    get(
      params: Params$Resource$Folders$Locations$Auditreports$Get,
      options: StreamMethodOptions | BodyResponseCallback<Readable>,
      callback: BodyResponseCallback<Readable>
    ): void;
    get(
      params: Params$Resource$Folders$Locations$Auditreports$Get,
      options: MethodOptions | BodyResponseCallback<Schema$AuditReport>,
      callback: BodyResponseCallback<Schema$AuditReport>
    ): void;
    get(
      params: Params$Resource$Folders$Locations$Auditreports$Get,
      callback: BodyResponseCallback<Schema$AuditReport>
    ): void;
    get(callback: BodyResponseCallback<Schema$AuditReport>): void;
    get(
      paramsOrCallback?:
        | Params$Resource$Folders$Locations$Auditreports$Get
        | BodyResponseCallback<Schema$AuditReport>
        | BodyResponseCallback<Readable>,
      optionsOrCallback?:
        | MethodOptions
        | StreamMethodOptions
        | BodyResponseCallback<Schema$AuditReport>
        | BodyResponseCallback<Readable>,
      callback?:
        | BodyResponseCallback<Schema$AuditReport>
        | BodyResponseCallback<Readable>
    ):
      | void
      | Promise<GaxiosResponseWithHTTP2<Schema$AuditReport>>
      | Promise<GaxiosResponseWithHTTP2<Readable>> {
      let params = (paramsOrCallback ||
        {}) as Params$Resource$Folders$Locations$Auditreports$Get;
      let options = (optionsOrCallback || {}) as MethodOptions;

      if (typeof paramsOrCallback === 'function') {
        callback = paramsOrCallback;
        params = {} as Params$Resource$Folders$Locations$Auditreports$Get;
        options = {};
      }

      if (typeof optionsOrCallback === 'function') {
        callback = optionsOrCallback;
        options = {};
      }

      const rootUrl = options.rootUrl || 'https://auditmanager.googleapis.com/';
      const parameters = {
        options: Object.assign(
          {
            url: (rootUrl + '/v1/{+name}').replace(/([^:]\/)\/+/g, '$1'),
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
        createAPIRequest<Schema$AuditReport>(
          parameters,
          callback as BodyResponseCallback<unknown>
        );
      } else {
        return createAPIRequest<Schema$AuditReport>(parameters);
      }
    }

    /**
     * Lists the audit reports for the organization, folder, or project that you specify as the parent scope.
     * @example
     * ```js
     * // Before running the sample:
     * // - Enable the API at:
     * //   https://console.developers.google.com/apis/api/auditmanager.googleapis.com
     * // - Login into gcloud by running:
     * //   ```sh
     * //   $ gcloud auth application-default login
     * //   ```
     * // - Install the npm module by running:
     * //   ```sh
     * //   $ npm install googleapis
     * //   ```
     *
     * const {google} = require('googleapis');
     * const auditmanager = google.auditmanager('v1');
     *
     * async function main() {
     *   const auth = new google.auth.GoogleAuth({
     *     // Scopes can be specified either as an array or as a single, space-delimited string.
     *     scopes: [
     *       'https://www.googleapis.com/auth/cloud-auditmanager',
     *       'https://www.googleapis.com/auth/cloud-platform',
     *     ],
     *   });
     *
     *   // Acquire an auth client, and bind it to all future calls
     *   const authClient = await auth.getClient();
     *   google.options({auth: authClient});
     *
     *   // Do the magic
     *   const res = await auditmanager.folders.locations.auditReports.list({
     *     // Optional. Maximum number of items to return in a single page. The service might return fewer items than this value. If unspecified, the service picks an appropriate default. The maximum value is 100; values above 100 are reduced to 100.
     *     pageSize: 'placeholder-value',
     *     // Optional. A page token, received from a previous call, to retrieve the next page of results.
     *     pageToken: 'placeholder-value',
     *     // Required. Parent organization, folder, or project to list reports for, in one of the following formats: * `projects/{project\}/locations/{location\}` * `folders/{folder\}/locations/{location\}` * `organizations/{organization\}/locations/{location\}`
     *     parent: 'folders/my-folder/locations/my-location',
     *   });
     *   console.log(res.data);
     *
     *   // Example response
     *   // {
     *   //   "auditReports": [],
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
      params: Params$Resource$Folders$Locations$Auditreports$List,
      options: StreamMethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Readable>>;
    list(
      params?: Params$Resource$Folders$Locations$Auditreports$List,
      options?: MethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Schema$ListAuditReportsResponse>>;
    list(
      params: Params$Resource$Folders$Locations$Auditreports$List,
      options: StreamMethodOptions | BodyResponseCallback<Readable>,
      callback: BodyResponseCallback<Readable>
    ): void;
    list(
      params: Params$Resource$Folders$Locations$Auditreports$List,
      options:
        MethodOptions | BodyResponseCallback<Schema$ListAuditReportsResponse>,
      callback: BodyResponseCallback<Schema$ListAuditReportsResponse>
    ): void;
    list(
      params: Params$Resource$Folders$Locations$Auditreports$List,
      callback: BodyResponseCallback<Schema$ListAuditReportsResponse>
    ): void;
    list(callback: BodyResponseCallback<Schema$ListAuditReportsResponse>): void;
    list(
      paramsOrCallback?:
        | Params$Resource$Folders$Locations$Auditreports$List
        | BodyResponseCallback<Schema$ListAuditReportsResponse>
        | BodyResponseCallback<Readable>,
      optionsOrCallback?:
        | MethodOptions
        | StreamMethodOptions
        | BodyResponseCallback<Schema$ListAuditReportsResponse>
        | BodyResponseCallback<Readable>,
      callback?:
        | BodyResponseCallback<Schema$ListAuditReportsResponse>
        | BodyResponseCallback<Readable>
    ):
      | void
      | Promise<GaxiosResponseWithHTTP2<Schema$ListAuditReportsResponse>>
      | Promise<GaxiosResponseWithHTTP2<Readable>> {
      let params = (paramsOrCallback ||
        {}) as Params$Resource$Folders$Locations$Auditreports$List;
      let options = (optionsOrCallback || {}) as MethodOptions;

      if (typeof paramsOrCallback === 'function') {
        callback = paramsOrCallback;
        params = {} as Params$Resource$Folders$Locations$Auditreports$List;
        options = {};
      }

      if (typeof optionsOrCallback === 'function') {
        callback = optionsOrCallback;
        options = {};
      }

      const rootUrl = options.rootUrl || 'https://auditmanager.googleapis.com/';
      const parameters = {
        options: Object.assign(
          {
            url: (rootUrl + '/v1/{+parent}/auditReports').replace(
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
        createAPIRequest<Schema$ListAuditReportsResponse>(
          parameters,
          callback as BodyResponseCallback<unknown>
        );
      } else {
        return createAPIRequest<Schema$ListAuditReportsResponse>(parameters);
      }
    }
  }

  export interface Params$Resource$Folders$Locations$Auditreports$Generate extends StandardParameters {
    /**
     * Required. Organization, folder, or project that the audit applies to, in one of the following formats: * `projects/{project\}/locations/{location\}` * `folders/{folder\}/locations/{location\}` * `organizations/{organization\}/locations/{location\}`
     */
    scope?: string;

    /**
     * Request body metadata
     */
    requestBody?: Schema$GenerateAuditReportRequest;
  }
  export interface Params$Resource$Folders$Locations$Auditreports$Get extends StandardParameters {
    /**
     * Required. Name of the audit report, in one of the following formats: * `projects/{project\}/locations/{location\}/auditReports/{audit_report\}` * `folders/{folder\}/locations/{location\}/auditReports/{audit_report\}` * `organizations/{organization\}/locations/{location\}/auditReports/{audit_report\}`
     */
    name?: string;
  }
  export interface Params$Resource$Folders$Locations$Auditreports$List extends StandardParameters {
    /**
     * Optional. Maximum number of items to return in a single page. The service might return fewer items than this value. If unspecified, the service picks an appropriate default. The maximum value is 100; values above 100 are reduced to 100.
     */
    pageSize?: number;
    /**
     * Optional. A page token, received from a previous call, to retrieve the next page of results.
     */
    pageToken?: string;
    /**
     * Required. Parent organization, folder, or project to list reports for, in one of the following formats: * `projects/{project\}/locations/{location\}` * `folders/{folder\}/locations/{location\}` * `organizations/{organization\}/locations/{location\}`
     */
    parent?: string;
  }

  export class Resource$Folders$Locations$Auditschedules {
    context: APIRequestContext;
    constructor(context: APIRequestContext) {
      this.context = context;
    }

    /**
     * Creates a new audit schedule in a given location for an organization, folder, or project.
     * @example
     * ```js
     * // Before running the sample:
     * // - Enable the API at:
     * //   https://console.developers.google.com/apis/api/auditmanager.googleapis.com
     * // - Login into gcloud by running:
     * //   ```sh
     * //   $ gcloud auth application-default login
     * //   ```
     * // - Install the npm module by running:
     * //   ```sh
     * //   $ npm install googleapis
     * //   ```
     *
     * const {google} = require('googleapis');
     * const auditmanager = google.auditmanager('v1');
     *
     * async function main() {
     *   const auth = new google.auth.GoogleAuth({
     *     // Scopes can be specified either as an array or as a single, space-delimited string.
     *     scopes: [
     *       'https://www.googleapis.com/auth/cloud-auditmanager',
     *       'https://www.googleapis.com/auth/cloud-platform',
     *     ],
     *   });
     *
     *   // Acquire an auth client, and bind it to all future calls
     *   const authClient = await auth.getClient();
     *   google.options({auth: authClient});
     *
     *   // Do the magic
     *   const res = await auditmanager.folders.locations.auditSchedules.create({
     *     // Required. ID to use for the audit schedule, which becomes the final component of the audit schedule's resource name.
     *     auditScheduleId: 'placeholder-value',
     *     // Required. Project, folder, or organization that this audit schedule is for, in one of the following formats: * `projects/{project\}/locations/{location\}` * `folders/{folder\}/locations/{location\}` * `organizations/{organization\}/locations/{location\}`
     *     parent: 'folders/my-folder/locations/my-location',
     *     // Optional. If `true`, only validates the request and does not create the audit schedule. This executes standard request validation (such as schema, framework existence, scope, and IAM checks) and skips the apply phase. Use this field for the following purposes: * **Infrastructure as Code (IaC)**: Allow tools like Terraform to run dry-run mutations (e.g., `terraform plan`) without creating real resources or incurring costs. * **User Interface Validation**: Enable real-time form and permission validation in custom UIs before submitting requests. * **CI/CD & Automation**: Test your scripts, permissions, and parameters safely without consuming resource quotas.
     *     validateOnly: 'placeholder-value',
     *
     *     // Request body metadata
     *     requestBody: {
     *       // request body parameters
     *       // {
     *       //   "complianceFramework": "my_complianceFramework",
     *       //   "createTime": "my_createTime",
     *       //   "displayName": "my_displayName",
     *       //   "errorMessage": "my_errorMessage",
     *       //   "gcsUri": "my_gcsUri",
     *       //   "lastTriggerTime": "my_lastTriggerTime",
     *       //   "name": "my_name",
     *       //   "nextRunTime": "my_nextRunTime",
     *       //   "parameterOverrides": {},
     *       //   "reportExportFormats": [],
     *       //   "reportFormat": "my_reportFormat",
     *       //   "scheduleConfig": {},
     *       //   "state": "my_state",
     *       //   "updateTime": "my_updateTime"
     *       // }
     *     },
     *   });
     *   console.log(res.data);
     *
     *   // Example response
     *   // {
     *   //   "complianceFramework": "my_complianceFramework",
     *   //   "createTime": "my_createTime",
     *   //   "displayName": "my_displayName",
     *   //   "errorMessage": "my_errorMessage",
     *   //   "gcsUri": "my_gcsUri",
     *   //   "lastTriggerTime": "my_lastTriggerTime",
     *   //   "name": "my_name",
     *   //   "nextRunTime": "my_nextRunTime",
     *   //   "parameterOverrides": {},
     *   //   "reportExportFormats": [],
     *   //   "reportFormat": "my_reportFormat",
     *   //   "scheduleConfig": {},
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
    create(
      params: Params$Resource$Folders$Locations$Auditschedules$Create,
      options: StreamMethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Readable>>;
    create(
      params?: Params$Resource$Folders$Locations$Auditschedules$Create,
      options?: MethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Schema$AuditSchedule>>;
    create(
      params: Params$Resource$Folders$Locations$Auditschedules$Create,
      options: StreamMethodOptions | BodyResponseCallback<Readable>,
      callback: BodyResponseCallback<Readable>
    ): void;
    create(
      params: Params$Resource$Folders$Locations$Auditschedules$Create,
      options: MethodOptions | BodyResponseCallback<Schema$AuditSchedule>,
      callback: BodyResponseCallback<Schema$AuditSchedule>
    ): void;
    create(
      params: Params$Resource$Folders$Locations$Auditschedules$Create,
      callback: BodyResponseCallback<Schema$AuditSchedule>
    ): void;
    create(callback: BodyResponseCallback<Schema$AuditSchedule>): void;
    create(
      paramsOrCallback?:
        | Params$Resource$Folders$Locations$Auditschedules$Create
        | BodyResponseCallback<Schema$AuditSchedule>
        | BodyResponseCallback<Readable>,
      optionsOrCallback?:
        | MethodOptions
        | StreamMethodOptions
        | BodyResponseCallback<Schema$AuditSchedule>
        | BodyResponseCallback<Readable>,
      callback?:
        | BodyResponseCallback<Schema$AuditSchedule>
        | BodyResponseCallback<Readable>
    ):
      | void
      | Promise<GaxiosResponseWithHTTP2<Schema$AuditSchedule>>
      | Promise<GaxiosResponseWithHTTP2<Readable>> {
      let params = (paramsOrCallback ||
        {}) as Params$Resource$Folders$Locations$Auditschedules$Create;
      let options = (optionsOrCallback || {}) as MethodOptions;

      if (typeof paramsOrCallback === 'function') {
        callback = paramsOrCallback;
        params = {} as Params$Resource$Folders$Locations$Auditschedules$Create;
        options = {};
      }

      if (typeof optionsOrCallback === 'function') {
        callback = optionsOrCallback;
        options = {};
      }

      const rootUrl = options.rootUrl || 'https://auditmanager.googleapis.com/';
      const parameters = {
        options: Object.assign(
          {
            url: (rootUrl + '/v1/{+parent}/auditSchedules').replace(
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
        createAPIRequest<Schema$AuditSchedule>(
          parameters,
          callback as BodyResponseCallback<unknown>
        );
      } else {
        return createAPIRequest<Schema$AuditSchedule>(parameters);
      }
    }

    /**
     * Gets details of a single audit schedule.
     * @example
     * ```js
     * // Before running the sample:
     * // - Enable the API at:
     * //   https://console.developers.google.com/apis/api/auditmanager.googleapis.com
     * // - Login into gcloud by running:
     * //   ```sh
     * //   $ gcloud auth application-default login
     * //   ```
     * // - Install the npm module by running:
     * //   ```sh
     * //   $ npm install googleapis
     * //   ```
     *
     * const {google} = require('googleapis');
     * const auditmanager = google.auditmanager('v1');
     *
     * async function main() {
     *   const auth = new google.auth.GoogleAuth({
     *     // Scopes can be specified either as an array or as a single, space-delimited string.
     *     scopes: [
     *       'https://www.googleapis.com/auth/cloud-auditmanager',
     *       'https://www.googleapis.com/auth/cloud-platform',
     *     ],
     *   });
     *
     *   // Acquire an auth client, and bind it to all future calls
     *   const authClient = await auth.getClient();
     *   google.options({auth: authClient});
     *
     *   // Do the magic
     *   const res = await auditmanager.folders.locations.auditSchedules.get({
     *     // Required. Name of the audit schedule to retrieve, in one of the following formats: * `projects/{project\}/locations/{location\}/auditSchedules/{audit_schedule\}` * `folders/{folder\}/locations/{location\}/auditSchedules/{audit_schedule\}` * `organizations/{organization\}/locations/{location\}/auditSchedules/{audit_schedule\}`
     *     name: 'folders/my-folder/locations/my-location/auditSchedules/my-auditSchedule',
     *   });
     *   console.log(res.data);
     *
     *   // Example response
     *   // {
     *   //   "complianceFramework": "my_complianceFramework",
     *   //   "createTime": "my_createTime",
     *   //   "displayName": "my_displayName",
     *   //   "errorMessage": "my_errorMessage",
     *   //   "gcsUri": "my_gcsUri",
     *   //   "lastTriggerTime": "my_lastTriggerTime",
     *   //   "name": "my_name",
     *   //   "nextRunTime": "my_nextRunTime",
     *   //   "parameterOverrides": {},
     *   //   "reportExportFormats": [],
     *   //   "reportFormat": "my_reportFormat",
     *   //   "scheduleConfig": {},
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
      params: Params$Resource$Folders$Locations$Auditschedules$Get,
      options: StreamMethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Readable>>;
    get(
      params?: Params$Resource$Folders$Locations$Auditschedules$Get,
      options?: MethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Schema$AuditSchedule>>;
    get(
      params: Params$Resource$Folders$Locations$Auditschedules$Get,
      options: StreamMethodOptions | BodyResponseCallback<Readable>,
      callback: BodyResponseCallback<Readable>
    ): void;
    get(
      params: Params$Resource$Folders$Locations$Auditschedules$Get,
      options: MethodOptions | BodyResponseCallback<Schema$AuditSchedule>,
      callback: BodyResponseCallback<Schema$AuditSchedule>
    ): void;
    get(
      params: Params$Resource$Folders$Locations$Auditschedules$Get,
      callback: BodyResponseCallback<Schema$AuditSchedule>
    ): void;
    get(callback: BodyResponseCallback<Schema$AuditSchedule>): void;
    get(
      paramsOrCallback?:
        | Params$Resource$Folders$Locations$Auditschedules$Get
        | BodyResponseCallback<Schema$AuditSchedule>
        | BodyResponseCallback<Readable>,
      optionsOrCallback?:
        | MethodOptions
        | StreamMethodOptions
        | BodyResponseCallback<Schema$AuditSchedule>
        | BodyResponseCallback<Readable>,
      callback?:
        | BodyResponseCallback<Schema$AuditSchedule>
        | BodyResponseCallback<Readable>
    ):
      | void
      | Promise<GaxiosResponseWithHTTP2<Schema$AuditSchedule>>
      | Promise<GaxiosResponseWithHTTP2<Readable>> {
      let params = (paramsOrCallback ||
        {}) as Params$Resource$Folders$Locations$Auditschedules$Get;
      let options = (optionsOrCallback || {}) as MethodOptions;

      if (typeof paramsOrCallback === 'function') {
        callback = paramsOrCallback;
        params = {} as Params$Resource$Folders$Locations$Auditschedules$Get;
        options = {};
      }

      if (typeof optionsOrCallback === 'function') {
        callback = optionsOrCallback;
        options = {};
      }

      const rootUrl = options.rootUrl || 'https://auditmanager.googleapis.com/';
      const parameters = {
        options: Object.assign(
          {
            url: (rootUrl + '/v1/{+name}').replace(/([^:]\/)\/+/g, '$1'),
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
        createAPIRequest<Schema$AuditSchedule>(
          parameters,
          callback as BodyResponseCallback<unknown>
        );
      } else {
        return createAPIRequest<Schema$AuditSchedule>(parameters);
      }
    }

    /**
     * Lists audit schedules in a given location for an organization, folder, or project.
     * @example
     * ```js
     * // Before running the sample:
     * // - Enable the API at:
     * //   https://console.developers.google.com/apis/api/auditmanager.googleapis.com
     * // - Login into gcloud by running:
     * //   ```sh
     * //   $ gcloud auth application-default login
     * //   ```
     * // - Install the npm module by running:
     * //   ```sh
     * //   $ npm install googleapis
     * //   ```
     *
     * const {google} = require('googleapis');
     * const auditmanager = google.auditmanager('v1');
     *
     * async function main() {
     *   const auth = new google.auth.GoogleAuth({
     *     // Scopes can be specified either as an array or as a single, space-delimited string.
     *     scopes: [
     *       'https://www.googleapis.com/auth/cloud-auditmanager',
     *       'https://www.googleapis.com/auth/cloud-platform',
     *     ],
     *   });
     *
     *   // Acquire an auth client, and bind it to all future calls
     *   const authClient = await auth.getClient();
     *   google.options({auth: authClient});
     *
     *   // Do the magic
     *   const res = await auditmanager.folders.locations.auditSchedules.list({
     *     // Optional. Maximum number of items to return in a single page. The service might return fewer items than this value. If unspecified, the service picks an appropriate default. The maximum value is 100; values above 100 are reduced to 100.
     *     pageSize: 'placeholder-value',
     *     // Optional. A page token, received from a previous call, to retrieve the next page of results.
     *     pageToken: 'placeholder-value',
     *     // Required. Parent for the audit schedule, in one of the following formats: * `projects/{project\}/locations/{location\}` * `folders/{folder\}/locations/{location\}` * `organizations/{organization\}/locations/{location\}`
     *     parent: 'folders/my-folder/locations/my-location',
     *   });
     *   console.log(res.data);
     *
     *   // Example response
     *   // {
     *   //   "auditSchedules": [],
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
      params: Params$Resource$Folders$Locations$Auditschedules$List,
      options: StreamMethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Readable>>;
    list(
      params?: Params$Resource$Folders$Locations$Auditschedules$List,
      options?: MethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Schema$ListAuditSchedulesResponse>>;
    list(
      params: Params$Resource$Folders$Locations$Auditschedules$List,
      options: StreamMethodOptions | BodyResponseCallback<Readable>,
      callback: BodyResponseCallback<Readable>
    ): void;
    list(
      params: Params$Resource$Folders$Locations$Auditschedules$List,
      options:
        MethodOptions | BodyResponseCallback<Schema$ListAuditSchedulesResponse>,
      callback: BodyResponseCallback<Schema$ListAuditSchedulesResponse>
    ): void;
    list(
      params: Params$Resource$Folders$Locations$Auditschedules$List,
      callback: BodyResponseCallback<Schema$ListAuditSchedulesResponse>
    ): void;
    list(
      callback: BodyResponseCallback<Schema$ListAuditSchedulesResponse>
    ): void;
    list(
      paramsOrCallback?:
        | Params$Resource$Folders$Locations$Auditschedules$List
        | BodyResponseCallback<Schema$ListAuditSchedulesResponse>
        | BodyResponseCallback<Readable>,
      optionsOrCallback?:
        | MethodOptions
        | StreamMethodOptions
        | BodyResponseCallback<Schema$ListAuditSchedulesResponse>
        | BodyResponseCallback<Readable>,
      callback?:
        | BodyResponseCallback<Schema$ListAuditSchedulesResponse>
        | BodyResponseCallback<Readable>
    ):
      | void
      | Promise<GaxiosResponseWithHTTP2<Schema$ListAuditSchedulesResponse>>
      | Promise<GaxiosResponseWithHTTP2<Readable>> {
      let params = (paramsOrCallback ||
        {}) as Params$Resource$Folders$Locations$Auditschedules$List;
      let options = (optionsOrCallback || {}) as MethodOptions;

      if (typeof paramsOrCallback === 'function') {
        callback = paramsOrCallback;
        params = {} as Params$Resource$Folders$Locations$Auditschedules$List;
        options = {};
      }

      if (typeof optionsOrCallback === 'function') {
        callback = optionsOrCallback;
        options = {};
      }

      const rootUrl = options.rootUrl || 'https://auditmanager.googleapis.com/';
      const parameters = {
        options: Object.assign(
          {
            url: (rootUrl + '/v1/{+parent}/auditSchedules').replace(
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
        createAPIRequest<Schema$ListAuditSchedulesResponse>(
          parameters,
          callback as BodyResponseCallback<unknown>
        );
      } else {
        return createAPIRequest<Schema$ListAuditSchedulesResponse>(parameters);
      }
    }

    /**
     * Updates an existing audit schedule.
     * @example
     * ```js
     * // Before running the sample:
     * // - Enable the API at:
     * //   https://console.developers.google.com/apis/api/auditmanager.googleapis.com
     * // - Login into gcloud by running:
     * //   ```sh
     * //   $ gcloud auth application-default login
     * //   ```
     * // - Install the npm module by running:
     * //   ```sh
     * //   $ npm install googleapis
     * //   ```
     *
     * const {google} = require('googleapis');
     * const auditmanager = google.auditmanager('v1');
     *
     * async function main() {
     *   const auth = new google.auth.GoogleAuth({
     *     // Scopes can be specified either as an array or as a single, space-delimited string.
     *     scopes: [
     *       'https://www.googleapis.com/auth/cloud-auditmanager',
     *       'https://www.googleapis.com/auth/cloud-platform',
     *     ],
     *   });
     *
     *   // Acquire an auth client, and bind it to all future calls
     *   const authClient = await auth.getClient();
     *   google.options({auth: authClient});
     *
     *   // Do the magic
     *   const res = await auditmanager.folders.locations.auditSchedules.patch({
     *     // Identifier. Unique identifier for the audit schedule. Format: projects/{project\}/locations/{location\}/auditSchedules/{audit_schedule\} folders/{folder\}/locations/{location\}/auditSchedules/{audit_schedule\} organizations/{organization\}/locations/{location\}/auditSchedules/{audit_schedule\}
     *     name: 'folders/my-folder/locations/my-location/auditSchedules/my-auditSchedule',
     *     // Optional. List of fields to update.
     *     updateMask: 'placeholder-value',
     *     // Optional. If `true`, only validates the request and does not update the audit schedule. This executes standard request validation (such as schema, framework existence, scope, and IAM checks) and skips the apply phase. Use this field for the following purposes: * **Infrastructure as Code (IaC)**: Allow tools like Terraform to run dry-run mutations (e.g., `terraform plan`) without creating real resources or incurring costs. * **User Interface Validation**: Enable real-time form and permission validation in custom UIs before submitting requests. * **CI/CD & Automation**: Test your scripts, permissions, and parameters safely without consuming resource quotas.
     *     validateOnly: 'placeholder-value',
     *
     *     // Request body metadata
     *     requestBody: {
     *       // request body parameters
     *       // {
     *       //   "complianceFramework": "my_complianceFramework",
     *       //   "createTime": "my_createTime",
     *       //   "displayName": "my_displayName",
     *       //   "errorMessage": "my_errorMessage",
     *       //   "gcsUri": "my_gcsUri",
     *       //   "lastTriggerTime": "my_lastTriggerTime",
     *       //   "name": "my_name",
     *       //   "nextRunTime": "my_nextRunTime",
     *       //   "parameterOverrides": {},
     *       //   "reportExportFormats": [],
     *       //   "reportFormat": "my_reportFormat",
     *       //   "scheduleConfig": {},
     *       //   "state": "my_state",
     *       //   "updateTime": "my_updateTime"
     *       // }
     *     },
     *   });
     *   console.log(res.data);
     *
     *   // Example response
     *   // {
     *   //   "complianceFramework": "my_complianceFramework",
     *   //   "createTime": "my_createTime",
     *   //   "displayName": "my_displayName",
     *   //   "errorMessage": "my_errorMessage",
     *   //   "gcsUri": "my_gcsUri",
     *   //   "lastTriggerTime": "my_lastTriggerTime",
     *   //   "name": "my_name",
     *   //   "nextRunTime": "my_nextRunTime",
     *   //   "parameterOverrides": {},
     *   //   "reportExportFormats": [],
     *   //   "reportFormat": "my_reportFormat",
     *   //   "scheduleConfig": {},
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
    patch(
      params: Params$Resource$Folders$Locations$Auditschedules$Patch,
      options: StreamMethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Readable>>;
    patch(
      params?: Params$Resource$Folders$Locations$Auditschedules$Patch,
      options?: MethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Schema$AuditSchedule>>;
    patch(
      params: Params$Resource$Folders$Locations$Auditschedules$Patch,
      options: StreamMethodOptions | BodyResponseCallback<Readable>,
      callback: BodyResponseCallback<Readable>
    ): void;
    patch(
      params: Params$Resource$Folders$Locations$Auditschedules$Patch,
      options: MethodOptions | BodyResponseCallback<Schema$AuditSchedule>,
      callback: BodyResponseCallback<Schema$AuditSchedule>
    ): void;
    patch(
      params: Params$Resource$Folders$Locations$Auditschedules$Patch,
      callback: BodyResponseCallback<Schema$AuditSchedule>
    ): void;
    patch(callback: BodyResponseCallback<Schema$AuditSchedule>): void;
    patch(
      paramsOrCallback?:
        | Params$Resource$Folders$Locations$Auditschedules$Patch
        | BodyResponseCallback<Schema$AuditSchedule>
        | BodyResponseCallback<Readable>,
      optionsOrCallback?:
        | MethodOptions
        | StreamMethodOptions
        | BodyResponseCallback<Schema$AuditSchedule>
        | BodyResponseCallback<Readable>,
      callback?:
        | BodyResponseCallback<Schema$AuditSchedule>
        | BodyResponseCallback<Readable>
    ):
      | void
      | Promise<GaxiosResponseWithHTTP2<Schema$AuditSchedule>>
      | Promise<GaxiosResponseWithHTTP2<Readable>> {
      let params = (paramsOrCallback ||
        {}) as Params$Resource$Folders$Locations$Auditschedules$Patch;
      let options = (optionsOrCallback || {}) as MethodOptions;

      if (typeof paramsOrCallback === 'function') {
        callback = paramsOrCallback;
        params = {} as Params$Resource$Folders$Locations$Auditschedules$Patch;
        options = {};
      }

      if (typeof optionsOrCallback === 'function') {
        callback = optionsOrCallback;
        options = {};
      }

      const rootUrl = options.rootUrl || 'https://auditmanager.googleapis.com/';
      const parameters = {
        options: Object.assign(
          {
            url: (rootUrl + '/v1/{+name}').replace(/([^:]\/)\/+/g, '$1'),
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
        createAPIRequest<Schema$AuditSchedule>(
          parameters,
          callback as BodyResponseCallback<unknown>
        );
      } else {
        return createAPIRequest<Schema$AuditSchedule>(parameters);
      }
    }
  }

  export interface Params$Resource$Folders$Locations$Auditschedules$Create extends StandardParameters {
    /**
     * Required. ID to use for the audit schedule, which becomes the final component of the audit schedule's resource name.
     */
    auditScheduleId?: string;
    /**
     * Required. Project, folder, or organization that this audit schedule is for, in one of the following formats: * `projects/{project\}/locations/{location\}` * `folders/{folder\}/locations/{location\}` * `organizations/{organization\}/locations/{location\}`
     */
    parent?: string;
    /**
     * Optional. If `true`, only validates the request and does not create the audit schedule. This executes standard request validation (such as schema, framework existence, scope, and IAM checks) and skips the apply phase. Use this field for the following purposes: * **Infrastructure as Code (IaC)**: Allow tools like Terraform to run dry-run mutations (e.g., `terraform plan`) without creating real resources or incurring costs. * **User Interface Validation**: Enable real-time form and permission validation in custom UIs before submitting requests. * **CI/CD & Automation**: Test your scripts, permissions, and parameters safely without consuming resource quotas.
     */
    validateOnly?: boolean;

    /**
     * Request body metadata
     */
    requestBody?: Schema$AuditSchedule;
  }
  export interface Params$Resource$Folders$Locations$Auditschedules$Get extends StandardParameters {
    /**
     * Required. Name of the audit schedule to retrieve, in one of the following formats: * `projects/{project\}/locations/{location\}/auditSchedules/{audit_schedule\}` * `folders/{folder\}/locations/{location\}/auditSchedules/{audit_schedule\}` * `organizations/{organization\}/locations/{location\}/auditSchedules/{audit_schedule\}`
     */
    name?: string;
  }
  export interface Params$Resource$Folders$Locations$Auditschedules$List extends StandardParameters {
    /**
     * Optional. Maximum number of items to return in a single page. The service might return fewer items than this value. If unspecified, the service picks an appropriate default. The maximum value is 100; values above 100 are reduced to 100.
     */
    pageSize?: number;
    /**
     * Optional. A page token, received from a previous call, to retrieve the next page of results.
     */
    pageToken?: string;
    /**
     * Required. Parent for the audit schedule, in one of the following formats: * `projects/{project\}/locations/{location\}` * `folders/{folder\}/locations/{location\}` * `organizations/{organization\}/locations/{location\}`
     */
    parent?: string;
  }
  export interface Params$Resource$Folders$Locations$Auditschedules$Patch extends StandardParameters {
    /**
     * Identifier. Unique identifier for the audit schedule. Format: projects/{project\}/locations/{location\}/auditSchedules/{audit_schedule\} folders/{folder\}/locations/{location\}/auditSchedules/{audit_schedule\} organizations/{organization\}/locations/{location\}/auditSchedules/{audit_schedule\}
     */
    name?: string;
    /**
     * Optional. List of fields to update.
     */
    updateMask?: string;
    /**
     * Optional. If `true`, only validates the request and does not update the audit schedule. This executes standard request validation (such as schema, framework existence, scope, and IAM checks) and skips the apply phase. Use this field for the following purposes: * **Infrastructure as Code (IaC)**: Allow tools like Terraform to run dry-run mutations (e.g., `terraform plan`) without creating real resources or incurring costs. * **User Interface Validation**: Enable real-time form and permission validation in custom UIs before submitting requests. * **CI/CD & Automation**: Test your scripts, permissions, and parameters safely without consuming resource quotas.
     */
    validateOnly?: boolean;

    /**
     * Request body metadata
     */
    requestBody?: Schema$AuditSchedule;
  }

  export class Resource$Folders$Locations$Auditscopereports {
    context: APIRequestContext;
    constructor(context: APIRequestContext) {
      this.context = context;
    }

    /**
     * Generates an audit scope report for the given standard. The report includes the following: * The technical attributes and constraints that Audit Manager uses to verify your compliance with a framework. * A list of Google Cloud services and resources that are within the scope of the framework.
     * @example
     * ```js
     * // Before running the sample:
     * // - Enable the API at:
     * //   https://console.developers.google.com/apis/api/auditmanager.googleapis.com
     * // - Login into gcloud by running:
     * //   ```sh
     * //   $ gcloud auth application-default login
     * //   ```
     * // - Install the npm module by running:
     * //   ```sh
     * //   $ npm install googleapis
     * //   ```
     *
     * const {google} = require('googleapis');
     * const auditmanager = google.auditmanager('v1');
     *
     * async function main() {
     *   const auth = new google.auth.GoogleAuth({
     *     // Scopes can be specified either as an array or as a single, space-delimited string.
     *     scopes: [
     *       'https://www.googleapis.com/auth/cloud-auditmanager',
     *       'https://www.googleapis.com/auth/cloud-platform',
     *     ],
     *   });
     *
     *   // Acquire an auth client, and bind it to all future calls
     *   const authClient = await auth.getClient();
     *   google.options({auth: authClient});
     *
     *   // Do the magic
     *   const res = await auditmanager.folders.locations.auditScopeReports.generate({
     *     // Required. Project or folder that the audit scope report is generated for, in one of the following formats: * `projects/{project\}/locations/{location\}` * `folders/{folder\}/locations/{location\}` * `organizations/{organization\}/locations/{location\}`
     *     scope: 'folders/my-folder/locations/my-location',
     *
     *     // Request body metadata
     *     requestBody: {
     *       // request body parameters
     *       // {
     *       //   "complianceFramework": "my_complianceFramework",
     *       //   "complianceStandard": "my_complianceStandard",
     *       //   "parameterOverrides": {},
     *       //   "reportFormat": "my_reportFormat",
     *       //   "validateOnly": false
     *       // }
     *     },
     *   });
     *   console.log(res.data);
     *
     *   // Example response
     *   // {
     *   //   "name": "my_name",
     *   //   "scopeReportContents": "my_scopeReportContents"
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
    generate(
      params: Params$Resource$Folders$Locations$Auditscopereports$Generate,
      options: StreamMethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Readable>>;
    generate(
      params?: Params$Resource$Folders$Locations$Auditscopereports$Generate,
      options?: MethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Schema$AuditScopeReport>>;
    generate(
      params: Params$Resource$Folders$Locations$Auditscopereports$Generate,
      options: StreamMethodOptions | BodyResponseCallback<Readable>,
      callback: BodyResponseCallback<Readable>
    ): void;
    generate(
      params: Params$Resource$Folders$Locations$Auditscopereports$Generate,
      options: MethodOptions | BodyResponseCallback<Schema$AuditScopeReport>,
      callback: BodyResponseCallback<Schema$AuditScopeReport>
    ): void;
    generate(
      params: Params$Resource$Folders$Locations$Auditscopereports$Generate,
      callback: BodyResponseCallback<Schema$AuditScopeReport>
    ): void;
    generate(callback: BodyResponseCallback<Schema$AuditScopeReport>): void;
    generate(
      paramsOrCallback?:
        | Params$Resource$Folders$Locations$Auditscopereports$Generate
        | BodyResponseCallback<Schema$AuditScopeReport>
        | BodyResponseCallback<Readable>,
      optionsOrCallback?:
        | MethodOptions
        | StreamMethodOptions
        | BodyResponseCallback<Schema$AuditScopeReport>
        | BodyResponseCallback<Readable>,
      callback?:
        | BodyResponseCallback<Schema$AuditScopeReport>
        | BodyResponseCallback<Readable>
    ):
      | void
      | Promise<GaxiosResponseWithHTTP2<Schema$AuditScopeReport>>
      | Promise<GaxiosResponseWithHTTP2<Readable>> {
      let params = (paramsOrCallback ||
        {}) as Params$Resource$Folders$Locations$Auditscopereports$Generate;
      let options = (optionsOrCallback || {}) as MethodOptions;

      if (typeof paramsOrCallback === 'function') {
        callback = paramsOrCallback;
        params =
          {} as Params$Resource$Folders$Locations$Auditscopereports$Generate;
        options = {};
      }

      if (typeof optionsOrCallback === 'function') {
        callback = optionsOrCallback;
        options = {};
      }

      const rootUrl = options.rootUrl || 'https://auditmanager.googleapis.com/';
      const parameters = {
        options: Object.assign(
          {
            url: (rootUrl + '/v1/{+scope}/auditScopeReports:generate').replace(
              /([^:]\/)\/+/g,
              '$1'
            ),
            method: 'POST',
            apiVersion: '',
          },
          options
        ),
        params,
        requiredParams: ['scope'],
        pathParams: ['scope'],
        context: this.context,
      };
      if (callback) {
        createAPIRequest<Schema$AuditScopeReport>(
          parameters,
          callback as BodyResponseCallback<unknown>
        );
      } else {
        return createAPIRequest<Schema$AuditScopeReport>(parameters);
      }
    }
  }

  export interface Params$Resource$Folders$Locations$Auditscopereports$Generate extends StandardParameters {
    /**
     * Required. Project or folder that the audit scope report is generated for, in one of the following formats: * `projects/{project\}/locations/{location\}` * `folders/{folder\}/locations/{location\}` * `organizations/{organization\}/locations/{location\}`
     */
    scope?: string;

    /**
     * Request body metadata
     */
    requestBody?: Schema$GenerateAuditScopeReportRequest;
  }

  export class Resource$Folders$Locations$Operationdetails {
    context: APIRequestContext;
    constructor(context: APIRequestContext) {
      this.context = context;
    }

    /**
     * Gets details about the long-running operation to generate audit reports.
     * @example
     * ```js
     * // Before running the sample:
     * // - Enable the API at:
     * //   https://console.developers.google.com/apis/api/auditmanager.googleapis.com
     * // - Login into gcloud by running:
     * //   ```sh
     * //   $ gcloud auth application-default login
     * //   ```
     * // - Install the npm module by running:
     * //   ```sh
     * //   $ npm install googleapis
     * //   ```
     *
     * const {google} = require('googleapis');
     * const auditmanager = google.auditmanager('v1');
     *
     * async function main() {
     *   const auth = new google.auth.GoogleAuth({
     *     // Scopes can be specified either as an array or as a single, space-delimited string.
     *     scopes: [
     *       'https://www.googleapis.com/auth/cloud-auditmanager',
     *       'https://www.googleapis.com/auth/cloud-platform',
     *     ],
     *   });
     *
     *   // Acquire an auth client, and bind it to all future calls
     *   const authClient = await auth.getClient();
     *   google.options({auth: authClient});
     *
     *   // Do the magic
     *   const res = await auditmanager.folders.locations.operationDetails.get({
     *     // The name of the operation resource.
     *     name: 'folders/my-folder/locations/my-location/operationDetails/my-operationDetail',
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
      params: Params$Resource$Folders$Locations$Operationdetails$Get,
      options: StreamMethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Readable>>;
    get(
      params?: Params$Resource$Folders$Locations$Operationdetails$Get,
      options?: MethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Schema$Operation>>;
    get(
      params: Params$Resource$Folders$Locations$Operationdetails$Get,
      options: StreamMethodOptions | BodyResponseCallback<Readable>,
      callback: BodyResponseCallback<Readable>
    ): void;
    get(
      params: Params$Resource$Folders$Locations$Operationdetails$Get,
      options: MethodOptions | BodyResponseCallback<Schema$Operation>,
      callback: BodyResponseCallback<Schema$Operation>
    ): void;
    get(
      params: Params$Resource$Folders$Locations$Operationdetails$Get,
      callback: BodyResponseCallback<Schema$Operation>
    ): void;
    get(callback: BodyResponseCallback<Schema$Operation>): void;
    get(
      paramsOrCallback?:
        | Params$Resource$Folders$Locations$Operationdetails$Get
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
        {}) as Params$Resource$Folders$Locations$Operationdetails$Get;
      let options = (optionsOrCallback || {}) as MethodOptions;

      if (typeof paramsOrCallback === 'function') {
        callback = paramsOrCallback;
        params = {} as Params$Resource$Folders$Locations$Operationdetails$Get;
        options = {};
      }

      if (typeof optionsOrCallback === 'function') {
        callback = optionsOrCallback;
        options = {};
      }

      const rootUrl = options.rootUrl || 'https://auditmanager.googleapis.com/';
      const parameters = {
        options: Object.assign(
          {
            url: (rootUrl + '/v1/{+name}').replace(/([^:]\/)\/+/g, '$1'),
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
  }

  export interface Params$Resource$Folders$Locations$Operationdetails$Get extends StandardParameters {
    /**
     * The name of the operation resource.
     */
    name?: string;
  }

  export class Resource$Folders$Locations$Operationids {
    context: APIRequestContext;
    constructor(context: APIRequestContext) {
      this.context = context;
    }

    /**
     * Gets details about the long-running operation to generate audit reports.
     * @example
     * ```js
     * // Before running the sample:
     * // - Enable the API at:
     * //   https://console.developers.google.com/apis/api/auditmanager.googleapis.com
     * // - Login into gcloud by running:
     * //   ```sh
     * //   $ gcloud auth application-default login
     * //   ```
     * // - Install the npm module by running:
     * //   ```sh
     * //   $ npm install googleapis
     * //   ```
     *
     * const {google} = require('googleapis');
     * const auditmanager = google.auditmanager('v1');
     *
     * async function main() {
     *   const auth = new google.auth.GoogleAuth({
     *     // Scopes can be specified either as an array or as a single, space-delimited string.
     *     scopes: [
     *       'https://www.googleapis.com/auth/cloud-auditmanager',
     *       'https://www.googleapis.com/auth/cloud-platform',
     *     ],
     *   });
     *
     *   // Acquire an auth client, and bind it to all future calls
     *   const authClient = await auth.getClient();
     *   google.options({auth: authClient});
     *
     *   // Do the magic
     *   const res = await auditmanager.folders.locations.operationIds.get({
     *     // The name of the operation resource.
     *     name: 'folders/my-folder/locations/my-location/operationIds/my-operationId',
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
      params: Params$Resource$Folders$Locations$Operationids$Get,
      options: StreamMethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Readable>>;
    get(
      params?: Params$Resource$Folders$Locations$Operationids$Get,
      options?: MethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Schema$Operation>>;
    get(
      params: Params$Resource$Folders$Locations$Operationids$Get,
      options: StreamMethodOptions | BodyResponseCallback<Readable>,
      callback: BodyResponseCallback<Readable>
    ): void;
    get(
      params: Params$Resource$Folders$Locations$Operationids$Get,
      options: MethodOptions | BodyResponseCallback<Schema$Operation>,
      callback: BodyResponseCallback<Schema$Operation>
    ): void;
    get(
      params: Params$Resource$Folders$Locations$Operationids$Get,
      callback: BodyResponseCallback<Schema$Operation>
    ): void;
    get(callback: BodyResponseCallback<Schema$Operation>): void;
    get(
      paramsOrCallback?:
        | Params$Resource$Folders$Locations$Operationids$Get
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
        {}) as Params$Resource$Folders$Locations$Operationids$Get;
      let options = (optionsOrCallback || {}) as MethodOptions;

      if (typeof paramsOrCallback === 'function') {
        callback = paramsOrCallback;
        params = {} as Params$Resource$Folders$Locations$Operationids$Get;
        options = {};
      }

      if (typeof optionsOrCallback === 'function') {
        callback = optionsOrCallback;
        options = {};
      }

      const rootUrl = options.rootUrl || 'https://auditmanager.googleapis.com/';
      const parameters = {
        options: Object.assign(
          {
            url: (rootUrl + '/v1/{+name}').replace(/([^:]\/)\/+/g, '$1'),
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
  }

  export interface Params$Resource$Folders$Locations$Operationids$Get extends StandardParameters {
    /**
     * The name of the operation resource.
     */
    name?: string;
  }

  export class Resource$Folders$Locations$Resourceenrollmentstatuses {
    context: APIRequestContext;
    constructor(context: APIRequestContext) {
      this.context = context;
    }

    /**
     * Gets a resource and its enrollment status.
     * @example
     * ```js
     * // Before running the sample:
     * // - Enable the API at:
     * //   https://console.developers.google.com/apis/api/auditmanager.googleapis.com
     * // - Login into gcloud by running:
     * //   ```sh
     * //   $ gcloud auth application-default login
     * //   ```
     * // - Install the npm module by running:
     * //   ```sh
     * //   $ npm install googleapis
     * //   ```
     *
     * const {google} = require('googleapis');
     * const auditmanager = google.auditmanager('v1');
     *
     * async function main() {
     *   const auth = new google.auth.GoogleAuth({
     *     // Scopes can be specified either as an array or as a single, space-delimited string.
     *     scopes: [
     *       'https://www.googleapis.com/auth/cloud-auditmanager',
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
     *     await auditmanager.folders.locations.resourceEnrollmentStatuses.get({
     *       // Required. Name of the resource enrollment status, in one of the following formats: * `folders/{folder\}/locations/{location\}/resourceEnrollmentStatuses/{resource_enrollment_status\}` * `projects/{project\}/locations/{location\}/resourceEnrollmentStatuses/{resource_enrollment_status\}` * `organizations/{organization\}/locations/{location\}/resourceEnrollmentStatuses/{resource_enrollment_status\}`
     *       name: 'folders/my-folder/locations/my-location/resourceEnrollmentStatuses/my-resourceEnrollmentStatuse',
     *     });
     *   console.log(res.data);
     *
     *   // Example response
     *   // {
     *   //   "displayName": "my_displayName",
     *   //   "enrolled": false,
     *   //   "enrollment": {},
     *   //   "enrollmentState": "my_enrollmentState",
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
      params: Params$Resource$Folders$Locations$Resourceenrollmentstatuses$Get,
      options: StreamMethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Readable>>;
    get(
      params?: Params$Resource$Folders$Locations$Resourceenrollmentstatuses$Get,
      options?: MethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Schema$ResourceEnrollmentStatus>>;
    get(
      params: Params$Resource$Folders$Locations$Resourceenrollmentstatuses$Get,
      options: StreamMethodOptions | BodyResponseCallback<Readable>,
      callback: BodyResponseCallback<Readable>
    ): void;
    get(
      params: Params$Resource$Folders$Locations$Resourceenrollmentstatuses$Get,
      options:
        MethodOptions | BodyResponseCallback<Schema$ResourceEnrollmentStatus>,
      callback: BodyResponseCallback<Schema$ResourceEnrollmentStatus>
    ): void;
    get(
      params: Params$Resource$Folders$Locations$Resourceenrollmentstatuses$Get,
      callback: BodyResponseCallback<Schema$ResourceEnrollmentStatus>
    ): void;
    get(callback: BodyResponseCallback<Schema$ResourceEnrollmentStatus>): void;
    get(
      paramsOrCallback?:
        | Params$Resource$Folders$Locations$Resourceenrollmentstatuses$Get
        | BodyResponseCallback<Schema$ResourceEnrollmentStatus>
        | BodyResponseCallback<Readable>,
      optionsOrCallback?:
        | MethodOptions
        | StreamMethodOptions
        | BodyResponseCallback<Schema$ResourceEnrollmentStatus>
        | BodyResponseCallback<Readable>,
      callback?:
        | BodyResponseCallback<Schema$ResourceEnrollmentStatus>
        | BodyResponseCallback<Readable>
    ):
      | void
      | Promise<GaxiosResponseWithHTTP2<Schema$ResourceEnrollmentStatus>>
      | Promise<GaxiosResponseWithHTTP2<Readable>> {
      let params = (paramsOrCallback ||
        {}) as Params$Resource$Folders$Locations$Resourceenrollmentstatuses$Get;
      let options = (optionsOrCallback || {}) as MethodOptions;

      if (typeof paramsOrCallback === 'function') {
        callback = paramsOrCallback;
        params =
          {} as Params$Resource$Folders$Locations$Resourceenrollmentstatuses$Get;
        options = {};
      }

      if (typeof optionsOrCallback === 'function') {
        callback = optionsOrCallback;
        options = {};
      }

      const rootUrl = options.rootUrl || 'https://auditmanager.googleapis.com/';
      const parameters = {
        options: Object.assign(
          {
            url: (rootUrl + '/v1/{+name}').replace(/([^:]\/)\/+/g, '$1'),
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
        createAPIRequest<Schema$ResourceEnrollmentStatus>(
          parameters,
          callback as BodyResponseCallback<unknown>
        );
      } else {
        return createAPIRequest<Schema$ResourceEnrollmentStatus>(parameters);
      }
    }

    /**
     * Lists all the folders and projects in an organization or folder, along with their enrollments.
     * @example
     * ```js
     * // Before running the sample:
     * // - Enable the API at:
     * //   https://console.developers.google.com/apis/api/auditmanager.googleapis.com
     * // - Login into gcloud by running:
     * //   ```sh
     * //   $ gcloud auth application-default login
     * //   ```
     * // - Install the npm module by running:
     * //   ```sh
     * //   $ npm install googleapis
     * //   ```
     *
     * const {google} = require('googleapis');
     * const auditmanager = google.auditmanager('v1');
     *
     * async function main() {
     *   const auth = new google.auth.GoogleAuth({
     *     // Scopes can be specified either as an array or as a single, space-delimited string.
     *     scopes: [
     *       'https://www.googleapis.com/auth/cloud-auditmanager',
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
     *     await auditmanager.folders.locations.resourceEnrollmentStatuses.list({
     *       // Optional. Maximum number of items to return in a single page. The service might return fewer items than this value. If unspecified, the service picks an appropriate default. The maximum value is 100; values above 100 are reduced to 100.
     *       pageSize: 'placeholder-value',
     *       // Optional. A page token, received from a previous call, to retrieve the next page of results.
     *       pageToken: 'placeholder-value',
     *       // Required. Parent organization or folder to list enrollment statuses for, in one of the following formats: * `folders/{folder\}/locations/{location\}` * `organizations/{organization\}/locations/{location\}`
     *       parent: 'folders/my-folder/locations/my-location',
     *     });
     *   console.log(res.data);
     *
     *   // Example response
     *   // {
     *   //   "nextPageToken": "my_nextPageToken",
     *   //   "resourceEnrollmentStatuses": []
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
      params: Params$Resource$Folders$Locations$Resourceenrollmentstatuses$List,
      options: StreamMethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Readable>>;
    list(
      params?: Params$Resource$Folders$Locations$Resourceenrollmentstatuses$List,
      options?: MethodOptions
    ): Promise<
      GaxiosResponseWithHTTP2<Schema$ListResourceEnrollmentStatusesResponse>
    >;
    list(
      params: Params$Resource$Folders$Locations$Resourceenrollmentstatuses$List,
      options: StreamMethodOptions | BodyResponseCallback<Readable>,
      callback: BodyResponseCallback<Readable>
    ): void;
    list(
      params: Params$Resource$Folders$Locations$Resourceenrollmentstatuses$List,
      options:
        | MethodOptions
        | BodyResponseCallback<Schema$ListResourceEnrollmentStatusesResponse>,
      callback: BodyResponseCallback<Schema$ListResourceEnrollmentStatusesResponse>
    ): void;
    list(
      params: Params$Resource$Folders$Locations$Resourceenrollmentstatuses$List,
      callback: BodyResponseCallback<Schema$ListResourceEnrollmentStatusesResponse>
    ): void;
    list(
      callback: BodyResponseCallback<Schema$ListResourceEnrollmentStatusesResponse>
    ): void;
    list(
      paramsOrCallback?:
        | Params$Resource$Folders$Locations$Resourceenrollmentstatuses$List
        | BodyResponseCallback<Schema$ListResourceEnrollmentStatusesResponse>
        | BodyResponseCallback<Readable>,
      optionsOrCallback?:
        | MethodOptions
        | StreamMethodOptions
        | BodyResponseCallback<Schema$ListResourceEnrollmentStatusesResponse>
        | BodyResponseCallback<Readable>,
      callback?:
        | BodyResponseCallback<Schema$ListResourceEnrollmentStatusesResponse>
        | BodyResponseCallback<Readable>
    ):
      | void
      | Promise<
          GaxiosResponseWithHTTP2<Schema$ListResourceEnrollmentStatusesResponse>
        >
      | Promise<GaxiosResponseWithHTTP2<Readable>> {
      let params = (paramsOrCallback ||
        {}) as Params$Resource$Folders$Locations$Resourceenrollmentstatuses$List;
      let options = (optionsOrCallback || {}) as MethodOptions;

      if (typeof paramsOrCallback === 'function') {
        callback = paramsOrCallback;
        params =
          {} as Params$Resource$Folders$Locations$Resourceenrollmentstatuses$List;
        options = {};
      }

      if (typeof optionsOrCallback === 'function') {
        callback = optionsOrCallback;
        options = {};
      }

      const rootUrl = options.rootUrl || 'https://auditmanager.googleapis.com/';
      const parameters = {
        options: Object.assign(
          {
            url: (rootUrl + '/v1/{+parent}/resourceEnrollmentStatuses').replace(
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
        createAPIRequest<Schema$ListResourceEnrollmentStatusesResponse>(
          parameters,
          callback as BodyResponseCallback<unknown>
        );
      } else {
        return createAPIRequest<Schema$ListResourceEnrollmentStatusesResponse>(
          parameters
        );
      }
    }
  }

  export interface Params$Resource$Folders$Locations$Resourceenrollmentstatuses$Get extends StandardParameters {
    /**
     * Required. Name of the resource enrollment status, in one of the following formats: * `folders/{folder\}/locations/{location\}/resourceEnrollmentStatuses/{resource_enrollment_status\}` * `projects/{project\}/locations/{location\}/resourceEnrollmentStatuses/{resource_enrollment_status\}` * `organizations/{organization\}/locations/{location\}/resourceEnrollmentStatuses/{resource_enrollment_status\}`
     */
    name?: string;
  }
  export interface Params$Resource$Folders$Locations$Resourceenrollmentstatuses$List extends StandardParameters {
    /**
     * Optional. Maximum number of items to return in a single page. The service might return fewer items than this value. If unspecified, the service picks an appropriate default. The maximum value is 100; values above 100 are reduced to 100.
     */
    pageSize?: number;
    /**
     * Optional. A page token, received from a previous call, to retrieve the next page of results.
     */
    pageToken?: string;
    /**
     * Required. Parent organization or folder to list enrollment statuses for, in one of the following formats: * `folders/{folder\}/locations/{location\}` * `organizations/{organization\}/locations/{location\}`
     */
    parent?: string;
  }

  export class Resource$Folders$Locations$Standards {
    context: APIRequestContext;
    controls: Resource$Folders$Locations$Standards$Controls;
    constructor(context: APIRequestContext) {
      this.context = context;
      this.controls = new Resource$Folders$Locations$Standards$Controls(
        this.context
      );
    }
  }

  export class Resource$Folders$Locations$Standards$Controls {
    context: APIRequestContext;
    constructor(context: APIRequestContext) {
      this.context = context;
    }

    /**
     * Lists the controls that you must implement to become compliant to a regulatory standard.
     * @example
     * ```js
     * // Before running the sample:
     * // - Enable the API at:
     * //   https://console.developers.google.com/apis/api/auditmanager.googleapis.com
     * // - Login into gcloud by running:
     * //   ```sh
     * //   $ gcloud auth application-default login
     * //   ```
     * // - Install the npm module by running:
     * //   ```sh
     * //   $ npm install googleapis
     * //   ```
     *
     * const {google} = require('googleapis');
     * const auditmanager = google.auditmanager('v1');
     *
     * async function main() {
     *   const auth = new google.auth.GoogleAuth({
     *     // Scopes can be specified either as an array or as a single, space-delimited string.
     *     scopes: [
     *       'https://www.googleapis.com/auth/cloud-auditmanager',
     *       'https://www.googleapis.com/auth/cloud-platform',
     *     ],
     *   });
     *
     *   // Acquire an auth client, and bind it to all future calls
     *   const authClient = await auth.getClient();
     *   google.options({auth: authClient});
     *
     *   // Do the magic
     *   const res = await auditmanager.folders.locations.standards.controls.list({
     *     // Optional. Maximum number of items to return in a single page. The service might return fewer items than this value. If unspecified, the service picks an appropriate default. The maximum value is 100; values above 100 are reduced to 100.
     *     pageSize: 'placeholder-value',
     *     // Optional. A page token, received from a previous call, to retrieve the next page of results.
     *     pageToken: 'placeholder-value',
     *     // Required. Standard to list controls for, in one of the following formats: * `projects/{project\}/locations/{location\}/standards/{standard\}` * `folders/{folder\}/locations/{location\}/standards/{standard\}` * `organizations/{organization\}/locations/{location\}/standards/{standard\}`
     *     parent: 'folders/my-folder/locations/my-location/standards/my-standard',
     *   });
     *   console.log(res.data);
     *
     *   // Example response
     *   // {
     *   //   "controls": [],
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
      params: Params$Resource$Folders$Locations$Standards$Controls$List,
      options: StreamMethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Readable>>;
    list(
      params?: Params$Resource$Folders$Locations$Standards$Controls$List,
      options?: MethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Schema$ListControlsResponse>>;
    list(
      params: Params$Resource$Folders$Locations$Standards$Controls$List,
      options: StreamMethodOptions | BodyResponseCallback<Readable>,
      callback: BodyResponseCallback<Readable>
    ): void;
    list(
      params: Params$Resource$Folders$Locations$Standards$Controls$List,
      options:
        MethodOptions | BodyResponseCallback<Schema$ListControlsResponse>,
      callback: BodyResponseCallback<Schema$ListControlsResponse>
    ): void;
    list(
      params: Params$Resource$Folders$Locations$Standards$Controls$List,
      callback: BodyResponseCallback<Schema$ListControlsResponse>
    ): void;
    list(callback: BodyResponseCallback<Schema$ListControlsResponse>): void;
    list(
      paramsOrCallback?:
        | Params$Resource$Folders$Locations$Standards$Controls$List
        | BodyResponseCallback<Schema$ListControlsResponse>
        | BodyResponseCallback<Readable>,
      optionsOrCallback?:
        | MethodOptions
        | StreamMethodOptions
        | BodyResponseCallback<Schema$ListControlsResponse>
        | BodyResponseCallback<Readable>,
      callback?:
        | BodyResponseCallback<Schema$ListControlsResponse>
        | BodyResponseCallback<Readable>
    ):
      | void
      | Promise<GaxiosResponseWithHTTP2<Schema$ListControlsResponse>>
      | Promise<GaxiosResponseWithHTTP2<Readable>> {
      let params = (paramsOrCallback ||
        {}) as Params$Resource$Folders$Locations$Standards$Controls$List;
      let options = (optionsOrCallback || {}) as MethodOptions;

      if (typeof paramsOrCallback === 'function') {
        callback = paramsOrCallback;
        params =
          {} as Params$Resource$Folders$Locations$Standards$Controls$List;
        options = {};
      }

      if (typeof optionsOrCallback === 'function') {
        callback = optionsOrCallback;
        options = {};
      }

      const rootUrl = options.rootUrl || 'https://auditmanager.googleapis.com/';
      const parameters = {
        options: Object.assign(
          {
            url: (rootUrl + '/v1/{+parent}/controls').replace(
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
        createAPIRequest<Schema$ListControlsResponse>(
          parameters,
          callback as BodyResponseCallback<unknown>
        );
      } else {
        return createAPIRequest<Schema$ListControlsResponse>(parameters);
      }
    }
  }

  export interface Params$Resource$Folders$Locations$Standards$Controls$List extends StandardParameters {
    /**
     * Optional. Maximum number of items to return in a single page. The service might return fewer items than this value. If unspecified, the service picks an appropriate default. The maximum value is 100; values above 100 are reduced to 100.
     */
    pageSize?: number;
    /**
     * Optional. A page token, received from a previous call, to retrieve the next page of results.
     */
    pageToken?: string;
    /**
     * Required. Standard to list controls for, in one of the following formats: * `projects/{project\}/locations/{location\}/standards/{standard\}` * `folders/{folder\}/locations/{location\}/standards/{standard\}` * `organizations/{organization\}/locations/{location\}/standards/{standard\}`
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
    auditReports: Resource$Organizations$Locations$Auditreports;
    auditSchedules: Resource$Organizations$Locations$Auditschedules;
    auditScopeReports: Resource$Organizations$Locations$Auditscopereports;
    operationDetails: Resource$Organizations$Locations$Operationdetails;
    operationIds: Resource$Organizations$Locations$Operationids;
    operations: Resource$Organizations$Locations$Operations;
    resourceEnrollmentStatuses: Resource$Organizations$Locations$Resourceenrollmentstatuses;
    standards: Resource$Organizations$Locations$Standards;
    constructor(context: APIRequestContext) {
      this.context = context;
      this.auditReports = new Resource$Organizations$Locations$Auditreports(
        this.context
      );
      this.auditSchedules = new Resource$Organizations$Locations$Auditschedules(
        this.context
      );
      this.auditScopeReports =
        new Resource$Organizations$Locations$Auditscopereports(this.context);
      this.operationDetails =
        new Resource$Organizations$Locations$Operationdetails(this.context);
      this.operationIds = new Resource$Organizations$Locations$Operationids(
        this.context
      );
      this.operations = new Resource$Organizations$Locations$Operations(
        this.context
      );
      this.resourceEnrollmentStatuses =
        new Resource$Organizations$Locations$Resourceenrollmentstatuses(
          this.context
        );
      this.standards = new Resource$Organizations$Locations$Standards(
        this.context
      );
    }

    /**
     * Download multiple compliance documents in a single zip file.
     * @example
     * ```js
     * // Before running the sample:
     * // - Enable the API at:
     * //   https://console.developers.google.com/apis/api/auditmanager.googleapis.com
     * // - Login into gcloud by running:
     * //   ```sh
     * //   $ gcloud auth application-default login
     * //   ```
     * // - Install the npm module by running:
     * //   ```sh
     * //   $ npm install googleapis
     * //   ```
     *
     * const {google} = require('googleapis');
     * const auditmanager = google.auditmanager('v1');
     *
     * async function main() {
     *   const auth = new google.auth.GoogleAuth({
     *     // Scopes can be specified either as an array or as a single, space-delimited string.
     *     scopes: [
     *       'https://www.googleapis.com/auth/cloud-auditmanager',
     *       'https://www.googleapis.com/auth/cloud-platform',
     *     ],
     *   });
     *
     *   // Acquire an auth client, and bind it to all future calls
     *   const authClient = await auth.getClient();
     *   google.options({auth: authClient});
     *
     *   // Do the magic
     *   const res = await auditmanager.organizations.locations.downloadCertifications(
     *     {
     *       // Required. The name of the organization, folder, or project that you want to download compliance documents for. Supported formats include: `organizations/{organization\}/locations/global` `folders/{folder\}/locations/global` `projects/{project\}/locations/global`
     *       name: 'organizations/my-organization/locations/my-location',
     *
     *       // Request body metadata
     *       requestBody: {
     *         // request body parameters
     *         // {
     *         //   "certificationFramework": "my_certificationFramework"
     *         // }
     *       },
     *     },
     *   );
     *   console.log(res.data);
     *
     *   // Example response
     *   // {
     *   //   "signedUrl": "my_signedUrl"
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
    downloadCertifications(
      params: Params$Resource$Organizations$Locations$Downloadcertifications,
      options: StreamMethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Readable>>;
    downloadCertifications(
      params?: Params$Resource$Organizations$Locations$Downloadcertifications,
      options?: MethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Schema$DownloadCertificationsResponse>>;
    downloadCertifications(
      params: Params$Resource$Organizations$Locations$Downloadcertifications,
      options: StreamMethodOptions | BodyResponseCallback<Readable>,
      callback: BodyResponseCallback<Readable>
    ): void;
    downloadCertifications(
      params: Params$Resource$Organizations$Locations$Downloadcertifications,
      options:
        | MethodOptions
        | BodyResponseCallback<Schema$DownloadCertificationsResponse>,
      callback: BodyResponseCallback<Schema$DownloadCertificationsResponse>
    ): void;
    downloadCertifications(
      params: Params$Resource$Organizations$Locations$Downloadcertifications,
      callback: BodyResponseCallback<Schema$DownloadCertificationsResponse>
    ): void;
    downloadCertifications(
      callback: BodyResponseCallback<Schema$DownloadCertificationsResponse>
    ): void;
    downloadCertifications(
      paramsOrCallback?:
        | Params$Resource$Organizations$Locations$Downloadcertifications
        | BodyResponseCallback<Schema$DownloadCertificationsResponse>
        | BodyResponseCallback<Readable>,
      optionsOrCallback?:
        | MethodOptions
        | StreamMethodOptions
        | BodyResponseCallback<Schema$DownloadCertificationsResponse>
        | BodyResponseCallback<Readable>,
      callback?:
        | BodyResponseCallback<Schema$DownloadCertificationsResponse>
        | BodyResponseCallback<Readable>
    ):
      | void
      | Promise<GaxiosResponseWithHTTP2<Schema$DownloadCertificationsResponse>>
      | Promise<GaxiosResponseWithHTTP2<Readable>> {
      let params = (paramsOrCallback ||
        {}) as Params$Resource$Organizations$Locations$Downloadcertifications;
      let options = (optionsOrCallback || {}) as MethodOptions;

      if (typeof paramsOrCallback === 'function') {
        callback = paramsOrCallback;
        params =
          {} as Params$Resource$Organizations$Locations$Downloadcertifications;
        options = {};
      }

      if (typeof optionsOrCallback === 'function') {
        callback = optionsOrCallback;
        options = {};
      }

      const rootUrl = options.rootUrl || 'https://auditmanager.googleapis.com/';
      const parameters = {
        options: Object.assign(
          {
            url: (rootUrl + '/v1/{+name}:downloadCertifications').replace(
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
        createAPIRequest<Schema$DownloadCertificationsResponse>(
          parameters,
          callback as BodyResponseCallback<unknown>
        );
      } else {
        return createAPIRequest<Schema$DownloadCertificationsResponse>(
          parameters
        );
      }
    }

    /**
     * Adds your project, folder, or organization to Audit Manager. This method creates the Audit Manager service agent in your workload and grants required permissions to the service agent. If you make this request on a workload that's already enrolled, then this method overrides the existing set of destinations.
     * @example
     * ```js
     * // Before running the sample:
     * // - Enable the API at:
     * //   https://console.developers.google.com/apis/api/auditmanager.googleapis.com
     * // - Login into gcloud by running:
     * //   ```sh
     * //   $ gcloud auth application-default login
     * //   ```
     * // - Install the npm module by running:
     * //   ```sh
     * //   $ npm install googleapis
     * //   ```
     *
     * const {google} = require('googleapis');
     * const auditmanager = google.auditmanager('v1');
     *
     * async function main() {
     *   const auth = new google.auth.GoogleAuth({
     *     // Scopes can be specified either as an array or as a single, space-delimited string.
     *     scopes: [
     *       'https://www.googleapis.com/auth/cloud-auditmanager',
     *       'https://www.googleapis.com/auth/cloud-platform',
     *     ],
     *   });
     *
     *   // Acquire an auth client, and bind it to all future calls
     *   const authClient = await auth.getClient();
     *   google.options({auth: authClient});
     *
     *   // Do the magic
     *   const res = await auditmanager.organizations.locations.enrollResource({
     *     // Required. Organization, folder, or project to enroll in Audit Manager, in one of the following formats: * `projects/{project\}/locations/{location\}` * `folders/{folder\}/locations/{location\}` * `organizations/{organization\}/locations/{location\}`
     *     scope: 'organizations/my-organization/locations/my-location',
     *
     *     // Request body metadata
     *     requestBody: {
     *       // request body parameters
     *       // {
     *       //   "destinations": [],
     *       //   "validateOnly": false
     *       // }
     *     },
     *   });
     *   console.log(res.data);
     *
     *   // Example response
     *   // {
     *   //   "destinationDetails": [],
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
    enrollResource(
      params: Params$Resource$Organizations$Locations$Enrollresource,
      options: StreamMethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Readable>>;
    enrollResource(
      params?: Params$Resource$Organizations$Locations$Enrollresource,
      options?: MethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Schema$Enrollment>>;
    enrollResource(
      params: Params$Resource$Organizations$Locations$Enrollresource,
      options: StreamMethodOptions | BodyResponseCallback<Readable>,
      callback: BodyResponseCallback<Readable>
    ): void;
    enrollResource(
      params: Params$Resource$Organizations$Locations$Enrollresource,
      options: MethodOptions | BodyResponseCallback<Schema$Enrollment>,
      callback: BodyResponseCallback<Schema$Enrollment>
    ): void;
    enrollResource(
      params: Params$Resource$Organizations$Locations$Enrollresource,
      callback: BodyResponseCallback<Schema$Enrollment>
    ): void;
    enrollResource(callback: BodyResponseCallback<Schema$Enrollment>): void;
    enrollResource(
      paramsOrCallback?:
        | Params$Resource$Organizations$Locations$Enrollresource
        | BodyResponseCallback<Schema$Enrollment>
        | BodyResponseCallback<Readable>,
      optionsOrCallback?:
        | MethodOptions
        | StreamMethodOptions
        | BodyResponseCallback<Schema$Enrollment>
        | BodyResponseCallback<Readable>,
      callback?:
        BodyResponseCallback<Schema$Enrollment> | BodyResponseCallback<Readable>
    ):
      | void
      | Promise<GaxiosResponseWithHTTP2<Schema$Enrollment>>
      | Promise<GaxiosResponseWithHTTP2<Readable>> {
      let params = (paramsOrCallback ||
        {}) as Params$Resource$Organizations$Locations$Enrollresource;
      let options = (optionsOrCallback || {}) as MethodOptions;

      if (typeof paramsOrCallback === 'function') {
        callback = paramsOrCallback;
        params = {} as Params$Resource$Organizations$Locations$Enrollresource;
        options = {};
      }

      if (typeof optionsOrCallback === 'function') {
        callback = optionsOrCallback;
        options = {};
      }

      const rootUrl = options.rootUrl || 'https://auditmanager.googleapis.com/';
      const parameters = {
        options: Object.assign(
          {
            url: (rootUrl + '/v1/{+scope}:enrollResource').replace(
              /([^:]\/)\/+/g,
              '$1'
            ),
            method: 'POST',
            apiVersion: '',
          },
          options
        ),
        params,
        requiredParams: ['scope'],
        pathParams: ['scope'],
        context: this.context,
      };
      if (callback) {
        createAPIRequest<Schema$Enrollment>(
          parameters,
          callback as BodyResponseCallback<unknown>
        );
      } else {
        return createAPIRequest<Schema$Enrollment>(parameters);
      }
    }
  }

  export interface Params$Resource$Organizations$Locations$Downloadcertifications extends StandardParameters {
    /**
     * Required. The name of the organization, folder, or project that you want to download compliance documents for. Supported formats include: `organizations/{organization\}/locations/global` `folders/{folder\}/locations/global` `projects/{project\}/locations/global`
     */
    name?: string;

    /**
     * Request body metadata
     */
    requestBody?: Schema$DownloadCertificationsRequest;
  }
  export interface Params$Resource$Organizations$Locations$Enrollresource extends StandardParameters {
    /**
     * Required. Organization, folder, or project to enroll in Audit Manager, in one of the following formats: * `projects/{project\}/locations/{location\}` * `folders/{folder\}/locations/{location\}` * `organizations/{organization\}/locations/{location\}`
     */
    scope?: string;

    /**
     * Request body metadata
     */
    requestBody?: Schema$EnrollResourceRequest;
  }

  export class Resource$Organizations$Locations$Auditreports {
    context: APIRequestContext;
    constructor(context: APIRequestContext) {
      this.context = context;
    }

    /**
     * Registers audit report generation requests. This method returns the operation identifier that you can use to track the report generation progress.
     * @example
     * ```js
     * // Before running the sample:
     * // - Enable the API at:
     * //   https://console.developers.google.com/apis/api/auditmanager.googleapis.com
     * // - Login into gcloud by running:
     * //   ```sh
     * //   $ gcloud auth application-default login
     * //   ```
     * // - Install the npm module by running:
     * //   ```sh
     * //   $ npm install googleapis
     * //   ```
     *
     * const {google} = require('googleapis');
     * const auditmanager = google.auditmanager('v1');
     *
     * async function main() {
     *   const auth = new google.auth.GoogleAuth({
     *     // Scopes can be specified either as an array or as a single, space-delimited string.
     *     scopes: [
     *       'https://www.googleapis.com/auth/cloud-auditmanager',
     *       'https://www.googleapis.com/auth/cloud-platform',
     *     ],
     *   });
     *
     *   // Acquire an auth client, and bind it to all future calls
     *   const authClient = await auth.getClient();
     *   google.options({auth: authClient});
     *
     *   // Do the magic
     *   const res = await auditmanager.organizations.locations.auditReports.generate({
     *     // Required. Organization, folder, or project that the audit applies to, in one of the following formats: * `projects/{project\}/locations/{location\}` * `folders/{folder\}/locations/{location\}` * `organizations/{organization\}/locations/{location\}`
     *     scope: 'organizations/my-organization/locations/my-location',
     *
     *     // Request body metadata
     *     requestBody: {
     *       // request body parameters
     *       // {
     *       //   "complianceFramework": "my_complianceFramework",
     *       //   "complianceStandard": "my_complianceStandard",
     *       //   "gcsUri": "my_gcsUri",
     *       //   "parameterOverrides": {},
     *       //   "reportExportFormats": [],
     *       //   "reportFormat": "my_reportFormat",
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
    generate(
      params: Params$Resource$Organizations$Locations$Auditreports$Generate,
      options: StreamMethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Readable>>;
    generate(
      params?: Params$Resource$Organizations$Locations$Auditreports$Generate,
      options?: MethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Schema$Operation>>;
    generate(
      params: Params$Resource$Organizations$Locations$Auditreports$Generate,
      options: StreamMethodOptions | BodyResponseCallback<Readable>,
      callback: BodyResponseCallback<Readable>
    ): void;
    generate(
      params: Params$Resource$Organizations$Locations$Auditreports$Generate,
      options: MethodOptions | BodyResponseCallback<Schema$Operation>,
      callback: BodyResponseCallback<Schema$Operation>
    ): void;
    generate(
      params: Params$Resource$Organizations$Locations$Auditreports$Generate,
      callback: BodyResponseCallback<Schema$Operation>
    ): void;
    generate(callback: BodyResponseCallback<Schema$Operation>): void;
    generate(
      paramsOrCallback?:
        | Params$Resource$Organizations$Locations$Auditreports$Generate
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
        {}) as Params$Resource$Organizations$Locations$Auditreports$Generate;
      let options = (optionsOrCallback || {}) as MethodOptions;

      if (typeof paramsOrCallback === 'function') {
        callback = paramsOrCallback;
        params =
          {} as Params$Resource$Organizations$Locations$Auditreports$Generate;
        options = {};
      }

      if (typeof optionsOrCallback === 'function') {
        callback = optionsOrCallback;
        options = {};
      }

      const rootUrl = options.rootUrl || 'https://auditmanager.googleapis.com/';
      const parameters = {
        options: Object.assign(
          {
            url: (rootUrl + '/v1/{+scope}/auditReports:generate').replace(
              /([^:]\/)\/+/g,
              '$1'
            ),
            method: 'POST',
            apiVersion: '',
          },
          options
        ),
        params,
        requiredParams: ['scope'],
        pathParams: ['scope'],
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
     * Gets the full metadata and findings for an audit report.
     * @example
     * ```js
     * // Before running the sample:
     * // - Enable the API at:
     * //   https://console.developers.google.com/apis/api/auditmanager.googleapis.com
     * // - Login into gcloud by running:
     * //   ```sh
     * //   $ gcloud auth application-default login
     * //   ```
     * // - Install the npm module by running:
     * //   ```sh
     * //   $ npm install googleapis
     * //   ```
     *
     * const {google} = require('googleapis');
     * const auditmanager = google.auditmanager('v1');
     *
     * async function main() {
     *   const auth = new google.auth.GoogleAuth({
     *     // Scopes can be specified either as an array or as a single, space-delimited string.
     *     scopes: [
     *       'https://www.googleapis.com/auth/cloud-auditmanager',
     *       'https://www.googleapis.com/auth/cloud-platform',
     *     ],
     *   });
     *
     *   // Acquire an auth client, and bind it to all future calls
     *   const authClient = await auth.getClient();
     *   google.options({auth: authClient});
     *
     *   // Do the magic
     *   const res = await auditmanager.organizations.locations.auditReports.get({
     *     // Required. Name of the audit report, in one of the following formats: * `projects/{project\}/locations/{location\}/auditReports/{audit_report\}` * `folders/{folder\}/locations/{location\}/auditReports/{audit_report\}` * `organizations/{organization\}/locations/{location\}/auditReports/{audit_report\}`
     *     name: 'organizations/my-organization/locations/my-location/auditReports/my-auditReport',
     *   });
     *   console.log(res.data);
     *
     *   // Example response
     *   // {
     *   //   "cloudControlParameterStates": {},
     *   //   "complianceFramework": "my_complianceFramework",
     *   //   "complianceStandard": "my_complianceStandard",
     *   //   "controlDetails": [],
     *   //   "createTime": "my_createTime",
     *   //   "destinationDetails": {},
     *   //   "name": "my_name",
     *   //   "operationId": "my_operationId",
     *   //   "reportExportFormats": [],
     *   //   "reportGenerationState": "my_reportGenerationState",
     *   //   "reportSummary": {},
     *   //   "scope": "my_scope",
     *   //   "scopeId": "my_scopeId"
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
      params: Params$Resource$Organizations$Locations$Auditreports$Get,
      options: StreamMethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Readable>>;
    get(
      params?: Params$Resource$Organizations$Locations$Auditreports$Get,
      options?: MethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Schema$AuditReport>>;
    get(
      params: Params$Resource$Organizations$Locations$Auditreports$Get,
      options: StreamMethodOptions | BodyResponseCallback<Readable>,
      callback: BodyResponseCallback<Readable>
    ): void;
    get(
      params: Params$Resource$Organizations$Locations$Auditreports$Get,
      options: MethodOptions | BodyResponseCallback<Schema$AuditReport>,
      callback: BodyResponseCallback<Schema$AuditReport>
    ): void;
    get(
      params: Params$Resource$Organizations$Locations$Auditreports$Get,
      callback: BodyResponseCallback<Schema$AuditReport>
    ): void;
    get(callback: BodyResponseCallback<Schema$AuditReport>): void;
    get(
      paramsOrCallback?:
        | Params$Resource$Organizations$Locations$Auditreports$Get
        | BodyResponseCallback<Schema$AuditReport>
        | BodyResponseCallback<Readable>,
      optionsOrCallback?:
        | MethodOptions
        | StreamMethodOptions
        | BodyResponseCallback<Schema$AuditReport>
        | BodyResponseCallback<Readable>,
      callback?:
        | BodyResponseCallback<Schema$AuditReport>
        | BodyResponseCallback<Readable>
    ):
      | void
      | Promise<GaxiosResponseWithHTTP2<Schema$AuditReport>>
      | Promise<GaxiosResponseWithHTTP2<Readable>> {
      let params = (paramsOrCallback ||
        {}) as Params$Resource$Organizations$Locations$Auditreports$Get;
      let options = (optionsOrCallback || {}) as MethodOptions;

      if (typeof paramsOrCallback === 'function') {
        callback = paramsOrCallback;
        params = {} as Params$Resource$Organizations$Locations$Auditreports$Get;
        options = {};
      }

      if (typeof optionsOrCallback === 'function') {
        callback = optionsOrCallback;
        options = {};
      }

      const rootUrl = options.rootUrl || 'https://auditmanager.googleapis.com/';
      const parameters = {
        options: Object.assign(
          {
            url: (rootUrl + '/v1/{+name}').replace(/([^:]\/)\/+/g, '$1'),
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
        createAPIRequest<Schema$AuditReport>(
          parameters,
          callback as BodyResponseCallback<unknown>
        );
      } else {
        return createAPIRequest<Schema$AuditReport>(parameters);
      }
    }

    /**
     * Lists the audit reports for the organization, folder, or project that you specify as the parent scope.
     * @example
     * ```js
     * // Before running the sample:
     * // - Enable the API at:
     * //   https://console.developers.google.com/apis/api/auditmanager.googleapis.com
     * // - Login into gcloud by running:
     * //   ```sh
     * //   $ gcloud auth application-default login
     * //   ```
     * // - Install the npm module by running:
     * //   ```sh
     * //   $ npm install googleapis
     * //   ```
     *
     * const {google} = require('googleapis');
     * const auditmanager = google.auditmanager('v1');
     *
     * async function main() {
     *   const auth = new google.auth.GoogleAuth({
     *     // Scopes can be specified either as an array or as a single, space-delimited string.
     *     scopes: [
     *       'https://www.googleapis.com/auth/cloud-auditmanager',
     *       'https://www.googleapis.com/auth/cloud-platform',
     *     ],
     *   });
     *
     *   // Acquire an auth client, and bind it to all future calls
     *   const authClient = await auth.getClient();
     *   google.options({auth: authClient});
     *
     *   // Do the magic
     *   const res = await auditmanager.organizations.locations.auditReports.list({
     *     // Optional. Maximum number of items to return in a single page. The service might return fewer items than this value. If unspecified, the service picks an appropriate default. The maximum value is 100; values above 100 are reduced to 100.
     *     pageSize: 'placeholder-value',
     *     // Optional. A page token, received from a previous call, to retrieve the next page of results.
     *     pageToken: 'placeholder-value',
     *     // Required. Parent organization, folder, or project to list reports for, in one of the following formats: * `projects/{project\}/locations/{location\}` * `folders/{folder\}/locations/{location\}` * `organizations/{organization\}/locations/{location\}`
     *     parent: 'organizations/my-organization/locations/my-location',
     *   });
     *   console.log(res.data);
     *
     *   // Example response
     *   // {
     *   //   "auditReports": [],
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
      params: Params$Resource$Organizations$Locations$Auditreports$List,
      options: StreamMethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Readable>>;
    list(
      params?: Params$Resource$Organizations$Locations$Auditreports$List,
      options?: MethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Schema$ListAuditReportsResponse>>;
    list(
      params: Params$Resource$Organizations$Locations$Auditreports$List,
      options: StreamMethodOptions | BodyResponseCallback<Readable>,
      callback: BodyResponseCallback<Readable>
    ): void;
    list(
      params: Params$Resource$Organizations$Locations$Auditreports$List,
      options:
        MethodOptions | BodyResponseCallback<Schema$ListAuditReportsResponse>,
      callback: BodyResponseCallback<Schema$ListAuditReportsResponse>
    ): void;
    list(
      params: Params$Resource$Organizations$Locations$Auditreports$List,
      callback: BodyResponseCallback<Schema$ListAuditReportsResponse>
    ): void;
    list(callback: BodyResponseCallback<Schema$ListAuditReportsResponse>): void;
    list(
      paramsOrCallback?:
        | Params$Resource$Organizations$Locations$Auditreports$List
        | BodyResponseCallback<Schema$ListAuditReportsResponse>
        | BodyResponseCallback<Readable>,
      optionsOrCallback?:
        | MethodOptions
        | StreamMethodOptions
        | BodyResponseCallback<Schema$ListAuditReportsResponse>
        | BodyResponseCallback<Readable>,
      callback?:
        | BodyResponseCallback<Schema$ListAuditReportsResponse>
        | BodyResponseCallback<Readable>
    ):
      | void
      | Promise<GaxiosResponseWithHTTP2<Schema$ListAuditReportsResponse>>
      | Promise<GaxiosResponseWithHTTP2<Readable>> {
      let params = (paramsOrCallback ||
        {}) as Params$Resource$Organizations$Locations$Auditreports$List;
      let options = (optionsOrCallback || {}) as MethodOptions;

      if (typeof paramsOrCallback === 'function') {
        callback = paramsOrCallback;
        params =
          {} as Params$Resource$Organizations$Locations$Auditreports$List;
        options = {};
      }

      if (typeof optionsOrCallback === 'function') {
        callback = optionsOrCallback;
        options = {};
      }

      const rootUrl = options.rootUrl || 'https://auditmanager.googleapis.com/';
      const parameters = {
        options: Object.assign(
          {
            url: (rootUrl + '/v1/{+parent}/auditReports').replace(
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
        createAPIRequest<Schema$ListAuditReportsResponse>(
          parameters,
          callback as BodyResponseCallback<unknown>
        );
      } else {
        return createAPIRequest<Schema$ListAuditReportsResponse>(parameters);
      }
    }
  }

  export interface Params$Resource$Organizations$Locations$Auditreports$Generate extends StandardParameters {
    /**
     * Required. Organization, folder, or project that the audit applies to, in one of the following formats: * `projects/{project\}/locations/{location\}` * `folders/{folder\}/locations/{location\}` * `organizations/{organization\}/locations/{location\}`
     */
    scope?: string;

    /**
     * Request body metadata
     */
    requestBody?: Schema$GenerateAuditReportRequest;
  }
  export interface Params$Resource$Organizations$Locations$Auditreports$Get extends StandardParameters {
    /**
     * Required. Name of the audit report, in one of the following formats: * `projects/{project\}/locations/{location\}/auditReports/{audit_report\}` * `folders/{folder\}/locations/{location\}/auditReports/{audit_report\}` * `organizations/{organization\}/locations/{location\}/auditReports/{audit_report\}`
     */
    name?: string;
  }
  export interface Params$Resource$Organizations$Locations$Auditreports$List extends StandardParameters {
    /**
     * Optional. Maximum number of items to return in a single page. The service might return fewer items than this value. If unspecified, the service picks an appropriate default. The maximum value is 100; values above 100 are reduced to 100.
     */
    pageSize?: number;
    /**
     * Optional. A page token, received from a previous call, to retrieve the next page of results.
     */
    pageToken?: string;
    /**
     * Required. Parent organization, folder, or project to list reports for, in one of the following formats: * `projects/{project\}/locations/{location\}` * `folders/{folder\}/locations/{location\}` * `organizations/{organization\}/locations/{location\}`
     */
    parent?: string;
  }

  export class Resource$Organizations$Locations$Auditschedules {
    context: APIRequestContext;
    constructor(context: APIRequestContext) {
      this.context = context;
    }

    /**
     * Creates a new audit schedule in a given location for an organization, folder, or project.
     * @example
     * ```js
     * // Before running the sample:
     * // - Enable the API at:
     * //   https://console.developers.google.com/apis/api/auditmanager.googleapis.com
     * // - Login into gcloud by running:
     * //   ```sh
     * //   $ gcloud auth application-default login
     * //   ```
     * // - Install the npm module by running:
     * //   ```sh
     * //   $ npm install googleapis
     * //   ```
     *
     * const {google} = require('googleapis');
     * const auditmanager = google.auditmanager('v1');
     *
     * async function main() {
     *   const auth = new google.auth.GoogleAuth({
     *     // Scopes can be specified either as an array or as a single, space-delimited string.
     *     scopes: [
     *       'https://www.googleapis.com/auth/cloud-auditmanager',
     *       'https://www.googleapis.com/auth/cloud-platform',
     *     ],
     *   });
     *
     *   // Acquire an auth client, and bind it to all future calls
     *   const authClient = await auth.getClient();
     *   google.options({auth: authClient});
     *
     *   // Do the magic
     *   const res = await auditmanager.organizations.locations.auditSchedules.create({
     *     // Required. ID to use for the audit schedule, which becomes the final component of the audit schedule's resource name.
     *     auditScheduleId: 'placeholder-value',
     *     // Required. Project, folder, or organization that this audit schedule is for, in one of the following formats: * `projects/{project\}/locations/{location\}` * `folders/{folder\}/locations/{location\}` * `organizations/{organization\}/locations/{location\}`
     *     parent: 'organizations/my-organization/locations/my-location',
     *     // Optional. If `true`, only validates the request and does not create the audit schedule. This executes standard request validation (such as schema, framework existence, scope, and IAM checks) and skips the apply phase. Use this field for the following purposes: * **Infrastructure as Code (IaC)**: Allow tools like Terraform to run dry-run mutations (e.g., `terraform plan`) without creating real resources or incurring costs. * **User Interface Validation**: Enable real-time form and permission validation in custom UIs before submitting requests. * **CI/CD & Automation**: Test your scripts, permissions, and parameters safely without consuming resource quotas.
     *     validateOnly: 'placeholder-value',
     *
     *     // Request body metadata
     *     requestBody: {
     *       // request body parameters
     *       // {
     *       //   "complianceFramework": "my_complianceFramework",
     *       //   "createTime": "my_createTime",
     *       //   "displayName": "my_displayName",
     *       //   "errorMessage": "my_errorMessage",
     *       //   "gcsUri": "my_gcsUri",
     *       //   "lastTriggerTime": "my_lastTriggerTime",
     *       //   "name": "my_name",
     *       //   "nextRunTime": "my_nextRunTime",
     *       //   "parameterOverrides": {},
     *       //   "reportExportFormats": [],
     *       //   "reportFormat": "my_reportFormat",
     *       //   "scheduleConfig": {},
     *       //   "state": "my_state",
     *       //   "updateTime": "my_updateTime"
     *       // }
     *     },
     *   });
     *   console.log(res.data);
     *
     *   // Example response
     *   // {
     *   //   "complianceFramework": "my_complianceFramework",
     *   //   "createTime": "my_createTime",
     *   //   "displayName": "my_displayName",
     *   //   "errorMessage": "my_errorMessage",
     *   //   "gcsUri": "my_gcsUri",
     *   //   "lastTriggerTime": "my_lastTriggerTime",
     *   //   "name": "my_name",
     *   //   "nextRunTime": "my_nextRunTime",
     *   //   "parameterOverrides": {},
     *   //   "reportExportFormats": [],
     *   //   "reportFormat": "my_reportFormat",
     *   //   "scheduleConfig": {},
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
    create(
      params: Params$Resource$Organizations$Locations$Auditschedules$Create,
      options: StreamMethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Readable>>;
    create(
      params?: Params$Resource$Organizations$Locations$Auditschedules$Create,
      options?: MethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Schema$AuditSchedule>>;
    create(
      params: Params$Resource$Organizations$Locations$Auditschedules$Create,
      options: StreamMethodOptions | BodyResponseCallback<Readable>,
      callback: BodyResponseCallback<Readable>
    ): void;
    create(
      params: Params$Resource$Organizations$Locations$Auditschedules$Create,
      options: MethodOptions | BodyResponseCallback<Schema$AuditSchedule>,
      callback: BodyResponseCallback<Schema$AuditSchedule>
    ): void;
    create(
      params: Params$Resource$Organizations$Locations$Auditschedules$Create,
      callback: BodyResponseCallback<Schema$AuditSchedule>
    ): void;
    create(callback: BodyResponseCallback<Schema$AuditSchedule>): void;
    create(
      paramsOrCallback?:
        | Params$Resource$Organizations$Locations$Auditschedules$Create
        | BodyResponseCallback<Schema$AuditSchedule>
        | BodyResponseCallback<Readable>,
      optionsOrCallback?:
        | MethodOptions
        | StreamMethodOptions
        | BodyResponseCallback<Schema$AuditSchedule>
        | BodyResponseCallback<Readable>,
      callback?:
        | BodyResponseCallback<Schema$AuditSchedule>
        | BodyResponseCallback<Readable>
    ):
      | void
      | Promise<GaxiosResponseWithHTTP2<Schema$AuditSchedule>>
      | Promise<GaxiosResponseWithHTTP2<Readable>> {
      let params = (paramsOrCallback ||
        {}) as Params$Resource$Organizations$Locations$Auditschedules$Create;
      let options = (optionsOrCallback || {}) as MethodOptions;

      if (typeof paramsOrCallback === 'function') {
        callback = paramsOrCallback;
        params =
          {} as Params$Resource$Organizations$Locations$Auditschedules$Create;
        options = {};
      }

      if (typeof optionsOrCallback === 'function') {
        callback = optionsOrCallback;
        options = {};
      }

      const rootUrl = options.rootUrl || 'https://auditmanager.googleapis.com/';
      const parameters = {
        options: Object.assign(
          {
            url: (rootUrl + '/v1/{+parent}/auditSchedules').replace(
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
        createAPIRequest<Schema$AuditSchedule>(
          parameters,
          callback as BodyResponseCallback<unknown>
        );
      } else {
        return createAPIRequest<Schema$AuditSchedule>(parameters);
      }
    }

    /**
     * Gets details of a single audit schedule.
     * @example
     * ```js
     * // Before running the sample:
     * // - Enable the API at:
     * //   https://console.developers.google.com/apis/api/auditmanager.googleapis.com
     * // - Login into gcloud by running:
     * //   ```sh
     * //   $ gcloud auth application-default login
     * //   ```
     * // - Install the npm module by running:
     * //   ```sh
     * //   $ npm install googleapis
     * //   ```
     *
     * const {google} = require('googleapis');
     * const auditmanager = google.auditmanager('v1');
     *
     * async function main() {
     *   const auth = new google.auth.GoogleAuth({
     *     // Scopes can be specified either as an array or as a single, space-delimited string.
     *     scopes: [
     *       'https://www.googleapis.com/auth/cloud-auditmanager',
     *       'https://www.googleapis.com/auth/cloud-platform',
     *     ],
     *   });
     *
     *   // Acquire an auth client, and bind it to all future calls
     *   const authClient = await auth.getClient();
     *   google.options({auth: authClient});
     *
     *   // Do the magic
     *   const res = await auditmanager.organizations.locations.auditSchedules.get({
     *     // Required. Name of the audit schedule to retrieve, in one of the following formats: * `projects/{project\}/locations/{location\}/auditSchedules/{audit_schedule\}` * `folders/{folder\}/locations/{location\}/auditSchedules/{audit_schedule\}` * `organizations/{organization\}/locations/{location\}/auditSchedules/{audit_schedule\}`
     *     name: 'organizations/my-organization/locations/my-location/auditSchedules/my-auditSchedule',
     *   });
     *   console.log(res.data);
     *
     *   // Example response
     *   // {
     *   //   "complianceFramework": "my_complianceFramework",
     *   //   "createTime": "my_createTime",
     *   //   "displayName": "my_displayName",
     *   //   "errorMessage": "my_errorMessage",
     *   //   "gcsUri": "my_gcsUri",
     *   //   "lastTriggerTime": "my_lastTriggerTime",
     *   //   "name": "my_name",
     *   //   "nextRunTime": "my_nextRunTime",
     *   //   "parameterOverrides": {},
     *   //   "reportExportFormats": [],
     *   //   "reportFormat": "my_reportFormat",
     *   //   "scheduleConfig": {},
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
      params: Params$Resource$Organizations$Locations$Auditschedules$Get,
      options: StreamMethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Readable>>;
    get(
      params?: Params$Resource$Organizations$Locations$Auditschedules$Get,
      options?: MethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Schema$AuditSchedule>>;
    get(
      params: Params$Resource$Organizations$Locations$Auditschedules$Get,
      options: StreamMethodOptions | BodyResponseCallback<Readable>,
      callback: BodyResponseCallback<Readable>
    ): void;
    get(
      params: Params$Resource$Organizations$Locations$Auditschedules$Get,
      options: MethodOptions | BodyResponseCallback<Schema$AuditSchedule>,
      callback: BodyResponseCallback<Schema$AuditSchedule>
    ): void;
    get(
      params: Params$Resource$Organizations$Locations$Auditschedules$Get,
      callback: BodyResponseCallback<Schema$AuditSchedule>
    ): void;
    get(callback: BodyResponseCallback<Schema$AuditSchedule>): void;
    get(
      paramsOrCallback?:
        | Params$Resource$Organizations$Locations$Auditschedules$Get
        | BodyResponseCallback<Schema$AuditSchedule>
        | BodyResponseCallback<Readable>,
      optionsOrCallback?:
        | MethodOptions
        | StreamMethodOptions
        | BodyResponseCallback<Schema$AuditSchedule>
        | BodyResponseCallback<Readable>,
      callback?:
        | BodyResponseCallback<Schema$AuditSchedule>
        | BodyResponseCallback<Readable>
    ):
      | void
      | Promise<GaxiosResponseWithHTTP2<Schema$AuditSchedule>>
      | Promise<GaxiosResponseWithHTTP2<Readable>> {
      let params = (paramsOrCallback ||
        {}) as Params$Resource$Organizations$Locations$Auditschedules$Get;
      let options = (optionsOrCallback || {}) as MethodOptions;

      if (typeof paramsOrCallback === 'function') {
        callback = paramsOrCallback;
        params =
          {} as Params$Resource$Organizations$Locations$Auditschedules$Get;
        options = {};
      }

      if (typeof optionsOrCallback === 'function') {
        callback = optionsOrCallback;
        options = {};
      }

      const rootUrl = options.rootUrl || 'https://auditmanager.googleapis.com/';
      const parameters = {
        options: Object.assign(
          {
            url: (rootUrl + '/v1/{+name}').replace(/([^:]\/)\/+/g, '$1'),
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
        createAPIRequest<Schema$AuditSchedule>(
          parameters,
          callback as BodyResponseCallback<unknown>
        );
      } else {
        return createAPIRequest<Schema$AuditSchedule>(parameters);
      }
    }

    /**
     * Lists audit schedules in a given location for an organization, folder, or project.
     * @example
     * ```js
     * // Before running the sample:
     * // - Enable the API at:
     * //   https://console.developers.google.com/apis/api/auditmanager.googleapis.com
     * // - Login into gcloud by running:
     * //   ```sh
     * //   $ gcloud auth application-default login
     * //   ```
     * // - Install the npm module by running:
     * //   ```sh
     * //   $ npm install googleapis
     * //   ```
     *
     * const {google} = require('googleapis');
     * const auditmanager = google.auditmanager('v1');
     *
     * async function main() {
     *   const auth = new google.auth.GoogleAuth({
     *     // Scopes can be specified either as an array or as a single, space-delimited string.
     *     scopes: [
     *       'https://www.googleapis.com/auth/cloud-auditmanager',
     *       'https://www.googleapis.com/auth/cloud-platform',
     *     ],
     *   });
     *
     *   // Acquire an auth client, and bind it to all future calls
     *   const authClient = await auth.getClient();
     *   google.options({auth: authClient});
     *
     *   // Do the magic
     *   const res = await auditmanager.organizations.locations.auditSchedules.list({
     *     // Optional. Maximum number of items to return in a single page. The service might return fewer items than this value. If unspecified, the service picks an appropriate default. The maximum value is 100; values above 100 are reduced to 100.
     *     pageSize: 'placeholder-value',
     *     // Optional. A page token, received from a previous call, to retrieve the next page of results.
     *     pageToken: 'placeholder-value',
     *     // Required. Parent for the audit schedule, in one of the following formats: * `projects/{project\}/locations/{location\}` * `folders/{folder\}/locations/{location\}` * `organizations/{organization\}/locations/{location\}`
     *     parent: 'organizations/my-organization/locations/my-location',
     *   });
     *   console.log(res.data);
     *
     *   // Example response
     *   // {
     *   //   "auditSchedules": [],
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
      params: Params$Resource$Organizations$Locations$Auditschedules$List,
      options: StreamMethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Readable>>;
    list(
      params?: Params$Resource$Organizations$Locations$Auditschedules$List,
      options?: MethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Schema$ListAuditSchedulesResponse>>;
    list(
      params: Params$Resource$Organizations$Locations$Auditschedules$List,
      options: StreamMethodOptions | BodyResponseCallback<Readable>,
      callback: BodyResponseCallback<Readable>
    ): void;
    list(
      params: Params$Resource$Organizations$Locations$Auditschedules$List,
      options:
        MethodOptions | BodyResponseCallback<Schema$ListAuditSchedulesResponse>,
      callback: BodyResponseCallback<Schema$ListAuditSchedulesResponse>
    ): void;
    list(
      params: Params$Resource$Organizations$Locations$Auditschedules$List,
      callback: BodyResponseCallback<Schema$ListAuditSchedulesResponse>
    ): void;
    list(
      callback: BodyResponseCallback<Schema$ListAuditSchedulesResponse>
    ): void;
    list(
      paramsOrCallback?:
        | Params$Resource$Organizations$Locations$Auditschedules$List
        | BodyResponseCallback<Schema$ListAuditSchedulesResponse>
        | BodyResponseCallback<Readable>,
      optionsOrCallback?:
        | MethodOptions
        | StreamMethodOptions
        | BodyResponseCallback<Schema$ListAuditSchedulesResponse>
        | BodyResponseCallback<Readable>,
      callback?:
        | BodyResponseCallback<Schema$ListAuditSchedulesResponse>
        | BodyResponseCallback<Readable>
    ):
      | void
      | Promise<GaxiosResponseWithHTTP2<Schema$ListAuditSchedulesResponse>>
      | Promise<GaxiosResponseWithHTTP2<Readable>> {
      let params = (paramsOrCallback ||
        {}) as Params$Resource$Organizations$Locations$Auditschedules$List;
      let options = (optionsOrCallback || {}) as MethodOptions;

      if (typeof paramsOrCallback === 'function') {
        callback = paramsOrCallback;
        params =
          {} as Params$Resource$Organizations$Locations$Auditschedules$List;
        options = {};
      }

      if (typeof optionsOrCallback === 'function') {
        callback = optionsOrCallback;
        options = {};
      }

      const rootUrl = options.rootUrl || 'https://auditmanager.googleapis.com/';
      const parameters = {
        options: Object.assign(
          {
            url: (rootUrl + '/v1/{+parent}/auditSchedules').replace(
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
        createAPIRequest<Schema$ListAuditSchedulesResponse>(
          parameters,
          callback as BodyResponseCallback<unknown>
        );
      } else {
        return createAPIRequest<Schema$ListAuditSchedulesResponse>(parameters);
      }
    }

    /**
     * Updates an existing audit schedule.
     * @example
     * ```js
     * // Before running the sample:
     * // - Enable the API at:
     * //   https://console.developers.google.com/apis/api/auditmanager.googleapis.com
     * // - Login into gcloud by running:
     * //   ```sh
     * //   $ gcloud auth application-default login
     * //   ```
     * // - Install the npm module by running:
     * //   ```sh
     * //   $ npm install googleapis
     * //   ```
     *
     * const {google} = require('googleapis');
     * const auditmanager = google.auditmanager('v1');
     *
     * async function main() {
     *   const auth = new google.auth.GoogleAuth({
     *     // Scopes can be specified either as an array or as a single, space-delimited string.
     *     scopes: [
     *       'https://www.googleapis.com/auth/cloud-auditmanager',
     *       'https://www.googleapis.com/auth/cloud-platform',
     *     ],
     *   });
     *
     *   // Acquire an auth client, and bind it to all future calls
     *   const authClient = await auth.getClient();
     *   google.options({auth: authClient});
     *
     *   // Do the magic
     *   const res = await auditmanager.organizations.locations.auditSchedules.patch({
     *     // Identifier. Unique identifier for the audit schedule. Format: projects/{project\}/locations/{location\}/auditSchedules/{audit_schedule\} folders/{folder\}/locations/{location\}/auditSchedules/{audit_schedule\} organizations/{organization\}/locations/{location\}/auditSchedules/{audit_schedule\}
     *     name: 'organizations/my-organization/locations/my-location/auditSchedules/my-auditSchedule',
     *     // Optional. List of fields to update.
     *     updateMask: 'placeholder-value',
     *     // Optional. If `true`, only validates the request and does not update the audit schedule. This executes standard request validation (such as schema, framework existence, scope, and IAM checks) and skips the apply phase. Use this field for the following purposes: * **Infrastructure as Code (IaC)**: Allow tools like Terraform to run dry-run mutations (e.g., `terraform plan`) without creating real resources or incurring costs. * **User Interface Validation**: Enable real-time form and permission validation in custom UIs before submitting requests. * **CI/CD & Automation**: Test your scripts, permissions, and parameters safely without consuming resource quotas.
     *     validateOnly: 'placeholder-value',
     *
     *     // Request body metadata
     *     requestBody: {
     *       // request body parameters
     *       // {
     *       //   "complianceFramework": "my_complianceFramework",
     *       //   "createTime": "my_createTime",
     *       //   "displayName": "my_displayName",
     *       //   "errorMessage": "my_errorMessage",
     *       //   "gcsUri": "my_gcsUri",
     *       //   "lastTriggerTime": "my_lastTriggerTime",
     *       //   "name": "my_name",
     *       //   "nextRunTime": "my_nextRunTime",
     *       //   "parameterOverrides": {},
     *       //   "reportExportFormats": [],
     *       //   "reportFormat": "my_reportFormat",
     *       //   "scheduleConfig": {},
     *       //   "state": "my_state",
     *       //   "updateTime": "my_updateTime"
     *       // }
     *     },
     *   });
     *   console.log(res.data);
     *
     *   // Example response
     *   // {
     *   //   "complianceFramework": "my_complianceFramework",
     *   //   "createTime": "my_createTime",
     *   //   "displayName": "my_displayName",
     *   //   "errorMessage": "my_errorMessage",
     *   //   "gcsUri": "my_gcsUri",
     *   //   "lastTriggerTime": "my_lastTriggerTime",
     *   //   "name": "my_name",
     *   //   "nextRunTime": "my_nextRunTime",
     *   //   "parameterOverrides": {},
     *   //   "reportExportFormats": [],
     *   //   "reportFormat": "my_reportFormat",
     *   //   "scheduleConfig": {},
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
    patch(
      params: Params$Resource$Organizations$Locations$Auditschedules$Patch,
      options: StreamMethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Readable>>;
    patch(
      params?: Params$Resource$Organizations$Locations$Auditschedules$Patch,
      options?: MethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Schema$AuditSchedule>>;
    patch(
      params: Params$Resource$Organizations$Locations$Auditschedules$Patch,
      options: StreamMethodOptions | BodyResponseCallback<Readable>,
      callback: BodyResponseCallback<Readable>
    ): void;
    patch(
      params: Params$Resource$Organizations$Locations$Auditschedules$Patch,
      options: MethodOptions | BodyResponseCallback<Schema$AuditSchedule>,
      callback: BodyResponseCallback<Schema$AuditSchedule>
    ): void;
    patch(
      params: Params$Resource$Organizations$Locations$Auditschedules$Patch,
      callback: BodyResponseCallback<Schema$AuditSchedule>
    ): void;
    patch(callback: BodyResponseCallback<Schema$AuditSchedule>): void;
    patch(
      paramsOrCallback?:
        | Params$Resource$Organizations$Locations$Auditschedules$Patch
        | BodyResponseCallback<Schema$AuditSchedule>
        | BodyResponseCallback<Readable>,
      optionsOrCallback?:
        | MethodOptions
        | StreamMethodOptions
        | BodyResponseCallback<Schema$AuditSchedule>
        | BodyResponseCallback<Readable>,
      callback?:
        | BodyResponseCallback<Schema$AuditSchedule>
        | BodyResponseCallback<Readable>
    ):
      | void
      | Promise<GaxiosResponseWithHTTP2<Schema$AuditSchedule>>
      | Promise<GaxiosResponseWithHTTP2<Readable>> {
      let params = (paramsOrCallback ||
        {}) as Params$Resource$Organizations$Locations$Auditschedules$Patch;
      let options = (optionsOrCallback || {}) as MethodOptions;

      if (typeof paramsOrCallback === 'function') {
        callback = paramsOrCallback;
        params =
          {} as Params$Resource$Organizations$Locations$Auditschedules$Patch;
        options = {};
      }

      if (typeof optionsOrCallback === 'function') {
        callback = optionsOrCallback;
        options = {};
      }

      const rootUrl = options.rootUrl || 'https://auditmanager.googleapis.com/';
      const parameters = {
        options: Object.assign(
          {
            url: (rootUrl + '/v1/{+name}').replace(/([^:]\/)\/+/g, '$1'),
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
        createAPIRequest<Schema$AuditSchedule>(
          parameters,
          callback as BodyResponseCallback<unknown>
        );
      } else {
        return createAPIRequest<Schema$AuditSchedule>(parameters);
      }
    }
  }

  export interface Params$Resource$Organizations$Locations$Auditschedules$Create extends StandardParameters {
    /**
     * Required. ID to use for the audit schedule, which becomes the final component of the audit schedule's resource name.
     */
    auditScheduleId?: string;
    /**
     * Required. Project, folder, or organization that this audit schedule is for, in one of the following formats: * `projects/{project\}/locations/{location\}` * `folders/{folder\}/locations/{location\}` * `organizations/{organization\}/locations/{location\}`
     */
    parent?: string;
    /**
     * Optional. If `true`, only validates the request and does not create the audit schedule. This executes standard request validation (such as schema, framework existence, scope, and IAM checks) and skips the apply phase. Use this field for the following purposes: * **Infrastructure as Code (IaC)**: Allow tools like Terraform to run dry-run mutations (e.g., `terraform plan`) without creating real resources or incurring costs. * **User Interface Validation**: Enable real-time form and permission validation in custom UIs before submitting requests. * **CI/CD & Automation**: Test your scripts, permissions, and parameters safely without consuming resource quotas.
     */
    validateOnly?: boolean;

    /**
     * Request body metadata
     */
    requestBody?: Schema$AuditSchedule;
  }
  export interface Params$Resource$Organizations$Locations$Auditschedules$Get extends StandardParameters {
    /**
     * Required. Name of the audit schedule to retrieve, in one of the following formats: * `projects/{project\}/locations/{location\}/auditSchedules/{audit_schedule\}` * `folders/{folder\}/locations/{location\}/auditSchedules/{audit_schedule\}` * `organizations/{organization\}/locations/{location\}/auditSchedules/{audit_schedule\}`
     */
    name?: string;
  }
  export interface Params$Resource$Organizations$Locations$Auditschedules$List extends StandardParameters {
    /**
     * Optional. Maximum number of items to return in a single page. The service might return fewer items than this value. If unspecified, the service picks an appropriate default. The maximum value is 100; values above 100 are reduced to 100.
     */
    pageSize?: number;
    /**
     * Optional. A page token, received from a previous call, to retrieve the next page of results.
     */
    pageToken?: string;
    /**
     * Required. Parent for the audit schedule, in one of the following formats: * `projects/{project\}/locations/{location\}` * `folders/{folder\}/locations/{location\}` * `organizations/{organization\}/locations/{location\}`
     */
    parent?: string;
  }
  export interface Params$Resource$Organizations$Locations$Auditschedules$Patch extends StandardParameters {
    /**
     * Identifier. Unique identifier for the audit schedule. Format: projects/{project\}/locations/{location\}/auditSchedules/{audit_schedule\} folders/{folder\}/locations/{location\}/auditSchedules/{audit_schedule\} organizations/{organization\}/locations/{location\}/auditSchedules/{audit_schedule\}
     */
    name?: string;
    /**
     * Optional. List of fields to update.
     */
    updateMask?: string;
    /**
     * Optional. If `true`, only validates the request and does not update the audit schedule. This executes standard request validation (such as schema, framework existence, scope, and IAM checks) and skips the apply phase. Use this field for the following purposes: * **Infrastructure as Code (IaC)**: Allow tools like Terraform to run dry-run mutations (e.g., `terraform plan`) without creating real resources or incurring costs. * **User Interface Validation**: Enable real-time form and permission validation in custom UIs before submitting requests. * **CI/CD & Automation**: Test your scripts, permissions, and parameters safely without consuming resource quotas.
     */
    validateOnly?: boolean;

    /**
     * Request body metadata
     */
    requestBody?: Schema$AuditSchedule;
  }

  export class Resource$Organizations$Locations$Auditscopereports {
    context: APIRequestContext;
    constructor(context: APIRequestContext) {
      this.context = context;
    }

    /**
     * Generates an audit scope report for the given standard. The report includes the following: * The technical attributes and constraints that Audit Manager uses to verify your compliance with a framework. * A list of Google Cloud services and resources that are within the scope of the framework.
     * @example
     * ```js
     * // Before running the sample:
     * // - Enable the API at:
     * //   https://console.developers.google.com/apis/api/auditmanager.googleapis.com
     * // - Login into gcloud by running:
     * //   ```sh
     * //   $ gcloud auth application-default login
     * //   ```
     * // - Install the npm module by running:
     * //   ```sh
     * //   $ npm install googleapis
     * //   ```
     *
     * const {google} = require('googleapis');
     * const auditmanager = google.auditmanager('v1');
     *
     * async function main() {
     *   const auth = new google.auth.GoogleAuth({
     *     // Scopes can be specified either as an array or as a single, space-delimited string.
     *     scopes: [
     *       'https://www.googleapis.com/auth/cloud-auditmanager',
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
     *     await auditmanager.organizations.locations.auditScopeReports.generate({
     *       // Required. Project or folder that the audit scope report is generated for, in one of the following formats: * `projects/{project\}/locations/{location\}` * `folders/{folder\}/locations/{location\}` * `organizations/{organization\}/locations/{location\}`
     *       scope: 'organizations/my-organization/locations/my-location',
     *
     *       // Request body metadata
     *       requestBody: {
     *         // request body parameters
     *         // {
     *         //   "complianceFramework": "my_complianceFramework",
     *         //   "complianceStandard": "my_complianceStandard",
     *         //   "parameterOverrides": {},
     *         //   "reportFormat": "my_reportFormat",
     *         //   "validateOnly": false
     *         // }
     *       },
     *     });
     *   console.log(res.data);
     *
     *   // Example response
     *   // {
     *   //   "name": "my_name",
     *   //   "scopeReportContents": "my_scopeReportContents"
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
    generate(
      params: Params$Resource$Organizations$Locations$Auditscopereports$Generate,
      options: StreamMethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Readable>>;
    generate(
      params?: Params$Resource$Organizations$Locations$Auditscopereports$Generate,
      options?: MethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Schema$AuditScopeReport>>;
    generate(
      params: Params$Resource$Organizations$Locations$Auditscopereports$Generate,
      options: StreamMethodOptions | BodyResponseCallback<Readable>,
      callback: BodyResponseCallback<Readable>
    ): void;
    generate(
      params: Params$Resource$Organizations$Locations$Auditscopereports$Generate,
      options: MethodOptions | BodyResponseCallback<Schema$AuditScopeReport>,
      callback: BodyResponseCallback<Schema$AuditScopeReport>
    ): void;
    generate(
      params: Params$Resource$Organizations$Locations$Auditscopereports$Generate,
      callback: BodyResponseCallback<Schema$AuditScopeReport>
    ): void;
    generate(callback: BodyResponseCallback<Schema$AuditScopeReport>): void;
    generate(
      paramsOrCallback?:
        | Params$Resource$Organizations$Locations$Auditscopereports$Generate
        | BodyResponseCallback<Schema$AuditScopeReport>
        | BodyResponseCallback<Readable>,
      optionsOrCallback?:
        | MethodOptions
        | StreamMethodOptions
        | BodyResponseCallback<Schema$AuditScopeReport>
        | BodyResponseCallback<Readable>,
      callback?:
        | BodyResponseCallback<Schema$AuditScopeReport>
        | BodyResponseCallback<Readable>
    ):
      | void
      | Promise<GaxiosResponseWithHTTP2<Schema$AuditScopeReport>>
      | Promise<GaxiosResponseWithHTTP2<Readable>> {
      let params = (paramsOrCallback ||
        {}) as Params$Resource$Organizations$Locations$Auditscopereports$Generate;
      let options = (optionsOrCallback || {}) as MethodOptions;

      if (typeof paramsOrCallback === 'function') {
        callback = paramsOrCallback;
        params =
          {} as Params$Resource$Organizations$Locations$Auditscopereports$Generate;
        options = {};
      }

      if (typeof optionsOrCallback === 'function') {
        callback = optionsOrCallback;
        options = {};
      }

      const rootUrl = options.rootUrl || 'https://auditmanager.googleapis.com/';
      const parameters = {
        options: Object.assign(
          {
            url: (rootUrl + '/v1/{+scope}/auditScopeReports:generate').replace(
              /([^:]\/)\/+/g,
              '$1'
            ),
            method: 'POST',
            apiVersion: '',
          },
          options
        ),
        params,
        requiredParams: ['scope'],
        pathParams: ['scope'],
        context: this.context,
      };
      if (callback) {
        createAPIRequest<Schema$AuditScopeReport>(
          parameters,
          callback as BodyResponseCallback<unknown>
        );
      } else {
        return createAPIRequest<Schema$AuditScopeReport>(parameters);
      }
    }
  }

  export interface Params$Resource$Organizations$Locations$Auditscopereports$Generate extends StandardParameters {
    /**
     * Required. Project or folder that the audit scope report is generated for, in one of the following formats: * `projects/{project\}/locations/{location\}` * `folders/{folder\}/locations/{location\}` * `organizations/{organization\}/locations/{location\}`
     */
    scope?: string;

    /**
     * Request body metadata
     */
    requestBody?: Schema$GenerateAuditScopeReportRequest;
  }

  export class Resource$Organizations$Locations$Operationdetails {
    context: APIRequestContext;
    constructor(context: APIRequestContext) {
      this.context = context;
    }

    /**
     * Gets details about the long-running operation to generate audit reports.
     * @example
     * ```js
     * // Before running the sample:
     * // - Enable the API at:
     * //   https://console.developers.google.com/apis/api/auditmanager.googleapis.com
     * // - Login into gcloud by running:
     * //   ```sh
     * //   $ gcloud auth application-default login
     * //   ```
     * // - Install the npm module by running:
     * //   ```sh
     * //   $ npm install googleapis
     * //   ```
     *
     * const {google} = require('googleapis');
     * const auditmanager = google.auditmanager('v1');
     *
     * async function main() {
     *   const auth = new google.auth.GoogleAuth({
     *     // Scopes can be specified either as an array or as a single, space-delimited string.
     *     scopes: [
     *       'https://www.googleapis.com/auth/cloud-auditmanager',
     *       'https://www.googleapis.com/auth/cloud-platform',
     *     ],
     *   });
     *
     *   // Acquire an auth client, and bind it to all future calls
     *   const authClient = await auth.getClient();
     *   google.options({auth: authClient});
     *
     *   // Do the magic
     *   const res = await auditmanager.organizations.locations.operationDetails.get({
     *     // The name of the operation resource.
     *     name: 'organizations/my-organization/locations/my-location/operationDetails/my-operationDetail',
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
      params: Params$Resource$Organizations$Locations$Operationdetails$Get,
      options: StreamMethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Readable>>;
    get(
      params?: Params$Resource$Organizations$Locations$Operationdetails$Get,
      options?: MethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Schema$Operation>>;
    get(
      params: Params$Resource$Organizations$Locations$Operationdetails$Get,
      options: StreamMethodOptions | BodyResponseCallback<Readable>,
      callback: BodyResponseCallback<Readable>
    ): void;
    get(
      params: Params$Resource$Organizations$Locations$Operationdetails$Get,
      options: MethodOptions | BodyResponseCallback<Schema$Operation>,
      callback: BodyResponseCallback<Schema$Operation>
    ): void;
    get(
      params: Params$Resource$Organizations$Locations$Operationdetails$Get,
      callback: BodyResponseCallback<Schema$Operation>
    ): void;
    get(callback: BodyResponseCallback<Schema$Operation>): void;
    get(
      paramsOrCallback?:
        | Params$Resource$Organizations$Locations$Operationdetails$Get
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
        {}) as Params$Resource$Organizations$Locations$Operationdetails$Get;
      let options = (optionsOrCallback || {}) as MethodOptions;

      if (typeof paramsOrCallback === 'function') {
        callback = paramsOrCallback;
        params =
          {} as Params$Resource$Organizations$Locations$Operationdetails$Get;
        options = {};
      }

      if (typeof optionsOrCallback === 'function') {
        callback = optionsOrCallback;
        options = {};
      }

      const rootUrl = options.rootUrl || 'https://auditmanager.googleapis.com/';
      const parameters = {
        options: Object.assign(
          {
            url: (rootUrl + '/v1/{+name}').replace(/([^:]\/)\/+/g, '$1'),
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
  }

  export interface Params$Resource$Organizations$Locations$Operationdetails$Get extends StandardParameters {
    /**
     * The name of the operation resource.
     */
    name?: string;
  }

  export class Resource$Organizations$Locations$Operationids {
    context: APIRequestContext;
    constructor(context: APIRequestContext) {
      this.context = context;
    }

    /**
     * Gets details about the long-running operation to generate audit reports.
     * @example
     * ```js
     * // Before running the sample:
     * // - Enable the API at:
     * //   https://console.developers.google.com/apis/api/auditmanager.googleapis.com
     * // - Login into gcloud by running:
     * //   ```sh
     * //   $ gcloud auth application-default login
     * //   ```
     * // - Install the npm module by running:
     * //   ```sh
     * //   $ npm install googleapis
     * //   ```
     *
     * const {google} = require('googleapis');
     * const auditmanager = google.auditmanager('v1');
     *
     * async function main() {
     *   const auth = new google.auth.GoogleAuth({
     *     // Scopes can be specified either as an array or as a single, space-delimited string.
     *     scopes: [
     *       'https://www.googleapis.com/auth/cloud-auditmanager',
     *       'https://www.googleapis.com/auth/cloud-platform',
     *     ],
     *   });
     *
     *   // Acquire an auth client, and bind it to all future calls
     *   const authClient = await auth.getClient();
     *   google.options({auth: authClient});
     *
     *   // Do the magic
     *   const res = await auditmanager.organizations.locations.operationIds.get({
     *     // The name of the operation resource.
     *     name: 'organizations/my-organization/locations/my-location/operationIds/my-operationId',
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
      params: Params$Resource$Organizations$Locations$Operationids$Get,
      options: StreamMethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Readable>>;
    get(
      params?: Params$Resource$Organizations$Locations$Operationids$Get,
      options?: MethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Schema$Operation>>;
    get(
      params: Params$Resource$Organizations$Locations$Operationids$Get,
      options: StreamMethodOptions | BodyResponseCallback<Readable>,
      callback: BodyResponseCallback<Readable>
    ): void;
    get(
      params: Params$Resource$Organizations$Locations$Operationids$Get,
      options: MethodOptions | BodyResponseCallback<Schema$Operation>,
      callback: BodyResponseCallback<Schema$Operation>
    ): void;
    get(
      params: Params$Resource$Organizations$Locations$Operationids$Get,
      callback: BodyResponseCallback<Schema$Operation>
    ): void;
    get(callback: BodyResponseCallback<Schema$Operation>): void;
    get(
      paramsOrCallback?:
        | Params$Resource$Organizations$Locations$Operationids$Get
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
        {}) as Params$Resource$Organizations$Locations$Operationids$Get;
      let options = (optionsOrCallback || {}) as MethodOptions;

      if (typeof paramsOrCallback === 'function') {
        callback = paramsOrCallback;
        params = {} as Params$Resource$Organizations$Locations$Operationids$Get;
        options = {};
      }

      if (typeof optionsOrCallback === 'function') {
        callback = optionsOrCallback;
        options = {};
      }

      const rootUrl = options.rootUrl || 'https://auditmanager.googleapis.com/';
      const parameters = {
        options: Object.assign(
          {
            url: (rootUrl + '/v1/{+name}').replace(/([^:]\/)\/+/g, '$1'),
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
  }

  export interface Params$Resource$Organizations$Locations$Operationids$Get extends StandardParameters {
    /**
     * The name of the operation resource.
     */
    name?: string;
  }

  export class Resource$Organizations$Locations$Operations {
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
     * //   https://console.developers.google.com/apis/api/auditmanager.googleapis.com
     * // - Login into gcloud by running:
     * //   ```sh
     * //   $ gcloud auth application-default login
     * //   ```
     * // - Install the npm module by running:
     * //   ```sh
     * //   $ npm install googleapis
     * //   ```
     *
     * const {google} = require('googleapis');
     * const auditmanager = google.auditmanager('v1');
     *
     * async function main() {
     *   const auth = new google.auth.GoogleAuth({
     *     // Scopes can be specified either as an array or as a single, space-delimited string.
     *     scopes: [
     *       'https://www.googleapis.com/auth/cloud-auditmanager',
     *       'https://www.googleapis.com/auth/cloud-platform',
     *     ],
     *   });
     *
     *   // Acquire an auth client, and bind it to all future calls
     *   const authClient = await auth.getClient();
     *   google.options({auth: authClient});
     *
     *   // Do the magic
     *   const res = await auditmanager.organizations.locations.operations.cancel({
     *     // The name of the operation resource to be cancelled.
     *     name: 'organizations/my-organization/locations/my-location/operations/my-operation',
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
      params: Params$Resource$Organizations$Locations$Operations$Cancel,
      options: StreamMethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Readable>>;
    cancel(
      params?: Params$Resource$Organizations$Locations$Operations$Cancel,
      options?: MethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Schema$Empty>>;
    cancel(
      params: Params$Resource$Organizations$Locations$Operations$Cancel,
      options: StreamMethodOptions | BodyResponseCallback<Readable>,
      callback: BodyResponseCallback<Readable>
    ): void;
    cancel(
      params: Params$Resource$Organizations$Locations$Operations$Cancel,
      options: MethodOptions | BodyResponseCallback<Schema$Empty>,
      callback: BodyResponseCallback<Schema$Empty>
    ): void;
    cancel(
      params: Params$Resource$Organizations$Locations$Operations$Cancel,
      callback: BodyResponseCallback<Schema$Empty>
    ): void;
    cancel(callback: BodyResponseCallback<Schema$Empty>): void;
    cancel(
      paramsOrCallback?:
        | Params$Resource$Organizations$Locations$Operations$Cancel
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
        {}) as Params$Resource$Organizations$Locations$Operations$Cancel;
      let options = (optionsOrCallback || {}) as MethodOptions;

      if (typeof paramsOrCallback === 'function') {
        callback = paramsOrCallback;
        params =
          {} as Params$Resource$Organizations$Locations$Operations$Cancel;
        options = {};
      }

      if (typeof optionsOrCallback === 'function') {
        callback = optionsOrCallback;
        options = {};
      }

      const rootUrl = options.rootUrl || 'https://auditmanager.googleapis.com/';
      const parameters = {
        options: Object.assign(
          {
            url: (rootUrl + '/v1/{+name}:cancel').replace(/([^:]\/)\/+/g, '$1'),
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
     * //   https://console.developers.google.com/apis/api/auditmanager.googleapis.com
     * // - Login into gcloud by running:
     * //   ```sh
     * //   $ gcloud auth application-default login
     * //   ```
     * // - Install the npm module by running:
     * //   ```sh
     * //   $ npm install googleapis
     * //   ```
     *
     * const {google} = require('googleapis');
     * const auditmanager = google.auditmanager('v1');
     *
     * async function main() {
     *   const auth = new google.auth.GoogleAuth({
     *     // Scopes can be specified either as an array or as a single, space-delimited string.
     *     scopes: [
     *       'https://www.googleapis.com/auth/cloud-auditmanager',
     *       'https://www.googleapis.com/auth/cloud-platform',
     *     ],
     *   });
     *
     *   // Acquire an auth client, and bind it to all future calls
     *   const authClient = await auth.getClient();
     *   google.options({auth: authClient});
     *
     *   // Do the magic
     *   const res = await auditmanager.organizations.locations.operations.delete({
     *     // The name of the operation resource to be deleted.
     *     name: 'organizations/my-organization/locations/my-location/operations/my-operation',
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
      params: Params$Resource$Organizations$Locations$Operations$Delete,
      options: StreamMethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Readable>>;
    delete(
      params?: Params$Resource$Organizations$Locations$Operations$Delete,
      options?: MethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Schema$Empty>>;
    delete(
      params: Params$Resource$Organizations$Locations$Operations$Delete,
      options: StreamMethodOptions | BodyResponseCallback<Readable>,
      callback: BodyResponseCallback<Readable>
    ): void;
    delete(
      params: Params$Resource$Organizations$Locations$Operations$Delete,
      options: MethodOptions | BodyResponseCallback<Schema$Empty>,
      callback: BodyResponseCallback<Schema$Empty>
    ): void;
    delete(
      params: Params$Resource$Organizations$Locations$Operations$Delete,
      callback: BodyResponseCallback<Schema$Empty>
    ): void;
    delete(callback: BodyResponseCallback<Schema$Empty>): void;
    delete(
      paramsOrCallback?:
        | Params$Resource$Organizations$Locations$Operations$Delete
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
        {}) as Params$Resource$Organizations$Locations$Operations$Delete;
      let options = (optionsOrCallback || {}) as MethodOptions;

      if (typeof paramsOrCallback === 'function') {
        callback = paramsOrCallback;
        params =
          {} as Params$Resource$Organizations$Locations$Operations$Delete;
        options = {};
      }

      if (typeof optionsOrCallback === 'function') {
        callback = optionsOrCallback;
        options = {};
      }

      const rootUrl = options.rootUrl || 'https://auditmanager.googleapis.com/';
      const parameters = {
        options: Object.assign(
          {
            url: (rootUrl + '/v1/{+name}').replace(/([^:]\/)\/+/g, '$1'),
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
     * //   https://console.developers.google.com/apis/api/auditmanager.googleapis.com
     * // - Login into gcloud by running:
     * //   ```sh
     * //   $ gcloud auth application-default login
     * //   ```
     * // - Install the npm module by running:
     * //   ```sh
     * //   $ npm install googleapis
     * //   ```
     *
     * const {google} = require('googleapis');
     * const auditmanager = google.auditmanager('v1');
     *
     * async function main() {
     *   const auth = new google.auth.GoogleAuth({
     *     // Scopes can be specified either as an array or as a single, space-delimited string.
     *     scopes: [
     *       'https://www.googleapis.com/auth/cloud-auditmanager',
     *       'https://www.googleapis.com/auth/cloud-platform',
     *     ],
     *   });
     *
     *   // Acquire an auth client, and bind it to all future calls
     *   const authClient = await auth.getClient();
     *   google.options({auth: authClient});
     *
     *   // Do the magic
     *   const res = await auditmanager.organizations.locations.operations.get({
     *     // The name of the operation resource.
     *     name: 'organizations/my-organization/locations/my-location/operations/my-operation',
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
      params: Params$Resource$Organizations$Locations$Operations$Get,
      options: StreamMethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Readable>>;
    get(
      params?: Params$Resource$Organizations$Locations$Operations$Get,
      options?: MethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Schema$Operation>>;
    get(
      params: Params$Resource$Organizations$Locations$Operations$Get,
      options: StreamMethodOptions | BodyResponseCallback<Readable>,
      callback: BodyResponseCallback<Readable>
    ): void;
    get(
      params: Params$Resource$Organizations$Locations$Operations$Get,
      options: MethodOptions | BodyResponseCallback<Schema$Operation>,
      callback: BodyResponseCallback<Schema$Operation>
    ): void;
    get(
      params: Params$Resource$Organizations$Locations$Operations$Get,
      callback: BodyResponseCallback<Schema$Operation>
    ): void;
    get(callback: BodyResponseCallback<Schema$Operation>): void;
    get(
      paramsOrCallback?:
        | Params$Resource$Organizations$Locations$Operations$Get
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
        {}) as Params$Resource$Organizations$Locations$Operations$Get;
      let options = (optionsOrCallback || {}) as MethodOptions;

      if (typeof paramsOrCallback === 'function') {
        callback = paramsOrCallback;
        params = {} as Params$Resource$Organizations$Locations$Operations$Get;
        options = {};
      }

      if (typeof optionsOrCallback === 'function') {
        callback = optionsOrCallback;
        options = {};
      }

      const rootUrl = options.rootUrl || 'https://auditmanager.googleapis.com/';
      const parameters = {
        options: Object.assign(
          {
            url: (rootUrl + '/v1/{+name}').replace(/([^:]\/)\/+/g, '$1'),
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
     * //   https://console.developers.google.com/apis/api/auditmanager.googleapis.com
     * // - Login into gcloud by running:
     * //   ```sh
     * //   $ gcloud auth application-default login
     * //   ```
     * // - Install the npm module by running:
     * //   ```sh
     * //   $ npm install googleapis
     * //   ```
     *
     * const {google} = require('googleapis');
     * const auditmanager = google.auditmanager('v1');
     *
     * async function main() {
     *   const auth = new google.auth.GoogleAuth({
     *     // Scopes can be specified either as an array or as a single, space-delimited string.
     *     scopes: [
     *       'https://www.googleapis.com/auth/cloud-auditmanager',
     *       'https://www.googleapis.com/auth/cloud-platform',
     *     ],
     *   });
     *
     *   // Acquire an auth client, and bind it to all future calls
     *   const authClient = await auth.getClient();
     *   google.options({auth: authClient});
     *
     *   // Do the magic
     *   const res = await auditmanager.organizations.locations.operations.list({
     *     // The standard list filter.
     *     filter: 'placeholder-value',
     *     // The name of the operation's parent resource.
     *     name: 'organizations/my-organization/locations/my-location',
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
      params: Params$Resource$Organizations$Locations$Operations$List,
      options: StreamMethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Readable>>;
    list(
      params?: Params$Resource$Organizations$Locations$Operations$List,
      options?: MethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Schema$ListOperationsResponse>>;
    list(
      params: Params$Resource$Organizations$Locations$Operations$List,
      options: StreamMethodOptions | BodyResponseCallback<Readable>,
      callback: BodyResponseCallback<Readable>
    ): void;
    list(
      params: Params$Resource$Organizations$Locations$Operations$List,
      options:
        MethodOptions | BodyResponseCallback<Schema$ListOperationsResponse>,
      callback: BodyResponseCallback<Schema$ListOperationsResponse>
    ): void;
    list(
      params: Params$Resource$Organizations$Locations$Operations$List,
      callback: BodyResponseCallback<Schema$ListOperationsResponse>
    ): void;
    list(callback: BodyResponseCallback<Schema$ListOperationsResponse>): void;
    list(
      paramsOrCallback?:
        | Params$Resource$Organizations$Locations$Operations$List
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
        {}) as Params$Resource$Organizations$Locations$Operations$List;
      let options = (optionsOrCallback || {}) as MethodOptions;

      if (typeof paramsOrCallback === 'function') {
        callback = paramsOrCallback;
        params = {} as Params$Resource$Organizations$Locations$Operations$List;
        options = {};
      }

      if (typeof optionsOrCallback === 'function') {
        callback = optionsOrCallback;
        options = {};
      }

      const rootUrl = options.rootUrl || 'https://auditmanager.googleapis.com/';
      const parameters = {
        options: Object.assign(
          {
            url: (rootUrl + '/v1/{+name}/operations').replace(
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

  export interface Params$Resource$Organizations$Locations$Operations$Cancel extends StandardParameters {
    /**
     * The name of the operation resource to be cancelled.
     */
    name?: string;

    /**
     * Request body metadata
     */
    requestBody?: Schema$CancelOperationRequest;
  }
  export interface Params$Resource$Organizations$Locations$Operations$Delete extends StandardParameters {
    /**
     * The name of the operation resource to be deleted.
     */
    name?: string;
  }
  export interface Params$Resource$Organizations$Locations$Operations$Get extends StandardParameters {
    /**
     * The name of the operation resource.
     */
    name?: string;
  }
  export interface Params$Resource$Organizations$Locations$Operations$List extends StandardParameters {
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

  export class Resource$Organizations$Locations$Resourceenrollmentstatuses {
    context: APIRequestContext;
    constructor(context: APIRequestContext) {
      this.context = context;
    }

    /**
     * Gets a resource and its enrollment status.
     * @example
     * ```js
     * // Before running the sample:
     * // - Enable the API at:
     * //   https://console.developers.google.com/apis/api/auditmanager.googleapis.com
     * // - Login into gcloud by running:
     * //   ```sh
     * //   $ gcloud auth application-default login
     * //   ```
     * // - Install the npm module by running:
     * //   ```sh
     * //   $ npm install googleapis
     * //   ```
     *
     * const {google} = require('googleapis');
     * const auditmanager = google.auditmanager('v1');
     *
     * async function main() {
     *   const auth = new google.auth.GoogleAuth({
     *     // Scopes can be specified either as an array or as a single, space-delimited string.
     *     scopes: [
     *       'https://www.googleapis.com/auth/cloud-auditmanager',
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
     *     await auditmanager.organizations.locations.resourceEnrollmentStatuses.get({
     *       // Required. Name of the resource enrollment status, in one of the following formats: * `folders/{folder\}/locations/{location\}/resourceEnrollmentStatuses/{resource_enrollment_status\}` * `projects/{project\}/locations/{location\}/resourceEnrollmentStatuses/{resource_enrollment_status\}` * `organizations/{organization\}/locations/{location\}/resourceEnrollmentStatuses/{resource_enrollment_status\}`
     *       name: 'organizations/my-organization/locations/my-location/resourceEnrollmentStatuses/my-resourceEnrollmentStatuse',
     *     });
     *   console.log(res.data);
     *
     *   // Example response
     *   // {
     *   //   "displayName": "my_displayName",
     *   //   "enrolled": false,
     *   //   "enrollment": {},
     *   //   "enrollmentState": "my_enrollmentState",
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
      params: Params$Resource$Organizations$Locations$Resourceenrollmentstatuses$Get,
      options: StreamMethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Readable>>;
    get(
      params?: Params$Resource$Organizations$Locations$Resourceenrollmentstatuses$Get,
      options?: MethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Schema$ResourceEnrollmentStatus>>;
    get(
      params: Params$Resource$Organizations$Locations$Resourceenrollmentstatuses$Get,
      options: StreamMethodOptions | BodyResponseCallback<Readable>,
      callback: BodyResponseCallback<Readable>
    ): void;
    get(
      params: Params$Resource$Organizations$Locations$Resourceenrollmentstatuses$Get,
      options:
        MethodOptions | BodyResponseCallback<Schema$ResourceEnrollmentStatus>,
      callback: BodyResponseCallback<Schema$ResourceEnrollmentStatus>
    ): void;
    get(
      params: Params$Resource$Organizations$Locations$Resourceenrollmentstatuses$Get,
      callback: BodyResponseCallback<Schema$ResourceEnrollmentStatus>
    ): void;
    get(callback: BodyResponseCallback<Schema$ResourceEnrollmentStatus>): void;
    get(
      paramsOrCallback?:
        | Params$Resource$Organizations$Locations$Resourceenrollmentstatuses$Get
        | BodyResponseCallback<Schema$ResourceEnrollmentStatus>
        | BodyResponseCallback<Readable>,
      optionsOrCallback?:
        | MethodOptions
        | StreamMethodOptions
        | BodyResponseCallback<Schema$ResourceEnrollmentStatus>
        | BodyResponseCallback<Readable>,
      callback?:
        | BodyResponseCallback<Schema$ResourceEnrollmentStatus>
        | BodyResponseCallback<Readable>
    ):
      | void
      | Promise<GaxiosResponseWithHTTP2<Schema$ResourceEnrollmentStatus>>
      | Promise<GaxiosResponseWithHTTP2<Readable>> {
      let params = (paramsOrCallback ||
        {}) as Params$Resource$Organizations$Locations$Resourceenrollmentstatuses$Get;
      let options = (optionsOrCallback || {}) as MethodOptions;

      if (typeof paramsOrCallback === 'function') {
        callback = paramsOrCallback;
        params =
          {} as Params$Resource$Organizations$Locations$Resourceenrollmentstatuses$Get;
        options = {};
      }

      if (typeof optionsOrCallback === 'function') {
        callback = optionsOrCallback;
        options = {};
      }

      const rootUrl = options.rootUrl || 'https://auditmanager.googleapis.com/';
      const parameters = {
        options: Object.assign(
          {
            url: (rootUrl + '/v1/{+name}').replace(/([^:]\/)\/+/g, '$1'),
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
        createAPIRequest<Schema$ResourceEnrollmentStatus>(
          parameters,
          callback as BodyResponseCallback<unknown>
        );
      } else {
        return createAPIRequest<Schema$ResourceEnrollmentStatus>(parameters);
      }
    }

    /**
     * Lists all the folders and projects in an organization or folder, along with their enrollments.
     * @example
     * ```js
     * // Before running the sample:
     * // - Enable the API at:
     * //   https://console.developers.google.com/apis/api/auditmanager.googleapis.com
     * // - Login into gcloud by running:
     * //   ```sh
     * //   $ gcloud auth application-default login
     * //   ```
     * // - Install the npm module by running:
     * //   ```sh
     * //   $ npm install googleapis
     * //   ```
     *
     * const {google} = require('googleapis');
     * const auditmanager = google.auditmanager('v1');
     *
     * async function main() {
     *   const auth = new google.auth.GoogleAuth({
     *     // Scopes can be specified either as an array or as a single, space-delimited string.
     *     scopes: [
     *       'https://www.googleapis.com/auth/cloud-auditmanager',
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
     *     await auditmanager.organizations.locations.resourceEnrollmentStatuses.list({
     *       // Optional. Maximum number of items to return in a single page. The service might return fewer items than this value. If unspecified, the service picks an appropriate default. The maximum value is 100; values above 100 are reduced to 100.
     *       pageSize: 'placeholder-value',
     *       // Optional. A page token, received from a previous call, to retrieve the next page of results.
     *       pageToken: 'placeholder-value',
     *       // Required. Parent organization or folder to list enrollment statuses for, in one of the following formats: * `folders/{folder\}/locations/{location\}` * `organizations/{organization\}/locations/{location\}`
     *       parent: 'organizations/my-organization/locations/my-location',
     *     });
     *   console.log(res.data);
     *
     *   // Example response
     *   // {
     *   //   "nextPageToken": "my_nextPageToken",
     *   //   "resourceEnrollmentStatuses": []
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
      params: Params$Resource$Organizations$Locations$Resourceenrollmentstatuses$List,
      options: StreamMethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Readable>>;
    list(
      params?: Params$Resource$Organizations$Locations$Resourceenrollmentstatuses$List,
      options?: MethodOptions
    ): Promise<
      GaxiosResponseWithHTTP2<Schema$ListResourceEnrollmentStatusesResponse>
    >;
    list(
      params: Params$Resource$Organizations$Locations$Resourceenrollmentstatuses$List,
      options: StreamMethodOptions | BodyResponseCallback<Readable>,
      callback: BodyResponseCallback<Readable>
    ): void;
    list(
      params: Params$Resource$Organizations$Locations$Resourceenrollmentstatuses$List,
      options:
        | MethodOptions
        | BodyResponseCallback<Schema$ListResourceEnrollmentStatusesResponse>,
      callback: BodyResponseCallback<Schema$ListResourceEnrollmentStatusesResponse>
    ): void;
    list(
      params: Params$Resource$Organizations$Locations$Resourceenrollmentstatuses$List,
      callback: BodyResponseCallback<Schema$ListResourceEnrollmentStatusesResponse>
    ): void;
    list(
      callback: BodyResponseCallback<Schema$ListResourceEnrollmentStatusesResponse>
    ): void;
    list(
      paramsOrCallback?:
        | Params$Resource$Organizations$Locations$Resourceenrollmentstatuses$List
        | BodyResponseCallback<Schema$ListResourceEnrollmentStatusesResponse>
        | BodyResponseCallback<Readable>,
      optionsOrCallback?:
        | MethodOptions
        | StreamMethodOptions
        | BodyResponseCallback<Schema$ListResourceEnrollmentStatusesResponse>
        | BodyResponseCallback<Readable>,
      callback?:
        | BodyResponseCallback<Schema$ListResourceEnrollmentStatusesResponse>
        | BodyResponseCallback<Readable>
    ):
      | void
      | Promise<
          GaxiosResponseWithHTTP2<Schema$ListResourceEnrollmentStatusesResponse>
        >
      | Promise<GaxiosResponseWithHTTP2<Readable>> {
      let params = (paramsOrCallback ||
        {}) as Params$Resource$Organizations$Locations$Resourceenrollmentstatuses$List;
      let options = (optionsOrCallback || {}) as MethodOptions;

      if (typeof paramsOrCallback === 'function') {
        callback = paramsOrCallback;
        params =
          {} as Params$Resource$Organizations$Locations$Resourceenrollmentstatuses$List;
        options = {};
      }

      if (typeof optionsOrCallback === 'function') {
        callback = optionsOrCallback;
        options = {};
      }

      const rootUrl = options.rootUrl || 'https://auditmanager.googleapis.com/';
      const parameters = {
        options: Object.assign(
          {
            url: (rootUrl + '/v1/{+parent}/resourceEnrollmentStatuses').replace(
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
        createAPIRequest<Schema$ListResourceEnrollmentStatusesResponse>(
          parameters,
          callback as BodyResponseCallback<unknown>
        );
      } else {
        return createAPIRequest<Schema$ListResourceEnrollmentStatusesResponse>(
          parameters
        );
      }
    }
  }

  export interface Params$Resource$Organizations$Locations$Resourceenrollmentstatuses$Get extends StandardParameters {
    /**
     * Required. Name of the resource enrollment status, in one of the following formats: * `folders/{folder\}/locations/{location\}/resourceEnrollmentStatuses/{resource_enrollment_status\}` * `projects/{project\}/locations/{location\}/resourceEnrollmentStatuses/{resource_enrollment_status\}` * `organizations/{organization\}/locations/{location\}/resourceEnrollmentStatuses/{resource_enrollment_status\}`
     */
    name?: string;
  }
  export interface Params$Resource$Organizations$Locations$Resourceenrollmentstatuses$List extends StandardParameters {
    /**
     * Optional. Maximum number of items to return in a single page. The service might return fewer items than this value. If unspecified, the service picks an appropriate default. The maximum value is 100; values above 100 are reduced to 100.
     */
    pageSize?: number;
    /**
     * Optional. A page token, received from a previous call, to retrieve the next page of results.
     */
    pageToken?: string;
    /**
     * Required. Parent organization or folder to list enrollment statuses for, in one of the following formats: * `folders/{folder\}/locations/{location\}` * `organizations/{organization\}/locations/{location\}`
     */
    parent?: string;
  }

  export class Resource$Organizations$Locations$Standards {
    context: APIRequestContext;
    controls: Resource$Organizations$Locations$Standards$Controls;
    constructor(context: APIRequestContext) {
      this.context = context;
      this.controls = new Resource$Organizations$Locations$Standards$Controls(
        this.context
      );
    }
  }

  export class Resource$Organizations$Locations$Standards$Controls {
    context: APIRequestContext;
    constructor(context: APIRequestContext) {
      this.context = context;
    }

    /**
     * Lists the controls that you must implement to become compliant to a regulatory standard.
     * @example
     * ```js
     * // Before running the sample:
     * // - Enable the API at:
     * //   https://console.developers.google.com/apis/api/auditmanager.googleapis.com
     * // - Login into gcloud by running:
     * //   ```sh
     * //   $ gcloud auth application-default login
     * //   ```
     * // - Install the npm module by running:
     * //   ```sh
     * //   $ npm install googleapis
     * //   ```
     *
     * const {google} = require('googleapis');
     * const auditmanager = google.auditmanager('v1');
     *
     * async function main() {
     *   const auth = new google.auth.GoogleAuth({
     *     // Scopes can be specified either as an array or as a single, space-delimited string.
     *     scopes: [
     *       'https://www.googleapis.com/auth/cloud-auditmanager',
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
     *     await auditmanager.organizations.locations.standards.controls.list({
     *       // Optional. Maximum number of items to return in a single page. The service might return fewer items than this value. If unspecified, the service picks an appropriate default. The maximum value is 100; values above 100 are reduced to 100.
     *       pageSize: 'placeholder-value',
     *       // Optional. A page token, received from a previous call, to retrieve the next page of results.
     *       pageToken: 'placeholder-value',
     *       // Required. Standard to list controls for, in one of the following formats: * `projects/{project\}/locations/{location\}/standards/{standard\}` * `folders/{folder\}/locations/{location\}/standards/{standard\}` * `organizations/{organization\}/locations/{location\}/standards/{standard\}`
     *       parent:
     *         'organizations/my-organization/locations/my-location/standards/my-standard',
     *     });
     *   console.log(res.data);
     *
     *   // Example response
     *   // {
     *   //   "controls": [],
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
      params: Params$Resource$Organizations$Locations$Standards$Controls$List,
      options: StreamMethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Readable>>;
    list(
      params?: Params$Resource$Organizations$Locations$Standards$Controls$List,
      options?: MethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Schema$ListControlsResponse>>;
    list(
      params: Params$Resource$Organizations$Locations$Standards$Controls$List,
      options: StreamMethodOptions | BodyResponseCallback<Readable>,
      callback: BodyResponseCallback<Readable>
    ): void;
    list(
      params: Params$Resource$Organizations$Locations$Standards$Controls$List,
      options:
        MethodOptions | BodyResponseCallback<Schema$ListControlsResponse>,
      callback: BodyResponseCallback<Schema$ListControlsResponse>
    ): void;
    list(
      params: Params$Resource$Organizations$Locations$Standards$Controls$List,
      callback: BodyResponseCallback<Schema$ListControlsResponse>
    ): void;
    list(callback: BodyResponseCallback<Schema$ListControlsResponse>): void;
    list(
      paramsOrCallback?:
        | Params$Resource$Organizations$Locations$Standards$Controls$List
        | BodyResponseCallback<Schema$ListControlsResponse>
        | BodyResponseCallback<Readable>,
      optionsOrCallback?:
        | MethodOptions
        | StreamMethodOptions
        | BodyResponseCallback<Schema$ListControlsResponse>
        | BodyResponseCallback<Readable>,
      callback?:
        | BodyResponseCallback<Schema$ListControlsResponse>
        | BodyResponseCallback<Readable>
    ):
      | void
      | Promise<GaxiosResponseWithHTTP2<Schema$ListControlsResponse>>
      | Promise<GaxiosResponseWithHTTP2<Readable>> {
      let params = (paramsOrCallback ||
        {}) as Params$Resource$Organizations$Locations$Standards$Controls$List;
      let options = (optionsOrCallback || {}) as MethodOptions;

      if (typeof paramsOrCallback === 'function') {
        callback = paramsOrCallback;
        params =
          {} as Params$Resource$Organizations$Locations$Standards$Controls$List;
        options = {};
      }

      if (typeof optionsOrCallback === 'function') {
        callback = optionsOrCallback;
        options = {};
      }

      const rootUrl = options.rootUrl || 'https://auditmanager.googleapis.com/';
      const parameters = {
        options: Object.assign(
          {
            url: (rootUrl + '/v1/{+parent}/controls').replace(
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
        createAPIRequest<Schema$ListControlsResponse>(
          parameters,
          callback as BodyResponseCallback<unknown>
        );
      } else {
        return createAPIRequest<Schema$ListControlsResponse>(parameters);
      }
    }
  }

  export interface Params$Resource$Organizations$Locations$Standards$Controls$List extends StandardParameters {
    /**
     * Optional. Maximum number of items to return in a single page. The service might return fewer items than this value. If unspecified, the service picks an appropriate default. The maximum value is 100; values above 100 are reduced to 100.
     */
    pageSize?: number;
    /**
     * Optional. A page token, received from a previous call, to retrieve the next page of results.
     */
    pageToken?: string;
    /**
     * Required. Standard to list controls for, in one of the following formats: * `projects/{project\}/locations/{location\}/standards/{standard\}` * `folders/{folder\}/locations/{location\}/standards/{standard\}` * `organizations/{organization\}/locations/{location\}/standards/{standard\}`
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
    auditReports: Resource$Projects$Locations$Auditreports;
    auditSchedules: Resource$Projects$Locations$Auditschedules;
    auditScopeReports: Resource$Projects$Locations$Auditscopereports;
    operationDetails: Resource$Projects$Locations$Operationdetails;
    operationIds: Resource$Projects$Locations$Operationids;
    operations: Resource$Projects$Locations$Operations;
    resourceEnrollmentStatuses: Resource$Projects$Locations$Resourceenrollmentstatuses;
    standards: Resource$Projects$Locations$Standards;
    constructor(context: APIRequestContext) {
      this.context = context;
      this.auditReports = new Resource$Projects$Locations$Auditreports(
        this.context
      );
      this.auditSchedules = new Resource$Projects$Locations$Auditschedules(
        this.context
      );
      this.auditScopeReports =
        new Resource$Projects$Locations$Auditscopereports(this.context);
      this.operationDetails = new Resource$Projects$Locations$Operationdetails(
        this.context
      );
      this.operationIds = new Resource$Projects$Locations$Operationids(
        this.context
      );
      this.operations = new Resource$Projects$Locations$Operations(
        this.context
      );
      this.resourceEnrollmentStatuses =
        new Resource$Projects$Locations$Resourceenrollmentstatuses(
          this.context
        );
      this.standards = new Resource$Projects$Locations$Standards(this.context);
    }

    /**
     * Download multiple compliance documents in a single zip file.
     * @example
     * ```js
     * // Before running the sample:
     * // - Enable the API at:
     * //   https://console.developers.google.com/apis/api/auditmanager.googleapis.com
     * // - Login into gcloud by running:
     * //   ```sh
     * //   $ gcloud auth application-default login
     * //   ```
     * // - Install the npm module by running:
     * //   ```sh
     * //   $ npm install googleapis
     * //   ```
     *
     * const {google} = require('googleapis');
     * const auditmanager = google.auditmanager('v1');
     *
     * async function main() {
     *   const auth = new google.auth.GoogleAuth({
     *     // Scopes can be specified either as an array or as a single, space-delimited string.
     *     scopes: [
     *       'https://www.googleapis.com/auth/cloud-auditmanager',
     *       'https://www.googleapis.com/auth/cloud-platform',
     *     ],
     *   });
     *
     *   // Acquire an auth client, and bind it to all future calls
     *   const authClient = await auth.getClient();
     *   google.options({auth: authClient});
     *
     *   // Do the magic
     *   const res = await auditmanager.projects.locations.downloadCertifications({
     *     // Required. The name of the organization, folder, or project that you want to download compliance documents for. Supported formats include: `organizations/{organization\}/locations/global` `folders/{folder\}/locations/global` `projects/{project\}/locations/global`
     *     name: 'projects/my-project/locations/my-location',
     *
     *     // Request body metadata
     *     requestBody: {
     *       // request body parameters
     *       // {
     *       //   "certificationFramework": "my_certificationFramework"
     *       // }
     *     },
     *   });
     *   console.log(res.data);
     *
     *   // Example response
     *   // {
     *   //   "signedUrl": "my_signedUrl"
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
    downloadCertifications(
      params: Params$Resource$Projects$Locations$Downloadcertifications,
      options: StreamMethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Readable>>;
    downloadCertifications(
      params?: Params$Resource$Projects$Locations$Downloadcertifications,
      options?: MethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Schema$DownloadCertificationsResponse>>;
    downloadCertifications(
      params: Params$Resource$Projects$Locations$Downloadcertifications,
      options: StreamMethodOptions | BodyResponseCallback<Readable>,
      callback: BodyResponseCallback<Readable>
    ): void;
    downloadCertifications(
      params: Params$Resource$Projects$Locations$Downloadcertifications,
      options:
        | MethodOptions
        | BodyResponseCallback<Schema$DownloadCertificationsResponse>,
      callback: BodyResponseCallback<Schema$DownloadCertificationsResponse>
    ): void;
    downloadCertifications(
      params: Params$Resource$Projects$Locations$Downloadcertifications,
      callback: BodyResponseCallback<Schema$DownloadCertificationsResponse>
    ): void;
    downloadCertifications(
      callback: BodyResponseCallback<Schema$DownloadCertificationsResponse>
    ): void;
    downloadCertifications(
      paramsOrCallback?:
        | Params$Resource$Projects$Locations$Downloadcertifications
        | BodyResponseCallback<Schema$DownloadCertificationsResponse>
        | BodyResponseCallback<Readable>,
      optionsOrCallback?:
        | MethodOptions
        | StreamMethodOptions
        | BodyResponseCallback<Schema$DownloadCertificationsResponse>
        | BodyResponseCallback<Readable>,
      callback?:
        | BodyResponseCallback<Schema$DownloadCertificationsResponse>
        | BodyResponseCallback<Readable>
    ):
      | void
      | Promise<GaxiosResponseWithHTTP2<Schema$DownloadCertificationsResponse>>
      | Promise<GaxiosResponseWithHTTP2<Readable>> {
      let params = (paramsOrCallback ||
        {}) as Params$Resource$Projects$Locations$Downloadcertifications;
      let options = (optionsOrCallback || {}) as MethodOptions;

      if (typeof paramsOrCallback === 'function') {
        callback = paramsOrCallback;
        params =
          {} as Params$Resource$Projects$Locations$Downloadcertifications;
        options = {};
      }

      if (typeof optionsOrCallback === 'function') {
        callback = optionsOrCallback;
        options = {};
      }

      const rootUrl = options.rootUrl || 'https://auditmanager.googleapis.com/';
      const parameters = {
        options: Object.assign(
          {
            url: (rootUrl + '/v1/{+name}:downloadCertifications').replace(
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
        createAPIRequest<Schema$DownloadCertificationsResponse>(
          parameters,
          callback as BodyResponseCallback<unknown>
        );
      } else {
        return createAPIRequest<Schema$DownloadCertificationsResponse>(
          parameters
        );
      }
    }

    /**
     * Adds your project, folder, or organization to Audit Manager. This method creates the Audit Manager service agent in your workload and grants required permissions to the service agent. If you make this request on a workload that's already enrolled, then this method overrides the existing set of destinations.
     * @example
     * ```js
     * // Before running the sample:
     * // - Enable the API at:
     * //   https://console.developers.google.com/apis/api/auditmanager.googleapis.com
     * // - Login into gcloud by running:
     * //   ```sh
     * //   $ gcloud auth application-default login
     * //   ```
     * // - Install the npm module by running:
     * //   ```sh
     * //   $ npm install googleapis
     * //   ```
     *
     * const {google} = require('googleapis');
     * const auditmanager = google.auditmanager('v1');
     *
     * async function main() {
     *   const auth = new google.auth.GoogleAuth({
     *     // Scopes can be specified either as an array or as a single, space-delimited string.
     *     scopes: [
     *       'https://www.googleapis.com/auth/cloud-auditmanager',
     *       'https://www.googleapis.com/auth/cloud-platform',
     *     ],
     *   });
     *
     *   // Acquire an auth client, and bind it to all future calls
     *   const authClient = await auth.getClient();
     *   google.options({auth: authClient});
     *
     *   // Do the magic
     *   const res = await auditmanager.projects.locations.enrollResource({
     *     // Required. Organization, folder, or project to enroll in Audit Manager, in one of the following formats: * `projects/{project\}/locations/{location\}` * `folders/{folder\}/locations/{location\}` * `organizations/{organization\}/locations/{location\}`
     *     scope: 'projects/my-project/locations/my-location',
     *
     *     // Request body metadata
     *     requestBody: {
     *       // request body parameters
     *       // {
     *       //   "destinations": [],
     *       //   "validateOnly": false
     *       // }
     *     },
     *   });
     *   console.log(res.data);
     *
     *   // Example response
     *   // {
     *   //   "destinationDetails": [],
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
    enrollResource(
      params: Params$Resource$Projects$Locations$Enrollresource,
      options: StreamMethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Readable>>;
    enrollResource(
      params?: Params$Resource$Projects$Locations$Enrollresource,
      options?: MethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Schema$Enrollment>>;
    enrollResource(
      params: Params$Resource$Projects$Locations$Enrollresource,
      options: StreamMethodOptions | BodyResponseCallback<Readable>,
      callback: BodyResponseCallback<Readable>
    ): void;
    enrollResource(
      params: Params$Resource$Projects$Locations$Enrollresource,
      options: MethodOptions | BodyResponseCallback<Schema$Enrollment>,
      callback: BodyResponseCallback<Schema$Enrollment>
    ): void;
    enrollResource(
      params: Params$Resource$Projects$Locations$Enrollresource,
      callback: BodyResponseCallback<Schema$Enrollment>
    ): void;
    enrollResource(callback: BodyResponseCallback<Schema$Enrollment>): void;
    enrollResource(
      paramsOrCallback?:
        | Params$Resource$Projects$Locations$Enrollresource
        | BodyResponseCallback<Schema$Enrollment>
        | BodyResponseCallback<Readable>,
      optionsOrCallback?:
        | MethodOptions
        | StreamMethodOptions
        | BodyResponseCallback<Schema$Enrollment>
        | BodyResponseCallback<Readable>,
      callback?:
        BodyResponseCallback<Schema$Enrollment> | BodyResponseCallback<Readable>
    ):
      | void
      | Promise<GaxiosResponseWithHTTP2<Schema$Enrollment>>
      | Promise<GaxiosResponseWithHTTP2<Readable>> {
      let params = (paramsOrCallback ||
        {}) as Params$Resource$Projects$Locations$Enrollresource;
      let options = (optionsOrCallback || {}) as MethodOptions;

      if (typeof paramsOrCallback === 'function') {
        callback = paramsOrCallback;
        params = {} as Params$Resource$Projects$Locations$Enrollresource;
        options = {};
      }

      if (typeof optionsOrCallback === 'function') {
        callback = optionsOrCallback;
        options = {};
      }

      const rootUrl = options.rootUrl || 'https://auditmanager.googleapis.com/';
      const parameters = {
        options: Object.assign(
          {
            url: (rootUrl + '/v1/{+scope}:enrollResource').replace(
              /([^:]\/)\/+/g,
              '$1'
            ),
            method: 'POST',
            apiVersion: '',
          },
          options
        ),
        params,
        requiredParams: ['scope'],
        pathParams: ['scope'],
        context: this.context,
      };
      if (callback) {
        createAPIRequest<Schema$Enrollment>(
          parameters,
          callback as BodyResponseCallback<unknown>
        );
      } else {
        return createAPIRequest<Schema$Enrollment>(parameters);
      }
    }

    /**
     * Gets information about a location.
     * @example
     * ```js
     * // Before running the sample:
     * // - Enable the API at:
     * //   https://console.developers.google.com/apis/api/auditmanager.googleapis.com
     * // - Login into gcloud by running:
     * //   ```sh
     * //   $ gcloud auth application-default login
     * //   ```
     * // - Install the npm module by running:
     * //   ```sh
     * //   $ npm install googleapis
     * //   ```
     *
     * const {google} = require('googleapis');
     * const auditmanager = google.auditmanager('v1');
     *
     * async function main() {
     *   const auth = new google.auth.GoogleAuth({
     *     // Scopes can be specified either as an array or as a single, space-delimited string.
     *     scopes: [
     *       'https://www.googleapis.com/auth/cloud-auditmanager',
     *       'https://www.googleapis.com/auth/cloud-platform',
     *     ],
     *   });
     *
     *   // Acquire an auth client, and bind it to all future calls
     *   const authClient = await auth.getClient();
     *   google.options({auth: authClient});
     *
     *   // Do the magic
     *   const res = await auditmanager.projects.locations.get({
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

      const rootUrl = options.rootUrl || 'https://auditmanager.googleapis.com/';
      const parameters = {
        options: Object.assign(
          {
            url: (rootUrl + '/v1/{+name}').replace(/([^:]\/)\/+/g, '$1'),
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
     * Lists information about the supported locations for this service. This method lists locations based on the resource scope provided in the ListLocationsRequest.name field: * **Global locations**: If `name` is empty, the method lists the public locations available to all projects. * **Project-specific locations**: If `name` follows the format `projects/{project\}`, the method lists locations visible to that specific project. This includes public, private, or other project-specific locations enabled for the project. For gRPC and client library implementations, the resource name is passed as the `name` field. For direct service calls, the resource name is incorporated into the request path based on the specific service implementation and version.
     * @example
     * ```js
     * // Before running the sample:
     * // - Enable the API at:
     * //   https://console.developers.google.com/apis/api/auditmanager.googleapis.com
     * // - Login into gcloud by running:
     * //   ```sh
     * //   $ gcloud auth application-default login
     * //   ```
     * // - Install the npm module by running:
     * //   ```sh
     * //   $ npm install googleapis
     * //   ```
     *
     * const {google} = require('googleapis');
     * const auditmanager = google.auditmanager('v1');
     *
     * async function main() {
     *   const auth = new google.auth.GoogleAuth({
     *     // Scopes can be specified either as an array or as a single, space-delimited string.
     *     scopes: [
     *       'https://www.googleapis.com/auth/cloud-auditmanager',
     *       'https://www.googleapis.com/auth/cloud-platform',
     *     ],
     *   });
     *
     *   // Acquire an auth client, and bind it to all future calls
     *   const authClient = await auth.getClient();
     *   google.options({auth: authClient});
     *
     *   // Do the magic
     *   const res = await auditmanager.projects.locations.list({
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

      const rootUrl = options.rootUrl || 'https://auditmanager.googleapis.com/';
      const parameters = {
        options: Object.assign(
          {
            url: (rootUrl + '/v1/{+name}/locations').replace(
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

  export interface Params$Resource$Projects$Locations$Downloadcertifications extends StandardParameters {
    /**
     * Required. The name of the organization, folder, or project that you want to download compliance documents for. Supported formats include: `organizations/{organization\}/locations/global` `folders/{folder\}/locations/global` `projects/{project\}/locations/global`
     */
    name?: string;

    /**
     * Request body metadata
     */
    requestBody?: Schema$DownloadCertificationsRequest;
  }
  export interface Params$Resource$Projects$Locations$Enrollresource extends StandardParameters {
    /**
     * Required. Organization, folder, or project to enroll in Audit Manager, in one of the following formats: * `projects/{project\}/locations/{location\}` * `folders/{folder\}/locations/{location\}` * `organizations/{organization\}/locations/{location\}`
     */
    scope?: string;

    /**
     * Request body metadata
     */
    requestBody?: Schema$EnrollResourceRequest;
  }
  export interface Params$Resource$Projects$Locations$Get extends StandardParameters {
    /**
     * Resource name for the location.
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

  export class Resource$Projects$Locations$Auditreports {
    context: APIRequestContext;
    constructor(context: APIRequestContext) {
      this.context = context;
    }

    /**
     * Registers audit report generation requests. This method returns the operation identifier that you can use to track the report generation progress.
     * @example
     * ```js
     * // Before running the sample:
     * // - Enable the API at:
     * //   https://console.developers.google.com/apis/api/auditmanager.googleapis.com
     * // - Login into gcloud by running:
     * //   ```sh
     * //   $ gcloud auth application-default login
     * //   ```
     * // - Install the npm module by running:
     * //   ```sh
     * //   $ npm install googleapis
     * //   ```
     *
     * const {google} = require('googleapis');
     * const auditmanager = google.auditmanager('v1');
     *
     * async function main() {
     *   const auth = new google.auth.GoogleAuth({
     *     // Scopes can be specified either as an array or as a single, space-delimited string.
     *     scopes: [
     *       'https://www.googleapis.com/auth/cloud-auditmanager',
     *       'https://www.googleapis.com/auth/cloud-platform',
     *     ],
     *   });
     *
     *   // Acquire an auth client, and bind it to all future calls
     *   const authClient = await auth.getClient();
     *   google.options({auth: authClient});
     *
     *   // Do the magic
     *   const res = await auditmanager.projects.locations.auditReports.generate({
     *     // Required. Organization, folder, or project that the audit applies to, in one of the following formats: * `projects/{project\}/locations/{location\}` * `folders/{folder\}/locations/{location\}` * `organizations/{organization\}/locations/{location\}`
     *     scope: 'projects/my-project/locations/my-location',
     *
     *     // Request body metadata
     *     requestBody: {
     *       // request body parameters
     *       // {
     *       //   "complianceFramework": "my_complianceFramework",
     *       //   "complianceStandard": "my_complianceStandard",
     *       //   "gcsUri": "my_gcsUri",
     *       //   "parameterOverrides": {},
     *       //   "reportExportFormats": [],
     *       //   "reportFormat": "my_reportFormat",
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
    generate(
      params: Params$Resource$Projects$Locations$Auditreports$Generate,
      options: StreamMethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Readable>>;
    generate(
      params?: Params$Resource$Projects$Locations$Auditreports$Generate,
      options?: MethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Schema$Operation>>;
    generate(
      params: Params$Resource$Projects$Locations$Auditreports$Generate,
      options: StreamMethodOptions | BodyResponseCallback<Readable>,
      callback: BodyResponseCallback<Readable>
    ): void;
    generate(
      params: Params$Resource$Projects$Locations$Auditreports$Generate,
      options: MethodOptions | BodyResponseCallback<Schema$Operation>,
      callback: BodyResponseCallback<Schema$Operation>
    ): void;
    generate(
      params: Params$Resource$Projects$Locations$Auditreports$Generate,
      callback: BodyResponseCallback<Schema$Operation>
    ): void;
    generate(callback: BodyResponseCallback<Schema$Operation>): void;
    generate(
      paramsOrCallback?:
        | Params$Resource$Projects$Locations$Auditreports$Generate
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
        {}) as Params$Resource$Projects$Locations$Auditreports$Generate;
      let options = (optionsOrCallback || {}) as MethodOptions;

      if (typeof paramsOrCallback === 'function') {
        callback = paramsOrCallback;
        params = {} as Params$Resource$Projects$Locations$Auditreports$Generate;
        options = {};
      }

      if (typeof optionsOrCallback === 'function') {
        callback = optionsOrCallback;
        options = {};
      }

      const rootUrl = options.rootUrl || 'https://auditmanager.googleapis.com/';
      const parameters = {
        options: Object.assign(
          {
            url: (rootUrl + '/v1/{+scope}/auditReports:generate').replace(
              /([^:]\/)\/+/g,
              '$1'
            ),
            method: 'POST',
            apiVersion: '',
          },
          options
        ),
        params,
        requiredParams: ['scope'],
        pathParams: ['scope'],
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
     * Gets the full metadata and findings for an audit report.
     * @example
     * ```js
     * // Before running the sample:
     * // - Enable the API at:
     * //   https://console.developers.google.com/apis/api/auditmanager.googleapis.com
     * // - Login into gcloud by running:
     * //   ```sh
     * //   $ gcloud auth application-default login
     * //   ```
     * // - Install the npm module by running:
     * //   ```sh
     * //   $ npm install googleapis
     * //   ```
     *
     * const {google} = require('googleapis');
     * const auditmanager = google.auditmanager('v1');
     *
     * async function main() {
     *   const auth = new google.auth.GoogleAuth({
     *     // Scopes can be specified either as an array or as a single, space-delimited string.
     *     scopes: [
     *       'https://www.googleapis.com/auth/cloud-auditmanager',
     *       'https://www.googleapis.com/auth/cloud-platform',
     *     ],
     *   });
     *
     *   // Acquire an auth client, and bind it to all future calls
     *   const authClient = await auth.getClient();
     *   google.options({auth: authClient});
     *
     *   // Do the magic
     *   const res = await auditmanager.projects.locations.auditReports.get({
     *     // Required. Name of the audit report, in one of the following formats: * `projects/{project\}/locations/{location\}/auditReports/{audit_report\}` * `folders/{folder\}/locations/{location\}/auditReports/{audit_report\}` * `organizations/{organization\}/locations/{location\}/auditReports/{audit_report\}`
     *     name: 'projects/my-project/locations/my-location/auditReports/my-auditReport',
     *   });
     *   console.log(res.data);
     *
     *   // Example response
     *   // {
     *   //   "cloudControlParameterStates": {},
     *   //   "complianceFramework": "my_complianceFramework",
     *   //   "complianceStandard": "my_complianceStandard",
     *   //   "controlDetails": [],
     *   //   "createTime": "my_createTime",
     *   //   "destinationDetails": {},
     *   //   "name": "my_name",
     *   //   "operationId": "my_operationId",
     *   //   "reportExportFormats": [],
     *   //   "reportGenerationState": "my_reportGenerationState",
     *   //   "reportSummary": {},
     *   //   "scope": "my_scope",
     *   //   "scopeId": "my_scopeId"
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
      params: Params$Resource$Projects$Locations$Auditreports$Get,
      options: StreamMethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Readable>>;
    get(
      params?: Params$Resource$Projects$Locations$Auditreports$Get,
      options?: MethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Schema$AuditReport>>;
    get(
      params: Params$Resource$Projects$Locations$Auditreports$Get,
      options: StreamMethodOptions | BodyResponseCallback<Readable>,
      callback: BodyResponseCallback<Readable>
    ): void;
    get(
      params: Params$Resource$Projects$Locations$Auditreports$Get,
      options: MethodOptions | BodyResponseCallback<Schema$AuditReport>,
      callback: BodyResponseCallback<Schema$AuditReport>
    ): void;
    get(
      params: Params$Resource$Projects$Locations$Auditreports$Get,
      callback: BodyResponseCallback<Schema$AuditReport>
    ): void;
    get(callback: BodyResponseCallback<Schema$AuditReport>): void;
    get(
      paramsOrCallback?:
        | Params$Resource$Projects$Locations$Auditreports$Get
        | BodyResponseCallback<Schema$AuditReport>
        | BodyResponseCallback<Readable>,
      optionsOrCallback?:
        | MethodOptions
        | StreamMethodOptions
        | BodyResponseCallback<Schema$AuditReport>
        | BodyResponseCallback<Readable>,
      callback?:
        | BodyResponseCallback<Schema$AuditReport>
        | BodyResponseCallback<Readable>
    ):
      | void
      | Promise<GaxiosResponseWithHTTP2<Schema$AuditReport>>
      | Promise<GaxiosResponseWithHTTP2<Readable>> {
      let params = (paramsOrCallback ||
        {}) as Params$Resource$Projects$Locations$Auditreports$Get;
      let options = (optionsOrCallback || {}) as MethodOptions;

      if (typeof paramsOrCallback === 'function') {
        callback = paramsOrCallback;
        params = {} as Params$Resource$Projects$Locations$Auditreports$Get;
        options = {};
      }

      if (typeof optionsOrCallback === 'function') {
        callback = optionsOrCallback;
        options = {};
      }

      const rootUrl = options.rootUrl || 'https://auditmanager.googleapis.com/';
      const parameters = {
        options: Object.assign(
          {
            url: (rootUrl + '/v1/{+name}').replace(/([^:]\/)\/+/g, '$1'),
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
        createAPIRequest<Schema$AuditReport>(
          parameters,
          callback as BodyResponseCallback<unknown>
        );
      } else {
        return createAPIRequest<Schema$AuditReport>(parameters);
      }
    }

    /**
     * Lists the audit reports for the organization, folder, or project that you specify as the parent scope.
     * @example
     * ```js
     * // Before running the sample:
     * // - Enable the API at:
     * //   https://console.developers.google.com/apis/api/auditmanager.googleapis.com
     * // - Login into gcloud by running:
     * //   ```sh
     * //   $ gcloud auth application-default login
     * //   ```
     * // - Install the npm module by running:
     * //   ```sh
     * //   $ npm install googleapis
     * //   ```
     *
     * const {google} = require('googleapis');
     * const auditmanager = google.auditmanager('v1');
     *
     * async function main() {
     *   const auth = new google.auth.GoogleAuth({
     *     // Scopes can be specified either as an array or as a single, space-delimited string.
     *     scopes: [
     *       'https://www.googleapis.com/auth/cloud-auditmanager',
     *       'https://www.googleapis.com/auth/cloud-platform',
     *     ],
     *   });
     *
     *   // Acquire an auth client, and bind it to all future calls
     *   const authClient = await auth.getClient();
     *   google.options({auth: authClient});
     *
     *   // Do the magic
     *   const res = await auditmanager.projects.locations.auditReports.list({
     *     // Optional. Maximum number of items to return in a single page. The service might return fewer items than this value. If unspecified, the service picks an appropriate default. The maximum value is 100; values above 100 are reduced to 100.
     *     pageSize: 'placeholder-value',
     *     // Optional. A page token, received from a previous call, to retrieve the next page of results.
     *     pageToken: 'placeholder-value',
     *     // Required. Parent organization, folder, or project to list reports for, in one of the following formats: * `projects/{project\}/locations/{location\}` * `folders/{folder\}/locations/{location\}` * `organizations/{organization\}/locations/{location\}`
     *     parent: 'projects/my-project/locations/my-location',
     *   });
     *   console.log(res.data);
     *
     *   // Example response
     *   // {
     *   //   "auditReports": [],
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
      params: Params$Resource$Projects$Locations$Auditreports$List,
      options: StreamMethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Readable>>;
    list(
      params?: Params$Resource$Projects$Locations$Auditreports$List,
      options?: MethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Schema$ListAuditReportsResponse>>;
    list(
      params: Params$Resource$Projects$Locations$Auditreports$List,
      options: StreamMethodOptions | BodyResponseCallback<Readable>,
      callback: BodyResponseCallback<Readable>
    ): void;
    list(
      params: Params$Resource$Projects$Locations$Auditreports$List,
      options:
        MethodOptions | BodyResponseCallback<Schema$ListAuditReportsResponse>,
      callback: BodyResponseCallback<Schema$ListAuditReportsResponse>
    ): void;
    list(
      params: Params$Resource$Projects$Locations$Auditreports$List,
      callback: BodyResponseCallback<Schema$ListAuditReportsResponse>
    ): void;
    list(callback: BodyResponseCallback<Schema$ListAuditReportsResponse>): void;
    list(
      paramsOrCallback?:
        | Params$Resource$Projects$Locations$Auditreports$List
        | BodyResponseCallback<Schema$ListAuditReportsResponse>
        | BodyResponseCallback<Readable>,
      optionsOrCallback?:
        | MethodOptions
        | StreamMethodOptions
        | BodyResponseCallback<Schema$ListAuditReportsResponse>
        | BodyResponseCallback<Readable>,
      callback?:
        | BodyResponseCallback<Schema$ListAuditReportsResponse>
        | BodyResponseCallback<Readable>
    ):
      | void
      | Promise<GaxiosResponseWithHTTP2<Schema$ListAuditReportsResponse>>
      | Promise<GaxiosResponseWithHTTP2<Readable>> {
      let params = (paramsOrCallback ||
        {}) as Params$Resource$Projects$Locations$Auditreports$List;
      let options = (optionsOrCallback || {}) as MethodOptions;

      if (typeof paramsOrCallback === 'function') {
        callback = paramsOrCallback;
        params = {} as Params$Resource$Projects$Locations$Auditreports$List;
        options = {};
      }

      if (typeof optionsOrCallback === 'function') {
        callback = optionsOrCallback;
        options = {};
      }

      const rootUrl = options.rootUrl || 'https://auditmanager.googleapis.com/';
      const parameters = {
        options: Object.assign(
          {
            url: (rootUrl + '/v1/{+parent}/auditReports').replace(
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
        createAPIRequest<Schema$ListAuditReportsResponse>(
          parameters,
          callback as BodyResponseCallback<unknown>
        );
      } else {
        return createAPIRequest<Schema$ListAuditReportsResponse>(parameters);
      }
    }
  }

  export interface Params$Resource$Projects$Locations$Auditreports$Generate extends StandardParameters {
    /**
     * Required. Organization, folder, or project that the audit applies to, in one of the following formats: * `projects/{project\}/locations/{location\}` * `folders/{folder\}/locations/{location\}` * `organizations/{organization\}/locations/{location\}`
     */
    scope?: string;

    /**
     * Request body metadata
     */
    requestBody?: Schema$GenerateAuditReportRequest;
  }
  export interface Params$Resource$Projects$Locations$Auditreports$Get extends StandardParameters {
    /**
     * Required. Name of the audit report, in one of the following formats: * `projects/{project\}/locations/{location\}/auditReports/{audit_report\}` * `folders/{folder\}/locations/{location\}/auditReports/{audit_report\}` * `organizations/{organization\}/locations/{location\}/auditReports/{audit_report\}`
     */
    name?: string;
  }
  export interface Params$Resource$Projects$Locations$Auditreports$List extends StandardParameters {
    /**
     * Optional. Maximum number of items to return in a single page. The service might return fewer items than this value. If unspecified, the service picks an appropriate default. The maximum value is 100; values above 100 are reduced to 100.
     */
    pageSize?: number;
    /**
     * Optional. A page token, received from a previous call, to retrieve the next page of results.
     */
    pageToken?: string;
    /**
     * Required. Parent organization, folder, or project to list reports for, in one of the following formats: * `projects/{project\}/locations/{location\}` * `folders/{folder\}/locations/{location\}` * `organizations/{organization\}/locations/{location\}`
     */
    parent?: string;
  }

  export class Resource$Projects$Locations$Auditschedules {
    context: APIRequestContext;
    constructor(context: APIRequestContext) {
      this.context = context;
    }

    /**
     * Creates a new audit schedule in a given location for an organization, folder, or project.
     * @example
     * ```js
     * // Before running the sample:
     * // - Enable the API at:
     * //   https://console.developers.google.com/apis/api/auditmanager.googleapis.com
     * // - Login into gcloud by running:
     * //   ```sh
     * //   $ gcloud auth application-default login
     * //   ```
     * // - Install the npm module by running:
     * //   ```sh
     * //   $ npm install googleapis
     * //   ```
     *
     * const {google} = require('googleapis');
     * const auditmanager = google.auditmanager('v1');
     *
     * async function main() {
     *   const auth = new google.auth.GoogleAuth({
     *     // Scopes can be specified either as an array or as a single, space-delimited string.
     *     scopes: [
     *       'https://www.googleapis.com/auth/cloud-auditmanager',
     *       'https://www.googleapis.com/auth/cloud-platform',
     *     ],
     *   });
     *
     *   // Acquire an auth client, and bind it to all future calls
     *   const authClient = await auth.getClient();
     *   google.options({auth: authClient});
     *
     *   // Do the magic
     *   const res = await auditmanager.projects.locations.auditSchedules.create({
     *     // Required. ID to use for the audit schedule, which becomes the final component of the audit schedule's resource name.
     *     auditScheduleId: 'placeholder-value',
     *     // Required. Project, folder, or organization that this audit schedule is for, in one of the following formats: * `projects/{project\}/locations/{location\}` * `folders/{folder\}/locations/{location\}` * `organizations/{organization\}/locations/{location\}`
     *     parent: 'projects/my-project/locations/my-location',
     *     // Optional. If `true`, only validates the request and does not create the audit schedule. This executes standard request validation (such as schema, framework existence, scope, and IAM checks) and skips the apply phase. Use this field for the following purposes: * **Infrastructure as Code (IaC)**: Allow tools like Terraform to run dry-run mutations (e.g., `terraform plan`) without creating real resources or incurring costs. * **User Interface Validation**: Enable real-time form and permission validation in custom UIs before submitting requests. * **CI/CD & Automation**: Test your scripts, permissions, and parameters safely without consuming resource quotas.
     *     validateOnly: 'placeholder-value',
     *
     *     // Request body metadata
     *     requestBody: {
     *       // request body parameters
     *       // {
     *       //   "complianceFramework": "my_complianceFramework",
     *       //   "createTime": "my_createTime",
     *       //   "displayName": "my_displayName",
     *       //   "errorMessage": "my_errorMessage",
     *       //   "gcsUri": "my_gcsUri",
     *       //   "lastTriggerTime": "my_lastTriggerTime",
     *       //   "name": "my_name",
     *       //   "nextRunTime": "my_nextRunTime",
     *       //   "parameterOverrides": {},
     *       //   "reportExportFormats": [],
     *       //   "reportFormat": "my_reportFormat",
     *       //   "scheduleConfig": {},
     *       //   "state": "my_state",
     *       //   "updateTime": "my_updateTime"
     *       // }
     *     },
     *   });
     *   console.log(res.data);
     *
     *   // Example response
     *   // {
     *   //   "complianceFramework": "my_complianceFramework",
     *   //   "createTime": "my_createTime",
     *   //   "displayName": "my_displayName",
     *   //   "errorMessage": "my_errorMessage",
     *   //   "gcsUri": "my_gcsUri",
     *   //   "lastTriggerTime": "my_lastTriggerTime",
     *   //   "name": "my_name",
     *   //   "nextRunTime": "my_nextRunTime",
     *   //   "parameterOverrides": {},
     *   //   "reportExportFormats": [],
     *   //   "reportFormat": "my_reportFormat",
     *   //   "scheduleConfig": {},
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
    create(
      params: Params$Resource$Projects$Locations$Auditschedules$Create,
      options: StreamMethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Readable>>;
    create(
      params?: Params$Resource$Projects$Locations$Auditschedules$Create,
      options?: MethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Schema$AuditSchedule>>;
    create(
      params: Params$Resource$Projects$Locations$Auditschedules$Create,
      options: StreamMethodOptions | BodyResponseCallback<Readable>,
      callback: BodyResponseCallback<Readable>
    ): void;
    create(
      params: Params$Resource$Projects$Locations$Auditschedules$Create,
      options: MethodOptions | BodyResponseCallback<Schema$AuditSchedule>,
      callback: BodyResponseCallback<Schema$AuditSchedule>
    ): void;
    create(
      params: Params$Resource$Projects$Locations$Auditschedules$Create,
      callback: BodyResponseCallback<Schema$AuditSchedule>
    ): void;
    create(callback: BodyResponseCallback<Schema$AuditSchedule>): void;
    create(
      paramsOrCallback?:
        | Params$Resource$Projects$Locations$Auditschedules$Create
        | BodyResponseCallback<Schema$AuditSchedule>
        | BodyResponseCallback<Readable>,
      optionsOrCallback?:
        | MethodOptions
        | StreamMethodOptions
        | BodyResponseCallback<Schema$AuditSchedule>
        | BodyResponseCallback<Readable>,
      callback?:
        | BodyResponseCallback<Schema$AuditSchedule>
        | BodyResponseCallback<Readable>
    ):
      | void
      | Promise<GaxiosResponseWithHTTP2<Schema$AuditSchedule>>
      | Promise<GaxiosResponseWithHTTP2<Readable>> {
      let params = (paramsOrCallback ||
        {}) as Params$Resource$Projects$Locations$Auditschedules$Create;
      let options = (optionsOrCallback || {}) as MethodOptions;

      if (typeof paramsOrCallback === 'function') {
        callback = paramsOrCallback;
        params = {} as Params$Resource$Projects$Locations$Auditschedules$Create;
        options = {};
      }

      if (typeof optionsOrCallback === 'function') {
        callback = optionsOrCallback;
        options = {};
      }

      const rootUrl = options.rootUrl || 'https://auditmanager.googleapis.com/';
      const parameters = {
        options: Object.assign(
          {
            url: (rootUrl + '/v1/{+parent}/auditSchedules').replace(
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
        createAPIRequest<Schema$AuditSchedule>(
          parameters,
          callback as BodyResponseCallback<unknown>
        );
      } else {
        return createAPIRequest<Schema$AuditSchedule>(parameters);
      }
    }

    /**
     * Gets details of a single audit schedule.
     * @example
     * ```js
     * // Before running the sample:
     * // - Enable the API at:
     * //   https://console.developers.google.com/apis/api/auditmanager.googleapis.com
     * // - Login into gcloud by running:
     * //   ```sh
     * //   $ gcloud auth application-default login
     * //   ```
     * // - Install the npm module by running:
     * //   ```sh
     * //   $ npm install googleapis
     * //   ```
     *
     * const {google} = require('googleapis');
     * const auditmanager = google.auditmanager('v1');
     *
     * async function main() {
     *   const auth = new google.auth.GoogleAuth({
     *     // Scopes can be specified either as an array or as a single, space-delimited string.
     *     scopes: [
     *       'https://www.googleapis.com/auth/cloud-auditmanager',
     *       'https://www.googleapis.com/auth/cloud-platform',
     *     ],
     *   });
     *
     *   // Acquire an auth client, and bind it to all future calls
     *   const authClient = await auth.getClient();
     *   google.options({auth: authClient});
     *
     *   // Do the magic
     *   const res = await auditmanager.projects.locations.auditSchedules.get({
     *     // Required. Name of the audit schedule to retrieve, in one of the following formats: * `projects/{project\}/locations/{location\}/auditSchedules/{audit_schedule\}` * `folders/{folder\}/locations/{location\}/auditSchedules/{audit_schedule\}` * `organizations/{organization\}/locations/{location\}/auditSchedules/{audit_schedule\}`
     *     name: 'projects/my-project/locations/my-location/auditSchedules/my-auditSchedule',
     *   });
     *   console.log(res.data);
     *
     *   // Example response
     *   // {
     *   //   "complianceFramework": "my_complianceFramework",
     *   //   "createTime": "my_createTime",
     *   //   "displayName": "my_displayName",
     *   //   "errorMessage": "my_errorMessage",
     *   //   "gcsUri": "my_gcsUri",
     *   //   "lastTriggerTime": "my_lastTriggerTime",
     *   //   "name": "my_name",
     *   //   "nextRunTime": "my_nextRunTime",
     *   //   "parameterOverrides": {},
     *   //   "reportExportFormats": [],
     *   //   "reportFormat": "my_reportFormat",
     *   //   "scheduleConfig": {},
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
      params: Params$Resource$Projects$Locations$Auditschedules$Get,
      options: StreamMethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Readable>>;
    get(
      params?: Params$Resource$Projects$Locations$Auditschedules$Get,
      options?: MethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Schema$AuditSchedule>>;
    get(
      params: Params$Resource$Projects$Locations$Auditschedules$Get,
      options: StreamMethodOptions | BodyResponseCallback<Readable>,
      callback: BodyResponseCallback<Readable>
    ): void;
    get(
      params: Params$Resource$Projects$Locations$Auditschedules$Get,
      options: MethodOptions | BodyResponseCallback<Schema$AuditSchedule>,
      callback: BodyResponseCallback<Schema$AuditSchedule>
    ): void;
    get(
      params: Params$Resource$Projects$Locations$Auditschedules$Get,
      callback: BodyResponseCallback<Schema$AuditSchedule>
    ): void;
    get(callback: BodyResponseCallback<Schema$AuditSchedule>): void;
    get(
      paramsOrCallback?:
        | Params$Resource$Projects$Locations$Auditschedules$Get
        | BodyResponseCallback<Schema$AuditSchedule>
        | BodyResponseCallback<Readable>,
      optionsOrCallback?:
        | MethodOptions
        | StreamMethodOptions
        | BodyResponseCallback<Schema$AuditSchedule>
        | BodyResponseCallback<Readable>,
      callback?:
        | BodyResponseCallback<Schema$AuditSchedule>
        | BodyResponseCallback<Readable>
    ):
      | void
      | Promise<GaxiosResponseWithHTTP2<Schema$AuditSchedule>>
      | Promise<GaxiosResponseWithHTTP2<Readable>> {
      let params = (paramsOrCallback ||
        {}) as Params$Resource$Projects$Locations$Auditschedules$Get;
      let options = (optionsOrCallback || {}) as MethodOptions;

      if (typeof paramsOrCallback === 'function') {
        callback = paramsOrCallback;
        params = {} as Params$Resource$Projects$Locations$Auditschedules$Get;
        options = {};
      }

      if (typeof optionsOrCallback === 'function') {
        callback = optionsOrCallback;
        options = {};
      }

      const rootUrl = options.rootUrl || 'https://auditmanager.googleapis.com/';
      const parameters = {
        options: Object.assign(
          {
            url: (rootUrl + '/v1/{+name}').replace(/([^:]\/)\/+/g, '$1'),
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
        createAPIRequest<Schema$AuditSchedule>(
          parameters,
          callback as BodyResponseCallback<unknown>
        );
      } else {
        return createAPIRequest<Schema$AuditSchedule>(parameters);
      }
    }

    /**
     * Lists audit schedules in a given location for an organization, folder, or project.
     * @example
     * ```js
     * // Before running the sample:
     * // - Enable the API at:
     * //   https://console.developers.google.com/apis/api/auditmanager.googleapis.com
     * // - Login into gcloud by running:
     * //   ```sh
     * //   $ gcloud auth application-default login
     * //   ```
     * // - Install the npm module by running:
     * //   ```sh
     * //   $ npm install googleapis
     * //   ```
     *
     * const {google} = require('googleapis');
     * const auditmanager = google.auditmanager('v1');
     *
     * async function main() {
     *   const auth = new google.auth.GoogleAuth({
     *     // Scopes can be specified either as an array or as a single, space-delimited string.
     *     scopes: [
     *       'https://www.googleapis.com/auth/cloud-auditmanager',
     *       'https://www.googleapis.com/auth/cloud-platform',
     *     ],
     *   });
     *
     *   // Acquire an auth client, and bind it to all future calls
     *   const authClient = await auth.getClient();
     *   google.options({auth: authClient});
     *
     *   // Do the magic
     *   const res = await auditmanager.projects.locations.auditSchedules.list({
     *     // Optional. Maximum number of items to return in a single page. The service might return fewer items than this value. If unspecified, the service picks an appropriate default. The maximum value is 100; values above 100 are reduced to 100.
     *     pageSize: 'placeholder-value',
     *     // Optional. A page token, received from a previous call, to retrieve the next page of results.
     *     pageToken: 'placeholder-value',
     *     // Required. Parent for the audit schedule, in one of the following formats: * `projects/{project\}/locations/{location\}` * `folders/{folder\}/locations/{location\}` * `organizations/{organization\}/locations/{location\}`
     *     parent: 'projects/my-project/locations/my-location',
     *   });
     *   console.log(res.data);
     *
     *   // Example response
     *   // {
     *   //   "auditSchedules": [],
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
      params: Params$Resource$Projects$Locations$Auditschedules$List,
      options: StreamMethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Readable>>;
    list(
      params?: Params$Resource$Projects$Locations$Auditschedules$List,
      options?: MethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Schema$ListAuditSchedulesResponse>>;
    list(
      params: Params$Resource$Projects$Locations$Auditschedules$List,
      options: StreamMethodOptions | BodyResponseCallback<Readable>,
      callback: BodyResponseCallback<Readable>
    ): void;
    list(
      params: Params$Resource$Projects$Locations$Auditschedules$List,
      options:
        MethodOptions | BodyResponseCallback<Schema$ListAuditSchedulesResponse>,
      callback: BodyResponseCallback<Schema$ListAuditSchedulesResponse>
    ): void;
    list(
      params: Params$Resource$Projects$Locations$Auditschedules$List,
      callback: BodyResponseCallback<Schema$ListAuditSchedulesResponse>
    ): void;
    list(
      callback: BodyResponseCallback<Schema$ListAuditSchedulesResponse>
    ): void;
    list(
      paramsOrCallback?:
        | Params$Resource$Projects$Locations$Auditschedules$List
        | BodyResponseCallback<Schema$ListAuditSchedulesResponse>
        | BodyResponseCallback<Readable>,
      optionsOrCallback?:
        | MethodOptions
        | StreamMethodOptions
        | BodyResponseCallback<Schema$ListAuditSchedulesResponse>
        | BodyResponseCallback<Readable>,
      callback?:
        | BodyResponseCallback<Schema$ListAuditSchedulesResponse>
        | BodyResponseCallback<Readable>
    ):
      | void
      | Promise<GaxiosResponseWithHTTP2<Schema$ListAuditSchedulesResponse>>
      | Promise<GaxiosResponseWithHTTP2<Readable>> {
      let params = (paramsOrCallback ||
        {}) as Params$Resource$Projects$Locations$Auditschedules$List;
      let options = (optionsOrCallback || {}) as MethodOptions;

      if (typeof paramsOrCallback === 'function') {
        callback = paramsOrCallback;
        params = {} as Params$Resource$Projects$Locations$Auditschedules$List;
        options = {};
      }

      if (typeof optionsOrCallback === 'function') {
        callback = optionsOrCallback;
        options = {};
      }

      const rootUrl = options.rootUrl || 'https://auditmanager.googleapis.com/';
      const parameters = {
        options: Object.assign(
          {
            url: (rootUrl + '/v1/{+parent}/auditSchedules').replace(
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
        createAPIRequest<Schema$ListAuditSchedulesResponse>(
          parameters,
          callback as BodyResponseCallback<unknown>
        );
      } else {
        return createAPIRequest<Schema$ListAuditSchedulesResponse>(parameters);
      }
    }

    /**
     * Updates an existing audit schedule.
     * @example
     * ```js
     * // Before running the sample:
     * // - Enable the API at:
     * //   https://console.developers.google.com/apis/api/auditmanager.googleapis.com
     * // - Login into gcloud by running:
     * //   ```sh
     * //   $ gcloud auth application-default login
     * //   ```
     * // - Install the npm module by running:
     * //   ```sh
     * //   $ npm install googleapis
     * //   ```
     *
     * const {google} = require('googleapis');
     * const auditmanager = google.auditmanager('v1');
     *
     * async function main() {
     *   const auth = new google.auth.GoogleAuth({
     *     // Scopes can be specified either as an array or as a single, space-delimited string.
     *     scopes: [
     *       'https://www.googleapis.com/auth/cloud-auditmanager',
     *       'https://www.googleapis.com/auth/cloud-platform',
     *     ],
     *   });
     *
     *   // Acquire an auth client, and bind it to all future calls
     *   const authClient = await auth.getClient();
     *   google.options({auth: authClient});
     *
     *   // Do the magic
     *   const res = await auditmanager.projects.locations.auditSchedules.patch({
     *     // Identifier. Unique identifier for the audit schedule. Format: projects/{project\}/locations/{location\}/auditSchedules/{audit_schedule\} folders/{folder\}/locations/{location\}/auditSchedules/{audit_schedule\} organizations/{organization\}/locations/{location\}/auditSchedules/{audit_schedule\}
     *     name: 'projects/my-project/locations/my-location/auditSchedules/my-auditSchedule',
     *     // Optional. List of fields to update.
     *     updateMask: 'placeholder-value',
     *     // Optional. If `true`, only validates the request and does not update the audit schedule. This executes standard request validation (such as schema, framework existence, scope, and IAM checks) and skips the apply phase. Use this field for the following purposes: * **Infrastructure as Code (IaC)**: Allow tools like Terraform to run dry-run mutations (e.g., `terraform plan`) without creating real resources or incurring costs. * **User Interface Validation**: Enable real-time form and permission validation in custom UIs before submitting requests. * **CI/CD & Automation**: Test your scripts, permissions, and parameters safely without consuming resource quotas.
     *     validateOnly: 'placeholder-value',
     *
     *     // Request body metadata
     *     requestBody: {
     *       // request body parameters
     *       // {
     *       //   "complianceFramework": "my_complianceFramework",
     *       //   "createTime": "my_createTime",
     *       //   "displayName": "my_displayName",
     *       //   "errorMessage": "my_errorMessage",
     *       //   "gcsUri": "my_gcsUri",
     *       //   "lastTriggerTime": "my_lastTriggerTime",
     *       //   "name": "my_name",
     *       //   "nextRunTime": "my_nextRunTime",
     *       //   "parameterOverrides": {},
     *       //   "reportExportFormats": [],
     *       //   "reportFormat": "my_reportFormat",
     *       //   "scheduleConfig": {},
     *       //   "state": "my_state",
     *       //   "updateTime": "my_updateTime"
     *       // }
     *     },
     *   });
     *   console.log(res.data);
     *
     *   // Example response
     *   // {
     *   //   "complianceFramework": "my_complianceFramework",
     *   //   "createTime": "my_createTime",
     *   //   "displayName": "my_displayName",
     *   //   "errorMessage": "my_errorMessage",
     *   //   "gcsUri": "my_gcsUri",
     *   //   "lastTriggerTime": "my_lastTriggerTime",
     *   //   "name": "my_name",
     *   //   "nextRunTime": "my_nextRunTime",
     *   //   "parameterOverrides": {},
     *   //   "reportExportFormats": [],
     *   //   "reportFormat": "my_reportFormat",
     *   //   "scheduleConfig": {},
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
    patch(
      params: Params$Resource$Projects$Locations$Auditschedules$Patch,
      options: StreamMethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Readable>>;
    patch(
      params?: Params$Resource$Projects$Locations$Auditschedules$Patch,
      options?: MethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Schema$AuditSchedule>>;
    patch(
      params: Params$Resource$Projects$Locations$Auditschedules$Patch,
      options: StreamMethodOptions | BodyResponseCallback<Readable>,
      callback: BodyResponseCallback<Readable>
    ): void;
    patch(
      params: Params$Resource$Projects$Locations$Auditschedules$Patch,
      options: MethodOptions | BodyResponseCallback<Schema$AuditSchedule>,
      callback: BodyResponseCallback<Schema$AuditSchedule>
    ): void;
    patch(
      params: Params$Resource$Projects$Locations$Auditschedules$Patch,
      callback: BodyResponseCallback<Schema$AuditSchedule>
    ): void;
    patch(callback: BodyResponseCallback<Schema$AuditSchedule>): void;
    patch(
      paramsOrCallback?:
        | Params$Resource$Projects$Locations$Auditschedules$Patch
        | BodyResponseCallback<Schema$AuditSchedule>
        | BodyResponseCallback<Readable>,
      optionsOrCallback?:
        | MethodOptions
        | StreamMethodOptions
        | BodyResponseCallback<Schema$AuditSchedule>
        | BodyResponseCallback<Readable>,
      callback?:
        | BodyResponseCallback<Schema$AuditSchedule>
        | BodyResponseCallback<Readable>
    ):
      | void
      | Promise<GaxiosResponseWithHTTP2<Schema$AuditSchedule>>
      | Promise<GaxiosResponseWithHTTP2<Readable>> {
      let params = (paramsOrCallback ||
        {}) as Params$Resource$Projects$Locations$Auditschedules$Patch;
      let options = (optionsOrCallback || {}) as MethodOptions;

      if (typeof paramsOrCallback === 'function') {
        callback = paramsOrCallback;
        params = {} as Params$Resource$Projects$Locations$Auditschedules$Patch;
        options = {};
      }

      if (typeof optionsOrCallback === 'function') {
        callback = optionsOrCallback;
        options = {};
      }

      const rootUrl = options.rootUrl || 'https://auditmanager.googleapis.com/';
      const parameters = {
        options: Object.assign(
          {
            url: (rootUrl + '/v1/{+name}').replace(/([^:]\/)\/+/g, '$1'),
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
        createAPIRequest<Schema$AuditSchedule>(
          parameters,
          callback as BodyResponseCallback<unknown>
        );
      } else {
        return createAPIRequest<Schema$AuditSchedule>(parameters);
      }
    }
  }

  export interface Params$Resource$Projects$Locations$Auditschedules$Create extends StandardParameters {
    /**
     * Required. ID to use for the audit schedule, which becomes the final component of the audit schedule's resource name.
     */
    auditScheduleId?: string;
    /**
     * Required. Project, folder, or organization that this audit schedule is for, in one of the following formats: * `projects/{project\}/locations/{location\}` * `folders/{folder\}/locations/{location\}` * `organizations/{organization\}/locations/{location\}`
     */
    parent?: string;
    /**
     * Optional. If `true`, only validates the request and does not create the audit schedule. This executes standard request validation (such as schema, framework existence, scope, and IAM checks) and skips the apply phase. Use this field for the following purposes: * **Infrastructure as Code (IaC)**: Allow tools like Terraform to run dry-run mutations (e.g., `terraform plan`) without creating real resources or incurring costs. * **User Interface Validation**: Enable real-time form and permission validation in custom UIs before submitting requests. * **CI/CD & Automation**: Test your scripts, permissions, and parameters safely without consuming resource quotas.
     */
    validateOnly?: boolean;

    /**
     * Request body metadata
     */
    requestBody?: Schema$AuditSchedule;
  }
  export interface Params$Resource$Projects$Locations$Auditschedules$Get extends StandardParameters {
    /**
     * Required. Name of the audit schedule to retrieve, in one of the following formats: * `projects/{project\}/locations/{location\}/auditSchedules/{audit_schedule\}` * `folders/{folder\}/locations/{location\}/auditSchedules/{audit_schedule\}` * `organizations/{organization\}/locations/{location\}/auditSchedules/{audit_schedule\}`
     */
    name?: string;
  }
  export interface Params$Resource$Projects$Locations$Auditschedules$List extends StandardParameters {
    /**
     * Optional. Maximum number of items to return in a single page. The service might return fewer items than this value. If unspecified, the service picks an appropriate default. The maximum value is 100; values above 100 are reduced to 100.
     */
    pageSize?: number;
    /**
     * Optional. A page token, received from a previous call, to retrieve the next page of results.
     */
    pageToken?: string;
    /**
     * Required. Parent for the audit schedule, in one of the following formats: * `projects/{project\}/locations/{location\}` * `folders/{folder\}/locations/{location\}` * `organizations/{organization\}/locations/{location\}`
     */
    parent?: string;
  }
  export interface Params$Resource$Projects$Locations$Auditschedules$Patch extends StandardParameters {
    /**
     * Identifier. Unique identifier for the audit schedule. Format: projects/{project\}/locations/{location\}/auditSchedules/{audit_schedule\} folders/{folder\}/locations/{location\}/auditSchedules/{audit_schedule\} organizations/{organization\}/locations/{location\}/auditSchedules/{audit_schedule\}
     */
    name?: string;
    /**
     * Optional. List of fields to update.
     */
    updateMask?: string;
    /**
     * Optional. If `true`, only validates the request and does not update the audit schedule. This executes standard request validation (such as schema, framework existence, scope, and IAM checks) and skips the apply phase. Use this field for the following purposes: * **Infrastructure as Code (IaC)**: Allow tools like Terraform to run dry-run mutations (e.g., `terraform plan`) without creating real resources or incurring costs. * **User Interface Validation**: Enable real-time form and permission validation in custom UIs before submitting requests. * **CI/CD & Automation**: Test your scripts, permissions, and parameters safely without consuming resource quotas.
     */
    validateOnly?: boolean;

    /**
     * Request body metadata
     */
    requestBody?: Schema$AuditSchedule;
  }

  export class Resource$Projects$Locations$Auditscopereports {
    context: APIRequestContext;
    constructor(context: APIRequestContext) {
      this.context = context;
    }

    /**
     * Generates an audit scope report for the given standard. The report includes the following: * The technical attributes and constraints that Audit Manager uses to verify your compliance with a framework. * A list of Google Cloud services and resources that are within the scope of the framework.
     * @example
     * ```js
     * // Before running the sample:
     * // - Enable the API at:
     * //   https://console.developers.google.com/apis/api/auditmanager.googleapis.com
     * // - Login into gcloud by running:
     * //   ```sh
     * //   $ gcloud auth application-default login
     * //   ```
     * // - Install the npm module by running:
     * //   ```sh
     * //   $ npm install googleapis
     * //   ```
     *
     * const {google} = require('googleapis');
     * const auditmanager = google.auditmanager('v1');
     *
     * async function main() {
     *   const auth = new google.auth.GoogleAuth({
     *     // Scopes can be specified either as an array or as a single, space-delimited string.
     *     scopes: [
     *       'https://www.googleapis.com/auth/cloud-auditmanager',
     *       'https://www.googleapis.com/auth/cloud-platform',
     *     ],
     *   });
     *
     *   // Acquire an auth client, and bind it to all future calls
     *   const authClient = await auth.getClient();
     *   google.options({auth: authClient});
     *
     *   // Do the magic
     *   const res = await auditmanager.projects.locations.auditScopeReports.generate({
     *     // Required. Project or folder that the audit scope report is generated for, in one of the following formats: * `projects/{project\}/locations/{location\}` * `folders/{folder\}/locations/{location\}` * `organizations/{organization\}/locations/{location\}`
     *     scope: 'projects/my-project/locations/my-location',
     *
     *     // Request body metadata
     *     requestBody: {
     *       // request body parameters
     *       // {
     *       //   "complianceFramework": "my_complianceFramework",
     *       //   "complianceStandard": "my_complianceStandard",
     *       //   "parameterOverrides": {},
     *       //   "reportFormat": "my_reportFormat",
     *       //   "validateOnly": false
     *       // }
     *     },
     *   });
     *   console.log(res.data);
     *
     *   // Example response
     *   // {
     *   //   "name": "my_name",
     *   //   "scopeReportContents": "my_scopeReportContents"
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
    generate(
      params: Params$Resource$Projects$Locations$Auditscopereports$Generate,
      options: StreamMethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Readable>>;
    generate(
      params?: Params$Resource$Projects$Locations$Auditscopereports$Generate,
      options?: MethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Schema$AuditScopeReport>>;
    generate(
      params: Params$Resource$Projects$Locations$Auditscopereports$Generate,
      options: StreamMethodOptions | BodyResponseCallback<Readable>,
      callback: BodyResponseCallback<Readable>
    ): void;
    generate(
      params: Params$Resource$Projects$Locations$Auditscopereports$Generate,
      options: MethodOptions | BodyResponseCallback<Schema$AuditScopeReport>,
      callback: BodyResponseCallback<Schema$AuditScopeReport>
    ): void;
    generate(
      params: Params$Resource$Projects$Locations$Auditscopereports$Generate,
      callback: BodyResponseCallback<Schema$AuditScopeReport>
    ): void;
    generate(callback: BodyResponseCallback<Schema$AuditScopeReport>): void;
    generate(
      paramsOrCallback?:
        | Params$Resource$Projects$Locations$Auditscopereports$Generate
        | BodyResponseCallback<Schema$AuditScopeReport>
        | BodyResponseCallback<Readable>,
      optionsOrCallback?:
        | MethodOptions
        | StreamMethodOptions
        | BodyResponseCallback<Schema$AuditScopeReport>
        | BodyResponseCallback<Readable>,
      callback?:
        | BodyResponseCallback<Schema$AuditScopeReport>
        | BodyResponseCallback<Readable>
    ):
      | void
      | Promise<GaxiosResponseWithHTTP2<Schema$AuditScopeReport>>
      | Promise<GaxiosResponseWithHTTP2<Readable>> {
      let params = (paramsOrCallback ||
        {}) as Params$Resource$Projects$Locations$Auditscopereports$Generate;
      let options = (optionsOrCallback || {}) as MethodOptions;

      if (typeof paramsOrCallback === 'function') {
        callback = paramsOrCallback;
        params =
          {} as Params$Resource$Projects$Locations$Auditscopereports$Generate;
        options = {};
      }

      if (typeof optionsOrCallback === 'function') {
        callback = optionsOrCallback;
        options = {};
      }

      const rootUrl = options.rootUrl || 'https://auditmanager.googleapis.com/';
      const parameters = {
        options: Object.assign(
          {
            url: (rootUrl + '/v1/{+scope}/auditScopeReports:generate').replace(
              /([^:]\/)\/+/g,
              '$1'
            ),
            method: 'POST',
            apiVersion: '',
          },
          options
        ),
        params,
        requiredParams: ['scope'],
        pathParams: ['scope'],
        context: this.context,
      };
      if (callback) {
        createAPIRequest<Schema$AuditScopeReport>(
          parameters,
          callback as BodyResponseCallback<unknown>
        );
      } else {
        return createAPIRequest<Schema$AuditScopeReport>(parameters);
      }
    }
  }

  export interface Params$Resource$Projects$Locations$Auditscopereports$Generate extends StandardParameters {
    /**
     * Required. Project or folder that the audit scope report is generated for, in one of the following formats: * `projects/{project\}/locations/{location\}` * `folders/{folder\}/locations/{location\}` * `organizations/{organization\}/locations/{location\}`
     */
    scope?: string;

    /**
     * Request body metadata
     */
    requestBody?: Schema$GenerateAuditScopeReportRequest;
  }

  export class Resource$Projects$Locations$Operationdetails {
    context: APIRequestContext;
    constructor(context: APIRequestContext) {
      this.context = context;
    }

    /**
     * Gets details about the long-running operation to generate audit reports.
     * @example
     * ```js
     * // Before running the sample:
     * // - Enable the API at:
     * //   https://console.developers.google.com/apis/api/auditmanager.googleapis.com
     * // - Login into gcloud by running:
     * //   ```sh
     * //   $ gcloud auth application-default login
     * //   ```
     * // - Install the npm module by running:
     * //   ```sh
     * //   $ npm install googleapis
     * //   ```
     *
     * const {google} = require('googleapis');
     * const auditmanager = google.auditmanager('v1');
     *
     * async function main() {
     *   const auth = new google.auth.GoogleAuth({
     *     // Scopes can be specified either as an array or as a single, space-delimited string.
     *     scopes: [
     *       'https://www.googleapis.com/auth/cloud-auditmanager',
     *       'https://www.googleapis.com/auth/cloud-platform',
     *     ],
     *   });
     *
     *   // Acquire an auth client, and bind it to all future calls
     *   const authClient = await auth.getClient();
     *   google.options({auth: authClient});
     *
     *   // Do the magic
     *   const res = await auditmanager.projects.locations.operationDetails.get({
     *     // The name of the operation resource.
     *     name: 'projects/my-project/locations/my-location/operationDetails/my-operationDetail',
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
      params: Params$Resource$Projects$Locations$Operationdetails$Get,
      options: StreamMethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Readable>>;
    get(
      params?: Params$Resource$Projects$Locations$Operationdetails$Get,
      options?: MethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Schema$Operation>>;
    get(
      params: Params$Resource$Projects$Locations$Operationdetails$Get,
      options: StreamMethodOptions | BodyResponseCallback<Readable>,
      callback: BodyResponseCallback<Readable>
    ): void;
    get(
      params: Params$Resource$Projects$Locations$Operationdetails$Get,
      options: MethodOptions | BodyResponseCallback<Schema$Operation>,
      callback: BodyResponseCallback<Schema$Operation>
    ): void;
    get(
      params: Params$Resource$Projects$Locations$Operationdetails$Get,
      callback: BodyResponseCallback<Schema$Operation>
    ): void;
    get(callback: BodyResponseCallback<Schema$Operation>): void;
    get(
      paramsOrCallback?:
        | Params$Resource$Projects$Locations$Operationdetails$Get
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
        {}) as Params$Resource$Projects$Locations$Operationdetails$Get;
      let options = (optionsOrCallback || {}) as MethodOptions;

      if (typeof paramsOrCallback === 'function') {
        callback = paramsOrCallback;
        params = {} as Params$Resource$Projects$Locations$Operationdetails$Get;
        options = {};
      }

      if (typeof optionsOrCallback === 'function') {
        callback = optionsOrCallback;
        options = {};
      }

      const rootUrl = options.rootUrl || 'https://auditmanager.googleapis.com/';
      const parameters = {
        options: Object.assign(
          {
            url: (rootUrl + '/v1/{+name}').replace(/([^:]\/)\/+/g, '$1'),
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
  }

  export interface Params$Resource$Projects$Locations$Operationdetails$Get extends StandardParameters {
    /**
     * The name of the operation resource.
     */
    name?: string;
  }

  export class Resource$Projects$Locations$Operationids {
    context: APIRequestContext;
    constructor(context: APIRequestContext) {
      this.context = context;
    }

    /**
     * Gets details about the long-running operation to generate audit reports.
     * @example
     * ```js
     * // Before running the sample:
     * // - Enable the API at:
     * //   https://console.developers.google.com/apis/api/auditmanager.googleapis.com
     * // - Login into gcloud by running:
     * //   ```sh
     * //   $ gcloud auth application-default login
     * //   ```
     * // - Install the npm module by running:
     * //   ```sh
     * //   $ npm install googleapis
     * //   ```
     *
     * const {google} = require('googleapis');
     * const auditmanager = google.auditmanager('v1');
     *
     * async function main() {
     *   const auth = new google.auth.GoogleAuth({
     *     // Scopes can be specified either as an array or as a single, space-delimited string.
     *     scopes: [
     *       'https://www.googleapis.com/auth/cloud-auditmanager',
     *       'https://www.googleapis.com/auth/cloud-platform',
     *     ],
     *   });
     *
     *   // Acquire an auth client, and bind it to all future calls
     *   const authClient = await auth.getClient();
     *   google.options({auth: authClient});
     *
     *   // Do the magic
     *   const res = await auditmanager.projects.locations.operationIds.get({
     *     // The name of the operation resource.
     *     name: 'projects/my-project/locations/my-location/operationIds/my-operationId',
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
      params: Params$Resource$Projects$Locations$Operationids$Get,
      options: StreamMethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Readable>>;
    get(
      params?: Params$Resource$Projects$Locations$Operationids$Get,
      options?: MethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Schema$Operation>>;
    get(
      params: Params$Resource$Projects$Locations$Operationids$Get,
      options: StreamMethodOptions | BodyResponseCallback<Readable>,
      callback: BodyResponseCallback<Readable>
    ): void;
    get(
      params: Params$Resource$Projects$Locations$Operationids$Get,
      options: MethodOptions | BodyResponseCallback<Schema$Operation>,
      callback: BodyResponseCallback<Schema$Operation>
    ): void;
    get(
      params: Params$Resource$Projects$Locations$Operationids$Get,
      callback: BodyResponseCallback<Schema$Operation>
    ): void;
    get(callback: BodyResponseCallback<Schema$Operation>): void;
    get(
      paramsOrCallback?:
        | Params$Resource$Projects$Locations$Operationids$Get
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
        {}) as Params$Resource$Projects$Locations$Operationids$Get;
      let options = (optionsOrCallback || {}) as MethodOptions;

      if (typeof paramsOrCallback === 'function') {
        callback = paramsOrCallback;
        params = {} as Params$Resource$Projects$Locations$Operationids$Get;
        options = {};
      }

      if (typeof optionsOrCallback === 'function') {
        callback = optionsOrCallback;
        options = {};
      }

      const rootUrl = options.rootUrl || 'https://auditmanager.googleapis.com/';
      const parameters = {
        options: Object.assign(
          {
            url: (rootUrl + '/v1/{+name}').replace(/([^:]\/)\/+/g, '$1'),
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
  }

  export interface Params$Resource$Projects$Locations$Operationids$Get extends StandardParameters {
    /**
     * The name of the operation resource.
     */
    name?: string;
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
     * //   https://console.developers.google.com/apis/api/auditmanager.googleapis.com
     * // - Login into gcloud by running:
     * //   ```sh
     * //   $ gcloud auth application-default login
     * //   ```
     * // - Install the npm module by running:
     * //   ```sh
     * //   $ npm install googleapis
     * //   ```
     *
     * const {google} = require('googleapis');
     * const auditmanager = google.auditmanager('v1');
     *
     * async function main() {
     *   const auth = new google.auth.GoogleAuth({
     *     // Scopes can be specified either as an array or as a single, space-delimited string.
     *     scopes: [
     *       'https://www.googleapis.com/auth/cloud-auditmanager',
     *       'https://www.googleapis.com/auth/cloud-platform',
     *     ],
     *   });
     *
     *   // Acquire an auth client, and bind it to all future calls
     *   const authClient = await auth.getClient();
     *   google.options({auth: authClient});
     *
     *   // Do the magic
     *   const res = await auditmanager.projects.locations.operations.cancel({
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

      const rootUrl = options.rootUrl || 'https://auditmanager.googleapis.com/';
      const parameters = {
        options: Object.assign(
          {
            url: (rootUrl + '/v1/{+name}:cancel').replace(/([^:]\/)\/+/g, '$1'),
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
     * //   https://console.developers.google.com/apis/api/auditmanager.googleapis.com
     * // - Login into gcloud by running:
     * //   ```sh
     * //   $ gcloud auth application-default login
     * //   ```
     * // - Install the npm module by running:
     * //   ```sh
     * //   $ npm install googleapis
     * //   ```
     *
     * const {google} = require('googleapis');
     * const auditmanager = google.auditmanager('v1');
     *
     * async function main() {
     *   const auth = new google.auth.GoogleAuth({
     *     // Scopes can be specified either as an array or as a single, space-delimited string.
     *     scopes: [
     *       'https://www.googleapis.com/auth/cloud-auditmanager',
     *       'https://www.googleapis.com/auth/cloud-platform',
     *     ],
     *   });
     *
     *   // Acquire an auth client, and bind it to all future calls
     *   const authClient = await auth.getClient();
     *   google.options({auth: authClient});
     *
     *   // Do the magic
     *   const res = await auditmanager.projects.locations.operations.delete({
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

      const rootUrl = options.rootUrl || 'https://auditmanager.googleapis.com/';
      const parameters = {
        options: Object.assign(
          {
            url: (rootUrl + '/v1/{+name}').replace(/([^:]\/)\/+/g, '$1'),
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
     * //   https://console.developers.google.com/apis/api/auditmanager.googleapis.com
     * // - Login into gcloud by running:
     * //   ```sh
     * //   $ gcloud auth application-default login
     * //   ```
     * // - Install the npm module by running:
     * //   ```sh
     * //   $ npm install googleapis
     * //   ```
     *
     * const {google} = require('googleapis');
     * const auditmanager = google.auditmanager('v1');
     *
     * async function main() {
     *   const auth = new google.auth.GoogleAuth({
     *     // Scopes can be specified either as an array or as a single, space-delimited string.
     *     scopes: [
     *       'https://www.googleapis.com/auth/cloud-auditmanager',
     *       'https://www.googleapis.com/auth/cloud-platform',
     *     ],
     *   });
     *
     *   // Acquire an auth client, and bind it to all future calls
     *   const authClient = await auth.getClient();
     *   google.options({auth: authClient});
     *
     *   // Do the magic
     *   const res = await auditmanager.projects.locations.operations.get({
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

      const rootUrl = options.rootUrl || 'https://auditmanager.googleapis.com/';
      const parameters = {
        options: Object.assign(
          {
            url: (rootUrl + '/v1/{+name}').replace(/([^:]\/)\/+/g, '$1'),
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
     * //   https://console.developers.google.com/apis/api/auditmanager.googleapis.com
     * // - Login into gcloud by running:
     * //   ```sh
     * //   $ gcloud auth application-default login
     * //   ```
     * // - Install the npm module by running:
     * //   ```sh
     * //   $ npm install googleapis
     * //   ```
     *
     * const {google} = require('googleapis');
     * const auditmanager = google.auditmanager('v1');
     *
     * async function main() {
     *   const auth = new google.auth.GoogleAuth({
     *     // Scopes can be specified either as an array or as a single, space-delimited string.
     *     scopes: [
     *       'https://www.googleapis.com/auth/cloud-auditmanager',
     *       'https://www.googleapis.com/auth/cloud-platform',
     *     ],
     *   });
     *
     *   // Acquire an auth client, and bind it to all future calls
     *   const authClient = await auth.getClient();
     *   google.options({auth: authClient});
     *
     *   // Do the magic
     *   const res = await auditmanager.projects.locations.operations.list({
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

      const rootUrl = options.rootUrl || 'https://auditmanager.googleapis.com/';
      const parameters = {
        options: Object.assign(
          {
            url: (rootUrl + '/v1/{+name}/operations').replace(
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

  export class Resource$Projects$Locations$Resourceenrollmentstatuses {
    context: APIRequestContext;
    constructor(context: APIRequestContext) {
      this.context = context;
    }

    /**
     * Gets a resource and its enrollment status.
     * @example
     * ```js
     * // Before running the sample:
     * // - Enable the API at:
     * //   https://console.developers.google.com/apis/api/auditmanager.googleapis.com
     * // - Login into gcloud by running:
     * //   ```sh
     * //   $ gcloud auth application-default login
     * //   ```
     * // - Install the npm module by running:
     * //   ```sh
     * //   $ npm install googleapis
     * //   ```
     *
     * const {google} = require('googleapis');
     * const auditmanager = google.auditmanager('v1');
     *
     * async function main() {
     *   const auth = new google.auth.GoogleAuth({
     *     // Scopes can be specified either as an array or as a single, space-delimited string.
     *     scopes: [
     *       'https://www.googleapis.com/auth/cloud-auditmanager',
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
     *     await auditmanager.projects.locations.resourceEnrollmentStatuses.get({
     *       // Required. Name of the resource enrollment status, in one of the following formats: * `folders/{folder\}/locations/{location\}/resourceEnrollmentStatuses/{resource_enrollment_status\}` * `projects/{project\}/locations/{location\}/resourceEnrollmentStatuses/{resource_enrollment_status\}` * `organizations/{organization\}/locations/{location\}/resourceEnrollmentStatuses/{resource_enrollment_status\}`
     *       name: 'projects/my-project/locations/my-location/resourceEnrollmentStatuses/my-resourceEnrollmentStatuse',
     *     });
     *   console.log(res.data);
     *
     *   // Example response
     *   // {
     *   //   "displayName": "my_displayName",
     *   //   "enrolled": false,
     *   //   "enrollment": {},
     *   //   "enrollmentState": "my_enrollmentState",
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
      params: Params$Resource$Projects$Locations$Resourceenrollmentstatuses$Get,
      options: StreamMethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Readable>>;
    get(
      params?: Params$Resource$Projects$Locations$Resourceenrollmentstatuses$Get,
      options?: MethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Schema$ResourceEnrollmentStatus>>;
    get(
      params: Params$Resource$Projects$Locations$Resourceenrollmentstatuses$Get,
      options: StreamMethodOptions | BodyResponseCallback<Readable>,
      callback: BodyResponseCallback<Readable>
    ): void;
    get(
      params: Params$Resource$Projects$Locations$Resourceenrollmentstatuses$Get,
      options:
        MethodOptions | BodyResponseCallback<Schema$ResourceEnrollmentStatus>,
      callback: BodyResponseCallback<Schema$ResourceEnrollmentStatus>
    ): void;
    get(
      params: Params$Resource$Projects$Locations$Resourceenrollmentstatuses$Get,
      callback: BodyResponseCallback<Schema$ResourceEnrollmentStatus>
    ): void;
    get(callback: BodyResponseCallback<Schema$ResourceEnrollmentStatus>): void;
    get(
      paramsOrCallback?:
        | Params$Resource$Projects$Locations$Resourceenrollmentstatuses$Get
        | BodyResponseCallback<Schema$ResourceEnrollmentStatus>
        | BodyResponseCallback<Readable>,
      optionsOrCallback?:
        | MethodOptions
        | StreamMethodOptions
        | BodyResponseCallback<Schema$ResourceEnrollmentStatus>
        | BodyResponseCallback<Readable>,
      callback?:
        | BodyResponseCallback<Schema$ResourceEnrollmentStatus>
        | BodyResponseCallback<Readable>
    ):
      | void
      | Promise<GaxiosResponseWithHTTP2<Schema$ResourceEnrollmentStatus>>
      | Promise<GaxiosResponseWithHTTP2<Readable>> {
      let params = (paramsOrCallback ||
        {}) as Params$Resource$Projects$Locations$Resourceenrollmentstatuses$Get;
      let options = (optionsOrCallback || {}) as MethodOptions;

      if (typeof paramsOrCallback === 'function') {
        callback = paramsOrCallback;
        params =
          {} as Params$Resource$Projects$Locations$Resourceenrollmentstatuses$Get;
        options = {};
      }

      if (typeof optionsOrCallback === 'function') {
        callback = optionsOrCallback;
        options = {};
      }

      const rootUrl = options.rootUrl || 'https://auditmanager.googleapis.com/';
      const parameters = {
        options: Object.assign(
          {
            url: (rootUrl + '/v1/{+name}').replace(/([^:]\/)\/+/g, '$1'),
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
        createAPIRequest<Schema$ResourceEnrollmentStatus>(
          parameters,
          callback as BodyResponseCallback<unknown>
        );
      } else {
        return createAPIRequest<Schema$ResourceEnrollmentStatus>(parameters);
      }
    }
  }

  export interface Params$Resource$Projects$Locations$Resourceenrollmentstatuses$Get extends StandardParameters {
    /**
     * Required. Name of the resource enrollment status, in one of the following formats: * `folders/{folder\}/locations/{location\}/resourceEnrollmentStatuses/{resource_enrollment_status\}` * `projects/{project\}/locations/{location\}/resourceEnrollmentStatuses/{resource_enrollment_status\}` * `organizations/{organization\}/locations/{location\}/resourceEnrollmentStatuses/{resource_enrollment_status\}`
     */
    name?: string;
  }

  export class Resource$Projects$Locations$Standards {
    context: APIRequestContext;
    controls: Resource$Projects$Locations$Standards$Controls;
    constructor(context: APIRequestContext) {
      this.context = context;
      this.controls = new Resource$Projects$Locations$Standards$Controls(
        this.context
      );
    }
  }

  export class Resource$Projects$Locations$Standards$Controls {
    context: APIRequestContext;
    constructor(context: APIRequestContext) {
      this.context = context;
    }

    /**
     * Lists the controls that you must implement to become compliant to a regulatory standard.
     * @example
     * ```js
     * // Before running the sample:
     * // - Enable the API at:
     * //   https://console.developers.google.com/apis/api/auditmanager.googleapis.com
     * // - Login into gcloud by running:
     * //   ```sh
     * //   $ gcloud auth application-default login
     * //   ```
     * // - Install the npm module by running:
     * //   ```sh
     * //   $ npm install googleapis
     * //   ```
     *
     * const {google} = require('googleapis');
     * const auditmanager = google.auditmanager('v1');
     *
     * async function main() {
     *   const auth = new google.auth.GoogleAuth({
     *     // Scopes can be specified either as an array or as a single, space-delimited string.
     *     scopes: [
     *       'https://www.googleapis.com/auth/cloud-auditmanager',
     *       'https://www.googleapis.com/auth/cloud-platform',
     *     ],
     *   });
     *
     *   // Acquire an auth client, and bind it to all future calls
     *   const authClient = await auth.getClient();
     *   google.options({auth: authClient});
     *
     *   // Do the magic
     *   const res = await auditmanager.projects.locations.standards.controls.list({
     *     // Optional. Maximum number of items to return in a single page. The service might return fewer items than this value. If unspecified, the service picks an appropriate default. The maximum value is 100; values above 100 are reduced to 100.
     *     pageSize: 'placeholder-value',
     *     // Optional. A page token, received from a previous call, to retrieve the next page of results.
     *     pageToken: 'placeholder-value',
     *     // Required. Standard to list controls for, in one of the following formats: * `projects/{project\}/locations/{location\}/standards/{standard\}` * `folders/{folder\}/locations/{location\}/standards/{standard\}` * `organizations/{organization\}/locations/{location\}/standards/{standard\}`
     *     parent: 'projects/my-project/locations/my-location/standards/my-standard',
     *   });
     *   console.log(res.data);
     *
     *   // Example response
     *   // {
     *   //   "controls": [],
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
      params: Params$Resource$Projects$Locations$Standards$Controls$List,
      options: StreamMethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Readable>>;
    list(
      params?: Params$Resource$Projects$Locations$Standards$Controls$List,
      options?: MethodOptions
    ): Promise<GaxiosResponseWithHTTP2<Schema$ListControlsResponse>>;
    list(
      params: Params$Resource$Projects$Locations$Standards$Controls$List,
      options: StreamMethodOptions | BodyResponseCallback<Readable>,
      callback: BodyResponseCallback<Readable>
    ): void;
    list(
      params: Params$Resource$Projects$Locations$Standards$Controls$List,
      options:
        MethodOptions | BodyResponseCallback<Schema$ListControlsResponse>,
      callback: BodyResponseCallback<Schema$ListControlsResponse>
    ): void;
    list(
      params: Params$Resource$Projects$Locations$Standards$Controls$List,
      callback: BodyResponseCallback<Schema$ListControlsResponse>
    ): void;
    list(callback: BodyResponseCallback<Schema$ListControlsResponse>): void;
    list(
      paramsOrCallback?:
        | Params$Resource$Projects$Locations$Standards$Controls$List
        | BodyResponseCallback<Schema$ListControlsResponse>
        | BodyResponseCallback<Readable>,
      optionsOrCallback?:
        | MethodOptions
        | StreamMethodOptions
        | BodyResponseCallback<Schema$ListControlsResponse>
        | BodyResponseCallback<Readable>,
      callback?:
        | BodyResponseCallback<Schema$ListControlsResponse>
        | BodyResponseCallback<Readable>
    ):
      | void
      | Promise<GaxiosResponseWithHTTP2<Schema$ListControlsResponse>>
      | Promise<GaxiosResponseWithHTTP2<Readable>> {
      let params = (paramsOrCallback ||
        {}) as Params$Resource$Projects$Locations$Standards$Controls$List;
      let options = (optionsOrCallback || {}) as MethodOptions;

      if (typeof paramsOrCallback === 'function') {
        callback = paramsOrCallback;
        params =
          {} as Params$Resource$Projects$Locations$Standards$Controls$List;
        options = {};
      }

      if (typeof optionsOrCallback === 'function') {
        callback = optionsOrCallback;
        options = {};
      }

      const rootUrl = options.rootUrl || 'https://auditmanager.googleapis.com/';
      const parameters = {
        options: Object.assign(
          {
            url: (rootUrl + '/v1/{+parent}/controls').replace(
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
        createAPIRequest<Schema$ListControlsResponse>(
          parameters,
          callback as BodyResponseCallback<unknown>
        );
      } else {
        return createAPIRequest<Schema$ListControlsResponse>(parameters);
      }
    }
  }

  export interface Params$Resource$Projects$Locations$Standards$Controls$List extends StandardParameters {
    /**
     * Optional. Maximum number of items to return in a single page. The service might return fewer items than this value. If unspecified, the service picks an appropriate default. The maximum value is 100; values above 100 are reduced to 100.
     */
    pageSize?: number;
    /**
     * Optional. A page token, received from a previous call, to retrieve the next page of results.
     */
    pageToken?: string;
    /**
     * Required. Standard to list controls for, in one of the following formats: * `projects/{project\}/locations/{location\}/standards/{standard\}` * `folders/{folder\}/locations/{location\}/standards/{standard\}` * `organizations/{organization\}/locations/{location\}/standards/{standard\}`
     */
    parent?: string;
  }
}
