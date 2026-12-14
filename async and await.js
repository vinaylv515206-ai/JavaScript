// if we use traditional promises then callback hell will occur and it will be difficult to read the code and maintain it. so we use async and await to avoid callback hell and make the code more readable and maintainable.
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



async function asyncandAwait() {
    try {
        const food =await foodprepared()
    console.log(food)

    const eaten =await foodeaten()
    console.log(eaten)

    const school =await goToSchool()
    console.log(school)
    }
    catch (error) {
    console.log(error)
}
 
}
asyncandAwait()



