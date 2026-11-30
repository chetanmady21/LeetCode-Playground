// Run with the command npm run zigzag
class ZigZagConversation {

    ZigZagConversation() {

    }

    convert(s: string, numRows: number): string {
        let step = 1;
        let current = 0;
        let rows: string[] = new Array(numRows).fill("");
        if (numRows >= s.length || numRows === 1) {
            return s;
        }
        for(const ch of s) {
            rows[current] += ch;
            if(current === 0) {
                step = 1
            } else if (current === numRows - 1) {
                step = -1
            }
    
            current +=step;
        }
        return rows.join("");
    };
}

console.log(new ZigZagConversation().convert("PAYPALISHIRING", 3)); // Solution --> PAHNAPLSIIGYIR
console.log(new ZigZagConversation().convert("PAYPALISHIRING", 4)); // Solution --> PINALSIGYAHRPI
