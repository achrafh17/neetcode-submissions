class Solution {
    twoSum(nums: number[], target: number): number[] {
        let diference = new Map<number, number>();
        for (let i = 0; i < nums.length; i++) {
            if (diference.has(nums[i])) {
                return [diference.get(nums[i]), i];
            }
            diference.set(target - nums[i], i);
        }
        return [];
    }
}
