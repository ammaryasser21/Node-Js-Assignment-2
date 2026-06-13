var findKthPositive = function(arr, k) {
    let prev = 0;

    for (let i = 0; i < arr.length; i++) {
        let missing = arr[i] - prev - 1;

        if (k <= missing) {
            return prev + k;
        }else{

        k -= missing;
        prev = arr[i];
        }

    }
    return prev + k;
};
