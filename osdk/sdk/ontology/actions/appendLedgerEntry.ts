import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace appendLedgerEntry {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    corporaIngested: {
      displayName: 'CorporaIngested';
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
    cycleTimestamp: {
      displayName: 'CycleTimestamp';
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
    entitiesTouched: {
      displayName: 'EntitiesTouched';
      multiplicity: false;
      nullable: false;
      type: 'integer';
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
    ledgerEntryId: {
      displayName: 'LedgerEntryId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    reportSummary: {
      displayName: 'ReportSummary';
      multiplicity: false;
      nullable: true;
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
   * Appends a new entry to the evidence ledger after a complete observe-evaluate-decide-act cycle.
   */
  export interface Params {
    readonly corporaIngested: ActionParam.PrimitiveType<'integer'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly cycleTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entitiesTouched: ActionParam.PrimitiveType<'integer'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly ledgerEntryId: ActionParam.PrimitiveType<'string'>;

    readonly reportSummary?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Appends a new entry to the evidence ledger after a complete observe-evaluate-decide-act cycle.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: appendLedgerEntry.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<appendLedgerEntry.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Appends a new entry to the evidence ledger after a complete observe-evaluate-decide-act cycle.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"integer">} corporaIngested
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"timestamp">} cycleTimestamp
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"integer">} entitiesTouched
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} ledgerEntryId
 * @param {ActionParam.PrimitiveType<"string">} [reportSummary]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface appendLedgerEntry extends ActionDefinition<appendLedgerEntry.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'appendLedgerEntry';
    description: 'Appends a new entry to the evidence ledger after a complete observe-evaluate-decide-act cycle.';
    displayName: 'Append Ledger Entry';
    modifiedEntities: {
      LedgerEntry: {
        created: true;
        modified: false;
      };
    };
    parameters: appendLedgerEntry.ParamsDefinition;
    rid: 'ri.action.append-ledger-entry';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'append-ledger-entry';

    signatures: appendLedgerEntry.Signatures;
  };
  apiName: 'appendLedgerEntry';
  type: 'action';
  unsanitizedApiName: 'append-ledger-entry';
  osdkMetadata: typeof $osdkMetadata;
}

export const appendLedgerEntry: appendLedgerEntry = {
  apiName: 'appendLedgerEntry',
  type: 'action',
  unsanitizedApiName: 'append-ledger-entry',
  osdkMetadata: $osdkMetadata,
};
