import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace flagIncidentFromEvaluation {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    cascadeDepth: {
      displayName: 'CascadeDepth';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    detectedAt: {
      displayName: 'DetectedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    incidentId: {
      displayName: 'IncidentId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    incidentSeverity: {
      displayName: 'IncidentSeverity';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isResolved: {
      displayName: 'IsResolved';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Creates an IncidentRecord when the innen scoring phase detects a criticality, cascade, or cycle anomaly.
   */
  export interface Params {
    readonly cascadeDepth: ActionParam.PrimitiveType<'integer'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly detectedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly incidentId: ActionParam.PrimitiveType<'string'>;

    readonly incidentSeverity: ActionParam.PrimitiveType<'string'>;

    readonly isResolved?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Creates an IncidentRecord when the innen scoring phase detects a criticality, cascade, or cycle anomaly.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: flagIncidentFromEvaluation.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<flagIncidentFromEvaluation.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Creates an IncidentRecord when the innen scoring phase detects a criticality, cascade, or cycle anomaly.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"integer">} cascadeDepth
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"timestamp">} detectedAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} incidentId
 * @param {ActionParam.PrimitiveType<"string">} incidentSeverity
 * @param {ActionParam.PrimitiveType<"boolean">} [isResolved]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface flagIncidentFromEvaluation extends ActionDefinition<flagIncidentFromEvaluation.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'flagIncidentFromEvaluation';
    description: 'Creates an IncidentRecord when the innen scoring phase detects a criticality, cascade, or cycle anomaly.';
    displayName: 'Flag Incident from Evaluation';
    modifiedEntities: {
      IncidentRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: flagIncidentFromEvaluation.ParamsDefinition;
    rid: 'ri.action.flag-incident-from-evaluation';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'flag-incident-from-evaluation';

    signatures: flagIncidentFromEvaluation.Signatures;
  };
  apiName: 'flagIncidentFromEvaluation';
  type: 'action';
  unsanitizedApiName: 'flag-incident-from-evaluation';
  osdkMetadata: typeof $osdkMetadata;
}

export const flagIncidentFromEvaluation: flagIncidentFromEvaluation = {
  apiName: 'flagIncidentFromEvaluation',
  type: 'action',
  unsanitizedApiName: 'flag-incident-from-evaluation',
  osdkMetadata: $osdkMetadata,
};
