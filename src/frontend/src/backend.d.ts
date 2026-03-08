import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface ClubInfo {
    about: string;
    tagline: string;
    email: string;
    address: string;
    phone: string;
}
export type Time = bigint;
export interface Event {
    id: bigint;
    title: string;
    date: Time;
    description: string;
    imageUrl?: string;
}
export interface backendInterface {
    addAdmin(admin: Principal): Promise<void>;
    addEvent(title: string, date: Time, description: string, imageUrl: string | null): Promise<void>;
    addGalleryImage(imageUrl: string): Promise<void>;
    getAllEvents(): Promise<Array<Event>>;
    getClubInfo(): Promise<ClubInfo>;
    getGallery(): Promise<Array<string>>;
    isAdmin(callerToCheck: Principal): Promise<boolean>;
    setClubInfo(newInfo: ClubInfo): Promise<void>;
}
