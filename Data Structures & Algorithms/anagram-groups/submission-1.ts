class Solution {
    /**
     * @param {string[]} strs
     * @return {string[][]}
     */
    groupAnagrams(strs: string[]): string[][] {
        const map = new Map<string, string[]>()
        for(const str of strs) {
            const arr = new Array(26).fill(0)
            for(const c of str) {
                arr[c.charCodeAt(0) - 97]++
            }

            const key = arr.join('#')

            if(!map.has(key)) {
                map.set(key, [])
            }
            map.get(key)!.push(str)
        }

        return Array.from(map.values())
    }
}
