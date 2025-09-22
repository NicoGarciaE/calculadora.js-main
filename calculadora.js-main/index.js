const readline = require('readline').createInterface({

input: process.stdin,
output: process.stdout
});

readline.question('Ingrese el primer número: ', (num1) => {
readline.question('Ingrese el operador (+, -, *, /): ', (operador) => {
    readline.question('Ingrese el segundo número: ', (num2) => {
        const a = parseFloat(num1);
        const b = parseFloat(num2);
        let resultado;

        switch (operador) {
            case '+':
                resultado = a + b;
                break;
            case '-':
                resultado = a - b;
                break;
            case '*':
                resultado = a * b;
                break;
            case '/':
                resultado = b !== 0 ? a / b : 'Error: División por cero';
                break;
            default:
                resultado = 'Operador no válido';
        }

        // Solicito mas operandos
        function solicitarOperandos(valores) {
            readline.question('Ingrese otro número (o presione Enter para terminar): ', (input) => {
                if (input === '') {
                    // Calcular resultado final
                    let res = valores[0];
                    for (let i = 1; i < valores.length; i++) {
                        switch (operador) {
                            case '+':
                                res += valores[i];
                                break;
                            case '-':
                                res -= valores[i];
                                break;
                            case '*':
                                res *= valores[i];
                                break;
                            case '/':
                                if (valores[i] === 0) {
                                    console.log('Error: División por cero');
                                    readline.close();
                                    return;
                                }
                                res /= valores[i];
                                break;
                        }
                    }
                    console.log('Resultado:', res);
                    readline.close();
                } else {
                    const num = parseFloat(input);
                    if (isNaN(num)) {
                        console.log('Por favor ingrese un número válido.');
                        solicitarOperandos(valores);
                    } else {
                        valores.push(num);
                        solicitarOperandos(valores);
                    }
                }
            });
        }

                solicitarOperandos([a, b]);
            });
        });
        }); 