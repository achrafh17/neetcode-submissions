class Solution {
    characterReplacement(s: string, k: number): number {
        let frequency = new Map<string, number>();
        let maxFrequency = 0;
        let left = 0;
        let right = 0;
        let max = 0;
        while (right < s.length) {
            frequency.set(s[right], (frequency.get(s[right]) ?? 0) + 1);
            while (right - left + 1 - Math.max(...frequency.values()) > k) {
                frequency.set(s[left], (frequency.get(s[left]) ?? 0) - 1);
                left++;
            }
            max = Math.max(max, right - left + 1);
            right++;
        }
        return max;
    }
}
