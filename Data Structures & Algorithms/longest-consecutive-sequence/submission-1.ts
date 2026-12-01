class Solution {
    longestConsecutive(nums: number[]): number {
        let numSet = new Set(nums);
        let longest = 0;

        for (let i = 0; i < nums.length; i++) {
            let act = nums[i];
            if (!numSet.has(act - 1)) {
                let length = 0;
                while (numSet.has(act + length)) length += 1;
                longest = Math.max(length, longest);
            }
        }
        return longest;
    }
}
