function formatMoney(value) {
    value = Math.ceil(value * 100) / 100
    value = value.toFixed(2)
    return value
}

function update() {
    let bill = Number(document.getElementById('yourBill').value)
    let tipPercent = document.getElementById('tipInput').value
    let split = document.getElementById('splitInput').value
    
    let tipValue = bill * (tipPercent / 100)
    let totalBill = tipValue + bill
    let divBill = totalBill / split

    document.getElementById('tipValue').innerHTML = formatMoney(tipValue)
    document.getElementById('totalWithTip').innerHTML = formatMoney(totalBill)
    document.getElementById('billEach').innerHTML = formatMoney(divBill)

    document.getElementById('tipPercent').innerHTML = tipPercent + '%'
    document.getElementById('splitValue').innerHTML = split
    
}