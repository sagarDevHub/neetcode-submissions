class Solution {
    /**
     * @param {number[]} nums
     * @param {number} target
     * @return {number[]}
     */
    twoSum(nums: number[], target: number): number[] {
        const n: number = nums.length;
        const hashMap = new Map<number, number>()

        for(let i = 0; i<n; i++) {
            const bal = target - nums[i]
            const idx = hashMap.get(bal)
            if(idx !== undefined) {
                return [idx, i]
            }

            hashMap.set(nums[i], i)
        }

        return []
    }
}
