// Beast-System-3-SIK3/src/sik3-ledger.ts

import { IdentityRecord } from "./sik3-kernel";
import { AttestationPacket } from "./sik3-attestation";

export interface LedgerEntry {
  type: "IDENTITY" | "ATTESTATION" | "GOV_ACTION";
  timestamp: string;
  payload: unknown;
}

export class SIK3IdentityLedger {
  private identities: Map<string, IdentityRecord> = new Map();
  private attestations: AttestationPacket[] = [];
  private history: LedgerEntry[] = [];

  // Store identity record
  public storeIdentity(record: IdentityRecord): void {
    this.identities.set(record.id, record);
    this.history.push({
      type: "IDENTITY",
      timestamp: new Date().toISOString(),
      payload: record,
    });
  }

  // Store attestation packet
  public storeAttestation(packet: AttestationPacket): void {
    this.attestations.push(packet);
    this.history.push({
      type: "ATTESTATION",
      timestamp: packet.timestamp,
      payload: packet,
    });
  }

  // Store governance action
  public storeGovernanceAction(actorId: string, action: string, payload: unknown): void {
    this.history.push({
      type: "GOV_ACTION",
      timestamp: new Date().toISOString(),
      payload: {
        actorId,
        action,
        payload,
      },
    });
  }

  // Retrieve identity
  public getIdentity(id: string): IdentityRecord | null {
    return this.identities.get(id) || null;
  }

  // Retrieve all attestations for an actor
  public getAttestationsFor(actorId: string): AttestationPacket[] {
    return this.attestations.filter(a => a.actorId === actorId);
  }

  // Retrieve full ledger history
  public getHistory(): LedgerEntry[] {
    return [...this.history];
  }

  // Retrieve governance actions for an actor
  public getGovernanceActions(actorId: string): LedgerEntry[] {
    return this.history.filter(
      entry =>
        entry.type === "GOV_ACTION" &&
        (entry.payload as any).actorId === actorId
    );
  }
}

// Wiring function
export function createSIK3IdentityLedger(): SIK3IdentityLedger {
  return new SIK3IdentityLedger();
}
