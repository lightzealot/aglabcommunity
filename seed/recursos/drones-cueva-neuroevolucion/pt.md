---
title: "200 drones que não sabem voar: como aprendem sozinhos (simulador em Python)"
summary: "Neuroevolução explicada com a rodada real do reel: 200 drones, uma rede de 68 pesos e um algoritmo genético que copia com erros os que chegam mais longe. Tabela geração por geração, como rodar o simulador e o visualizador no seu computador e quais regras mudar. Leia o guia completo aqui; o simulador e o PDF (em espanhol) são baixados com sua conta grátis."
---
200 drones que **não sabem voar** e uma caverna com duas passagens estreitas. Ninguém ensina: a cada geração, os que chegam mais longe são copiados com pequenos erros. Aqui está como funciona, os números reais da rodada do reel e o **simulador em Python** para você vê-los aprender no seu computador.

**Antes de começar:** é uma simulação feita para o reel, não um drone real. Os números vêm de uma rodada com semente fixa (a 12) em 27 de novembro de 2026; se você mudar a semente ou as regras, os resultados serão outros. Os scripts têm as opções e os comentários em espanhol.

## O que acontece no reel

| Geração | Passam a 1ª passagem | Passam a 2ª | Saem da caverna |
|---|---|---|---|
| 1 | **0** | 0 | 0 |
| 2 | 3 | 0 | 0 |
| 3 | 50 | 0 | 0 |
| 4 | 161 | 0 | 0 |
| 5 | 172 | **0** | 0 |
| 6 | 196 | 4 | 4 |
| 7 | 199 | 45 | 45 |
| 8 | 199 | 128 | **128** |

De 200 drones, nenhum passa a primeira passagem na geração 1. Na 8, já saem 128.

## O cérebro de cada drone

Cada drone leva uma rede neural minúscula: **8 entradas, 6 neurônios ocultos e 2 saídas**, no total **68 pesos**. No começo, todos são valores aleatórios.

- **Entram:** 7 sensores que medem a distância até a parede (de −90° a 90°) e a velocidade.
- **Saem:** quanto ele vira e quanto acelera a cada passo.
- **Ele cai** se tocar a parede ou se parar de avançar.

## Como aprendem sem ninguém ensinar

1. **Os 200 voam**, cada um com sua rede, e se mede até onde cada um chega.
2. **Ficam os 20 melhores** (os que saem vêm primeiro).
3. **São copiados com erros:** um ruído pequeno (σ 0,15) em 10% dos pesos de cada cópia.
4. **O melhor passa intacto** para a geração seguinte, assim o que foi aprendido nunca se perde.

Isso se chama **neuroevolução**: um algoritmo genético que ajusta os pesos de uma rede neural. Ninguém explica ao drone o que é uma parede.

## Rode no seu computador

Você precisa do Python 3. Baixe **drones_cueva.py** e **ver_drones.py** (abaixo, com sua conta grátis) na mesma pasta, abra um terminal ali e digite:

```
pip install numpy matplotlib
python drones_cueva.py --gens 10 --seed 12
```

Leva cerca de 30 segundos (medido em um PC de mesa). Ele deixa `log_seed12.json` com os números e `tray_seed12.npz` com cada voo. Com a semente 12 você obtém os mesmos números da tabela.

## Veja-os aprender

```
python ver_drones.py --seed 12
```

Abre uma janela e as gerações passam uma após a outra; o ponto dourado é o líder. Opções úteis:

- `--gen 8`: só uma geração.
- `--salto 6`: mais rápido.
- `--mp4 drones.mp4`: salva um vídeo (você precisa do ffmpeg instalado).

## Mude as regras

Teste e compare quantas gerações eles levam para sair:

| Opção | O que muda |
|---|---|
| `--seed 7` | Outro começo aleatório |
| `--elite 5` | Copia só os 5 melhores |
| `--sigma 0.4` | Erros maiores |
| `--prob 0.3` | Erros em mais pesos |
| `--gens 30` | Mais gerações |

Para outra caverna, edite a lista `TRAMOS` no começo do `drones_cueva.py`: trechos retos (`S`), curvas (`A`) e a largura de cada um. Veja o formato com `python drones_cueva.py --preview`.

Se quiser pedir ajuda a uma IA para mudá-la, cole o arquivo e algo assim:

```
Este é o meu simulador de neuroevolução (drones_cueva.py). Adicione à lista TRAMOS uma terceira passagem estreita antes da saída, sem que os trechos se sobreponham, e me diga qual semente testar para dar para ver como eles aprendem a passar.
```

Me siga no Instagram como **@andresgomez.ia** para ver como eles continuam aprendendo.
