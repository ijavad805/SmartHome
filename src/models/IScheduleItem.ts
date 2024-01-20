import { EnumScheduleStatus } from "./EnumScheduleStatus";

export interface IScheduleItem{
    name: string;
    startTime: string;
    activity: number;
    status: EnumScheduleStatus;
}