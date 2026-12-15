import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { EventObservation } from './EventObservation.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace IncidentRecord {
  export type PropertyKeys =
    | 'cascadeDepth'
    | 'createdAt'
    | 'detectedAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'incidentId'
    | 'incidentSeverity'
    | 'isResolved'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly triggeringEvents: EventObservation.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CascadeDepth'
     */
    readonly cascadeDepth: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'DetectedAt'
     */
    readonly detectedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IncidentId'
     */
    readonly incidentId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'IncidentSeverity'
     */
    readonly incidentSeverity: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IsResolved'
     */
    readonly isResolved: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<IncidentRecord, IncidentRecord.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof IncidentRecord.Props = keyof IncidentRecord.Props,
  > = $Osdk.Instance<IncidentRecord, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof IncidentRecord.Props = keyof IncidentRecord.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface IncidentRecord extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'IncidentRecord';
  primaryKeyApiName: 'incidentId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: IncidentRecord.ObjectSet;
    props: IncidentRecord.Props;
    linksType: IncidentRecord.Links;
    strictProps: IncidentRecord.StrictProps;
    requiredProps: 'incidentId';
    apiName: 'IncidentRecord';
    description: 'An anomaly, failure, or notable disruption in the dependency graph, flagged during the evaluate-decide cycle.';
    displayName: 'Incident Record';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      DomainGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      DomainGovernedArtifact: {};
    };
    links: {
      triggeringEvents: $ObjectMetadata.Link<EventObservation, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'incidentId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CascadeDepth'
       */
      cascadeDepth: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'DetectedAt'
       */
      detectedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IncidentId'
       */
      incidentId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IncidentSeverity'
       */
      incidentSeverity: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsResolved'
       */
      isResolved: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.IncidentRecord';
    status: 'ACTIVE';
    titleProperty: 'incidentId';
    type: 'object';
    visibility: undefined;
  };
}

export const IncidentRecord = {
  type: 'object',
  apiName: 'IncidentRecord',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'incidentId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.IncidentRecord',
  },
} satisfies IncidentRecord & { internalDoNotUseMetadata: { rid: string } } as IncidentRecord;
