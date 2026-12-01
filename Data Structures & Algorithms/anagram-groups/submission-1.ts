class Solution {
    /**
     * @param {string[]} strs
     * @return {string[][]}
     */
    groupAnagrams(strs: string[]): string[][] {
        let anagrams = new Map<string, string[]>();

        for (const s of strs) {
            let key = s.split("").sort().join("");
            if (!anagrams.has(key)) {
                anagrams.set(key, []);
            }
            anagrams.set(key, [...anagrams.get(key), s]);
        }
        return [...anagrams.values()];
    }
}
