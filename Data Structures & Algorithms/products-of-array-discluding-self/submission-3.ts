class Solution {
    productExceptSelf(nums: number[]): number[] {
        let result: number[] = Array.from({ length: nums.length }, () => 1);
        let prefix = 1;
        for (let i = 0; i < nums.length; i++) {
            result[i] = prefix;
            prefix *= nums[i];
        }
        let post = 1;
        for (let i = nums.length-1; i >= 0; i--) {
            result[i] *= post;
            post *= nums[i];
        }
        return result;
    }
}
