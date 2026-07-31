const input = document.getElementById("numbers");
const bars = document.getElementById("bars");
const bucketsContainer = document.getElementById("buckets");

const sortBtn = document.getElementById("sortBtn");
const randomBtn = document.getElementById("randomBtn");
const resetBtn = document.getElementById("resetBtn");

let numbers = [];

// Delay
function sleep(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
}

// Display bars
function displayBars(array, activeIndex = -1) {

    bars.innerHTML = "";

    const max = Math.max(...array);

    array.forEach((number, index) => {

        const bar = document.createElement("div");

        bar.className = "bar";

        const height = (number / max) * 280;

        bar.style.height = height + "px";

        if(index === activeIndex){
            bar.style.background = "#ff9800";
        }

        bar.textContent = number;

        bars.appendChild(bar);

    });

}

// Create buckets
function createBuckets(){

    bucketsContainer.innerHTML = "";

    for(let i=0;i<10;i++){

        const bucket = document.createElement("div");

        bucket.className = "bucket";

        bucket.innerHTML = `
            <h3>Bucket ${i}</h3>
            <div class="bucket-items" id="bucket-${i}"></div>
        `;

        bucketsContainer.appendChild(bucket);

    }

}

// Display bucket values
function showBuckets(bucketArray){

    createBuckets();

    bucketArray.forEach((bucket,index)=>{

        const container = document.getElementById(`bucket-${index}`);

        bucket.forEach(value=>{

            const item=document.createElement("span");

            item.textContent=value;

            container.appendChild(item);

        });

    });

}

// Random numbers
function generateRandomArray(){

    numbers=[];

    for(let i=0;i<8;i++){

        numbers.push(Math.floor(Math.random()*900)+1);

    }

    input.value=numbers.join(",");

    displayBars(numbers);

    createBuckets();

}

// Reset
function resetVisualizer(){

    numbers=[];

    input.value="";

    bars.innerHTML="";

    bucketsContainer.innerHTML="";

}

// Read input
function getInputArray(){

    const value=input.value.trim();

    if(value===""){

        alert("Please enter numbers.");

        return null;

    }

    const array=value.split(",").map(num=>Number(num.trim()));

    if(array.some(isNaN)){

        alert("Please enter valid numbers.");

        return null;

    }

    return array;

}

// Find maximum number of digits
function getMaxDigits(array){

    let max=Math.max(...array);

    return max.toString().length;

}

// Radix Sort Animation
async function radixSort(){

    numbers=getInputArray();

    if(!numbers) return;

    let maxDigits=getMaxDigits(numbers);

    for(let digit=0;digit<maxDigits;digit++){

        let buckets=[[],[],[],[],[],[],[],[],[],[]];

        // Place numbers into buckets
        for(let i=0;i<numbers.length;i++){

            displayBars(numbers,i);

            await sleep(500);

            let value=numbers[i];

            let bucketIndex=Math.floor(value/Math.pow(10,digit))%10;

            buckets[bucketIndex].push(value);

            showBuckets(buckets);

        }

        // Collect numbers back
        numbers=[].concat(...buckets);

        displayBars(numbers);

        await sleep(1000);

    }

    // Finished
    displayBars(numbers);

    const allBars=document.querySelectorAll(".bar");

    allBars.forEach(bar=>{

        bar.style.background="#00e676";

    });

}

// Event Listeners
sortBtn.addEventListener("click",radixSort);

randomBtn.addEventListener("click",generateRandomArray);

resetBtn.addEventListener("click",resetVisualizer);

// Default array
numbers=[170,45,75,90,802,24,2,66];

input.value=numbers.join(",");

displayBars(numbers);

createBuckets();