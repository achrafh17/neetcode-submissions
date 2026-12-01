class Solution {
    /**
     * @param {string} s
     * @return {number}
     */
    lengthOfLongestSubstring(s: string): number {
        let left = 0;
        let right = 0;
        let seen = new Set<string>();
        let max = 0;
        if (s.length <= 1) return s.length;
        while (right < s.length) {
            while (seen.has(s[right])) {
                seen.delete(s[left]);
                left++;
            }
            seen.add(s[right]);
            max = Math.max(max, seen.size);

            right++;
        }
        return max;
    }
}
