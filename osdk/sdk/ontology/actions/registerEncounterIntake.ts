import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace registerEncounterIntake {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    chiefComplaint: {
      displayName: 'ChiefComplaint';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    consentObtained: {
      displayName: 'ConsentObtained';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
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
    intakeTimestamp: {
      displayName: 'IntakeTimestamp';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    patientRef: {
      displayName: 'PatientRef';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    triageLevel: {
      displayName: 'TriageLevel';
      multiplicity: false;
      nullable: true;
      type: 'integer';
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
   * Create a new encounter intake record with patient reference, chief complaint, and consent verification.
   */
  export interface Params {
    readonly chiefComplaint: ActionParam.PrimitiveType<'string'>;

    readonly consentObtained?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly intakeTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly patientRef: ActionParam.PrimitiveType<'string'>;

    readonly triageLevel?: ActionParam.PrimitiveType<'integer'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Create a new encounter intake record with patient reference, chief complaint, and consent verification.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: registerEncounterIntake.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<registerEncounterIntake.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Create a new encounter intake record with patient reference, chief complaint, and consent verification.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} chiefComplaint
 * @param {ActionParam.PrimitiveType<"boolean">} [consentObtained]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} intakeTimestamp
 * @param {ActionParam.PrimitiveType<"string">} patientRef
 * @param {ActionParam.PrimitiveType<"integer">} [triageLevel]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface registerEncounterIntake extends ActionDefinition<registerEncounterIntake.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'registerEncounterIntake';
    description: 'Create a new encounter intake record with patient reference, chief complaint, and consent verification.';
    displayName: 'Register Encounter Intake';
    modifiedEntities: {
      EncounterIntake: {
        created: true;
        modified: false;
      };
    };
    parameters: registerEncounterIntake.ParamsDefinition;
    rid: 'ri.action.register-encounter-intake';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'register-encounter-intake';

    signatures: registerEncounterIntake.Signatures;
  };
  apiName: 'registerEncounterIntake';
  type: 'action';
  unsanitizedApiName: 'register-encounter-intake';
  osdkMetadata: typeof $osdkMetadata;
}

export const registerEncounterIntake: registerEncounterIntake = {
  apiName: 'registerEncounterIntake',
  type: 'action',
  unsanitizedApiName: 'register-encounter-intake',
  osdkMetadata: $osdkMetadata,
};
