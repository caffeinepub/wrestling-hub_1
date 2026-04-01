import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface Wrestler {
    name: string;
    role: WrestlerRole;
    description: string;
    imageUrl: string;
    promotion: Promotion;
    brand: Brand;
}
export interface Championship {
    titleName: string;
    championName: string;
    reignLength: bigint;
    imageUrl: string;
    promotion: Promotion;
}
export interface Event {
    date: string;
    name: string;
    description: string;
    promotion: Promotion;
    isPPV: boolean;
    location: string;
}
export enum Brand {
    NXT = "NXT",
    Raw = "Raw",
    WWEAny = "WWEAny",
    Rampage = "Rampage",
    Collision = "Collision",
    SmackDown = "SmackDown",
    AEWAny = "AEWAny",
    Dynamite = "Dynamite"
}
export enum Promotion {
    AEW = "AEW",
    WWE = "WWE",
    Both = "Both"
}
export enum WrestlerRole {
    Stable = "Stable",
    Champion = "Champion",
    TagTeam = "TagTeam",
    SuperStar = "SuperStar"
}
export interface backendInterface {
    getAllChampionships(): Promise<Array<Championship>>;
    getAllEvents(): Promise<Array<Event>>;
    getAllWrestlers(): Promise<Array<Wrestler>>;
    getChampionshipsByPromotion(promotion: Promotion): Promise<Array<Championship>>;
    getEventsByPromotion(promotion: Promotion): Promise<Array<Event>>;
    getWrestlersByPromotion(promotion: Promotion): Promise<Array<Wrestler>>;
}
