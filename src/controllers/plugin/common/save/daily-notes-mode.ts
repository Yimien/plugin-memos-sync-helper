import {dailyNotesModeKey, memosSortKey} from "@/constants/components/select";

export type DailyNotesWriteStrategy = "subDoc" | "appendBlock" | "prependBlock";

export function resolveDailyNotesWriteStrategy(
    dailyNotesMode: string | undefined,
    memosSort: number
): DailyNotesWriteStrategy {
    if (dailyNotesMode !== dailyNotesModeKey.appendBlock) {
        return "subDoc";
    }
    return memosSort === memosSortKey.desc ? "prependBlock" : "appendBlock";
}
