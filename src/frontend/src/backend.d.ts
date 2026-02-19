import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface Announcement {
    message: string;
    timestamp: Time;
}
export interface ImmutableMosque {
    id: MosqueId;
    imamPrincipal?: Principal;
    isApproved: boolean;
    city: string;
    name: string;
    prayerTimes: Array<[string, Time]>;
    address: string;
    announcements: Array<Announcement>;
    coordinates: Coordinates;
}
export interface PrayerTime {
    name: string;
    time: Time;
}
export type Time = bigint;
export type MosqueId = bigint;
export interface Coordinates {
    latitude: number;
    longitude: number;
}
export interface backendInterface {
    addAnnouncement(mosqueId: MosqueId, message: string): Promise<void>;
    addMosque(name: string, city: string, address: string, latitude: number, longitude: number): Promise<MosqueId>;
    approveMosque(mosqueId: MosqueId): Promise<void>;
    assignImam(mosqueId: MosqueId, imam: Principal): Promise<void>;
    getAllPrayerTimes(mosqueId: MosqueId): Promise<Array<PrayerTime>>;
    getAnnouncements(mosqueId: MosqueId): Promise<Array<Announcement>>;
    getMosquesNearby(latitude: number, longitude: number): Promise<Array<ImmutableMosque>>;
    getPrayerTime(mosqueId: MosqueId, name: string): Promise<Time | null>;
    initializeSuperAdmin(): Promise<void>;
    setPrayerTime(mosqueId: MosqueId, name: string, time: Time): Promise<void>;
}
