class Solution {
    /**
     * @param {number[]} nums
     * @param {number} target
     * @return {number[]}
     */
    twoSum(nums: number[], target: number): number[] {
        const n:number = nums.length;
        for(let i = 0; i<n; i++) {
            for(let j = i+1; j<n; j++) {
                if(i !== j && nums[i] + nums[j] === target) {
                    return new Array(i, j)
                }
            }
        }
        return new Array(0, 0)
    }
}
