"use strict";
let handleUnionType = (str) => {
    if (typeof str == "number") {
        if (str % 2 == 0)
            console.log("Đây là số chẵn");
        else
            console.log("Đây là số lẻ");
    }
    else {
        console.log(`${str.length} kí tự`);
    }
};
handleUnionType("123move");
