function binarySearch(arr, x) {
  let low = 0;
  let high = arr.length - 1;
  let mid;
  while (high >= low) {
    // Search for array's middle point
    // TODO: implement this step
    mid = low + Math.floor((high - low) / 2);
    // If the element is present at the middle
    // return itself
    if (arr[mid] === x) {
      return mid;
      // TODO: implement the check and return logic
    }

    if (arr[mid] > x) {
      high = mid - 1;
      // If element is smaller than mid, then
      // it can only be present in left subarray
      // TODO: implement the check and return logic
    } else {
      low = mid + 1;
      // Else the element can only be present
      // in right subarray
      // TODO: implement the check and return logic
    }
  }
  return -1;
  // We reach here when element is not
  // present in array
  // TODO: implement not found logic
}

// Driver Code
arr = new Array(2, 3, 4, 10, 40);
x = 10;
result = binarySearch(arr, x);
if (result == -1) console.log("Element is not present in array");
else console.log("Element is present at index " + result);

// index off untuk binar dan linier