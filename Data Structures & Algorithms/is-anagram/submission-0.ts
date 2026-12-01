class Solution {
    isAnagram(s: string, t: string): boolean {
        if (s.length !== t.length) return false;
        let s2 = s.toLowerCase().split("").sort().join("");
        let t2 = t.toLowerCase().split("").sort().join("");
        return s2 === t2;
    }
}
