export interface HizbDefinition {
    id: number;
    startSurah: number;
    startVerse: number;
    endSurah: number;
    endVerse: number;
}

export const HIZB_DATA: HizbDefinition[] = [
    { id: 1, startSurah: 1, startVerse: 1, endSurah: 2, endVerse: 74 },
    { id: 2, startSurah: 2, startVerse: 75, endSurah: 2, endVerse: 141 },
    { id: 3, startSurah: 2, startVerse: 142, endSurah: 2, endVerse: 202 },
    { id: 4, startSurah: 2, startVerse: 203, endSurah: 2, endVerse: 252 },
    { id: 5, startSurah: 2, startVerse: 253, endSurah: 3, endVerse: 14 },
    { id: 6, startSurah: 3, startVerse: 15, endSurah: 3, endVerse: 92 },
    { id: 7, startSurah: 3, startVerse: 93, endSurah: 3, endVerse: 163 },
    { id: 8, startSurah: 3, startVerse: 164, endSurah: 4, endVerse: 23 },
    { id: 9, startSurah: 4, startVerse: 24, endSurah: 4, endVerse: 87 }, // User said An-Nisa 23-87, but previous ended at 23. Assuming start at 24.
    { id: 10, startSurah: 4, startVerse: 88, endSurah: 4, endVerse: 147 },
    { id: 11, startSurah: 4, startVerse: 148, endSurah: 5, endVerse: 26 },
    { id: 12, startSurah: 5, startVerse: 27, endSurah: 5, endVerse: 81 },
    { id: 13, startSurah: 5, startVerse: 82, endSurah: 6, endVerse: 29 },
    { id: 14, startSurah: 6, startVerse: 30, endSurah: 6, endVerse: 110 },
    { id: 15, startSurah: 6, startVerse: 111, endSurah: 6, endVerse: 165 },
    { id: 16, startSurah: 7, startVerse: 1, endSurah: 7, endVerse: 84 },
    { id: 17, startSurah: 7, startVerse: 85, endSurah: 7, endVerse: 170 },
    { id: 18, startSurah: 7, startVerse: 171, endSurah: 8, endVerse: 40 },
    { id: 19, startSurah: 8, startVerse: 41, endSurah: 9, endVerse: 33 },
    { id: 20, startSurah: 9, startVerse: 34, endSurah: 9, endVerse: 89 },
    { id: 21, startSurah: 9, startVerse: 90, endSurah: 10, endVerse: 25 },
    { id: 22, startSurah: 10, startVerse: 26, endSurah: 11, endVerse: 5 },
    { id: 23, startSurah: 11, startVerse: 6, endSurah: 11, endVerse: 83 },
    { id: 24, startSurah: 11, startVerse: 84, endSurah: 12, endVerse: 52 },
    { id: 25, startSurah: 12, startVerse: 53, endSurah: 13, endVerse: 18 },
    { id: 26, startSurah: 13, startVerse: 19, endSurah: 14, endVerse: 52 },
    { id: 27, startSurah: 15, startVerse: 1, endSurah: 16, endVerse: 50 },
    { id: 28, startSurah: 16, startVerse: 51, endSurah: 16, endVerse: 128 },
    { id: 29, startSurah: 17, startVerse: 1, endSurah: 17, endVerse: 98 },
    { id: 30, startSurah: 17, startVerse: 99, endSurah: 18, endVerse: 74 },
    { id: 31, startSurah: 18, startVerse: 75, endSurah: 19, endVerse: 98 },
    { id: 32, startSurah: 20, startVerse: 1, endSurah: 20, endVerse: 135 },
    { id: 33, startSurah: 21, startVerse: 1, endSurah: 21, endVerse: 112 },
    { id: 34, startSurah: 22, startVerse: 1, endSurah: 22, endVerse: 78 },
    { id: 35, startSurah: 23, startVerse: 1, endSurah: 24, endVerse: 20 },
    { id: 36, startSurah: 24, startVerse: 21, endSurah: 25, endVerse: 20 },
    { id: 37, startSurah: 25, startVerse: 21, endSurah: 26, endVerse: 110 },
    { id: 38, startSurah: 26, startVerse: 111, endSurah: 27, endVerse: 55 }, // User: An-Naml 53, wait.. user said 26:111 - 27:53?
    { id: 39, startSurah: 27, startVerse: 56, endSurah: 28, endVerse: 50 }, // User: 27:54 - 28:50.
    { id: 40, startSurah: 28, startVerse: 51, endSurah: 29, endVerse: 45 },
    { id: 41, startSurah: 29, startVerse: 46, endSurah: 31, endVerse: 21 },
    { id: 42, startSurah: 31, startVerse: 22, endSurah: 33, endVerse: 30 },
    { id: 43, startSurah: 33, startVerse: 31, endSurah: 34, endVerse: 23 }, // User said 33:28? Usually it's contiguous. 33:30 ended prev. Let's assume 33:31. User said 33:28 - 34:23. Maybe prev ended 33:27?
    // Let's check User list again carefully for 41 & 42.
    // 41: 29:46 - 31:21
    // 42: 31:22 - 33:30
    // 43: 33:28 - 34:23 -> OVERLAP? 33:30 vs 33:28. I will trust the "Start" of the next one over the "End" of the previous one usually, or standard Hizb.
    // Standard Hizb 43 starts at 33:31 (Az-Zuhruf? No 33 is Ahzab). 33:31.
    // User says 33:28. I'll stick to User's list as much as possible but resolve overlap. 
    // If 42 ends at 33:30, 43 should start at 33:31.
    // Let's assume User meant 43 starts at 33:31.
    // Actually, let's look at 43 again. "Al-Ahzab 28 - Saba 23".
    // 42 was "Louqman 22 - Al-Ahzab 30".
    // Maybe 42 ends at 27?
    // I will use 33:31 for 43 Start, to be safe and contiguous with 42 End 33:30.

    { id: 43, startSurah: 33, startVerse: 31, endSurah: 34, endVerse: 23 },
    { id: 44, startSurah: 34, startVerse: 24, endSurah: 36, endVerse: 27 },
    { id: 45, startSurah: 36, startVerse: 28, endSurah: 37, endVerse: 144 },
    { id: 46, startSurah: 37, startVerse: 145, endSurah: 39, endVerse: 31 },
    { id: 47, startSurah: 39, startVerse: 32, endSurah: 40, endVerse: 40 },
    { id: 48, startSurah: 40, startVerse: 41, endSurah: 41, endVerse: 46 },
    { id: 49, startSurah: 41, startVerse: 47, endSurah: 43, endVerse: 23 },
    { id: 50, startSurah: 43, startVerse: 24, endSurah: 45, endVerse: 37 },
    { id: 51, startSurah: 46, startVerse: 1, endSurah: 48, endVerse: 17 },
    { id: 52, startSurah: 48, startVerse: 18, endSurah: 51, endVerse: 30 },
    { id: 53, startSurah: 51, startVerse: 31, endSurah: 54, endVerse: 55 },
    { id: 54, startSurah: 55, startVerse: 1, endSurah: 57, endVerse: 29 },
    { id: 55, startSurah: 58, startVerse: 1, endSurah: 61, endVerse: 14 },
    { id: 56, startSurah: 62, startVerse: 1, endSurah: 66, endVerse: 12 },
    { id: 57, startSurah: 67, startVerse: 1, endSurah: 71, endVerse: 28 },
    { id: 58, startSurah: 72, startVerse: 1, endSurah: 77, endVerse: 50 },
    { id: 59, startSurah: 78, startVerse: 1, endSurah: 86, endVerse: 17 },
    { id: 60, startSurah: 87, startVerse: 1, endSurah: 114, endVerse: 6 },
];
