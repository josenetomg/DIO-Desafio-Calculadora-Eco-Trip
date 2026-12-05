# EcoTrip — calculadora de CO₂

Calculadora educativa de emissões estimadas por viagem, feita com HTML, CSS e JavaScript
moderno sem dependências ou etapa de compilação. O projeto está em `calculadora-co2/`.

## Como usar

1. Abra `calculadora-co2/index.html` em um navegador recente. Para servir os módulos ES
   localmente, abra um terminal na pasta `calculadora-co2/` e execute:

   ```powershell
   py -m http.server 8000
   ```

   Acesse `http://localhost:8000`.
2. Informe a distância de ida em quilômetros e selecione o meio de transporte.
3. Informe quantas pessoas viajam. No carro, as emissões do veículo são divididas entre
   os ocupantes; nos outros meios, a estimativa por passageiro é multiplicada pelo grupo.
4. Marque **Ida e volta** se necessário. Ajuste o preço de referência por tonelada de CO₂e
   para visualizar um custo indicativo de compensação.
5. Selecione **Calcular impacto**. Valores inválidos ou fora dos limites são explicados
   junto ao formulário.

## Como a estimativa é calculada

Fórmula geral: `distância total × fator de emissão`. Ida e volta dobra a distância.

- **Carro a gasolina/diesel:** fator por veículo-km. A emissão total do carro é dividida
  entre os ocupantes para exibir o valor por pessoa.
- **Ônibus, trem/metrô, avião e bicicleta/caminhada:** fator por passageiro-km. O resultado
  por passageiro é multiplicado pelo número de viajantes para mostrar o total do grupo.
- **Créditos equivalentes:** toneladas de CO₂e estimadas (`kg ÷ 1.000`).
- **Custo indicativo:** toneladas estimadas × preço informado em R$/tCO₂e.

Fatores configurados em `calculadora-co2/js/data.js` (kg CO₂e por unidade de distância):

| Modalidade | Unidade do fator | Fator |
| --- | --- | ---: |
| Carro a gasolina | veículo-km | 0,1925 |
| Carro a diesel | veículo-km | 0,175 |
| Ônibus | passageiro-km | 0,105 |
| Trem ou metrô | passageiro-km | 0,041 |
| Avião | passageiro-km | 0,255 |
| Bicicleta ou caminhada | passageiro-km | 0 |

São valores fixos e aproximados para fins educativos, não uma medição individual nem uma
declaração oficial de inventário. Emissões reais variam por veículo, ocupação, combustível,
rota, classe, matriz elétrica e metodologia. As fontes vinculadas na página oferecem
referências para pesquisa e consulta; não certificam automaticamente esses fatores.

## Créditos de carbono

Um crédito costuma corresponder a uma tonelada de CO₂e reduzida ou removida, segundo a
metodologia de um projeto. A calculadora apenas estima equivalência e custo usando o preço
que a pessoa informa: não vende créditos, escolhe projetos, nem elimina ou neutraliza
fisicamente as emissões da viagem. Antes de apoiar um projeto, verifique sua metodologia,
validação independente, registro público e medidas contra dupla contagem. Consulte as
referências sobre fatores de conversão e o registro da Verra na seção informativa da página.

## Ordem de construção

1. `calculadora-co2/js/data.js` — fatores por modal, unidades e preço de referência inicial.
2. `calculadora-co2/js/calculator.js` — função matemática pura, sem acesso ao DOM.
3. `calculadora-co2/index.html` e `calculadora-co2/css/style.css` — estrutura semântica,
   acessível e responsiva.
4. `calculadora-co2/js/app.js` — validação dos campos, eventos, atualização do DOM e
   apresentação do resultado.
5. `README.md` — instruções de uso, metodologia, limitações, prompt e publicação.

O HTML carrega os módulos na ordem solicitada: `data.js`, `calculator.js` e `app.js`.

## Prompt reproduzível

> Crie em `calculadora-co2/` uma calculadora de emissões de viagens em português, usando
> HTML, CSS responsivo e JavaScript sem dependências. Separe fatores de emissão em
> `js/data.js`, cálculos puros em `js/calculator.js` e validação/eventos/DOM em `js/app.js`.
> Carregue esses módulos nessa ordem. Permita escolher distância, transporte, ocupantes e
> ida e volta; mostre kg de CO₂e, valor por pessoa, créditos equivalentes e custo ajustável.
> Explique a metodologia e as limitações sem sugerir que créditos apagam emissões. Não
> invente URL de publicação: deixe explícito quando não houver uma.

## Publicação

O workflow `.github/workflows/deploy-pages.yml` publica o conteúdo de `calculadora-co2/`
no GitHub Pages quando há alterações nessa pasta ou no próprio workflow na branch `main`.
Também pode ser iniciado manualmente pela aba **Actions**.

O GitHub Pages está configurado para usar **GitHub Actions** e o deploy foi verificado com
sucesso. **URL pública:** [https://josenetomg.github.io/DIO-Desafio-Calculadora-Eco-Trip/](https://josenetomg.github.io/DIO-Desafio-Calculadora-Eco-Trip/).
A execução bem-sucedida pode ser consultada em
[Deploy calculator to GitHub Pages](https://github.com/josenetomg/DIO-Desafio-Calculadora-Eco-Trip/actions/runs/47572272622).
`http://localhost:8000` nas instruções acima é apenas o endereço local do servidor, não o
endereço público.

## Evidência visual

Captura real da [calculadora publicada](https://josenetomg.github.io/DIO-Desafio-Calculadora-Eco-Trip/)
com uma viagem de 120 km em carro a gasolina, uma pessoa e somente ida. O resultado exibido
é 23,1 kg CO₂e e custo indicativo de R$ 1,73 com o preço padrão de R$ 75/tCO₂e.

![Calculadora EcoTrip publicada com a viagem de 120 km calculada](evidencias/calculadora-eco-trip-120km.png)
