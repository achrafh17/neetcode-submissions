class Solution {
    topKFrequent(nums: number[], k: number): number[] {
        let frequency = new Map<number, number>();
        for (const n of nums) {
            frequency.set(n, (frequency.get(n) ?? 0) + 1);
        }
        // let sorted = new Map([...frequency.entries()].sort((a, b) => b[1] - a[1]));
        // return [...sorted.keys()].slice(0, k);

        let buckets = Array.from({ length: nums.length + 1 }, () => []);
        for (const f of frequency) {
            buckets[f[1]].push(f[0]);
        }
        let result: number[] = [];
        for (let i = buckets.length - 1; i >= 0; i--) {
            for (const num of buckets[i]) {
                result.push(num);
                if (result.length === k) return result;
            }
        }
    }
}
