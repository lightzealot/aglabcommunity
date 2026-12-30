---
title: "AirDrop on Windows: move files between your iPhone and your PC, free"
summary: "How to install nekodrop on Windows, which Wi-Fi cards work, how to send and receive from your iPhone and how to roll back if something fails. Full guide to read here; the PDF is in Spanish and downloads with your free account."
---
Still sending yourself photos on WhatsApp to get them from your iPhone to your PC? **nekodrop** is a **free, open-source** program that makes your Windows computer show up in the **AirDrop menu** of your iPhone, iPad or Mac. You **install nothing** on the iPhone, and files go straight from one device to the other.

> Source: official zheznanohana/nekodrop README (GPL-2.0 license), checked on December 30, 2026. Stable version: **3.8.6**. It's an independent project, not affiliated with Apple or Microsoft.

=> [Download nekodrop 3.8.6 (official GitHub)](https://github.com/zheznanohana/nekodrop/releases/tag/v3.8.6)

## Before you install: check your Wi-Fi card

This matters most, because nekodrop uses your computer's Wi-Fi card. To see which one you have: right-click **Start → Device Manager → Network adapters**.

| Tier | Brand | Cards |
|---|---|---|
| **Diamond** | Intel | AX200, AX201, AX211 |
| **Diamond** | MediaTek / AMD | MT7922 (RZ616), MT7925 (RZ717) |
| **Platinum** | Intel | AX210, AX411 / Killer AX1690, AC 9560 |
| **Platinum** | MediaTek | MT7902, MT7920 |
| **Gold** | Realtek | RTL8852CE, RTL8922AE |
| **Gold** | Realtek USB | RTL8832CU / RTL8852CU, RTL8851BU |
| **Silver** | Intel | BE200, BE201, BE211 |
| **Silver** | MediaTek | MT7921 (RZ608), MT7927 |
| **Silver** | Realtek | RTL8852BE, RTL8822CE, RTL8821CE |
| **Silver** | Qualcomm | WCN7850 |

- **Diamond and Platinum:** AirDrop works while you stay on Wi-Fi.
- **Gold:** works well, but Wi-Fi pauses while you use AirDrop.
- **Silver:** tested, with known issues or on a single machine.
- The same card can have variants in another tier. Confirm yours on the official list.

=> [See the official card list](https://nekodrop.studiozhe.com/cards/?lang=en)

## What you need

- **Windows 10 (version 2004 or later) or Windows 11**, 64-bit.
- A **supported Wi-Fi card** and **Bluetooth on**.
- An iPhone, iPad or Mac with AirDrop.

## Install it step by step

| Step | What you do |
|---|---|
| 1 | Create a **restore point**: Start → "Create a restore point" → Create. The program takes over your Wi-Fi card, and the author recommends it. |
| 2 | Download `nekodrop-3.8.6-setup.exe` (about 19 MB) **only** from the official GitHub or nekodrop.studiozhe.com. |
| 3 | Open it. If Windows SmartScreen warns you, check that you got it from the official site and click **More info → Run anyway**. |
| 4 | Click the **purple cat** next to the clock and turn on **Allow receiving**. |
| 5 | On the iPhone: Settings → General → AirDrop → **Everyone for 10 Minutes**. |

## From iPhone to PC

1. Open the photo or file and tap **Share → AirDrop**.
2. Pick your computer: it shows up as if it were a Mac.
3. Accept in the Windows notification.

## From PC to iPhone

1. On Windows 11, right-click the file → **Send with nekodrop**. You can also drag it onto the program's window.
2. Pick your iPhone and accept on the phone.

## How fast is it?

In my test, at home, a **1 GB file took 15 seconds**. The author reports a maximum of **74.6 MB/s** and about 48 MB/s with the MediaTek MT7922. It depends on your card and phone.

## Android and Xiaomi (experimental)

Turn them on in **Settings → Plugins**, then in **Settings → Sharing & relay**.

| System | Phones | Status |
|---|---|---|
| Quick Share | Pixel, Samsung and other Android phones | Experimental, on the same Wi-Fi network |
| Xiaomi Share | Xiaomi and Redmi | Experimental, tested both ways |
| OPPO Share | OPPO, OnePlus, realme | Experimental |
| Huawei Share | Huawei | Experimental, not yet tested with a Huawei on Windows |
| LocalSend | Any, with the LocalSend app | Experimental |

## Safety, and what to do if something fails

- **Watch out for copies:** the author warns about a fake website spreading malware under this name. Download only from the two official sites and don't paste commands you see in comments.
- **Use 3.8.6 or newer:** it fixes a flaw that let another device pass as one you had already accepted.
- **You lost Wi-Fi:** Start menu → **nekodrop - restore Windows Wi-Fi**. It gives the card back to Windows.
- **The iPhone can't see the PC:** check Bluetooth, that "Everyone for 10 Minutes" is still on, and that Allow receiving is on.
- Some users report problems with iPhones that have an **Apple modem (C series)**.
- On a work computer, ask whoever manages it first.
