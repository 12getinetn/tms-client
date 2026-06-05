import { Temporal } from "@js-temporal/polyfill";
export interface Course {
readonly id: string;

startDate?: Temporal.PlainDate;
}