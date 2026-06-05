function f1() {
    let a = parseFloat(document.getElementById('inp1').value);
    let b = parseFloat(document.getElementById('inp2').value);
    let c = parseFloat(document.getElementById('inp3').value);
    let result1 = c;
    let sum = c * a / 100;
    let result = sum * b;
    document.getElementById('res1').innerHTML = 'Для поездки:  ' + result1;
    document.getElementById('res2').innerHTML = 'Литр топливa:  ' + sum;
    document.getElementById('res3').innerHTML = 'Цена ' + result;
}