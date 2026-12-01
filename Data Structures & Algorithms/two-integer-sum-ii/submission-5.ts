class Solution {
    twoSum(numbers: number[], target: number): number[] {
        let diference = new Map<number, number>();
        for (let i = 0; i < numbers.length; i++) {
            if (diference.has(numbers[i])) {
                return [diference.get(numbers[i]) + 1, i + 1];
            }
            diference.set(target - numbers[i], i);
        }
        return [];
    }
}
