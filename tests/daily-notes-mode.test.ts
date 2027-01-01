import { describe, expect, test } from "bun:test";
import * as select from "../src/constants/components/select";
import { DEFAULT_CONFIG } from "../src/constants/config/default";
import { resolveDailyNotesWriteStrategy } from "../src/controllers/plugin/common/save/daily-notes-mode";

describe("Daily Notes append-block mode (#50)", () => {
    test("exposes dailyNotesModeKey and DAILY_NOTES_MODE_OPTIONS with subDoc and appendBlock", () => {
        expect((select as any).dailyNotesModeKey?.subDoc).toBe("subDoc");
        expect((select as any).dailyNotesModeKey?.appendBlock).toBe("appendBlock");
        expect((select as any).DAILY_NOTES_MODE_OPTIONS).toEqual([
            { key: "subDoc", text: "每条 Memo 作为日记子文档" },
            { key: "appendBlock", text: "以块追加进日记正文" },
        ]);
    });

    test("defaults dailyNotesMode to subDoc for backwards compatibility", () => {
        expect((DEFAULT_CONFIG.base as any).dailyNotesMode).toBe("subDoc");
    });

    test("resolves write strategy for subDoc and appendBlock (asc/desc)", () => {
        expect(resolveDailyNotesWriteStrategy(undefined, select.memosSortKey.asc)).toBe("subDoc");
        expect(resolveDailyNotesWriteStrategy("subDoc", select.memosSortKey.asc)).toBe("subDoc");
        expect(resolveDailyNotesWriteStrategy("appendBlock", select.memosSortKey.asc)).toBe("appendBlock");
        expect(resolveDailyNotesWriteStrategy("appendBlock", select.memosSortKey.desc)).toBe("prependBlock");
    });
});
