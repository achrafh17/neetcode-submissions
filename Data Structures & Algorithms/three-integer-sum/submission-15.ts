class Solution {
    threeSum(nums: number[]): number[][] {
        let triplets: number[][] = [];
        nums.sort((a, b) => a - b);
        let count = 0;
        let left = count + 1;
        let right = nums.length - 1;
        for (let count = 0; count < nums.length - 2; count++) {
            if (count > 0 && nums[count] === nums[count - 1]) {
                continue;
            }
            let left = count + 1;
            let right = nums.length - 1;
            while (left < right) {
                let sum = nums[count] + nums[left] + nums[right];
                if (sum < 0) {
                    left++;
                } else if (sum > 0) {
                    right--;
                } else {
                    triplets.push([nums[count], nums[left], nums[right]]);
                    left++;
                    right--;
                    while (left < right &&  nums[left] === nums[left - 1]) {
                        left++;
                    }
                    while (left < right && nums[right] === nums[right + 1]) {
                        right--;
                    }
                }
            }
           
        }
        return triplets;
    }
}
