import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace captureWorkspaceSnapshot {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    changeCount: {
      displayName: 'ChangeCount';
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
    isBaseline: {
      displayName: 'IsBaseline';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    ledgerEntryId: {
      displayName: 'LedgerEntryId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    snapshotDate: {
      displayName: 'SnapshotDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    snapshotId: {
      displayName: 'SnapshotId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    snapshotLabel: {
      displayName: 'SnapshotLabel';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
   * Records a point-in-time workspace snapshot to support historical slicing and change tracking.
   */
  export interface Params {
    readonly changeCount: ActionParam.PrimitiveType<'integer'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isBaseline?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly ledgerEntryId?: ActionParam.PrimitiveType<'string'> | null;

    readonly snapshotDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly snapshotId: ActionParam.PrimitiveType<'string'>;

    readonly snapshotLabel: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Records a point-in-time workspace snapshot to support historical slicing and change tracking.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: captureWorkspaceSnapshot.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<captureWorkspaceSnapshot.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Records a point-in-time workspace snapshot to support historical slicing and change tracking.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"integer">} changeCount
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isBaseline]
 * @param {ActionParam.PrimitiveType<"string">} [ledgerEntryId]
 * @param {ActionParam.PrimitiveType<"timestamp">} snapshotDate
 * @param {ActionParam.PrimitiveType<"string">} snapshotId
 * @param {ActionParam.PrimitiveType<"string">} snapshotLabel
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface captureWorkspaceSnapshot extends ActionDefinition<captureWorkspaceSnapshot.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'captureWorkspaceSnapshot';
    description: 'Records a point-in-time workspace snapshot to support historical slicing and change tracking.';
    displayName: 'Capture Workspace Snapshot';
    modifiedEntities: {
      WorkspaceSnapshot: {
        created: true;
        modified: false;
      };
    };
    parameters: captureWorkspaceSnapshot.ParamsDefinition;
    rid: 'ri.action.capture-workspace-snapshot';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'capture-workspace-snapshot';

    signatures: captureWorkspaceSnapshot.Signatures;
  };
  apiName: 'captureWorkspaceSnapshot';
  type: 'action';
  unsanitizedApiName: 'capture-workspace-snapshot';
  osdkMetadata: typeof $osdkMetadata;
}

export const captureWorkspaceSnapshot: captureWorkspaceSnapshot = {
  apiName: 'captureWorkspaceSnapshot',
  type: 'action',
  unsanitizedApiName: 'capture-workspace-snapshot',
  osdkMetadata: $osdkMetadata,
};
