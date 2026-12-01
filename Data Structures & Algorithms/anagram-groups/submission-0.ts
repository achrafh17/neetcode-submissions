class Solution {
    /**
     * @param {string[]} strs
     * @return {string[][]}
     */
    groupAnagrams(strs: string[]): string[][] {
        let anagrams = new Map<string, string[]>();
        for (let i = 0; i < strs.length; i++) {
            let act = strs[i];
            let actSorted = act.split("").sort().join("");
            anagrams.set(actSorted, [...(anagrams.get(actSorted) ?? []), act]);
        }
        return [...anagrams.values()];
    }
}
