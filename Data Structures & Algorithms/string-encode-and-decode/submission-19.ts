class Solution {
    /**
     * @param {string[]} strs
     * @returns {string}
     */
    encode(strs: string[]): string {
        let result: string = "";
        for (const s of strs) {
            result += s.length + "!" + s;
        }
        return result;
    }

    decode(str: string): string[] {
        let result: string[] = [];
        let count = 0;
        while (count < str.length) {
            let seprator = str.indexOf("!", count);
            let length = Number(str.slice(count, seprator));
            let start = seprator + 1;
            result.push(str.slice(start, start + length));
            count = start + length;
        }
        return result;
    }
}
