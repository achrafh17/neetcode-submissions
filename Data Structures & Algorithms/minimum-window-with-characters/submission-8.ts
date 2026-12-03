class Solution {
    /**
     * @param {string} s
     * @param {string} t
     * @return {string}
     */
    minWindow(s: string, t: string): string {
        if (s.length === 0 || s.length < t.length) return "";
        let window = new Map<string, number>();
        let needMap = new Map<string, number>();
        let resultLen = Infinity;
        let result = [0, 0];
        let have = 0;
        let left = 0;
        for (const c of t) {
            needMap.set(c, (needMap.get(c) ?? 0) + 1);
        }
        let need: number = needMap.size;

        for (let r = 0; r < s.length; r++) {
            window.set(s[r], (window.get(s[r]) ?? 0) + 1);
            if (needMap.has(s[r]) && needMap.get(s[r]) === window.get(s[r])) {
                have++;
            }
            while (have === need) {
                if (resultLen > r - left + 1) {
                    resultLen = r - left + 1;
                    result = [left, r];
                }
                let char = s[left];
                let count = window.get(s[left]) - 1;
                if (count === 0) {
                    window.delete(s[left]);
                } else {
                    window.set(char, count);
                }

                if (needMap.has(char) && count < needMap.get(char)) {
                    have--;
                }

                left++;
            }
        }
        return resultLen === Infinity ? "" : s.slice(result[0], result[1] + 1);
    }
}
