class Solution {
    /**
     * @param {number[]} nums
     * @param {number} target
     * @return {number[]}
     */
    twoSum(nums: number[], target: number): number[] {
        const n: number = nums.length;
        const indexed: [number, number][] = nums.map((val, idx) => [val, idx])

        indexed.sort((a, b) => a[0] - b[0])

        let l = 0, r = n - 1

        while(l < r) {
            let sum = indexed[l][0] + indexed[r][0]
            if(sum === target) {
                return [indexed[l][1], indexed[r][1]]
            }
            else if(sum < target) {
                l++
            } else {
                r--
            }
        }
        return []
    }
}
