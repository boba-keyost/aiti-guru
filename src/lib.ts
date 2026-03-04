import {abbrStr as libAbbrStr, capitalize as libCapitalize, sanitizePath as libSanitizePath} from "../lib";

export function isDev(): boolean {
    return VITE__IS_DEV;
}

export const classPrefix = (className: string) => `${VITE__PREFIX__}${className}`;

// noinspection JSUnusedGlobalSymbols
export const capitalize = libCapitalize;

// noinspection JSUnusedGlobalSymbols
export const abbrStr = libAbbrStr;

export const sanitizePath = libSanitizePath;

export function getAPIEndpoint(path: string = ""): string {
    return sanitizePath(`${VITE__API_ENDPOINT}/${path}`);
}

export function isNumber(str: unknown): boolean {
    if (typeof str === "number") {
        return true;
    }
    if (typeof str === "string") {
        return !isNaN(Number(str))
    }
    if (str && typeof str === "object" && typeof str.toString === "function") {
        return isNumber(str.toString)
    }
    return false
}