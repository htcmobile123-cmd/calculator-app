let display = document.getElementById('display');
let expression = '';

function appendNumber(num) {
    if (expression === '0') {
        expression = num;
    } else {
        expression += num;
    }
    updateDisplay();
}

function appendOperator(op) {
    if (expression === '') return;

    // 最後の文字が演算子の場合は置き換える
    const lastChar = expression[expression.length - 1];
    if (['+', '-', '×', '/', '.'].includes(lastChar)) {
        expression = expression.slice(0, -1);
    }

    expression += op;
    updateDisplay();
}

function deleteLast() {
    expression = expression.slice(0, -1);
    if (expression === '') {
        expression = '0';
    }
    updateDisplay();
}

function clearDisplay() {
    expression = '';
    updateDisplay();
}

function calculate() {
    if (expression === '') return;

    try {
        // ×を*に、−を-に置き換える
        let result = expression.replace(/×/g, '*').replace(/−/g, '-');
        result = eval(result);

        // 小数点以下を10桁に制限
        result = Math.round(result * 10000000000) / 10000000000;

        expression = result.toString();
        updateDisplay();
    } catch (error) {
        display.textContent = 'エラー';
        expression = '';
    }
}

function updateDisplay() {
    if (expression === '') {
        display.textContent = '0';
    } else {
        display.textContent = expression;
    }
}

// 初期表示
updateDisplay();
