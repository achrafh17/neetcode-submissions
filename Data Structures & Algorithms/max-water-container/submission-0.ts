class Solution {
    maxArea(heights: number[]): number {
        let max = 0;
        let left = 0;
        let right = heights.length - 1;
        while (left < right) {
            let s = Math.min(heights[left], heights[right]) * (right - left);
            if (max < s) max = s;
            if (heights[left] > heights[right]) {
                right--;
            } else if (heights[left] < heights[right]) {
                left++;
            } else {
                right--;
                left++;
            }
            
        }
        return max;
    }
}
