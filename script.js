// 计算器逻辑
let displayValue = '0';
const display = document.getElementById('display');

// 更新显示
function updateDisplay() {
    display.textContent = displayValue;
}

// 添加字符到显示
function appendToDisplay(value) {
    if (displayValue === '0' && value !== '.') {
        displayValue = value;
    } else {
        displayValue += value;
    }
    updateDisplay();
}

// 清空显示
function clearDisplay() {
    displayValue = '0';
    updateDisplay();
}

// 删除最后一个字符
function deleteLast() {
    if (displayValue.length > 1) {
        displayValue = displayValue.slice(0, -1);
    } else {
        displayValue = '0';
    }
    updateDisplay();
}

// 计算结果
function calculate() {
    try {
        // 替换显示符号为JavaScript运算符
        let expression = displayValue;
        
        // 验证表达式只包含数字和运算符
        if (!/^[0-9+\-*/.%() ]+$/.test(expression)) {
            displayValue = '错误';
            updateDisplay();
            return;
        }
        
        // 计算表达式
        let result = eval(expression);
        
        // 处理除法 by zero
        if (!isFinite(result)) {
            displayValue = '错误';
        } else {
            // 保留合理的小数位数
            displayValue = String(Math.round(result * 1000000000) / 1000000000);
        }
    } catch (error) {
        displayValue = '错误';
    }
    updateDisplay();
}

// 键盘支持
document.addEventListener('keydown', function(event) {
    const key = event.key;
    
    // 数字和运算符
    if (/[0-9]/.test(key)) {
        appendToDisplay(key);
    } else if (['+', '-', '*', '/', '%', '.'].includes(key)) {
        appendToDisplay(key);
    } else if (key === 'Enter' || key === '=') {
        event.preventDefault();
        calculate();
    } else if (key === 'Backspace') {
        deleteLast();
    } else if (key === 'Escape' || key === 'Delete') {
        clearDisplay();
    }
});
