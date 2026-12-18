class Solution {
    /**
     * @param {number[]} nums
     * @return {boolean}
     */
    hasDuplicate(nums: number[]): boolean {
        const hashSet = new Set<number>()
        for(let i = 0; i<nums.length; i++) {
            hashSet.add(nums[i])
        }
        return hashSet.size !== nums.length
    }
}
