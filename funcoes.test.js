
const funcoes = require('./funcoes')

test('O nome do Usuario é Ana', function(){
    const resultado = funcoes.obterNome()

    expect(resultado).toBe("Ana")
})

test('A Soma de 5 + 3 deve ser 8', function(){

const resultado = funcoes.somar(8)

expect(resultado).toBe(8)
    
})

test('A Multiplicação de 4 * 2 deve ser 8', function(){
    const resultado = funcoes.multiplicar()

    expect(resultado).toBe(8)
})


test('A Divisao de 10 / 2', function(){
    const resultado = funcoes.dividir()

    expect(resultado).toBe(5)
})

test('A idade retornada é 20', function() {
    const resultado = funcoes.obterIdade()

    expect(resultado).toBe(20)  
})