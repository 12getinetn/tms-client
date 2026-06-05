import { Temporal } from "@js-temporal/polyfill";
export interface Course {
readonly id: string;
title: string;
startDate?: Temporal.PlainDate;
}