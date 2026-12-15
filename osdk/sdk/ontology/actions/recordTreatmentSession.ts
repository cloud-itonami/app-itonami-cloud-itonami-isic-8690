import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace recordTreatmentSession {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    durationMinutes: {
      displayName: 'DurationMinutes';
      multiplicity: false;
      nullable: false;
      type: 'integer';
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
    outcomeNotes: {
      displayName: 'OutcomeNotes';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    sessionEnd: {
      displayName: 'SessionEnd';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    sessionStart: {
      displayName: 'SessionStart';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    therapistRef: {
      displayName: 'TherapistRef';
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
   * Log a completed treatment session with duration, therapist reference, and outcome notes.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly durationMinutes: ActionParam.PrimitiveType<'integer'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly outcomeNotes?: ActionParam.PrimitiveType<'string'> | null;

    readonly sessionEnd: ActionParam.PrimitiveType<'timestamp'>;

    readonly sessionStart: ActionParam.PrimitiveType<'timestamp'>;

    readonly therapistRef?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Log a completed treatment session with duration, therapist reference, and outcome notes.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: recordTreatmentSession.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<recordTreatmentSession.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Log a completed treatment session with duration, therapist reference, and outcome notes.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"integer">} durationMinutes
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [outcomeNotes]
 * @param {ActionParam.PrimitiveType<"timestamp">} sessionEnd
 * @param {ActionParam.PrimitiveType<"timestamp">} sessionStart
 * @param {ActionParam.PrimitiveType<"string">} [therapistRef]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface recordTreatmentSession extends ActionDefinition<recordTreatmentSession.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'recordTreatmentSession';
    description: 'Log a completed treatment session with duration, therapist reference, and outcome notes.';
    displayName: 'Record Treatment Session';
    modifiedEntities: {
      TreatmentSession: {
        created: true;
        modified: false;
      };
    };
    parameters: recordTreatmentSession.ParamsDefinition;
    rid: 'ri.action.record-treatment-session';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'record-treatment-session';

    signatures: recordTreatmentSession.Signatures;
  };
  apiName: 'recordTreatmentSession';
  type: 'action';
  unsanitizedApiName: 'record-treatment-session';
  osdkMetadata: typeof $osdkMetadata;
}

export const recordTreatmentSession: recordTreatmentSession = {
  apiName: 'recordTreatmentSession',
  type: 'action',
  unsanitizedApiName: 'record-treatment-session',
  osdkMetadata: $osdkMetadata,
};
