class Solution {
    isAnagram(s: string, t: string): boolean {
        if (s.length !== t.length) return false;
        let frequencyS = new Map<string, number>();
        let frequencyT = new Map<string, number>();
        for (let i = 0; i < s.length; i++) {
            let actS = s[i];
            let actT = t[i];
            frequencyS.set(actS, (frequencyS.get(actS) ?? 0) + 1);
            frequencyT.set(actT, (frequencyT.get(actT) ?? 0) + 1);
        }

        for (let i = 0; i < s.length; i++) {
            let actS = s[i];
            if (frequencyS.get(actS) !== (frequencyT.get(actS) ?? 0)) return false;
        }
        return true;
    }
}
