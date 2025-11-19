let ismlar = ["red", "green", "orange", "blue"]
let count = 0
setInterval(() => {
    if(count == ismlar.length){
        count = 0
    }else{
        console.log(ismlar[count]);
        count++
    }
}, 1000)