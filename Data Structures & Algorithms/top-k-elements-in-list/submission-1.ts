class Solution {
    topKFrequent(nums: number[], k: number): number[] {
        let frequency = new Map<number, number>();
        for (const n of nums) {
            frequency.set(n, (frequency.get(n) ?? 0) + 1);
        }
        let sorted = new Map([...frequency.entries()].sort((a, b) => b[1] - a[1]));
        return [...sorted.keys()].slice(0, k);
    }
}
