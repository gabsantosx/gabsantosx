// Lógica completa e precisa para cálculo de financiamento MCMV e SBPE
// Pronto para ser reutilizado em apps como V0, Bolt, Lovable, FlutterFlow

function calcularFinanciamento({ valorImovel, rendaMensal }) {
  // Multiplicadores de cálculo (sistema PRICE)
  const MULT_MCMV_F3 = 0.0203;
  const MULT_MCMV_F4 = 0.024;
  const MULT_SBPE = 0.0316;

  // Arredondamento helper
  const arredondar = (valor) => Math.round(valor);

  // Renda necessária por valor do imóvel
  const calcularRendaNecessaria = () => {
    if (valorImovel <= 0 || isNaN(valorImovel)) return null;

    if (valorImovel <= 350000) {
      return {
        faixa: "🟩 Faixa 3",
        observacao: "Verificar se o cliente se enquadra nas regras",
        rendaNecessaria: arredondar(valorImovel * MULT_MCMV_F3)
      };
    }

    if (valorImovel > 350000 && valorImovel <= 500000) {
      return {
        faixa: "🟨 Faixa 4",
        observacao: "Verificar se o cliente se enquadra nas regras",
        rendaNecessaria: arredondar(valorImovel * MULT_MCMV_F4)
      };
    }

    return {
      faixa: "🟦 SBPE",
      rendaNecessaria: arredondar(valorImovel * MULT_SBPE)
    };
  };

  // Imóvel máximo por renda
  const calcularImovelMaximo = () => {
    if (rendaMensal <= 0 || isNaN(rendaMensal)) return null;

    if (rendaMensal <= 4699) {
      return {
        aviso: "⚠️ Faixas abaixo da 3 ainda não estão configuradas nesta simulação."
      };
    }

    if (rendaMensal > 4700 && rendaMensal <= 8600) {
      const valor = arredondar(rendaMensal / MULT_MCMV_F3);
      if (valor <= 350000) {
        return {
          faixa: "🟩 Faixa 3",
          imovelMaximo: valor
        };
      }
    }

    if (rendaMensal > 8600 && rendaMensal <= 12000) {
      const valor = arredondar(rendaMensal / MULT_MCMV_F4);
      if (valor <= 500000) {
        return {
          faixa: "🟨 Faixa 4",
          imovelMaximo: valor
        };
      }
    }

    return {
      faixa: "🟦 SBPE",
      imovelMaximo: arredondar(rendaMensal / MULT_SBPE)
    };
  };

  return {
    rendaNecessaria: calcularRendaNecessaria(),
    imovelMaximo: calcularImovelMaximo(),
    observacao: "A simulação considera o sistema PRICE. Para condições reais, consulte o simulador da Caixa: https://www8.caixa.gov.br/siopiinternet-web/simulaOperacaoInternet.do?method=inicializarCasoUso&isVoltar=true"
  };
}