class Solution {
    /**
     * @param {string} s
     * @param {string} t
     * @return {boolean}
     */
    isAnagram(s: string, t: string): boolean {
        const freq = new Map<string, number>();

        for (const ch of s) {
            freq.set(ch, (freq.get(ch) ?? 0) + 1);
        }

        for(const ch of t){
            if(!freq.has(ch)) {
                return false
            }
            const current = freq.get(ch)
            if(current <=1) {
                freq.delete(ch)
            }
            else {
                freq.set(ch, current - 1)
            }
        }

        return freq.size == 0
    }
}
