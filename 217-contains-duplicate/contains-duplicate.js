/**
 * @param {number[]} nums
 * @return {boolean}
 */
var containsDuplicate = function (nums) {
    const checkSet = new Set();

    for (const num of nums) {
        if (checkSet.has(num)) {
            return true;
        }
        checkSet.add(num);
    }
    return false;
};
