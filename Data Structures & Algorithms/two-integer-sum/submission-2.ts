class Solution {
    /**
     * @param {number[]} nums
     * @param {number} target
     * @return {number[]}
     */
    twoSum(nums: number[], target: number): number[] {
        const n: number = nums.length;
        let arr: number[][] = [];
        for (let i = 0; i < n; i++) {
            arr.push([nums[i], i]);
        }

        arr.sort((a, b) => a[0] - b[0]);

        let i = 0;
        let j = n - 1;

        while (i < j) {
            if (arr[i][0] + arr[j][0] === target) {
                return [Math.min(arr[i][1], arr[j][1]), Math.max(arr[i][1], arr[j][1])];
            } else if (arr[i][0] + arr[j][0] < target) {
                i++;
            } else {
                j--;
            }
        }
        return [];
    }
}
