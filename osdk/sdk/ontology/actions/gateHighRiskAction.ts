import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace gateHighRiskAction {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    activeGateCount: {
      displayName: 'ActiveGateCount';
      multiplicity: false;
      nullable: true;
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
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
    governorLevel: {
      displayName: 'GovernorLevel';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    lastGateTimestamp: {
      displayName: 'LastGateTimestamp';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    signOffRequired: {
      displayName: 'SignOffRequired';
      multiplicity: false;
      nullable: false;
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
   * Evaluates whether a proposed action exceeds the governor's safety-critical threshold and either approves or blocks it, recording the decision in the audit ledger.
   */
  export interface Params {
    readonly activeGateCount?: ActionParam.PrimitiveType<'integer'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly governorLevel: ActionParam.PrimitiveType<'string'>;

    readonly lastGateTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly signOffRequired: ActionParam.PrimitiveType<'boolean'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Evaluates whether a proposed action exceeds the governor's safety-critical threshold and either approves or blocks it, recording the decision in the audit ledger.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: gateHighRiskAction.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<gateHighRiskAction.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Evaluates whether a proposed action exceeds the governor's safety-critical threshold and either approves or blocks it, recording the decision in the audit ledger.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"integer">} [activeGateCount]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} governorLevel
 * @param {ActionParam.PrimitiveType<"timestamp">} lastGateTimestamp
 * @param {ActionParam.PrimitiveType<"boolean">} signOffRequired
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface gateHighRiskAction extends ActionDefinition<gateHighRiskAction.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'gateHighRiskAction';
    description: "Evaluates whether a proposed action exceeds the governor's safety-critical threshold and either approves or blocks it, recording the decision in the audit ledger.";
    displayName: 'Gate High-Risk Action';
    modifiedEntities: {
      CustomsClearingGovernor: {
        created: true;
        modified: false;
      };
    };
    parameters: gateHighRiskAction.ParamsDefinition;
    rid: 'ri.action.gate-high-risk-action';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'gate-high-risk-action';

    signatures: gateHighRiskAction.Signatures;
  };
  apiName: 'gateHighRiskAction';
  type: 'action';
  unsanitizedApiName: 'gate-high-risk-action';
  osdkMetadata: typeof $osdkMetadata;
}

export const gateHighRiskAction: gateHighRiskAction = {
  apiName: 'gateHighRiskAction',
  type: 'action',
  unsanitizedApiName: 'gate-high-risk-action',
  osdkMetadata: $osdkMetadata,
};
