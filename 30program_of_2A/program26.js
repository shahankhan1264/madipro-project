function convertCurrency() {
    let amount = document.getElementById("amount").value;
    let from = document.getElementById("fromCurrency").value;
    let to = document.getElementById("toCurrency").value;

    if (amount === "" || amount <= 0) {
        alert("Please enter valid amount");
        return;
    }

    fetch(`https://api.exchangerate-api.com/v4/latest/${from}`)
        .then(response => response.json())
        .then(data => {
            let rate = data.rates[to];
            let result = (amount * rate).toFixed(2);

            document.getElementById("result").innerText =
                `${amount} ${from} = ${result} ${to}`;
        })
        .catch(error => {
            document.getElementById("result").innerText =
                "Error fetching data";
        });
}
