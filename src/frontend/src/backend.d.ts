import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface WQIFactors {
    nitrateScore: number;
    doScore: number;
    tempScore: number;
    turbidityScore: number;
    coliformScore: number;
    phScore: number;
}
export type Time = bigint;
export type AlertId = bigint;
export interface Measurement {
    DO: number;
    id: MeasurementId;
    pH: number;
    wqi: number;
    coliform: number;
    turbidity: number;
    riskExplanation: string;
    temp: number;
    wqiFactors: WQIFactors;
    diseaseRisk: RiskLevel;
    timestamp: Time;
    locationLabel: string;
    nitrate: number;
}
export type MeasurementId = bigint;
export interface Alert {
    id: AlertId;
    status: AlertStatus;
    measurementId: MeasurementId;
    message: string;
    timestamp: Time;
    severity: RiskLevel;
}
export enum AlertStatus {
    Acknowledged = "Acknowledged",
    Unread = "Unread"
}
export enum RiskLevel {
    Low = "Low",
    High = "High",
    Moderate = "Moderate"
}
export interface backendInterface {
    acknowledgeAlert(alertId: bigint): Promise<void>;
    createMeasurement(timestamp: Time, locationLabel: string, pH: number, turbidity: number, DO: number, nitrate: number, temp: number, coliform: number): Promise<MeasurementId>;
    deleteMeasurement(id: MeasurementId): Promise<void>;
    getAlertsByStatus(status: AlertStatus): Promise<Array<Alert>>;
    getMeasurement(id: bigint): Promise<Measurement | null>;
    listMeasurements(): Promise<Array<Measurement>>;
}
