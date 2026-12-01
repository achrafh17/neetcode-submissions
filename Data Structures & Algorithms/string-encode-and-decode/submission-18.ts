class Solution {
    /**
     * @param {string[]} strs
     * @returns {string}
     */
    encode(strs: string[]): string {
        let str = "";
        for (const s of strs) {
            str += s.length + "!" + s;
        }
        return str;
    }

    decode(str: string): string[] {
        let result: string[] = [];
        let i = 0;
        while (i < str.length) {
            let seprator = str.indexOf("!", i);
            let length = Number(str.slice(i, seprator));
            let start = seprator + 1;
            result.push(str.slice(start, start + length));
            i = start + length;
        }
        return result;
    }
}
