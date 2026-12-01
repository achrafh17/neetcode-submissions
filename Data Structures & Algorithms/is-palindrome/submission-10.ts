class Solution {
    /**
     * @param {string} s
     * @return {boolean}
     */
    isPalindrome(s: string): boolean {
        let left = 0;
        let right = s.length - 1;
        const regex = /[a-z0-9]/i;
        while (left < right) {
            if (!regex.test(s[left])) {
                left++;
                continue;
            }
            if (!regex.test(s[right])) {
                right--;
                continue;
            }
            if (s[left].toLowerCase() !== s[right].toLowerCase()) {
                return false;
            }
            left++;
            right--;
        }
        return true;
    }
}
