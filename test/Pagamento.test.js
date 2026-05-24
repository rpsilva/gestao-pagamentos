import Pagamento  from '../src/Pagamento.js';
import assert from 'node:assert';

describe('Testes para os Pagamentos', function(){
    it('Validar realização de pagamento padrão com sucesso', function(){

        const pagamento = new Pagamento();
        pagamento.realizaPagamento('123', 'Mercado Livre', 50)

        const resultado = pagamento.consultaPagamento();

        assert.equal(resultado.codigodeBarras, '123');
        assert.equal(resultado.nomeEmpresa, 'Mercado Livre')
        assert.equal(resultado.valorPagamento, '50')
        assert.equal(resultado.categoria, 'padrao')
    })

        it('Validar realização de pagamento caro com sucesso', function(){

        const pagamento = new Pagamento();
        pagamento.realizaPagamento('345', 'Renner', 150)

        const resultado = pagamento.consultaPagamento();

        assert.equal(resultado.codigodeBarras, '345');
        assert.equal(resultado.nomeEmpresa, 'Renner')
        assert.equal(resultado.valorPagamento, '150')
        assert.equal(resultado.categoria, 'cara')
    })

        it('Validar erro no campo', function(){

        const pagamento = new Pagamento();
        pagamento.realizaPagamento('345', 'Renner', 150)

        const resultado = pagamento.consultaPagamento();

        assert.equal(resultado.codigodeBarras, '345');
        assert.equal(resultado.nomeEmpresa, 'Renner')
        assert.equal(resultado.valorPagamento, '150')
        assert.equal(resultado.categoria, 'cara')
    })

})