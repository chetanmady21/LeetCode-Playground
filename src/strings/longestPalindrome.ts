//run command :  npm run longestPalindrome 
class LongestPalindrome {

    LongestPalindrome() {

    }

    longestPalindrome(s: string): string {
        if (s.length < 2) return s;
        let start = 0;
        let maxLen = 1;
        function expand(left: number, right: number): void {
            while (left >= 0 && right < s.length && s[left] === s[right]) {
                left--;
                right++;
            }
            const len = right - left - 1;
            if (len > maxLen) {
                maxLen = len;
                start = left + 1;
            }
        }
        for (let i = 0; i < s.length; i++) {
            if ((s.length - i) * 2 <= maxLen) break;
            expand(i, i); 
            expand(i, i + 1);
        }
        return s.slice(start, start + maxLen);
    }
}

console.log(new LongestPalindrome().longestPalindrome("babad")); // Solution --> bab
console.log(new LongestPalindrome().longestPalindrome("cbbd")); // Solution --> bb