function makeWork(arrOfArr, func){

    let maxWorkerResult = -Infinity;

    for (let i = 0; i < arrOfArr.length; i++){
        const result = func(...arrOfArr[i]);
        if (result > maxWorkerResult){
            maxWorkerResult = result;
        }
    }

    return maxWorkerResult;

}