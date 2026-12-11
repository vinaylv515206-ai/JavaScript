// promises is JavaScript object that hand1es async operations 
function foodprepared() {
    let isFoodReady = true
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            if (isFoodReady) {
                resolve("food is prepared")
            }
            else {
                reject("food  is not prepared yet")
            }
        }, 3000);

    })
}


function foodeaten() {
    let isFoodEaten = true
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            if (isFoodEaten) {
                resolve("food is eaten")
            }
            else {
                reject("food is not eaten ")
            }
        }, 2000)
    })
}

function goToSchool() {
    let isGoToSchool = true
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            if (isGoToSchool) {
                resolve("Go to school")
            }
            else {
                reject("didnt go to school")
            }
        }, 1500)
    })
}

foodprepared().then((value) => {
    console.log(value)
    return foodeaten()

})
    .then((value) => {
        console.log(value)
        return goToSchool()
    })
    .then((value) => {
        console.log(value)

    })
    .catch((error) => {
        console.log(error)
    }).finally(() => {
        console.log("All promises are resolved or rejected ")
    })