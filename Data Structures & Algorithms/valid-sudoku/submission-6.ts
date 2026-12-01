class Solution {
    /**
     * @param {character[][]} board
     * @return {boolean}
     */
    isValidSudoku(board: string[][]): boolean {
        for (let i = 0; i < board.length; i++) {
            let map = new Map<string, number>();
            for (let j = 0; j < board[i].length; j++) {
                if ((map.get(board[i][j]) ?? 0) === 1 && board[i][j] !== ".") {
                    return false;
                }
                map.set(board[i][j], (map.get(board[i][j]) ?? 0) + 1);
            }
        }
        for (let i = 0; i < board.length; i++) {
            let map = new Map<string, number>();
            for (let j = 0; j < board[i].length; j++) {
                if ((map.get(board[j][i]) ?? 0) === 1 && board[j][i] !== ".") {
                    return false;
                }
                map.set(board[j][i], (map.get(board[j][i]) ?? 0) + 1);
            }
        }
        for (let boxRow = 0; boxRow < 3; boxRow++) {
            for (let boxCol = 0; boxCol < 3; boxCol++) {
                let seen = new Set<string>();
                for (let r = 0; r < 3; r++) {
                    for (let c = 0; c < 3; c++) {
                        let row = boxRow * 3 + r;
                        let col = boxCol * 3 + c;
                        let value = board[row][col];
                        if (value === ".") continue;
                        if (seen.has(value)) return false;
                        seen.add(value);
                    }
                }
            }
        }

        return true;
    }
}
