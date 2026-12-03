class Solution {
    /**
     * @param {string} s
     * @param {string} t
     * @return {string}
     */
    minWindow(s: string, t: string): string {
        if (t.length === 0 || s.length < t.length) return "";
        let needMap = new Map<string, number>();
        let window = new Map<string, number>();
        let have = 0;
        let resultLen = Infinity;
        let left = 0;
        let res = [0, 0];
        for (const c of t) {
            needMap.set(c, (needMap.get(c) ?? 0) + 1);
        }
        let need = needMap.size;
        for (let r = 0; r < s.length; r++) {
            window.set(s[r], (window.get(s[r]) ?? 0) + 1);
            if (needMap.has(s[r]) && window.get(s[r]) === needMap.get(s[r])) {
                have++;
            }
            while (need === have) {
                let char = s[left];
                let count = window.get(char) - 1;
                window.set(char, count);
                if (needMap.has(char) && count < needMap.get(char)) {
                    have--;
                }
                if (resultLen > r - left + 1) {
                    resultLen = r - left + 1;
                    res = [left, r + 1];
                }
                left++;
            }
        }
        return resultLen === Infinity ? "" : s.slice(res[0], res[1]);
    }
}
