function extractValue(arr, key) {
    return arr.reduce(function(acc,obj) {
        acc.push(obj[key]);
        return acc;
    }, []);
};


function vowelCount(str) {
    const vowels = ['a', 'e', 'i', 'o', 'u'];
    return str.toLowerCase().split('').reduce(function(acc,letter) {
        if (vowels.includes(letter)) {
            if (acc[letter]) {
                acc[letter]++;
            } else {
                acc[letter] = 1;
            }
        }
        return acc;
    }, {});
};


function addKeyAndValue(arr, key, value) {
    return arr.reduce(function(acc, obj) {
        obj[key] = value;
        acc.push(obj);
        return acc;
    }, []);
};


function partition(arr, callback) {
    return arr.reduce(function(acc, val) {
        if (callback(val)) {
            acc[0].push(val);
        } else {
            acc[1].push(val);
        }
        return acc;
    }, [[], []]);
};

module.exports = {
    extractValue,
    vowelCount,
    addKeyAndValue,
    partition,
};