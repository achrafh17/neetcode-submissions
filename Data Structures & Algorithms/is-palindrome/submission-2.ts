class Solution {
    /**
     * @param {string} s
     * @return {boolean}
     */
    isPalindrome(s: string): boolean {
        let str: string[] = [];
        for (const c of s) {
            if (/[a-z0-9]/.test(c.toLowerCase())) {
                str.push(c.toLowerCase());
            }
        }
        const str2 = str.join("");
        return str.reverse().join("") === str2;
    }
}
