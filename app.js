// github link: https://github.com/fawazahmed0/exchange-api
const Base_URL = "https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies/";

const dropdowns = document.querySelectorAll(".dropdown select");
const btn = document.querySelector("form button");
const fromCurrCode = document.querySelector(".from select");
const toCurrCode = document.querySelector(".to select");
const newMsg = document.querySelector("#msg");




// adding the countries in the options dropdown
for (let select of dropdowns) {
    for (currCode in countryList) {
        let newOption = document.createElement("option");
        newOption.innerText = currCode;
        newOption.value = currCode;

        // to make the default options USD and INR
        if (select.name === "from" && currCode === "USD") {
            newOption.selected = "selected";
        } else if (select.name === "to" && currCode === "INR") {
            newOption.selected = "selected";
        }

        select.append(newOption);
    }

    select.addEventListener("change", (evnt) => {
        updateFlag(evnt.target); // target is where the change occured
    });
}

// to update the flag img according to the option
const updateFlag = (element) => { // element is the argument passed 
    let currCode = element.value;
    let countryCode = countryList[currCode];
    let newSrc = `https://flagsapi.com/${countryCode}/flat/64.png`;
    let newImg = element.parentElement.querySelector("img");
    newImg.src = newSrc;
}


// to add exchange rate
btn.addEventListener("click", async (evt) => {
    evt.preventDefault(); // to prevent reloading or any automatic functions it does while clicking the button
    let amount = document.querySelector(".amount input");
    let amtVal = amount.value;
    if (amtVal === " " || amtVal < 0) {
        amtVal = 1;
        amount.value = "1";
    }


    // fetching API
    const date = "latest"; // or use a specific date like '2024-08-01'
    const from = fromCurrCode.value.toLowerCase();
    const to = toCurrCode.value.toLowerCase();

    const URL = `https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@${date}/v1/currencies/${from}.json`;

    try {
        let response = await fetch(URL);
        let json = await response.json();
        let rate = json[from][to];

        console.log("Exchange rate:", rate);

        // updating results
        let finalAmount = amtVal * rate;
        newMsg.innerText = `${amtVal} ${fromCurrCode.value} = ${finalAmount.toFixed(2)} ${toCurrCode.value}`;
        newMsg.classList.remove("hide_msg"); // to unhide the msg
        newMsg.classList.add("display_msg"); // to display the new message
    } catch (error) {
        console.error("Failed to fetch exchange rate:", error);
        newMsg.innerText = "Error fetching exchange rate.";
        newMsg.classList.remove("hide_msg");
        newMsg.classList.add("display_msg");
    }
});