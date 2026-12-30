---
title: "AirDrop no Windows: passe arquivos entre o iPhone e o PC, grátis"
summary: "Como instalar o nekodrop no Windows, quais placas Wi-Fi são compatíveis, como enviar e receber pelo iPhone e como voltar atrás se algo falhar. Guia completo para ler aqui; o PDF está em espanhol e é baixado com a sua conta grátis."
---
Ainda manda as fotos pelo WhatsApp para passá-las do iPhone para o PC? O **nekodrop** é um programa **grátis e de código aberto** que faz o seu computador com Windows aparecer no **menu AirDrop** do iPhone, iPad ou Mac. No iPhone você **não instala nada**, e os arquivos vão direto de um aparelho para o outro.

> Fonte: README oficial de zheznanohana/nekodrop (licença GPL-2.0), consultado em 30 de dezembro de 2026. Versão estável: **3.8.6**. É um projeto independente, sem relação com a Apple nem com a Microsoft.

=> [Baixar o nekodrop 3.8.6 (GitHub oficial)](https://github.com/zheznanohana/nekodrop/releases/tag/v3.8.6)

## Antes de instalar: confira a sua placa Wi-Fi

É o mais importante, porque o nekodrop usa a placa Wi-Fi do computador. Para saber qual é a sua: clique com o botão direito em **Iniciar → Gerenciador de Dispositivos → Adaptadores de rede**.

| Nível | Marca | Placas |
|---|---|---|
| **Diamante** | Intel | AX200, AX201, AX211 |
| **Diamante** | MediaTek / AMD | MT7922 (RZ616), MT7925 (RZ717) |
| **Platina** | Intel | AX210, AX411 / Killer AX1690, AC 9560 |
| **Platina** | MediaTek | MT7902, MT7920 |
| **Ouro** | Realtek | RTL8852CE, RTL8922AE |
| **Ouro** | Realtek USB | RTL8832CU / RTL8852CU, RTL8851BU |
| **Prata** | Intel | BE200, BE201, BE211 |
| **Prata** | MediaTek | MT7921 (RZ608), MT7927 |
| **Prata** | Realtek | RTL8852BE, RTL8822CE, RTL8821CE |
| **Prata** | Qualcomm | WCN7850 |

- **Diamante e Platina:** o AirDrop funciona sem tirar o seu Wi-Fi.
- **Ouro:** funciona bem, mas o Wi-Fi pausa enquanto você usa o AirDrop.
- **Prata:** testado, com detalhes pendentes ou em um só computador.
- Uma mesma placa pode ter variantes em outro nível. Confirme a sua na lista oficial.

=> [Ver a lista oficial de placas](https://nekodrop.studiozhe.com/cards/?lang=en)

## O que você precisa

- **Windows 10 (versão 2004 ou posterior) ou Windows 11**, de 64 bits.
- Uma **placa Wi-Fi compatível** e o **Bluetooth ligado**.
- Um iPhone, iPad ou Mac com AirDrop.

## Instale passo a passo

| Passo | O que você faz |
|---|---|
| 1 | Crie um **ponto de restauração**: Iniciar → "Criar um ponto de restauração" → Criar. O programa assume o controle da placa Wi-Fi e o autor recomenda isso. |
| 2 | Baixe `nekodrop-3.8.6-setup.exe` (cerca de 19 MB) **somente** do GitHub oficial ou de nekodrop.studiozhe.com. |
| 3 | Abra o arquivo. Se o Windows SmartScreen avisar, confirme que você baixou do site oficial e clique em **Mais informações → Executar assim mesmo**. |
| 4 | Clique no **gato roxo** ao lado do relógio e ative **Allow receiving** (permitir receber). |
| 5 | No iPhone: Ajustes → Geral → AirDrop → **Todos por 10 Minutos**. |

## Do iPhone para o PC

1. Abra a foto ou o arquivo e toque em **Compartilhar → AirDrop**.
2. Escolha o seu computador: ele aparece como se fosse um Mac.
3. Aceite no aviso do Windows.

## Do PC para o iPhone

1. No Windows 11, clique com o botão direito no arquivo → **Send with nekodrop**. Você também pode arrastá-lo para a janela do programa.
2. Escolha o seu iPhone e aceite no telefone.

## Qual é a velocidade?

No meu teste, em casa, um arquivo de **1 GB passou em 15 segundos**. O autor publica um máximo de **74,6 MB/s** e cerca de 48 MB/s com a MediaTek MT7922. Depende da sua placa e do telefone.

## Android e Xiaomi (experimental)

Ative em **Settings → Plugins** e depois em **Settings → Sharing & relay**.

| Sistema | Telefones | Estado |
|---|---|---|
| Quick Share | Pixel, Samsung e outros Android | Experimental, na mesma rede Wi-Fi |
| Xiaomi Share | Xiaomi e Redmi | Experimental, testado nos dois sentidos |
| OPPO Share | OPPO, OnePlus, realme | Experimental |
| Huawei Share | Huawei | Experimental, ainda não testado com um Huawei no Windows |
| LocalSend | Qualquer um, com o app LocalSend | Experimental |

## Segurança e o que fazer se algo falhar

- **Cuidado com as cópias:** o autor avisa sobre um site falso que distribui vírus com esse nome. Baixe somente dos dois sites oficiais e não cole comandos que você vir em comentários.
- **Use a 3.8.6 ou uma mais nova:** ela corrige uma falha que deixava outro aparelho se passar por um que você já tinha aceitado.
- **Ficou sem Wi-Fi:** menu Iniciar → **nekodrop - restore Windows Wi-Fi**. Devolve a placa ao Windows.
- **O iPhone não vê o PC:** confira o Bluetooth, se "Todos por 10 Minutos" continua ativo e se o Allow receiving está ligado.
- Alguns usuários relatam falhas com iPhones que têm **modem da Apple (série C)**.
- Em um computador do trabalho, pergunte antes a quem o administra.
