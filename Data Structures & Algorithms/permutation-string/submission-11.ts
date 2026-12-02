class Solution {
    /**
     * @param {string} s1
     * @param {string} s2
     * @return {boolean}
     */
    checkInclusion(s1: string, s2: string): boolean {
        let need = new Map<string, number>();
        let window = new Map<string, number>();
        if (s2.length < s1.length) return false;
        const equal = () => {
            if (need.size !== window.size) return false;
            for (const [char, count] of window) {
                if (need.get(char) !== count) return false;
            }
            return true;
        };
        for (const c of s1) {
            need.set(c, (need.get(c) ?? 0) + 1);
        }
        for (let i = 0; i < s1.length; i++) {
            window.set(s2[i], (window.get(s2[i]) ?? 0) + 1);
        }
        if (equal()) return true;
        for (let i = s1.length; i < s2.length; i++) {
            window.set(s2[i], (window.get(s2[i]) ?? 0) + 1);
            if (window.get(s2[i - s1.length]) - 1 === 0) {
                window.delete(s2[i - s1.length]);
            } else {
                window.set(s2[i - s1.length], window.get(s2[i - s1.length]) - 1);
            }
            if (equal()) return true;
        }
        return false;
    }
}
