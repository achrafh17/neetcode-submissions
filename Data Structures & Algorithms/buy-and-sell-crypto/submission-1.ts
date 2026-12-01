class Solution {
    /**
     * @param {number[]} prices
     * @return {number}
     */
    maxProfit(prices: number[]): number {
        // let buy = 0;
        // let sell = 0;
        let profit = 0;
        let left = 0;
        let right = 1;
        while (right < prices.length) {
            if (prices[left] <= prices[right]) {
                profit = Math.max(profit, prices[right] - prices[left]);
                right++;
            }
            if (prices[left] >= prices[right]) {
                left++;
            }
        }
        return profit;
    }
}
